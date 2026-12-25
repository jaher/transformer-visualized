"""Rebuild the Atlas decoder on CPU with Python 3.11 and NumPy 1.24.

Each primitive returns its output and a function multiplying a gradient
by its local Jacobian. Training uses double precision. The exported
checkpoint is rounded to seven decimal places for portability.
"""
import json
import math
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
WORDS = "the future is built with light we explore a world of machines learn to see through time and space".split()
INPUT = WORDS + ["intelligence"]
LAYERS, HEADS, WIDTH = 3, 4, 16
STEPS, BATCH, SMOOTH = 360, 24, 0.06


def seeded(name, height, width):
    """Use exactly the same initialization as decoder.mjs on ASCII words."""
    state = 17
    for c in f"{name}/{width}/{height}":
        state = (state * 31 + ord(c)) % 2**32
    weights = []
    for _ in range(height * width):
        state = (state * 1664525 + 1013904223) % 2**32
        weights.append((state / 2**32 - 0.5) * math.sqrt(12 / width))
    return np.array(weights).reshape(height, width)


def initialize():
    p = {
        "embed": np.stack([seeded("token/" + t, WIDTH, 1)[:, 0] for t in INPUT]),
        "unembed": seeded("unembed", len(WORDS), WIDTH),
    }
    for layer in range(LAYERS):
        key = f"{layer}/"
        for name in "QKV":
            p[key + name] = np.vstack([
                seeded(f"{key}{name}{h}", 4, WIDTH) for h in range(HEADS)
            ])
        p[key + "O"] = seeded(key + "O", WIDTH, WIDTH)
        for name in ("gate0", "up0"):
            p[key + name] = seeded(key + name, 32, WIDTH)
        p[key + "down0"] = seeded(key + "down0", WIDTH, 32)
    return p


def dataset(split):
    sentences = (ROOT / "model" / f"{split}.txt").read_text().splitlines()
    assert len(set(sentences)) == len(sentences)
    rows = [[INPUT.index(t) for t in line.split()] for line in sentences]
    length = max(map(len, rows)) - 1
    assert length <= 16
    x = np.zeros((len(rows), length), dtype=int)
    y = np.full_like(x, -1)
    for i, row in enumerate(rows):
        x[i, :len(row)-1], y[i, :len(row)-1] = row[:-1], row[1:]
    # The twentieth word is input-only. It is not a valid output target.
    y[y >= len(WORDS)] = -1
    return x, y


def norm(x):
    inv = 1 / np.sqrt(np.mean(x * x, axis=-1, keepdims=True) + 1e-5)
    y = x * inv
    return y, lambda g: (g - y * np.mean(g * y, axis=-1, keepdims=True)) * inv


def softmax(scores):
    exp = np.exp(scores - np.max(scores, axis=-1, keepdims=True))
    return exp / exp.sum(axis=-1, keepdims=True)


def transpose(x):
    return x.swapaxes(-1, -2)


def attend(q, k, v):
    batch, length, _ = q.shape
    theta = np.arange(length)[:, None] * [1, 0.01]
    c, s = np.cos(theta), np.sin(theta)

    def heads(x):
        return x.reshape(batch, length, HEADS, 4).swapaxes(1, 2)

    def combine(x):
        return x.swapaxes(1, 2).reshape(batch, length, WIDTH)

    def rotate(x, sign=1):
        r = np.empty_like(x)
        a, b = x[..., ::2], x[..., 1::2]
        r[..., ::2] = a * c - b * s * sign
        r[..., 1::2] = b * c + a * s * sign
        return r

    q, k, v = rotate(heads(q)), rotate(heads(k)), heads(v)
    scores = q @ transpose(k) / 2
    future = np.triu(np.ones((length, length), dtype=bool), 1)
    p = softmax(np.where(future, -np.inf, scores))

    def backward(g):
        d = heads(g)
        dp = d @ transpose(v)
        ds = p * (dp - np.sum(p * dp, axis=-1, keepdims=True))
        dq = rotate(ds @ k / 2, -1)
        dk = rotate(transpose(ds) @ q / 2, -1)
        dv = transpose(p) @ d
        return combine(dq), combine(dk), combine(dv)

    return combine(p @ v), backward, p


