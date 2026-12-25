const { chromium } = require("playwright");
const assert = require("node:assert/strict");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });

module.exports = async function district(hash, run) {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1360, height: 850 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
      hasTouch: true,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 240));
    });
    p.setDefaultTimeout(18000);
    await p.goto(
      (process.argv[2] || "http://localhost:8080/") + "#flight/" + hash,
    );
    await p.waitForSelector("#boot", { state: "hidden" });
    const proof = async (name) => {
      await p.mouse.move(12, 42);
      await p.waitForTimeout(750);
      await p.screenshot({ path: "/tmp/proof/" + name + ".png" });
    };
    const choose = async (name) =>
      p.locator("#gatebar").getByRole("button", { name, exact: true }).click();
    const fold = async () => p.setViewportSize({ width: 344, height: 790 });
    const index = (id) => p.locator("#" + id).evaluate((e) => e.selectedIndex);
    // Exercise the same ray tests and native input path as a visitor.
    async function target(prefix, range, touch = false) {
      const point = await p.evaluate(
        ({ prefix, range }) => {
          const c = document.querySelector("#world"),
            tip = document.querySelector("#tip");
          const [x1, x2, y1, y2, step = 7] = range;
          for (let y = y1; y <= y2; y += step)
            for (let x = x1; x <= x2; x += step) {
              c.dispatchEvent(
                new PointerEvent("pointermove", { clientX: x, clientY: y }),
              );
              if (!tip.hidden && tip.textContent.startsWith(prefix))
                return { x, y, caption: tip.textContent };
            }
        },
        { prefix, range },
      );
      assert(point, "Could not locate " + prefix);
      if (touch) await p.touchscreen.tap(point.x, point.y);
      else await p.mouse.click(point.x, point.y);
      return point.caption;
    }
    await run({ p, proof, choose, fold, target, index });
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
};
