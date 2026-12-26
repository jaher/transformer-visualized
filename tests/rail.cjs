const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { mkdirSync, readFileSync } = require("node:fs");

(async () => {
  const { files, stations } = await import("../stations.mjs");
  const entries = stations(
    Object.fromEntries(
      Object.entries(files).map(([key, name]) => [
        key,
        JSON.parse(readFileSync("data/" + name + ".json")),
      ]),
    ),
  );
  const counts = Array.from(
    { length: 11 },
    (_, k) => entries.filter((e) => e.stage === k).length,
  );
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({
      hasTouch: true,
      viewport: { width: 344, height: 790 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => {
      const push = history.pushState;
      window.flights = [];
      history.pushState = function (...args) {
        flights.push(args[2]);
        return push.apply(this, args);
      };
    });
    await p.goto(process.argv[2] || "http://localhost:8080/");
    await p.waitForSelector("#boot", { state: "hidden" });
    mkdirSync("/tmp/proof", { recursive: true });
    const driver = await p.context().newCDPSession(p);
    async function touch(type, point) {
      await driver.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: point ? [{ x: point.x, y: point.y }] : [],
      });
    }
    const start = (point) => touch("touchStart", point);
    const drag = (point) => touch("touchMove", point);
    const end = () => touch("touchEnd");
    const cue = p.locator("#districtCue");
    const read = () => p.evaluate(() => flights.slice());
    async function active(k) {
      const cur = p.locator('#map button[aria-current="location"]');
      assert.equal(await cur.count(), 1);
      assert.equal(
        await cur.getAttribute("title"),
        await p.locator("#map button").nth(k).getAttribute("title"),
      );
    }
    for (const [width, height, across] of [
      [344, 790, false],
      [320, 568, true],
      [280, 620, true],
      [812, 375, false],
      [760, 980, false],
    ]) {
      await p.setViewportSize({ width, height });
      await p.click("#home");
      await p.waitForTimeout(500);
      await p.evaluate(() => (flights.length = 0));
      await active(0);
      const buttons = await p.locator("#map button").evaluateAll((buttons) =>
        buttons.map((b) => {
          const rect = b.getBoundingClientRect(),
            svg = b.querySelector("svg");
          const x = Math.round(rect.x + rect.width / 2),
            y = Math.round(rect.y + rect.height / 2);
          return {
            x,
            y,
            title: b.title,
            d: svg.firstChild.getAttribute("d"),
            width: svg.getBoundingClientRect().width,
            clear: document.elementFromPoint(x, y)?.closest("button") === b,
          };
        }),
      );
      assert.equal(buttons.length, 11);
      assert.equal(new Set(buttons.map((b) => b.d)).size, 11);
      assert(
        buttons.every((b) => b.width >= 14 && b.clear),
        JSON.stringify(buttons),
      );
      assert.equal(buttons[10].x > buttons[0].x, across);
      await p.screenshot({ path: "/tmp/proof/rail-" + width + ".png" });
      await start(buttons[0]);
      for (let i = 0; i < buttons.length; i++) {
        if (i) await drag(buttons[i]);
        const label = buttons[i].title;
        await p.waitForFunction(
          (label) =>
            document.getElementById("districtCue").firstChild?.textContent ===
            label,
          label,
          { timeout: 5000 },
        );
        assert.equal(await cue.locator("small").innerText(), String(counts[i]));
        assert.deepEqual(await read(), []);
        assert.equal(
          await p.locator("#map button.proposed").getAttribute("title"),
          label,
        );
        const visible = await cue.evaluate((c) => {
          const r = c.getBoundingClientRect();
          return (
            r.width > 0 &&
            r.left >= 0 &&
            r.right <= innerWidth &&
            r.top >= 0 &&
            r.bottom <= innerHeight &&
            ["#map", "#camera", "#mini", "header", "footer"].every((q) => {
              const b = document.querySelector(q).getBoundingClientRect();
              return (
                !b.width ||
                b.left >= r.right ||
                b.right <= r.left ||
                b.top >= r.bottom ||
                b.bottom <= r.top
              );
            })
          );
        });
        assert(visible, "Preview blocked at " + width + " " + label);
        if (i === 4)
          await p.screenshot({
            path: "/tmp/proof/rail-preview-" + width + ".png",
          });
      }
      await drag(buttons[4]);
      await end();
      await p.waitForTimeout(130);
      await active(4);
      assert(await cue.isHidden());
      assert.deepEqual(await read(), ["#flight/4"]);
      await start(buttons[7]);
      await drag({ x: Math.round(width / 2), y: Math.round(height * 0.52) });
      await end();
      await start(buttons[3]);
      // CDP can acknowledge a cancellation before Chromium dispatches it.
      // Observe the same event as it bubbles past the rail. Deferring the
      // check to a later frame could hide a stale preview.
      await p.evaluate(() => {
        window.cancelledCue = null;
        window.addEventListener(
          "pointercancel",
          (event) => {
            window.cancelledCue = {
              rail: !!event.target.closest("#map"),
              hidden: document.getElementById("districtCue").hidden,
            };
          },
          { once: true },
        );
      });
      await touch("touchCancel");
      await p.waitForFunction(() => window.cancelledCue !== null, null, {
        timeout: 5000,
      });
      assert.deepEqual(await p.evaluate(() => window.cancelledCue), {
        rail: true,
        hidden: true,
      });
      assert(await cue.isHidden());
      assert.deepEqual(await read(), ["#flight/4"]);
      await p.touchscreen.tap(buttons[2].x, buttons[2].y);
      await active(2);
      assert.deepEqual(await read(), ["#flight/4", "#flight/2"]);
      await p.keyboard.press("Tab");
      const label = await p.evaluate(() => document.activeElement.title);
      assert.equal(label, buttons[3].title);
      assert.equal(await cue.evaluate((c) => c.firstChild.textContent), label);
      await p.keyboard.press("Enter");
      await active(3);
      assert.deepEqual(await read(), ["#flight/4", "#flight/2", "#flight/3"]);
      console.log(
        width,
        "11 counted previews, one release, cancellation, tap and keyboard passed",
      );
    }
    await p.setViewportSize({ width: 1360, height: 850 });
    await p.click("#home");
    assert.equal(await p.locator("#map svg:visible").count(), 0);
    await p.locator('#map [title="Training"]').click();
    await active(9);
    assert(await cue.isHidden());
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
