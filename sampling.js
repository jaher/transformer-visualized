import { draw } from "./decoder.mjs";
const $ = (id) => document.getElementById(id);
const percent = (x) => (100 * x).toFixed(3) + "%";
export function sampleView(receipt, panel, resume) {
  const { token, ranking, rank, r, low, high, temperature } = receipt;
  panel(
    "How the token was sampled",
    `
 <div id="sampleDetail">
 <div id="actualPick"></div>
 <p>Temperature <span id="usedTemperature"></span>. Each word occupies its share of the interval from zero to one. The random draw lands in exactly one band.</p>
 <div id="cdf"></div>
 <input type="range" min="0" step="any" max="0.9999999999999999" id="probe" aria-label="Explore a random draw"/>
 <output id="probeWord"></output>
 <p>Move the slider or select a row to test another draw. This leaves the generated text unchanged.</p>
 <div id="drawActions"><button id="originalDraw">Original draw</button><button id="resumeLoop" class="primary">▶ Resume</button></div>
 <div id="bands"></div></div>`,
  );
  $("actualPick").textContent =
    "“" + token + "” · rank " + (rank + 1) + " · " + percent(receipt.p);
  $("actualPick").title =
    "Actual draw " + r + " in [" + low + ", " + high + ")";
  $("usedTemperature").textContent = String(temperature);
  $("resumeLoop").hidden = !resume;
  if (resume) $("resumeLoop").onclick = resume;
  const bar = $("cdf"),
    test = $("probe"),
    list = $("bands");
  let start = 0;
  for (const [i, item] of ranking.entries()) {
    const end = i === ranking.length - 1 ? 1 : Math.min(1, start + item.p);
    const middle = start + (end - start) / 2;
    const cell = document.createElement("span");
    cell.style.width = item.p * 100 + "%";
    cell.title = item.token + " · " + percent(item.p);
    bar.append(cell);
    const b = document.createElement("button");
    b.title = "[" + start + ", " + end + ")";
    b.disabled = !(start < end);
    b.innerHTML = "<span></span><span></span><span></span>";
    b.children[0].textContent = i + 1 + "  " + item.token;
    b.children[1].textContent = percent(item.p);
    b.children[2].textContent = "Σ " + end.toFixed(6);
    b.onclick = () => show(middle);
    if (i === rank) b.classList.add("actual");
    list.append(b);
    start = end;
  }
  function show(x) {
    test.value = x;
    const probe = draw(receipt, x);
    $("probeWord").textContent =
      "r = " +
      x.toFixed(7) +
      " → " +
      probe.token +
      "\n[" +
      probe.low.toFixed(7) +
      ", " +
      probe.high.toFixed(7) +
      ")";
    $("probeWord").title = x + " in [" + probe.low + ", " + probe.high + ")";
    bar.style.setProperty("--at", x * 100 + "%");
    [...bar.children].forEach((cell, i) => {
      cell.classList.toggle("chosen", i === probe.rank);
      list.children[i].setAttribute("aria-pressed", String(i === probe.rank));
    });
  }
  test.oninput = () =>
    show(Math.min(1 - Number.EPSILON / 2, test.valueAsNumber));
  $("originalDraw").onclick = () => show(r);
  show(r);
}
