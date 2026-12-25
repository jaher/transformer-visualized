const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
const { Matrix4, Vector3 } = require("three");
const instrument = require("./packet-probe.cjs");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs"),
    { playback } = await import("../trace.mjs");
  const { carrierHeight } = await import("../carrier.mjs");
  const model = decode("The future of intelligence is", {
    architecture: "Encoder–decoder",
  });
  const t = playback(model, 16500);
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const width of [1360, 344]) {
      const height = width === 344 ? 790 : 850;
      const p = await b.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
        hasTouch: true,
      });
      const err = [];
      p.on("pageerror", (e) => err.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") err.push(m.text().slice(0, 200));
      });
      await p.addInitScript(instrument);
      await p.goto(
        (process.argv[2] || "http://localhost:8080/") + "#flight/dual",
      );
      await p.waitForFunction(
        () => {
          if (document.querySelector("#boot").hidden) return true;
          advance(100);
          return false;
        },
        null,
        { polling: 70 },
      );
      await p.evaluate(() => {
        window.el = (id) => document.getElementById(id);
        advance(2400);
        advance(400);
        window.readPose = true;
        el("ride").click();
        advance(0);
      });
      let elapsed = 0,
        poses = new Set(),
        count = 0;
      for (let i = 0; i < 27; i++) {
        const target = t.seek(i),
          delta = target - elapsed;
        const frame = await p.evaluate((delta) => {
          advance(delta);
          return {
            values: buffer,
            pose,
            phase: el("phase").textContent,
            ceiling: document.querySelector("header").getBoundingClientRect()
              .bottom,
            floor: el("readout").getBoundingClientRect().top,
          };
        }, delta);
        const expected = t.trace(target);
        assert.equal(expected.step.label, frame.phase);
        assert.equal(frame.pose.plane, -11);
        assert(Math.abs(frame.pose.x - expected.x) < 0.00001);
        assert(
          Math.abs(frame.pose.y - carrierHeight(expected.x, true)) < 0.00001,
        );
        assert.equal(frame.values.length, 3);
        for (let r = 0; r < 3; r++)
          for (let k = 0; k < 16; k++) {
            assert.equal(
              frame.values[r][k],
              Math.fround(expected.step.values[r][k]),
            );
            count++;
          }
        const pv = new Matrix4()
          .fromArray(frame.pose.projection)
          .multiply(new Matrix4().fromArray(frame.pose.view));
        poses.add(frame.pose.view.join(","));
        for (const x of [-0.83, 0.83])
          for (const y of [-0.23, 0.23])
            for (const z of [-1.181, 1.181]) {
              const p = new Vector3(
                expected.x + x,
                frame.pose.y + y,
                -11 + z,
              ).applyMatrix4(pv);
              const v = (0.5 - 0.5 * p.y) * height;
              assert(
                Math.abs(p.x) < 0.955 && v > frame.ceiling && v < frame.floor,
                [width, i, v, frame.floor, p.x].join("/"),
              );
            }
        if ([4, 12, 26].includes(i))
          await p.screenshot({
            path: "/tmp/proof/source-ride-" + width + "-" + i + ".png",
          });
        if (i === 12) {
          const anchor = new Vector3(
            expected.x,
            frame.pose.y,
            -11,
          ).applyMatrix4(pv);
          const xy = [
            (0.5 + 0.5 * anchor.x) * width,
            (0.5 - 0.5 * anchor.y) * height,
          ];
          if (width === 344) await p.touchscreen.tap(...xy);
          else await p.mouse.click(...xy);
          await p.evaluate(() => {
            advance(200);
            advance(500);
            advance(400);
          });
          assert.equal(await p.locator("#signal").count(), 1);
          assert.equal(
            await p.inputValue("#scrub"),
            String(Math.round((1000 * target) / (t.prefill + t.duration))),
          );
          await p.evaluate(() => el("resumeSignal").click());
        }
        elapsed = target;
      }
      assert.equal(poses.size, 27);
      const progress = await p.evaluate(
        (delta) => {
          advance(delta);
          const after = el("phase").textContent;
          const seek = (v) => {
            el("scrub").value = v;
            el("scrub").dispatchEvent(new Event("input"));
            advance(100);
            return el("phase").textContent;
          };
          const earlier = seek(238),
            later = seek(767);
          seek(997);
          el("hold").click();
          advance(380);
          return {
            after,
            earlier,
            later,
            last: el("phase").textContent,
            riding: el("ride").getAttribute("aria-pressed"),
          };
        },
        t.prefill + 150 - elapsed,
      );
      assert.equal(progress.after, "Embedding");
      for (const [n, k] of [
        [238, "earlier"],
        [767, "later"],
      ])
        assert.equal(
          progress[k],
          t.trace((n / 1000) * (t.prefill + t.duration)).step.label,
        );
      assert.match(progress.last, /Sampled/);
      assert.equal(progress.riding, "false");
      assert.deepEqual(err, []);
      console.log(
        width,
        poses.size,
        "moving encoder views,",
        count,
        "GPU values, labels clear, tap, resume and decoder seek passed",
      );
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
