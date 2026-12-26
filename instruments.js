import { raisedGate } from "./norm-motion.mjs";
import { gateBase } from "./norm-view.mjs";
import { gateResult } from "./normalization.mjs";
import { scoreDeck } from "./score-deck.js";
import { hubX, hubY } from "./rotor.mjs";
import { positionDial, dialArm, spoke, dialX, dialY } from "./rotation.mjs";
import { lookupY } from "./admission.mjs";
import { elevation, outputDeck } from "./output-deck.mjs";
import { wallX } from "./projection.mjs";
import { anodized, faceSection } from "./metal.js";
import { cellMesh } from "./alloy.mjs";
import { intersectCell, chamberBase } from "./reactor.mjs";
import { bridge } from "./bridge.js";
import { lookup } from "./lookup.js";
import { attentionDeck } from "./attention-deck.js";
import { residual } from "./residual.js";
import { trainingBay } from "./training-bay.js";
import { precisionDeck } from "./precision.js";
import { vault } from "./vault.js";
import * as T from "three";
import { lettering } from "./lettering.js";
import { chamber } from "./chamber.js";
import { angles } from "./decoder.mjs";

const steel = "#25395b",
  dark = "#101d34",
  stripe = "#456180",
  mint = "#57f5cf",
  lilac = "#ca9efe",
  cyan = "#5edaff",
  blush = "#ff8cba";
const turn = Math.PI * 2;
const v = (...p) => new T.Vector3(...p);

