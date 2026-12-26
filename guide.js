// Each experiment launches the real camera or player. Keep the instructions
// alongside the live scene so the reader can find the corresponding parts.
const inputNotes = [
  [],
  [
    [
      "Look around",
      "Drag to orbit. Pinch or scroll to zoom. Pan with two fingers or the right mouse button.",
    ],
    [
      "Find a place",
      "Tap the location name to open the flight map. Its list buttons open records by district. Tap a diamond on the machine to read its record.",
    ],
    [
      "Run a prompt",
      "Edit the text below the scene. Run samples one token. Turn on the loop to feed each sample back.",
    ],
    [
      "Follow the pass",
      "Fly through tracks the tokens. Drag to take over. Change speed from 0.1× to 2×. Scrub to pause and use the arrows to step.",
    ],
    [
      "Read values",
      "Tap a moving token or Values to freeze its tensor. Tap a cell for full precision. Resume picks up from that operation.",
    ],
    [
      "Inspect a sample",
      "After a pass, tap Sampled to see which interval caught the random draw. Compare weights at Output switches between trained and initial predictions.",
    ],
    [
      "Show the scene",
      "Use Hide controls in the header. The corner button brings the controls back.",
    ],
  ],
  [
    ["W A S D", "Fly forward, left, back and right"],
    ["Q  E", "Descend or ascend"],
    ["Arrows", "Orbit the machine"],
    ["Home", "Return to the overview"],
    ["R", "Follow the token flight"],
    ["Space", "Pause or resume a pass or tour"],
    ["[  ]", "Step through districts, operations or tour stops"],
    [
      "M",
      "Open the flight map. Arrows select a district and brackets switch blocks.",
    ],
    ["/", "Search the entire atlas"],
    ["T", "Start or end a tour"],
    ["I", "Inspect the current tensor"],
    [
      "Z",
      "Zoom in on a token, position dial, attention matrix or logit. At Normalization, cycle gates.",
    ],
    ["P", "Play or pause a softmax row at Attention → Scores"],
    [
      "H  F",
      "Hide or restore controls. F toggles fullscreen in the clear view.",
    ],
    ["?", "Toggle this guide"],
    ["Esc", "Close the current view"],
  ],
  [
    ["Sticks", "Fly with the left stick. Orbit with the right."],
    ["Triggers", "Descend or ascend"],
    ["X", "Open the flight map. Choose a destination with the D-pad."],
    ["A  B", "Select or inspect with A. Go back with B."],
    ["Y", "Start or end a tour"],
    ["Bumpers", "Step through districts, blocks on the map or tour stops"],
    [
      "D-pad",
      "Move between tokens and channels. On Scores, choose a query and key. On Logits, choose a word and channel.",
    ],
    [
      "Stick press",
      "Open this guide from Overview. At Normalization, cycle gates. At Attention, zoom in on the matrix.",
    ],
    ["View", "Hide or restore controls with View or Select"],
    ["Start", "Return to the overview"],
  ],
];
const modes = ["Explore", "Touch", "Keys", "Pad"];
export function flightGuide(
  root,
  { model, block, total, stages, visit, back, held },
) {
  const panel = root.closest("aside");
  const nav = document.createElement("div");
  nav.id = "guideModes";
  nav.setAttribute("role", "group");
  nav.setAttribute("aria-label", "Guide sections");
  const body = document.createElement("div");
  body.id = "guidePage";
  root.append(nav, body);
  const element = (parent, tag, text) => {
    const child = document.createElement(tag);
    child.textContent = text;
    parent.append(child);
    return child;
  };
  const button = (parent, label, click) => {
    const b = element(parent, "button", label);
    b.type = "button";
    b.onclick = click;
    return b;
  };
  function link(id, stage, title, note) {
    const b = button(body, "", () => visit(id));
    b.dataset.flight = id;
    b.style.setProperty("--ink", stages[stage][2]);
    element(b, "strong", title);
    element(b, "span", note);
  }
  function flights() {
    const { cfg, encoder } = model;
    const target = block + 1;
    const words = model.tokens.length;
    if (held)
      link(
        "resume",
        0,
        "Resume playback",
        "Continue from the paused operation.",
      );
    link(
      "ride",
      0,
      "Fly through the machine",
      "Follow the " +
        words +
        (words === 1 ? " token" : " tokens") +
        " in your prompt to the next prediction.",
    );
    link(
      "tour",
      0,
      "Take the narrated tour",
      "Visit all " +
        (encoder ? 25 : 18) +
        " stops. Turn on voice or follow the captions.",
    );
    link(
      "atlas",
      0,
      "Search " + total + " records",
      "Find a topic and fly to its station.",
    );
    element(body, "h3", "Try a calculation · Block " + target);
    link(
      "1/zoom",
      1,
      "Read an embedding",
      "Choose Bars, Tokens or Zoom. Tap a channel to see its value.",
    );
    link(
      "2/dial",
      2,
      "Examine position",
      cfg.position === "None"
        ? "Compare tokens with position disabled."
        : "Select a token to see its " + cfg.position + " angles.",
    );
    link(
      "3/" + target,
      3,
      "Compare the gates",
      "Switch the input to " +
        cfg.norm +
        " before self-attention" +
        (encoder ? ", cross-attention" : "") +
        " or the MLP.",
    );
    link(
      "scores/" + target,
      4,
      "Replay a softmax row",
      "The four signed products feed each score. Scrub to see exp(score − max) and the inner ring of probabilities.",
    );
    link(
      "5/" + target,
      5,
      "Open the KV cache",
      "Read a stored key or value. This block uses " +
        model.layers[block].store.bytes +
        " bytes in " +
        cfg.precision +
        ".",
    );
    if (encoder)
      link(
        "cross/" + target,
        4,
        "Read from the encoder",
        "Select a query to see which source keys it uses.",
      );
    link(
      "6/" + target,
      6,
      "Follow a residual",
      "Choose a channel and check the skip value, update and sum.",
    );
    link(
      "7/" + target,
      7,
      "Trace a neuron",
      "Tap a rose or mint rail to find a large contribution to the output.",
    );
    link(
      "8/logits",
      8,
      "Build a logit",
      "Choose a word and channel. The 16 signed products in its column sum to the logit.",
    );
    link(
      "8",
      8,
      "Compare predictions",
      "Change temperature and watch the probability skyline.",
    );
    link(
      "9",
      9,
      "Train the output layer",
      "Pick a target and preview the change in loss before taking a step.",
    );
    link(
      "10/" + target,
      10,
      "Inspect quantization",
      "Compare a stored scalar with its uncompressed value.",
    );
    element(
      body,
      "p",
      "The demo uses 16 channels and the last 16 tokens. It splits words and punctuation.",
    );
  }
  let selected = 0;
  const tabs = modes.map((name, i) => {
    const b = button(nav, name, () => show(i));
    b.dataset.mode = i;
    b.setAttribute("aria-controls", body.id);
    b.setAttribute(
      "aria-label",
      ["Explore", "Touch and mouse", "Keyboard", "Gamepad"][i],
    );
    return b;
  });
  function show(i) {
    selected = i;
    tabs.forEach((b, k) => b.setAttribute("aria-pressed", String(i === k)));
    body.replaceChildren();
    if (!i) flights();
    else {
      const list = element(body, "dl", "");
      list.className = i === 1 ? "pointerGuide" : "shortcutGuide";
      for (const [key, instructions] of inputNotes[i]) {
        element(list, "dt", key);
        element(list, "dd", instructions);
      }
    }
    panel.scrollTop = 0;
    tabs[i].focus({ preventScroll: true });
  }
  show(0);
  function key(k) {
    if (k === "ArrowRight" || k === "ArrowLeft") {
      show(
        (selected + (k === "ArrowRight" ? 1 : -1) + modes.length) %
          modes.length,
      );
      return true;
    }
    if (k !== "ArrowUp" && k !== "ArrowDown") return false;
    const dy = k === "ArrowUp" ? -1 : 1;
    if (selected) {
      panel.scrollBy(0, dy * Math.max(48, (panel.clientHeight - 105) * 0.76));
      return true;
    }
    const targets = [tabs[0], ...body.querySelectorAll("button")];
    const i = Math.max(0, targets.indexOf(document.activeElement));
    const next = targets[Math.max(0, Math.min(targets.length - 1, i + dy))];
    next.focus({ preventScroll: true });
    if (next === tabs[0]) panel.scrollTop = 0;
    else next.scrollIntoView({ block: "nearest" });
    return true;
  }
  return {
    key,
    pad(once) {
      if (once(1)) return back();
      if (once(0)) return root.querySelector("button:focus")?.click();
      for (const [i, k] of [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
      ].entries())
        if (once(i + 12)) key(k);
    },
  };
}
