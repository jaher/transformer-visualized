const { chromium } = require("playwright");
const assert = require("node:assert/strict");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode } = await import("../decoder.mjs");
  const { PerspectiveCamera } = require("three");
  const { rotorView, local } = await import("../rotor.mjs");
  const { scoreRow } = await import("../score-row.mjs");
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  let phases = 0,
    holds = 0,
    samples = 0;
  try {
    for (const [width, height] of [
      [1360, 850],
      [344, 790],
      [568, 320],
    ]) {
      const p = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
        hasTouch: true,
        reducedMotion: "reduce",
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 250));
      });
      await p.addInitScript(require("./packet-probe.cjs"));
      await p.addInitScript(require("./burst-probe.cjs"));
      const text = "We see a clear sky";
      const m = decode(text);
      const row = scoreRow(m, 1, 0, 4),
        b = row.terms[3];
      await p.goto(
        (process.argv[2] || "http://localhost:8080/") +
          "#flight/scores/2?" +
          new URLSearchParams({ view: 1, q: 5, k: 4, prompt: text }),
      );
      await p.waitForFunction(
        () => {
          if (el("boot").hidden) return true;
          advance(48);
          return false;
        },
        null,
        { polling: 70 },
      );
      await p.evaluate(() => {
        advance(480);
        advance(1400);
      });
      const baseline = await p.textContent("#scoreRead");
      await p.keyboard.press("p");
      async function tick(ms) {
        const b = await p.evaluate((ms) => move(ms), ms);
        assert.equal(b.length, 1, JSON.stringify([width, ms, errors]));
        samples += b[0].length / 13;
        return b[0];
      }
      const first = await tick(1000);
      assert.equal(first[12], 20);
      assert.equal(await p.inputValue("#scoreStep"), "1000");
      await p.keyboard.press("Space");
      assert.deepEqual(await tick(1250), first);
      assert.equal(await p.inputValue("#scoreStep"), "1000");
      holds++;
      await p.evaluate(() => el("scorePlay").click());
      const peak = await tick(1840);
      assert.equal(peak[12], 24);
      const near = async (t, kind, operand) => {
        await p.evaluate((t) => {
          const knob = el("scoreStep");
          knob.value = t;
          knob.dispatchEvent(new Event("input", { bubbles: true }));
        }, t);
        const posed = await tick(53);
        assert.equal(posed[12], kind);
        assert.equal(await p.inputValue("#scoreStep"), String(t));
        assert.equal(
          await p.getAttribute("#scorePlay", "aria-label"),
          "Resume score calculation",
        );
        const read = await p.textContent("#scoreRead");
        assert(read.includes(operand), read + " vs " + operand);
        assert.deepEqual(await tick(512), posed);
        phases++;
        holds++;
      };
      await near(1070, 20, b.dot.toFixed(4));
      await near(3020, 24, b.raw.toFixed(4));
      await near(4050, 25, b.exp.toFixed(4));
      await near(5580, 25, row.sum.toFixed(4));
      await near(7000, 26, (100 * b.weight).toFixed(2) + "%");
      // The scrubber must leave enough room for the lowest rim and
      // the thumb, even when there is no vertical room for the equation.
      const { position, offset } = rotorView(1, width, height);
      const camera = new PerspectiveCamera(42, width / height, 0.09, 180);
      camera.position.copy(position).add(offset);
      camera.lookAt(position);
      camera.updateMatrixWorld();
      const footprint = Array.from({ length: 120 }, (_, i) => {
        const a = (i * Math.PI) / 60;
        const p = local(1, 3.64 * Math.cos(a), 3.64 * Math.sin(a), 0.2).project(
          camera,
        );
        return ((1 - p.y) * height) / 2;
      });
      const { top, left, right, valid } = await p.evaluate(() => {
        const knob = el("scoreStep");
        const box = knob.getBoundingClientRect();
        return {
          top: box.top,
          left: box.left,
          right: box.right,
          valid:
            document.elementFromPoint(
              box.left + box.width * 0.5,
              box.top + box.height * 0.5,
            ) === knob,
        };
      });
      assert(left >= 0 && right <= width && valid);
      assert(
        Math.max(...footprint) + 1 <= top,
        Math.max(...footprint) + " vs " + top + " on " + width,
      );
      await p.screenshot({ path: "/tmp/proof/paused-row-" + width + ".png" });
      await near(8660, 27, b.contribution[0].toFixed(4));
      await p.keyboard.press("p");
      await p.evaluate(() => advance(590));
      assert(await p.locator("#scoreStep").isHidden());
      assert.equal(await p.textContent("#scoreRead"), baseline);
      assert.equal(await p.inputValue("#prompt"), text);
      assert(await p.locator("#scrub").isHidden());
      await p.keyboard.press("p");
      await tick(415);
      await p.evaluate(() => {
        const q = el("scoreQuery");
        q.selectedIndex = 1;
        q.dispatchEvent(new Event("change"));
      });
      assert(await p.locator("#scoreStep").isHidden());
      assert((await p.textContent("#scoreRead")).includes("Future key"));
      await p.keyboard.press("p");
      await near(6910, 26, "−∞");
      await p.evaluate(() => {
        el("run").click();
        advance(1);
      });
      assert(await p.locator("#scoreStep").isHidden());
      assert(!(await p.locator("#scrub").isHidden()));
      assert.equal(await p.inputValue("#prompt"), text);
      assert.deepEqual(errors, []);
      await p.close();
    }
    console.log(
      samples,
      "replay samples,",
      phases,
      "seeks and",
      holds,
      "frozen frames on three screens. Full pass, end, mask and row changes passed",
    );
  } finally {
    await browser.close();
  }
})();