// The moving assembly uses one shaded mesh and one batch of luminous inlays.
// Coordinates run across token lanes, above the arch and toward the input.
function hardware(finish) {
  const cells = [],
    sections = [];
  const meshes = [[], []],
    indices = [[], []],
    colors = [[], []],
    normals = [[], []],
    zones = [],
    packets = [];
  const matrix = new T.Matrix4(),
    rot = new T.Quaternion(),
    vertex = v(),
    n = v(),
    nm = new T.Matrix3(),
    zAxis = v(0, 0, 1);
  const boxGeo = new T.BoxGeometry();
  function stamp(geo, x, y, z, w, h, d, color, lit = false, a = 0) {
    const channel = Number(lit);
    matrix.compose(
      v(x, y, z),
      a?.isQuaternion ? a : rot.setFromAxisAngle(zAxis, a),
      v(w, h, d),
    );
    nm.getNormalMatrix(matrix);
    const tint = new T.Color(color);
    const attrs = geo.attributes,
      idx = geo.index?.array;
    const first = meshes[channel].length / 3;
    for (let k = 0; k < (idx?.length ?? attrs.position.count); k++)
      indices[channel].push(first + (idx ? idx[k] : k));
    for (let j = 0; j < attrs.position.count; j++) {
      vertex.fromBufferAttribute(attrs.position, j);
      if (!lit) {
        if (geo === boxGeo) faceSection(sections, vertex, j, w, h, d);
        // Dials and rings have a curved rim of their own.
        else sections.push(0, 0, 1, 1);
      }
      vertex.applyMatrix4(matrix);
      if (!lit) n.fromBufferAttribute(attrs.normal, j).applyNormalMatrix(nm);
      meshes[channel].push(vertex.x, vertex.y, vertex.z);
      if (!lit) normals[channel].push(n.x, n.y, n.z);
      colors[channel].push(tint.r, tint.g, tint.b);
    }
  }
  const box = (...args) => stamp(boxGeo, ...args);
  const ring = (x, y, z, r, width, c, lit = false, start = 0, end = turn) => {
    const segments = Math.max(4, Math.ceil((84 * (end - start)) / turn));
    const shape = new T.RingGeometry(
      r - width,
      r,
      segments,
      1,
      start,
      end - start,
    );
    stamp(shape, x, y, z, 1, 1, 1, c, lit);
    shape.dispose();
  };
  const dial = (x, y, z, r, h, color) => {
    const geo = new T.CylinderGeometry(r * 0.96, r, h, 64);
    geo.rotateX(Math.PI * 0.5);
    stamp(geo, x, y, z, 1, 1, 1, color);
    geo.dispose();
  };
  const vertical = v(0, 1, 0);
  function beam(a, b, width, color, lit = true) {
    const axis = b.clone().sub(a),
      length = axis.length();
    if (length < 1e-5) return;
    box(
      (a.x + b.x) / 2,
      (a.y + b.y) / 2,
      (a.z + b.z) / 2,
      width,
      length,
      width,
      color,
      lit,
      rot.setFromUnitVectors(vertical, axis.normalize()),
    );
  }
  function packet(a, b, color, rate = 0.8, phase = 0, size = 0.48, arc = 0) {
    packets.push([
      ...a.toArray(),
      arc ? 8 : 7,
      arc || size,
      rate,
      phase,
      ...new T.Color(color).toArray(),
      ...b.toArray(),
    ]);
  }
  // Point pulses follow an arbitrary polyline. Only the segment containing
  // the current phase reaches the fragment shader.
  function strand(path, width, color, rate = 0.31, phase = 0) {
    const count = path.length - 1;
    const rgb = new T.Color(color).toArray();
    for (let j = 0; j < count; j++) {
      const a = path[j],
        b = path[j + 1];
      beam(a, b, width, color);
      if (rate)
        packets.push([
          ...a.toArray(),
          9,
          count,
          rate,
          phase - j / count,
          ...rgb,
          ...b.toArray(),
        ]);
    }
  }
  const hit = (x, y, w, h, data, z = 0, depth = 0.7) =>
    zones.push({
      box: new T.Box3().setFromCenterAndSize(v(x, y, z), v(w, h, depth)),
      data,
    });
  return {
    box,
    beam,
    strand,
    packet,
    packets,
    dial,
    ring,
    hit,
    zones,
    cylinder(cell, data) {
      cells.push(cell);
      zones.push({ cell, data });
    },
    finish(group, materials) {
      if (cells.length) group.add(cellMesh(cells, finish));
      boxGeo.dispose();
      meshes.forEach((pos, j) => {
        const geo = new T.BufferGeometry();
        geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
        geo.setAttribute("color", new T.Float32BufferAttribute(colors[j], 3));
        geo.setIndex(indices[j]);
        if (j === 0)
          geo.setAttribute(
            "section",
            new T.Float32BufferAttribute(sections, 4),
          );
        if (normals[j].length)
          geo.setAttribute(
            "normal",
            new T.Float32BufferAttribute(normals[j], 3),
          );
        group.add(new T.Mesh(geo, materials[j]));
      });
    },
  };
}
function positionFace(model, { box, dial, ring, hit }, plaque) {
  const n = model.tokens.length;
  model.tokens.forEach((token, i) => {
    const { x, y, r, pitch } = positionDial(n, i);
    const c =
      model.cfg.position === "RoPE"
        ? mint
        : model.cfg.position === "None"
          ? stripe
          : cyan;
    box(x, y * 0.5, -0.07, 0.094, y, 0.13, steel);
    box(x + 0.03, y * 0.5, 0.008, 0.025, y, 0.022, c, true);
    dial(x, y, 0.01, r, 0.18, dark);
    ring(x, y, 0.105, r * 0.96, r * 0.095, steel);
    ring(x, y, 0.115, r * 0.932, 0.019, c, true);
    ring(x, y, 0.119, r * 0.825, 0.016, stripe, true);
    for (let j = 0; j < 24; j++) {
      const a = (j * turn) / 24;
      const rad = r * 0.777;
      box(
        x + rad * Math.cos(a),
        y + rad * Math.sin(a),
        0.123,
        r * (j % 6 ? 0.043 : 0.128),
        0.012,
        0.012,
        j % 6 ? stripe : cyan,
        true,
        a,
      );
    }
    const polar = model.cfg.position !== "Sinusoidal";
    if (polar) {
      const rotated = model.cfg.position === "RoPE";
      const phases = angles(4, i);
      phases.forEach((p, b) => {
        const phase = rotated ? p : 0;
        const color = rotated ? (b ? lilac : mint) : stripe;
        const arm = dialArm(r, b);
        ring(x, y, 0.133 + b * 0.04, arm, 0.016, stripe);
        if (phase !== 0)
          ring(x, y, 0.14 + b * 0.04, arm, 0.025, color, true, 0, phase % turn);
        const sx = arm * Math.cos(phase),
          sy = arm * Math.sin(phase);
        box(
          x + sx / 2,
          y + sy / 2,
          0.157 + b * 0.04,
          arm,
          0.021,
          0.018,
          color,
          true,
          phase,
        );
        ring(x + sx, y + sy, 0.173 + b * 0.04, 0.048, 0.047, color, true);
      });
    } else {
      model.offsets[i].forEach((value, j) => {
        const phase = (j * turn) / 16,
          extent = spoke(r, value);
        box(
          x + (Math.cos(phase) * extent) / 2,
          y + (Math.sin(phase) * extent) / 2,
          0.16,
          extent,
          0.032,
          0.02,
          value < 0 ? blush : mint,
          true,
          phase,
        );
      });
    }
    dial(x, y, 0.22, 0.037, 0.07, steel);
    const name = Array.from(token).slice(0, 14).join("");
    plaque(
      i + 1 + " / " + name,
      c,
      x,
      y - r - 0.123,
      0.129,
      pitch * 0.94,
      0.21,
    );
    const angleInfo =
      model.cfg.position === "RoPE"
        ? " · " + angles(4, i).join(" / ") + " rad"
        : " · " + model.cfg.position;
    hit(x, y - 0.109, pitch * 0.94, r * 2 + 0.25, {
      section: "Position",
      l: 0,
      token: i,
      head: 0,
      caption: token + angleInfo,
    });
  });
}

