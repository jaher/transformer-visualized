// Ask for the opposite face of the actual layer-two feed-forward bay.
// Measure the last world view submitted to WebGL, including the pole crossing.
const assert = require("node:assert/strict");
const { Matrix4, Quaternion, Vector3 } = require("three");
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1360, height: 850 },
      deviceScaleFactor: 1,
      hasTouch: true,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 200));
    });
    await p.addInitScript(() => {
      let now = 1000,
        q = [];
      Object.defineProperty(performance, "now", { value: () => now });
      window.requestAnimationFrame = (f) => q.push(f);
      const proto = WebGL2RenderingContext.prototype;
      const locate = proto.getUniformLocation,
        put = proto.uniformMatrix4fv;
      const views = new WeakSet();
      let last;
      proto.getUniformLocation = function (program, name) {
        const location = locate.call(this, program, name);
        if (location && name === "viewMatrix") views.add(location);
        return location;
      };
      proto.uniformMatrix4fv = function (
        location,
        transpose,
        matrix,
        ...extra
      ) {
        if (views.has(location)) last = Array.from(matrix);
        return put.call(this, location, transpose, matrix, ...extra);
      };
      window.advance = (dt) => {
        now += dt;
        const jobs = q;
        q = [];
        for (const fn of jobs) fn(now);
        return last;
      };
    });
    for (const [width, height] of [
      [1360, 850],
      [344, 790],
    ]) {
      await p.goto("about:blank");
      await p.setViewportSize({ width, height });
      await p.goto(
        (process.argv[2] || "http://localhost:8080/") +
          "#flight/7/2?view=1&pose=2.3,7.23,0,3.25,9.25,-14.05",
      );
      await p.waitForFunction(
        () => {
          if (document.getElementById("boot").hidden) return true;
          advance(50);
          return false;
        },
        null,
        { polling: 75, timeout: 18000 },
      );
      const result = await p.evaluate(() => {
        const jump = () => {
          history.replaceState(null, "", "#flight/7/2");
          window.onhashchange();
        };
        advance(1300);
        const frames = [advance(500)];
        jump();
        frames.push(advance(0));
        for (let i = 0; i < 24; i++) frames.push(advance(50));
        frames.push(advance(1));
        return frames;
      });
      // Release a drag while the orbit controller still has inertia.
      await p.mouse.move(width / 2, height / 2);
      await p.mouse.down();
      await p.mouse.move(width / 2 + 63, height / 2);
      await p.mouse.up();
      const { drag, next, err } = await p.evaluate(() => {
        const canvas = document.getElementById("world");
        const drag = advance(17);
        history.replaceState(null, "", "#flight/7/2");
        window.onhashchange();
        return {
          drag,
          next: advance(0),
          err: canvas.getContext("webgl2").getError(),
        };
      });
      const pose = (data) => new Matrix4().fromArray(data).invert();
      const rotation = (m) =>
        new Quaternion().setFromRotationMatrix(pose(m)).normalize();
      const angle = (a, b) =>
        (rotation(a).angleTo(rotation(b)) * 180) / Math.PI;
      const eye = (m) => new Vector3().setFromMatrixPosition(pose(m));
      const f = result;
      const peak = Math.max(...f.slice(1).map((b, i) => angle(f[i], b)));
      const snap = angle(drag, next);
      console.log(
        width,
        "peak degrees per 50 ms",
        peak,
        "after drag",
        snap,
        "turn",
        angle(f[0], f.at(-1)),
      );
      assert.equal(err, 0);
      assert(peak < 12);
      assert(angle(f[0], f.at(-1)) > 179.99);
      assert(angle(f[0], f[1]) < 0.001 && angle(f.at(-2), f.at(-1)) < 0.001);
      assert(angle(f.at(-1), drag) > 1);
      assert(snap < 0.001 && eye(drag).distanceTo(eye(next)) < 1e-4);
      const target = new Vector3(2.3, 7.23, 0);
      const offset = new Vector3(-3.25, 9.25, 14.05).multiplyScalar(
        Math.max(1, (0.94 * height) / width),
      );
      assert(eye(f.at(-1)).distanceTo(target.add(offset)) < 1e-4);
      assert.deepEqual(errors, []);
    }
  } finally {
    await browser.close();
  }
})();