def forward(p, tokens):
    grad = {}

    def linear(x, name):
        def backward(g):
            grad[name] = g.reshape(-1, g.shape[-1]).T @ x.reshape(-1, x.shape[-1])
            return g @ p[name]
        return x @ p[name].T, backward

    def block(x, prefix):
        y, pre = norm(x)
        q, query = linear(y, prefix + "Q")
        k, key = linear(y, prefix + "K")
        v, value = linear(y, prefix + "V")
        context, attention, weights = attend(q, k, v)
        delta, project = linear(context, prefix + "O")
        residual = x + delta
        z, post = norm(residual)
        gate, dg = linear(z, prefix + "gate0")
        up, du = linear(z, prefix + "up0")
        sigmoid = 1 / (1 + np.exp(-gate))
        silu = gate * sigmoid
        update, down = linear(silu * up, prefix + "down0")

        def backward(g):
            d = down(g)
            ds = sigmoid * (1 + gate * (1 - sigmoid))
            g = g + post(dg(d * up * ds) + du(d * silu))
            dq, dk, dv = attention(project(g))
            return g + pre(query(dq) + key(dk) + value(dv))

        return residual + update, backward, weights

    x = p["embed"][tokens]
    layers, weights = [], []
    for i in range(LAYERS):
        x, backward, a = block(x, f"{i}/")
        layers.append(backward)
        weights.append(a)
    y, final = norm(x)
    logits, head = linear(y, "unembed")

    def backprop(g):
        g = final(head(g))
        for layer in reversed(layers):
            g = layer(g)
        grad["embed"] = np.zeros_like(p["embed"])
        np.add.at(grad["embed"], tokens, g)
        return grad

    return logits, backprop, weights


def loss(p, x, y, alpha=SMOOTH):
    logits, backprop, _ = forward(p, x)
    probs = softmax(logits)
    row, col = np.where(y >= 0)
    labels = np.zeros_like(probs)
    labels[row, col] = alpha / len(WORDS)
    labels[row, col, y[row, col]] += 1 - alpha
    value = -np.sum(labels * np.log(probs)) / len(row)
    error = (probs - labels) / len(row)
    error[y < 0] = 0
    return value, lambda: backprop(error)


def check_gradients(p, data):
    x, y = (v[:3] for v in data)
    grads = loss(p, x, y)[1]()
    eps = 1e-5
    maximum = 0
    for name, w in p.items():
        grad = grads[name]
        i = np.argmax(abs(grad))
        old = w.flat[i]
        w.flat[i] = old + eps
        hi = loss(p, x, y)[0]
        w.flat[i] = old - eps
        lo = loss(p, x, y)[0]
        w.flat[i] = old
        maximum = max(maximum, abs(grad.flat[i] - (hi - lo) / (2 * eps)))
    print(f"Maximum error over {len(p)} gradient probes: {maximum:.2g}")
    assert maximum < 1e-7


def fit(p, data):
    x, y = data
    rng = np.random.default_rng(10531)
    first = {name: np.zeros_like(w) for name, w in p.items()}
    second = {name: np.zeros_like(w) for name, w in p.items()}
    for step in range(1, STEPS + 1):
        rows = rng.choice(len(x), BATCH, replace=False)
        value, backward = loss(p, x[rows], y[rows])
        grad = backward()
        assert np.isfinite(value)
        lr = 0.005 * (0.6 + 0.4 * math.cos(math.pi * step / STEPS))
        for name, w in p.items():
            first[name] = 0.9 * first[name] + 0.1 * grad[name]
            second[name] = 0.999 * second[name] + 0.001 * grad[name]**2
            m = first[name] / (1 - 0.9**step)
            v = second[name] / (1 - 0.999**step)
            w -= lr * (m / (np.sqrt(v) + 1e-8) + 0.01 * w)
    return {name: np.round(w, 7) for name, w in p.items()}


def metrics(data, initial, trained):
    x, y = data
    row, col = np.where(y >= 0)
    def measure(model):
        logits = forward(model, x)[0][row, col]
        nll = loss(model, x, y, 0)[0]
        hit = (np.argmax(logits, axis=-1) == y[row, col]).sum()
        return {"nll": float(nll), "correct": int(hit)}
    return {
        "sentences": len(x), "targets": len(row),
        "initial": measure(initial), "trained": measure(trained),
    }


def export(p, info):
    module = [
        "// Generated by model/train.py. Matrices are [output][input].",
        "export const vocabulary = " + json.dumps(WORDS) + ";",
        "export const lexicon = " + json.dumps(INPUT) + ";",
        "export const evaluation = " + json.dumps(info, indent=2) + ";",
        "export const trained = {",
    ]
    for name, w in p.items():
        module.append(f'  "{name}": [')
        module += ["    " + json.dumps(row.tolist()) + "," for row in w]
        module.append("  ],")
    module.append("};\n")
    (ROOT / "weights.mjs").write_text("\n".join(module))
    prompt = "the future of intelligence is"
    x = np.array([[INPUT.index(t) for t in prompt.split()]])
    logits, _, weights = forward(p, x)
    reference = {
        "prompt": prompt,
        "logits": logits[0].tolist(),
        "attention": np.stack(weights)[:, 0].tolist(),
    }
    (ROOT / "tests" / "numpy.json").write_text(json.dumps(reference) + "\n")


if __name__ == "__main__":
    start = initialize()
    training, heldout = dataset("train"), dataset("heldout")
    check_gradients(start, training)
    model = fit(initialize(), training)
    report = {
        "parameters": sum(w.size for w in model.values()),
        "steps": STEPS, "batch": BATCH, "smoothing": SMOOTH,
        "train": metrics(training, start, model),
        "heldout": metrics(heldout, start, model),
    }
    print(json.dumps(report, indent=2))
    export(model, report)