function normFace(model, layer, { box, hit }, plaque, i, index, where) {
  const { input: raw, stat: pre, site } = gateResult(model, layer, i, where);
  const limit = Math.max(1, ...raw.map(Math.abs), ...pre.output.map(Math.abs));
  const scale = 1.44 / limit;
  box(0, 1.88, -0.095, 6.9, 3.72, 0.25, dark);
  for (let j = 0; j < 9; j++)
    box(
      0,
      1.87 + 0.36 * (j - 4),
      0.04,
      6.57,
      0.01,
      0.012,
      j === 4 ? "#929aba" : "#26314d",
      true,
    );
  for (let j = 0; j < 16; j++) {
    const x = (j - 7.5) * 0.403;
    if (j === index) {
      box(x, 1.87, 0.061, 0.39, 3.07, 0.018, "#283148", true);
      box(x, 0.29, 0.129, 0.39, 0.045, 0.03, "#ffcc80", true);
    }
    for (const [which, val] of [raw[j], pre.output[j]].entries()) {
      const h = scale * val;
      const o = x + (which ? 0.077 : -0.077);
      const tone = which ? mint : lilac;
      box(
        o,
        1.87 + h / 2,
        0.112,
        0.127,
        Math.max(0.016, Math.abs(h)),
        0.127,
        steel,
      );
      box(
        o,
        1.87 + h / 2,
        0.185,
        0.092,
        Math.max(0.015, Math.abs(h)),
        0.013,
        new T.Color(tone).multiplyScalar(0.61),
        true,
      );
      box(o, 1.87 + h, 0.16, 0.14, 0.026, 0.135, tone, true);
    }
    hit(
      x,
      1.87,
      0.395,
      3.45,
      {
        section: "Normalization",
        l: layer,
        token: i,
        head: 0,
        key: { channel: j, site },
        caption:
          "Channel " +
          (j + 1) +
          " · " +
          raw[j].toFixed(3) +
          " → " +
          pre.output[j].toFixed(3),
      },
      0.16,
      0.127,
    );
  }
  for (const s of [-1, 1]) {
    box(s * 3.44, 1.87, 0, 0.12, 3.88, 0.41, steel);
    box(s * 3.44, 1.87, 0.211, 0.034, 3.84, 0.022, mint, true);
    box(0, 1.87 + s * 1.86, 0, 6.88, 0.117, 0.44, steel);
  }
  plaque("INPUT", lilac, -2.37, 0.159, 0.165, 1.46, 0.17);
  plaque(
    index < 0 ? "16 CHANNELS" : "CHANNEL " + (index + 1),
    "#ffd494",
    0,
    0.159,
    0.165,
    2.45,
    0.17,
  );
  plaque("OUTPUT", mint, 2.37, 0.159, 0.165, 1.46, 0.17);
  const layerNorm = model.cfg.norm === "LayerNorm";
  if (layerNorm)
    box(0, 1.87 + pre.mean * scale, 0.27, 6.4, 0.023, 0.03, "#ffbd60", true);
  plaque(["SELF", "MLP", "CROSS"][site], lilac, -2.47, 3.52, 0.17, 1.06, 0.23);
  plaque(model.cfg.norm, mint, -0.75, 3.52, 0.17, 1.76, 0.23);
  plaque(
    "T" +
      (i + 1) +
      " · " +
      (layerNorm ? "MEAN " + pre.mean.toFixed(3) : "RMS " + pre.rms.toFixed(3)),
    "#ffcc79",
    1.85,
    3.52,
    0.17,
    2.34,
    0.23,
  );
}

