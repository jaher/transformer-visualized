import * as T from "three";
const repeat = [3, 4, 5, 6, 7, 10, "encoder", "cross"];
const bounds = {
  1: [-12.89, 0.15, 0, 3.6, 3.23, 6.34],
  2: [-10.81, 0.38, 0, 0.64, 6.41, 6.75],
  3: [-9.6, 0.48, 0, 0.54, 6.84, 6.66],
  4: [-7.96, 2.13, 0, 3.36, 7.19, 6.46],
  5: [-7.95, -2.24, 2.5, 3.43, 2.54, 2.83],
  6: [-6.4, 0.08, 0, 6.66, 1.2, 6.82],
  7: [-4.7, 0.03, 0, 2.96, 8.34, 6.48],
  8: [13.91, 0.67, 0, 4.16, 7, 6.88],
  9: [2.65, -3.1, 4.08, 4.88, 1.94, 1.46],
  10: [-3.5, -3.05, 3.89, 2.17, 2.28, 1.77],
  encoder: [-6.91, 3.16, -11, 6.51, 5.72, 6.39],
  cross: [-7.76, 2.86, -5.3, 3.22, 5.83, 5.42],
};
export function region(stage, layer) {
  if (!bounds[stage]) return null;
  const [x, y, z, ...size] = bounds[stage];
  return { x: x + (repeat.includes(stage) ? 7 * layer : 0), y, z, size };
}

