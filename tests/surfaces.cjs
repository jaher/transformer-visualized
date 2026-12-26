const { chromium } = require("playwright");
const assert = require("node:assert/strict");
// Check the actual linked shader and the per-draw switch between fixed
// and moving housings at both camera formats.
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const width of [1360, 344]) {
      const p = await browser.newPage({
        viewport: { width, height: width === 344 ? 790 : 850 },
        deviceScaleFactor: 1,
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 264));
      });
      await p.addInitScript(require("./packet-probe.cjs"));
      await p.addInitScript(() => {
        const gl = WebGL2RenderingContext.prototype;
        const get = gl.getUniformLocation,
          send = gl.uniform1i,
          draw = gl.drawElements,
          bind = gl.useProgram;
        const programs = new Map(),
          flags = new Map();
        let current;
        window.jackets = () => [...programs.values()];
        gl.useProgram = function (program) {
          current = program;
          return bind.apply(this, arguments);
        };
        gl.getUniformLocation = function (program, key) {
          const location = get.apply(this, arguments);
          if (key === "mounted" && location) {
            if (!programs.has(program))
              programs.set(program, { moving: false, dynamic: 0, fixed: 0 });
            flags.set(location, programs.get(program));
          }
          return location;
        };
        gl.uniform1i = function (location, value) {
          if (flags.has(location)) flags.get(location).moving = !!value;
          return send.apply(this, arguments);
        };
        gl.drawElements = function (mode, count) {
          const state = programs.get(current);
          if (state && count > 0) state[state.moving ? "dynamic" : "fixed"]++;
          return draw.apply(this, arguments);
        };
      });
      await p.goto((process.argv[2] || "http://localhost:8080/") + "#flight/0");
      await p.waitForFunction(
        () => {
          if (document.getElementById("boot")?.hidden) return true;
          advance(40);
          return false;
        },
        null,
        { polling: 70 },
      );
      const result = await p.evaluate(() => {
        advance(2350);
        advance(500);
        const signatures = [jackets()[0]?.dynamic];
        const records = [];
        for (const path of [
          "4",
          "3",
          "2",
          "1",
          "5",
          "6",
          "7",
          "9",
          "10",
          "dual",
          "cross",
          "0",
        ]) {
          history.replaceState(null, "", "#flight/" + path);
          window.onhashchange();
          advance(25);
          advance(330);
          advance(425);
          advance(535);
          advance(350);
          const [state] = jackets();
          records.push([path, state?.dynamic, state?.fixed]);
          signatures.push(state?.dynamic);
        }
        return { states: jackets(), signatures, records };
      });
      assert.deepEqual(errors, []);
      assert.equal(result.states.length, 1, JSON.stringify(result));
      assert.equal(result.signatures[0], 0);
      for (let i = 1; i <= 9; i++)
        assert(
          result.signatures[i] > result.signatures[i - 1],
          JSON.stringify(result.records),
        );
      const { fixed, dynamic } = result.states[0];
      assert(fixed > dynamic && dynamic > 0);
      console.log(
        width,
        fixed,
        "fixed draws and",
        dynamic,
        "raised draws shared one linked program. Nine instrument docks, cross attention and home passed",
      );
      await p.close();
    }
  } finally {
    await browser.close();
  }
})();
