const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 1360, height: 850 },
      reducedMotion: "reduce",
      deviceScaleFactor: 1,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 200));
    });
    await p.addInitScript(() => {
      const proto = WebGL2RenderingContext.prototype;
      window.jobs = { draw: 0, copy: 0 };
      for (const key of [
        "drawArrays",
        "drawArraysInstanced",
        "drawElements",
        "drawElementsInstanced",
        "blitFramebuffer",
      ]) {
        const original = proto[key];
        proto[key] = function (...args) {
          jobs[key === "blitFramebuffer" ? "copy" : "draw"]++;
          return original.apply(this, args);
        };
      }
    });
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.waitForSelector("#boot", { state: "hidden" });
    const count = () => p.evaluate(() => jobs.draw + jobs.copy);
    const settle = async (previous, verifyFirst = false) => {
      await p.waitForFunction(
        (last) =>
          jobs.draw + jobs.copy > last &&
          document.getElementById("fps").textContent === "Still",
        previous,
      );
      const base = await count();
      const { width, height } = p.viewportSize();
      // The browser retains the presented image even though WebGL discards
      // the drawing buffer. Compare pixels from the actual compositor.
      const shot = () =>
        p.screenshot({
          clip: {
            x: width / 2 - 80,
            y: height / 2 - 67,
            width: 160,
            height: 134,
          },
        });
      const before = await shot();
      assert(before.length > 2000, "Blank or missing 3D scene");
      await p.evaluate(
        () =>
          new Promise((resolve) => {
            let n = 24;
            const frame = () =>
              --n ? requestAnimationFrame(frame) : resolve();
            requestAnimationFrame(frame);
          }),
      );
      const after = await shot();
      assert.equal(await count(), base, "Unexpected work at rest");
      assert(before.equals(after), "Movement in the stationary scene");
      if (verifyFirst) {
        // A first frame can warm the transition shader with the moving
        // preview. The first *settled* image must be the completed one.
        await p.evaluate(() => dispatchEvent(new Event("resize")));
        await p.waitForFunction(
          (last) =>
            jobs.draw + jobs.copy > last &&
            document.getElementById("fps").textContent === "Still",
          base,
        );
        assert(
          (await shot()).equals(after),
          "Settled image differs from a full redraw at the same pose",
        );
      }
      return after;
    };
    const a = await settle(0, true);
    const first = await count();
    await p.click('[title="Attention"]');
    const attention = await settle(first);
    assert(!a.equals(attention));
    const second = await count();
    await p.setViewportSize({ width: 344, height: 790 });
    const fold = await settle(second);
    assert(!attention.equals(fold));
    const third = await count();
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.waitForFunction(
      (base) =>
        jobs.draw + jobs.copy >= base + 12 &&
        document.getElementById("fps").textContent.includes("FPS"),
      third,
    );
    const fourth = await count();
    await p.emulateMedia({ reducedMotion: "reduce" });
    const still = await settle(fourth);
    assert(fold.equals(still), "Preference change altered the pose");
    await p.fill("#prompt", "A quiet tower");
    const last = await count();
    await p.click("#run");
    await p.waitForFunction(
      (base) =>
        jobs.draw + jobs.copy >= base + 8 &&
        !document.getElementById("scrub").hidden &&
        document.getElementById("scrub").valueAsNumber > 0,
      last,
    );
    await p.click("#run");
    await settle(last);
    await p.goto("about:blank");
    await p.goto(
      (process.argv[2] || "http://localhost:8080/") +
        "#flight/0?view=1&pose=-9.05,0.62,0.94,-0.522,0,0.53",
    );
    await p.waitForSelector("#boot", { state: "hidden" });
    await settle(0, true);
    assert.deepEqual(errors, []);
    console.log(
      "Six stable images over 144 idle frames with no draws or blits. Two first-load images matched a full redraw. Navigation, resize, motion preference and playback resumed.",
    );
  } finally {
    await b.close();
  }
})();