// An emissive boundary and the lens use the same model-space bounds.
// Only the chosen district is bright. Light on the other side of the
// bounding volume remains visible when the vault is below a block.
export function locator(scene, lens) {
  const uniforms = {
    tone: { value: new T.Color() },
    dimensions: { value: new T.Vector3() },
  };
  const material = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: T.AdditiveBlending,
    vertexShader: `
    varying vec3 coord;
    void main(){coord=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `
    varying vec3 coord;
    uniform vec3 tone,dimensions;
    void main(){
      vec3 d=(.5-abs(coord))*dimensions;
      float border=max(min(d.x,d.y),min(max(d.x,d.y),d.z));
      float farSide=max(d.x,max(d.y,d.z));
      float px=max(.009,fwidth(border));
      float edge=1.-smoothstep(.022,.048+px*1.85,border);
      float corner=1.-smoothstep(.1,.47,farSide);
      float glow=exp(-border*10.);
      gl_FragColor=vec4(mix(tone,vec3(1.),corner*.65),.025+glow*.16+edge*(.77+.22*corner));
    }`,
  });
  const marker = new T.Mesh(new T.BoxGeometry(), material);
  marker.renderOrder = 8;
  marker.visible = false;
  scene.add(marker);
  return (r, color) => {
    marker.visible = !!r;
    if (r) {
      marker.position.set(r.x, r.y, r.z);
      marker.scale.set(...r.size);
      uniforms.tone.value.set(color);
      uniforms.dimensions.value.copy(marker.scale);
    }
    lens.locate(r);
  };
}

const $ = (s) => document.querySelector(s);
export function destinationMap({
  stages,
  world,
  entries,
  current,
  block,
  dual,
  leave,
  visit,
  library,
}) {
  const host = $("#content");
  const layers = stages.map(([name, x, tone], stage) => ({
    stage,
    name,
    tone,
    count: entries.filter((e) => e.stage === stage).length,
  }));
  layers.push(
    { name: "Encoder", stage: "encoder", tone: "#65ffe5" },
    { name: "Cross-attention", stage: "cross", tone: "#ffcb76" },
  );
  const board = document.createElement("div");
  board.id = "destinations";
  let row = Math.max(
      0,
      layers.findIndex((x) => x.stage === current),
    ),
    column = 0;
  const controls = [],
    blocks = [];
  board.innerHTML =
    '<div class="blockSwitch"><span>Block</span><div></div></div>';
  const blockSwitch = board.querySelector(".blockSwitch div");
  for (let layer = 0; layer < 3; layer++) {
    const b = document.createElement("button");
    b.textContent = String(layer + 1);
    b.setAttribute("aria-label", "Block " + (layer + 1));
    b.onclick = () => change(layer);
    blocks.push(b);
    blockSwitch.append(b);
  }
  function change(layer) {
    block = (layer + 3) % 3;
    blocks.forEach((b, i) =>
      b.setAttribute("aria-pressed", String(i === block)),
    );
    controls.forEach(([a], i) => {
      const { stage } = layers[i];
      a.href =
        "#flight/" +
        (dual && stage === 0 ? "dual" : stage) +
        (repeat.includes(stage) ? "/" + (block + 1) : "");
    });
    mark(row, column);
  }
  function mark(i, j, focus = false) {
    row = i;
    column = Math.max(0, Math.min(j, controls[i].length - 1));
    const choice = controls[row][column];
    const { stage, tone } = layers[row];
    $("#heading").textContent = "Flight map · " + entries.length;
    board.querySelector(".blockSwitch span").textContent = repeat.includes(
      stage,
    )
      ? "Block " + (block + 1)
      : "Block";
    for (const pair of controls)
      pair[0].parentNode.classList.toggle("highlighted", pair.includes(choice));
    world.locate(region(stage, block), tone);
    if (focus) {
      choice.focus({ preventScroll: true });
      const scroller = host.closest("aside");
      const b = choice.getBoundingClientRect(),
        s = scroller.getBoundingClientRect(),
        top = board.firstChild.getBoundingClientRect().bottom;
      if (b.top < top) scroller.scrollTop += b.top - top - 4;
      else if (b.bottom > s.bottom - 4)
        scroller.scrollTop += b.bottom - s.bottom + 8;
    }
  }
  function move(dx, dy) {
    const i = (row + dy + layers.length) % layers.length;
    mark(i, Math.max(0, column + dx), true);
  }
  for (const [i, { name, stage, count, tone }] of layers.entries()) {
    if (stage === "encoder") {
      const extra = document.createElement("small");
      extra.textContent = "Encoder–decoder";
      board.append(extra);
    }
    const line = document.createElement("div");
    line.className = "destination";
    line.style.setProperty("--tone", tone);
    const a = document.createElement("a");
    a.textContent = name;
    a.setAttribute("aria-label", "Fly to " + name);
    if (stage === current) a.setAttribute("aria-current", "location");
    a.dataset.place = stage;
    a.onclick = (e) => {
      if (e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
      e.preventDefault();
      visit(a.hash);
    };
    const pair = [a];
    if (count) {
      const b = document.createElement("button");
      b.textContent = count;
      b.title = "Browse " + count + " entries";
      b.setAttribute("aria-label", "Browse " + count + " " + name + " entries");
      b.onclick = () => library(stage);
      pair.push(b);
    }
    pair.forEach((control, j) => {
      control.onfocus = () => mark(i, j);
      control.onpointerenter = (event) => {
        if (event.pointerType !== "touch") mark(i, j);
      };
      line.append(control);
    });
    controls.push(pair);
    board.append(line);
  }
  host.replaceChildren(board);
  change(block);
  const view = () => {
    const aspect = innerWidth / innerHeight;
    const narrow = innerWidth <= 760;
    const dist = (
      narrow ? new T.Vector3(-10, 49, 17) : new T.Vector3(-11, 32, 23)
    ).multiplyScalar(
      narrow ? Math.max(1, 0.66 / aspect) : Math.max(0.91, 1.67 / aspect),
    );
    if (dual) dist.multiplyScalar(narrow ? 1.05 : 1.16);
    world.fly(new T.Vector3(0, 0.22, dual ? -4.9 : 0.61), dist);
  };
  view();
  mark(row, 0, true);
  return {
    view,
    end() {
      world.locate(null);
      board.remove();
    },

    key(k) {
      const keys = {
        ArrowDown: [0, 1],
        ArrowUp: [0, -1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
      };
      if (keys[k]) {
        move(...keys[k]);
        return true;
      }
      if (k === "[") change(block - 1);
      else if (k === "]") change(block + 1);
      else return false;
      return true;
    },
    pad(once) {
      if (once(1)) {
        leave();
        return;
      }
      if (once(4) || once(5)) change(block + (once(4) ? -1 : 1));
      if (once(12) || once(13)) move(0, once(12) ? -1 : 1);
      if (once(14) || once(15)) move(once(14) ? -1 : 1, 0);
      if (once(0)) controls[row][column].click();
    },
  };
}
