const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const instrument = require("./packet-probe.cjs");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs");
  const { playback } = await import("../trace.mjs");
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const errors = [];
    let steps = 0,
      times = 0;
    for (const width of [1360, 344]) {
      const fold = width === 344;
      const p = await b.newPage({
        viewport: { width, height: fold ? 790 : 850 },
        deviceScaleFactor: 1,
        hasTouch: true,
      });
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 190));
      });
      await p.addInitScript(instrument);
      await p.addInitScript(() => {
        window.readPose = true;
        window.el = (id) => document.getElementById(id);
        window.change = (n) => {
          el("speed").value = n;
          el("speed").dispatchEvent(new Event("change"));
        };
        window.state = (dt = 0) => {
          advance(dt);
          return {
            name: el("phase").textContent,
            n: [...el("steps").children].findIndex((e) =>
              e.classList.contains("selected"),
            ),
            value: +el("scrub").value,
            hold: el("hold").textContent,
            pos: window.pose?.x,
            view: window.pose?.view,
            label: el("scrub").getAttribute("aria-valuetext"),
          };
        };
      });
      await p.goto(
        (process.argv[2] || "http://localhost:8080/") +
          (fold ? "#flight/dual" : "#flight/0"),
      );
      await p.waitForFunction(
        () => {
          if (el("boot").hidden) return true;
          advance(50);
          return false;
        },
        null,
        { polling: 60 },
      );
      const cfg = fold ? { architecture: "Encoder–decoder" } : {};
      const model = decode(await p.inputValue("#prompt"), cfg);
      for (const fly of [false, true]) {
        const clock = playback(model, fly ? 16500 : 8000);
        const total = clock.prefill + clock.duration;
        const start = await p.evaluate((fly) => {
          el(fly ? "ride" : "run").click();
          change(1);
          return state(0);
        }, fly);
        assert.equal(start.n, 0, JSON.stringify(errors));
        const bands = await p
          .locator("#steps rect")
          .evaluateAll((list) => list.map((r) => Number(r.getAttribute("x"))));
        assert.equal(bands.length, clock.steps.length);
        bands.forEach((x, i) =>
          assert(Math.abs(x - (1000 * clock.startAt(i)) / total) < 1e-6),
        );
        let time = 0;
        const check = async (speed, dt) => {
          const [a, b, c] = await p.evaluate(
            ({ speed, dt }) => {
              const a = state();
              change(speed);
              const b = state();
              return [a, b, state(dt)];
            },
            { speed, dt },
          );
          assert.equal(a.pos, b.pos);
          assert.deepEqual(a.view, b.view);
          time += speed * dt;
          const expected = clock.trace(time);
          assert.equal(c.name, expected.step.label);
          assert.equal(c.n, clock.steps.indexOf(expected.step));
          assert(Math.abs(c.pos - expected.x) < 0.0001);
          times++;
        };
        for (const rate of [0.1, 0.25, 0.5, 1, 1.5, 2])
          await check(rate, total * 0.09);
        await p.evaluate(() => el("hold").click());
        const locked = await p.evaluate(() => state());
        const wait = await p.evaluate(() => {
          change(0.25);
          return state(1234);
        });
        assert.deepEqual(wait, locked, "paused rate change");
        await p.evaluate(() => el("hold").click());
        await check(0.25, 200);
        await p.evaluate(() => {
          el("scrub").value = 0;
          el("scrub").dispatchEvent(new Event("input"));
          advance(0);
        });
        if (!fly) {
          for (const [i, step] of clock.steps.entries()) {
            const r = await p.evaluate((i) => {
              if (i > 0) el("stepAhead").click();
              return state(200);
            }, i);
            assert.equal(r.name, step.label);
            assert.equal(r.n, i);
            assert.equal(r.hold, "▶");
            assert.equal(
              r.label,
              i + 1 + " of " + clock.steps.length + " · " + r.name,
            );
            steps++;
          }
          assert(await p.isDisabled("#stepAhead"));
          await p.keyboard.press("[");
          let state = await p.evaluate(() => window.state(111));
          assert.equal(state.n, clock.steps.length - 2);
          const rect = await p.locator("#stepBack").boundingBox();
          await p.touchscreen.tap(
            rect.x + rect.width / 2,
            rect.y + rect.height / 2,
          );
          state = await p.evaluate(() => window.state(111));
          assert.equal(state.n, clock.steps.length - 3);
        }
        const boxes = await p.evaluate(() => {
          const ids = [
            "stepBack",
            "scrub",
            "stepAhead",
            "speed",
            "hold",
            "loop",
            "ride",
            "prompt",
            "run",
          ];
          return ids.map((id) => {
            const { left, top, right, bottom } = el(id).getBoundingClientRect();
            return [id, left, top, right, bottom];
          });
        });
        for (const [i, [id, l, t, r, b]] of boxes.entries()) {
          assert(
            l >= 0 &&
              t >= 0 &&
              r <= width &&
              b <= (fold ? 790 : 850) &&
              r > l &&
              b > t,
            JSON.stringify(boxes),
          );
          for (const [other, a, c, x, y] of boxes.slice(0, i))
            assert(
              r <= a || b <= c || l >= x || t >= y,
              id + " overlaps " + other,
            );
        }
        await p.evaluate(() => {
          change(0.1);
          el("hold").click();
          advance(3000);
        });
        if (!fly)
          await p.screenshot({ path: "/tmp/proof/tempo-" + width + ".png" });
        await p.evaluate(() => el("run").click());
      }
      assert.deepEqual(errors, []);
      await p.close();
    }
    console.log(
      steps +
        " exact operation steps and " +
        times +
        " rate changes matched the GPU poses. Pause, resume, input, keyboard, touch and boundaries passed",
    );
  } finally {
    await b.close();
  }
})();
