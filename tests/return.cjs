const assert = require("node:assert/strict");
const { chromium } = require("playwright");
require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
(async () => {
  const { decode, draw } = await import("../decoder.mjs");
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const narrow of [false, true]) {
      const p = await browser.newPage({
        viewport: narrow
          ? { width: 344, height: 790 }
          : { width: 1360, height: 850 },
        hasTouch: narrow,
        deviceScaleFactor: 1,
      });
      const errors = [];
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 400));
      });
      p.on("pageerror", (e) => errors.push(e.message));
      await p.addInitScript(() => {
        let now = 1000,
          pending = [];
        Object.defineProperty(performance, "now", { value: () => now });
        requestAnimationFrame = (cb) => pending.push(cb);
        window.advance = (dt) => {
          now += dt;
          const list = pending;
          pending = [];
          for (const f of list) f(now);
        };
      });
      await p.goto(process.argv[2] || "http://localhost:8080/");
      await p.waitForFunction(
        () => {
          if (document.querySelector("#boot").hidden) return true;
          advance(60);
          return false;
        },
        null,
        { polling: 60 },
      );
      const prompt = narrow
        ? "a b c d e f g h i j k l m n o p"
        : "The future of intelligence is";
      const model = decode(prompt),
        receipt = draw(model, 0.54);
      const evalClick = (id) =>
        p.evaluate((id) => document.getElementById(id).click(), id);
      const tick = (t) => p.evaluate((t) => advance(t), t);
      const proof = (label) =>
        p.screenshot({
          path: "/tmp/proof/" + label + (narrow ? "-fold" : "") + ".png",
        });
      await p.evaluate((prompt) => {
        document.getElementById("prompt").value = prompt;
        document.getElementById("loop").click();
        document.getElementById("run").click();
        advance(7880);
        Math.random = () => 0.54;
        advance(120);
        advance(1230);
      }, prompt);
      const expected = prompt + " " + receipt.token;
      assert.equal(await p.inputValue("#prompt"), expected);
      assert.match(await p.textContent("#readout"), /Returning/);
      await proof("return");
      const pos = await p.locator("#phase").boundingBox();
      if (narrow) await p.touchscreen.tap(pos.x + 6, pos.y + 6);
      else await p.mouse.click(pos.x + 6, pos.y + 6);
      await tick(20);
      await tick(630);
      await tick(240);
      assert.equal(await p.locator("#bands button").count(), 19);
      assert((await p.textContent("#probeWord")).includes(receipt.token));
      assert(
        (await p.textContent("#actualPick")).includes(
          "rank " + (receipt.rank + 1),
        ),
      );
      assert(
        await p.evaluate(
          () =>
            document.getElementById("content").scrollWidth <=
            document.getElementById("content").clientWidth + 1,
        ),
      );
      await proof("draw");
      for (const [i, item] of model.ranking.entries()) {
        const word = await p.evaluate((i) => {
          document.querySelectorAll("#bands button")[i].click();
          return document
            .querySelector("#probeWord")
            .textContent.split("→ ")[1]
            .split("\n")[0];
        }, i);
        assert.equal(word, item.token);
      }
      await evalClick("originalDraw");
      assert.equal(await p.inputValue("#prompt"), expected);
      await tick(7800);
      assert.equal(await p.inputValue("#prompt"), expected);
      await evalClick("resumeLoop");
      await tick(1450);
      assert.equal(await p.textContent("#phase"), "Embedding");
      await tick(940);
      assert(
        (await p.textContent("#readout")).includes(
          (narrow ? "0" : "5") + " reused tokens",
        ),
      );
      await tick(7160);
      assert.match(await p.textContent("#readout"), /Returning/);
      await evalClick("loop");
      await tick(17);
      assert.equal((await p.textContent("#run")).trim(), "Run");
      assert(await p.isHidden("#readout"));
      assert.deepEqual(errors, []);
      await p.close();
    }
    console.log(
      "Actual draw, 19 counterfactuals, loop hold, prefix reuse, full context shift and fold touch passed",
    );
  } finally {
    await browser.close();
  }
})();
