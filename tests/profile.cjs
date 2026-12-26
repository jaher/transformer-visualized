require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
const playwright = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const engine = process.env.ENGINE || "chromium";
  assert(["chromium", "firefox", "webkit"].includes(engine));
  const browser = await playwright[engine].launch({
    headless: process.env.HEADED !== "1",
    ...(engine === "chromium"
      ? {
          executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
          args: ["--enable-unsafe-swiftshader"],
        }
      : {}),
  });
  try {
    const p = await browser.newPage({
      deviceScaleFactor: Number(process.env.DPR) || 1,
    });
    const errors = [];
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.error(e.message);
    });
    p.on("console", (m) => {
      if (m.type() === "error") {
        errors.push(m.text());
        console.error(m.text());
      }
    });
    await p.addInitScript(() => {
      const proto = WebGL2RenderingContext.prototype,
        textures = new Map();
      let blits = 0,
        draws = 0,
        tris = 0;
      const copy = proto.blitFramebuffer;
      proto.blitFramebuffer = function (...args) {
        blits++;
        return copy.apply(this, args);
      };
      for (const fn of [
        "drawArrays",
        "drawElements",
        "drawArraysInstanced",
        "drawElementsInstanced",
      ]) {
        const draw = proto[fn];
        proto[fn] = function (...args) {
          draws++;
          if (args[0] === 4)
            tris +=
              (args[fn.includes("Arrays") ? 2 : 1] *
                (fn.includes("Instanced") ? args.at(-1) : 1)) /
              3;
          return draw.apply(this, args);
        };
      }
      function allocation(width, height, bytes, levels) {
        const base = width * height * bytes;
        let total = base;
        for (let i = 1; i < levels && (width > 1 || height > 1); i++) {
          width = Math.max(1, width >> 1);
          height = Math.max(1, height >> 1);
          total += width * height * bytes;
        }
        return { base, total };
      }
      for (const fn of [
        "texStorage2D",
        "texImage2D",
        "deleteTexture",
        "generateMipmap",
      ]) {
        const call = proto[fn];
        proto[fn] = function (...a) {
          if (fn === "deleteTexture") textures.delete(a[0]);
          else if (fn === "generateMipmap" && a[0] === this.TEXTURE_2D) {
            const t = textures.get(this.getParameter(this.TEXTURE_BINDING_2D));
            if (t)
              Object.assign(
                t,
                allocation(t.width, t.height, t.bytes, Infinity),
              );
          } else if (
            a[0] === this.TEXTURE_2D &&
            (fn === "texStorage2D" || !a[1])
          ) {
            const bytes =
              {
                [this.RGBA16F]: 8,
                [this.RGBA32F]: 16,
                [this.DEPTH_COMPONENT16]: 2,
                [this.R8]: 1,
              }[a[2]] || 4;
            const width = a.length === 6 ? a[5]?.width : a[3];
            const height = a.length === 6 ? a[5]?.height : a[4];
            if (width && height)
              textures.set(this.getParameter(this.TEXTURE_BINDING_2D), {
                width,
                height,
                bytes,
                ...allocation(
                  width,
                  height,
                  bytes,
                  fn === "texStorage2D" ? a[1] : 1,
                ),
              });
          }
          return call.apply(this, a);
        };
      }
      window.metrics = () => {
        const c = document.querySelector("#world");
        return {
          fps: +((1000 * framesCount) / (performance.now() - begun)).toFixed(1),
          draws: +(draws / framesCount).toFixed(1),
          tris: Math.round(tris / framesCount),
          textureMiB: +(
            [...textures.values()].reduce((a, b) => a + b.total, 0) / 1048576
          ).toFixed(2),
          mipmapMiB: +(
            [...textures.values()].reduce((a, b) => a + b.total - b.base, 0) /
            1048576
          ).toFixed(2),
          resolution: [c.width, c.height],
          blits: +(blits / framesCount).toFixed(1),
        };
      };
      let framesCount = 0;
      window.mark = () => {
        draws = tris = blits = 0;
        window.begun = performance.now();
        framesCount = 0;
      };
      function count() {
        framesCount++;
        requestAnimationFrame(count);
      }
      requestAnimationFrame(count);
    });
    for (const [name, width, height] of [
      ["desktop", process.env.HD ? 1920 : 1360, process.env.HD ? 1080 : 850],
      ["fold", 344, 790],
    ]) {
      await p.setViewportSize({ width, height });
      await p.goto(process.argv[2] || "http://localhost:8080/");
      await p.waitForSelector("#boot", { state: "hidden", timeout: 15000 });
      if (process.env.CHECKPOINT) {
        await p.click("#settings");
        await p.selectOption("#checkpoint", process.env.CHECKPOINT);
        await p.click("#close");
        await p.mouse.move(20, 30);
      }
      await p.waitForTimeout(3000);
      const measure = async (mode, ms = 3100) => {
        await p.evaluate(() => mark());
        await p.waitForTimeout(ms);
        console.log(name, mode, await p.evaluate(() => metrics()));
      };
      const extra =
        process.env.DETAIL ||
        (process.env.REPLAY && "flight/scores/2?view=1&q=4&k=3&h=2");
      if (extra) {
        await p.evaluate((hash) => {
          location.hash = hash;
        }, extra);
        await p.waitForTimeout(2200);
        if (process.env.TOUR) {
          await p.click("#tour");
          await p.evaluate(() => {
            for (let i = 0; i < 6; i++) {
              if (
                document.getElementById("storytitle").textContent ===
                "Four attention heads"
              )
                return;
              document.getElementById("next").click();
            }
            throw new Error("Could not find a decoder attention stop");
          });
          await p.waitForTimeout(1750);
        }
        if (process.env.MAP) {
          await p.click("#crumb");
          await p.waitForSelector("#destinations");
          await p.waitForTimeout(2200);
        }
        if (process.env.SOURCE) {
          const n = Number(process.env.SOURCE);
          assert(
            extra === "flight/dual" && Number.isInteger(n) && n >= 1 && n <= 16,
          );
          await p.click("#settings");
          await p.fill(
            "#sourceText",
            Array.from({ length: n }, (_, j) => "s" + (j + 1)).join(" "),
          );
          await p.click("#applySource");
          await p.click("#home");
          await p.waitForTimeout(2250);
        }
        if (process.env.DENSE) {
          await p.fill(
            "#prompt",
            Array.from({ length: 16 }, (_, i) => "t" + (i + 1)).join(" "),
          );
          await p.locator("#prompt").blur();
          await p.waitForTimeout(2250);
        }
      }
      await measure(extra ? "detail" : "overview");
      const prefix = "/tmp/proof/" + (process.argv[3] || "local") + "-" + name;
      await p.screenshot({ path: prefix + ".png" });
      if (process.env.REPLAY) {
        // Measure the live row with normal browser time. A full pass
        // includes other stages and moves on before most of a sample.
        const prompt = await p.inputValue("#prompt");
        await p.click("#scorePlay");
        await p.waitForSelector("#scoreStep");
        await measure("replay", 4150);
        await measure("normalizing", 4150);
        await p.click("#scorePlay");
        const t = Number(await p.inputValue("#scoreStep"));
        assert(t >= 7700 && t < 9000, "Lost the selected row during replay");
        assert.equal(await p.inputValue("#prompt"), prompt);
        assert(await p.locator("#scrub").isHidden());
        await p.screenshot({ path: prefix + "-replay.png" });
        continue;
      }
      // Sample a single decoder operation under real browser time. Let
      // the camera finish its move before starting the measurement.
      if (process.env.OPERATION) {
        const index = Number(process.env.OPERATION) - 1;
        await p.click("#run");
        await p.selectOption("#speed", "0.1");
        const label = await p.evaluate((index) => {
          const bars = document.querySelectorAll("#steps rect");
          if (!bars[index]) throw Error("Operation outside pass");
          const seek = document.getElementById("scrub");
          seek.value = String(
            Math.ceil(Number(bars[index].getAttribute("x"))) + 1,
          );
          seek.dispatchEvent(new Event("input"));
          return seek.getAttribute("aria-valuetext");
        }, index);
        await p.waitForTimeout(1380);
        const step = () => p.getAttribute("#scrub", "aria-valuetext");
        const at = await step();
        assert(
          at.startsWith(String(index + 1) + " of "),
          at + " after " + label,
        );
        await p.evaluate(() => {
          document.getElementById("hold").click();
          mark();
        });
        await p.waitForTimeout(Number(process.env.WINDOW_MS) || 2100);
        const values = await p.evaluate(() => metrics());
        assert.equal(await step(), at, "Window exceeded this operation");
        console.log(name, "operation", values, at);
        await p.click("#hold");
        await p.screenshot({ path: prefix + "-operation.png" });
        await p.click("#run");
        continue;
      }
      if (process.env.SAMPLE) {
        await p.click("#loop");
        await p.click("#run");
        await p.fill("#scrub", "995");
        await p.click("#hold");
        await p.waitForFunction(() =>
          document.querySelector("#readout").textContent.includes("Returning"),
        );
        await p.evaluate(() => mark());
        await p.waitForTimeout(1550);
        console.log(name, "return", await p.evaluate(() => metrics()));
        await p.screenshot({ path: prefix + "-feedback.png" });
        await p.click("#run");
        continue;
      }
      await p.evaluate(() => {
        const c = document.querySelector("#world");
        window.spin = setInterval(() => {
          c.dispatchEvent(
            new WheelEvent("wheel", {
              deltaY: Math.sin(performance.now() * 0.003) * 5,
              clientX: innerWidth / 2,
              clientY: innerHeight / 2,
              cancelable: true,
            }),
          );
        }, 32);
      });
      await measure("zoom");
      await p.evaluate(() => clearInterval(spin));
      if (process.env.TOUR)
        assert.equal(await p.innerText("#storytitle"), "Four attention heads");
      if (process.env.SOURCE_RIDE) {
        assert.equal(extra, "flight/dual");
        await p.click("#home");
        await p.waitForTimeout(1600);
        await p.click("#ride");
        // Measure the first three seconds and a fixed later interval.
        // Screenshots are taken after both measurements to avoid stalls.
        await p.evaluate(() => mark());
        await p.waitForTimeout(3000);
        console.log(name, "start", await p.evaluate(() => metrics()));
        await p.waitForTimeout(1200);
        await measure("source");
        await p.screenshot({ path: prefix + "-source.png" });
        await p.waitForTimeout(3550);
        await p.screenshot({ path: prefix + "-memory.png" });
        await p.click("#run");
      }
      if (extra) continue;
      await p.click('[title="Attention"]');
      await p.waitForTimeout(1800);
      await p.screenshot({ path: prefix + "-attention.png" });
      if (process.env.RIDE) {
        await p.click("#home");
        await p.waitForTimeout(1600);
        // A slow WebGL process can delay the return from Playwright's
        // click until after the ride. Time this window in the page and
        // reject a result that includes any of the idle output view.
        const sample = await p.evaluate(async () => {
          const wait = (ms) =>
            new Promise((resolve) => setTimeout(resolve, ms));
          const progress = () => {
            const scrub = document.querySelector("#scrub");
            return document.body.classList.contains("riding") && !scrub.hidden
              ? scrub.valueAsNumber
              : -1;
          };
          document.querySelector("#ride").click();
          await wait(4200);
          const from = progress();
          mark();
          await wait(3100);
          return { from, to: progress(), counters: metrics() };
        });
        assert(
          sample.from >= 210 &&
            sample.from <= 300 &&
            sample.to - sample.from > 135 &&
            sample.to <= 510,
          "Unexpected flight interval " + sample.from + " → " + sample.to,
        );
        console.log(name, "inside", sample.counters);
        console.log(name, "flight interval per 1000", sample.from, sample.to);
        await p.screenshot({ path: prefix + "-stream.png" });
        await p.click("#run");
      }
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
