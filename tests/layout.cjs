require("node:fs").mkdirSync("/tmp/proof", { recursive: true });
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    args: ["--enable-unsafe-swiftshader"],
  });
  const p = await b.newPage({ deviceScaleFactor: 1, reducedMotion: "reduce" });
  const failures = [];
  p.on("pageerror", (e) => failures.push(e.message));
  await p.goto(process.argv[2] || "http://localhost:8080/");
  await p.waitForSelector("#boot", { state: "hidden" });
  for (const [width, height] of [
    [320, 568],
    [344, 790],
    [784, 853],
    [820, 630],
    [944, 740],
    [1024, 768],
    [1280, 720],
    [1536, 864],
    [812, 375],
    [600, 920],
  ]) {
    await p.setViewportSize({ width, height });
    await p.click("#home");
    await p.waitForTimeout(400);
    const issues = await p.evaluate(() => {
      const elems = [
        ...document.querySelectorAll(
          "header button,header a,#hud,#map,#camera,#mini,footer,#labels button",
        ),
      ].filter((el) => el.offsetWidth > 0);
      const fail = [];
      elems.forEach((el, i) => {
        const a = el.getBoundingClientRect();
        if (
          a.x < 0 ||
          a.y < 0 ||
          a.right > innerWidth + 1 ||
          a.bottom > innerHeight + 1
        )
          fail.push((el.id || el.className) + " clipped");
        for (const other of elems.slice(i + 1)) {
          const c = other.getBoundingClientRect();
          if (
            c.left < a.right &&
            c.right > a.left &&
            c.top < a.bottom &&
            c.bottom > a.top
          )
            fail.push(
              (el.id || el.textContent.slice(0, 14)) +
                " hits " +
                (other.id || other.textContent.slice(0, 14)),
            );
        }
      });
      return fail;
    });
    console.log(width, height, issues);
    failures.push(...issues);
    if (issues.length || width === 812 || width === 784)
      await p.screenshot({ path: "/tmp/proof/layout-" + width + ".png" });
  }
  await b.close();
  require("node:assert/strict").deepEqual(failures, []);
})();