export function instruments(scene, lens, focus, selection, rise, finish, mask) {
  const materials = [
    anodized(true),
    new T.MeshBasicMaterial({ vertexColors: true }),
  ];
  let wheel = null,
    gauge = null;
  let link = { query: -1, h: 0, key: -1 };
  let atlas,
    object,
    zones = [],
    model,
    stage = 0,
    matrix = false,
    layer = 0,
    amount = 0,
    transition;
  let row = -1,
    index = -1,
    neuron = -1;
  function clear() {
    if (!object) return;
    wheel = gauge = null;
    scene.remove(object);
    lens.packets();
    object.traverse((child) => child.geometry?.dispose());
    object = null;
    zones = [];
  }
  function draw(t) {
    amount = t;
    if (object.userData.instrument === 4) {
      object.position.y = 0.62 + rise.getComponent(layer);
      object.scale.set(1, Math.max(0.0001, t), 1);
      object.visible = t > 0.012;
    } else object.scale.setScalar(Math.max(0.0001, t));
    focus.set(object.position.x, t, object.userData.instrument);
    lens.refresh();
  }
  function build() {
    clear();
    if (![1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14].includes(stage)) return;
    if ((stage === 11 || stage === 12) && !model.encoder) {
      stage = 0;
      transition = null;
      focus.set(0, 0, 0);
      return;
    }
    object = new T.Group();
    object.userData.instrument = stage;
    object.userData.narrow = innerWidth / innerHeight < 0.76;
    object.rotation.y = stage >= 4 ? 0 : -Math.PI / 2;
    if (stage === 14) {
      object.rotation.y = -Math.PI / 2;
      object.position.set(hubX(layer), hubY, 0);
    } else if (stage === 13) {
      object.rotation.y = -Math.PI / 2;
      object.position.set(wallX, elevation, 0);
      object.add(mask.build(model, true));
    } else if (stage >= 11) {
      object.position.set(-7.94 + 7 * layer, 8.35, stage === 11 ? -11 : -5.77);
      object.rotation.y = -Math.PI / 2;
    } else if (stage === 1) object.position.set(-13, lookupY, 0);
    else if (stage === 4) object.position.set(-7.97 + layer * 7, 3.74, 0);
    else if (stage === 6) object.position.set(-7.9 + 7 * layer, -3.45, 7.63);
    else if (stage === 9) object.position.set(2.65, -3.75, 7.45);
    else if (stage === 10) object.position.set(-3.5 + 7 * layer, -3.75, 7.45);
    else if (stage === 5) object.position.set(-8 + 7 * layer, -3.75, 7.45);
    else
      object.position.set(
        stage === 2 ? dialX : (stage === 7 ? -4.7 : -9.6) + layer * 7,
        stage === 7 ? chamberBase : stage === 2 ? dialY : gateBase,
        0,
      );
    const tool = hardware(finish);
    atlas ??= lettering(512);
    atlas.begin();
    if (stage === 14)
      wheel = scoreDeck(model, layer, tool, atlas.plaque, selection);
    else if (stage === 13) outputDeck(model, tool, atlas.plaque);
    else if (stage >= 11)
      bridge(
        model,
        layer,
        tool,
        atlas.plaque,
        link.query,
        link.h,
        link.key,
        stage === 12,
      );
    else if (stage === 4)
      attentionDeck(model, layer, tool, atlas.plaque, selection, matrix);
    else if (stage === 2) positionFace(model, tool, atlas.plaque);
    else {
      const assemble = {
        1: lookup,
        3: normFace,
        5: vault,
        6: residual,
        7: chamber,
        9: trainingBay,
        10: precisionDeck,
      }[stage];
      const selectedRow = model.tokens[row] ? row : model.tokens.length - 1;
      if (stage === 3) gauge = raisedGate(model, layer, selectedRow, neuron);
      assemble(model, layer, tool, atlas.plaque, selectedRow, index, neuron);
    }
    tool.finish(object, materials);
    if (tool.packets.length) lens.packets(tool.packets, object);
    object.add(atlas.finish(matrix));
    scene.add(object);
    zones = tool.zones;
    draw(amount);
  }
  function set(next, bank = 0, instant = false, focusMask = false) {
    if (![1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14].includes(next)) next = 0;
    const narrow = innerWidth / innerHeight < 0.76;
    const change =
      stage !== next ||
      layer !== bank ||
      ((next === 4 || next >= 11) && object?.userData.narrow !== narrow);
    if (!next && !object) return;
    const refit = next === 4 && matrix !== focusMask;
    matrix = focusMask;
    stage = next;
    if (next) layer = bank;
    if (next && change) {
      amount = 0;
      build();
    } else if (refit) build();
    const end = next ? 1 : 0;
    if (instant || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      transition = null;
      draw(end);
      if (!next) clear();
    } else transition = { from: amount, to: end, start: performance.now() };
  }
  function animate(time) {
    if (!transition) return false;
    const changing = transition.from !== transition.to;
    const t = T.MathUtils.smoothstep(
      time - transition.start,
      0,
      object.userData.instrument === 4 ? 1100 : 860,
    );
    draw(T.MathUtils.lerp(transition.from, transition.to, t));
    if (t >= 1) {
      transition = null;
      if (!stage) clear();
    }
    return changing;
  }
  function pick(ray) {
    if (!stage || !object || amount < 0.25) return;
    object.updateMatrixWorld();
    const local = ray.clone().applyMatrix4(object.matrixWorld.clone().invert());
    const sample = v();
    let best = null,
      dist = Infinity;
    for (const zone of zones) {
      if (zone.resolve) {
        const hit = zone.resolve(local);
        if (!hit) return;
        const box = new T.Box3(v(-3.645, -3.645, -0.47), v(3.645, 3.645, 0.67));
        return {
          ...hit,
          dial: true,
          box: box.applyMatrix4(object.matrixWorld),
        };
      }
      const t = zone.cell
        ? intersectCell(zone.cell, local)
        : local.intersectBox(zone.box, sample)
          ? sample.distanceTo(local.origin)
          : Infinity;
      if (t < dist) {
        best =
          stage === 2
            ? {
                ...zone.data,
                dial: true,
                box: zone.box.clone().applyMatrix4(object.matrixWorld),
              }
            : zone.data;
        dist = t;
      }
    }
    return best;
  }
  return {
    set,
    animate,
    pick,
    // Physical extent at the end of the lift, independent of the current
    // scale. The instrument meshes and lettering use the same local axes.
    subject() {
      if (!stage || !object) return;
      const points = [];
      for (const { geometry } of object.children) {
        if (!geometry?.attributes.position.count) continue;
        if (!geometry.boundingBox) geometry.computeBoundingBox();
        const { min, max } = geometry.boundingBox;
        for (const x of [min.x, max.x])
          for (const y of [min.y, max.y])
            for (const z of [min.z, max.z])
              points.push(
                v(x, y, z)
                  .applyQuaternion(object.quaternion)
                  .add(object.position),
              );
      }
      return points;
    },
    delay(ms) {
      if (transition) transition.start += ms;
    },
    source(query, h, key) {
      if (query === link.query && h === link.h && key === link.key) return;
      link = { query, h, key };
      if (stage >= 11) build();
    },
    previewScore(phase) {
      if (wheel) wheel.preview = phase;
    },
    raisedGate: () => (stage === 3 ? gauge : null),
    score: () => (stage === 14 ? wheel : null),
    edge() {
      if (stage === 4 || stage === 14) build();
    },
    channel(nextRow = -1, nextIndex = -1, nextNeuron = -1) {
      if (row === nextRow && index === nextIndex && neuron === nextNeuron)
        return;
      neuron = nextNeuron;
      row = nextRow;
      index = nextIndex;
      if (stage === 1 || (stage >= 3 && stage !== 4 && stage < 11)) build();
    },
    load(next) {
      model = next;
      if (stage) build();
    },
  };
}
