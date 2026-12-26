import { V } from "./engine.js";
import { Spherical } from "three";
// Local translation and orbit share one update, so input speed is frame independent.
export function navigation(world, actions) {
  const pressed = new Set();
  let previous = 0,
    buttons = [],
    lastYaw = 0;
  const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
  const typing = (e) => e.target.matches("input,select,textarea");
  // A tour or playback tensor can be navigated without a pointer.
  function tensorMove(x, y) {
    const select = panel.querySelector("#packetLane");
    if (!select || panel.hidden) return false;
    if (y && select.options.length > 1) {
      select.selectedIndex = clamp(
        select.selectedIndex + y,
        0,
        select.options.length - 1,
      );
      select.dispatchEvent(new Event("change"));
    }
    const cells = [...panel.querySelectorAll("#flowCells button")];
    const active = cells.findIndex(
      (b) => b.getAttribute("aria-pressed") === "true",
    );
    const next = cells[clamp(active + x, 0, cells.length - 1)];
    if (next) {
      if (x) next.click();
      next.focus({ preventScroll: true });
      const r = next.getBoundingClientRect();
      if (
        r.top < panel.querySelector(".row").getBoundingClientRect().bottom ||
        r.bottom > panel.getBoundingClientRect().bottom
      )
        next.scrollIntoView({ block: "center", behavior: "instant" });
    }
    return true;
  }
  addEventListener("keydown", (e) => {
    if (
      e.target.closest("dialog") ||
      typing(e) ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey
    )
      return;
    if (e.defaultPrevented) return;
    const k = e.key.toLowerCase();
    if (k === "m" && !e.repeat) {
      e.preventDefault();
      actions.map();
      return;
    }
    if (actions.board()?.key(e.key)) {
      e.preventDefault();
      return;
    }
    if (
      k.startsWith("arrow") &&
      e.target.closest("#signal") &&
      tensorMove(
        Number(k === "arrowright") - Number(k === "arrowleft"),
        Number(k === "arrowdown") - Number(k === "arrowup"),
      )
    ) {
      e.preventDefault();
      return;
    }
    if (k.startsWith("arrow") || "wasdqe".split("").includes(k)) {
      e.preventDefault();
      pressed.add(k);
    }
    if (e.repeat) return;
    if (k === "home") actions.home();
    if (k === "i") actions.inspect();
    if (k === "t") actions.tour();
    if (k === "[" || k === "]") actions.step(k === "[" ? -1 : 1);
  });
  addEventListener("keyup", (e) => pressed.delete(e.key.toLowerCase()));
  addEventListener("blur", () => pressed.clear());
  const map = document.querySelector("#mini");
  const panel = document.querySelector("aside");
  const cursor = document.querySelector("#cursor");
  map.onclick = (e) => {
    if (!e.detail) return actions.map();
    const r = map.querySelector("svg").getBoundingClientRect();
    const x = clamp((e.clientX - r.left) / r.width, 0, 1);
    const y = clamp((e.clientY - r.top) / r.height, 0, 1);
    const pair = map.classList.contains("pair");
    const lane = pair
      ? y < 0.37
        ? "encoder"
        : y < 0.6
          ? "cross"
          : null
      : null;
    actions.jump(x * 32 - 16, (pair ? y * 2 - 1 : y) * 10 - 5, lane);
  };
  const { camera, controls } = world;
  const angle = new Spherical();
  const share = document.getElementById("snapshot");
  function tick(time) {
    if (share.open) {
      pressed.clear();
      const held =
        navigator
          .getGamepads?.()
          ?.find(Boolean)
          ?.buttons.map((b) => b.pressed) ?? [];
      if (held[1] && !buttons[1]) share.close();
      if (held[0] && !buttons[0]) document.activeElement?.click();
      const x =
        Number(held[13] && !buttons[13]) - Number(held[12] && !buttons[12]);
      if (x) {
        const list = [...share.querySelectorAll("button,input:not(:disabled)")];
        list[
          (list.indexOf(document.activeElement) + list.length + x) % list.length
        ]?.focus();
      }
      buttons = held;
      previous = time;
      return;
    }
    const dt = Math.min(0.05, (time - previous) / 1000);
    previous = time;
    const pad = navigator.getGamepads?.()?.find(Boolean);
    const axis = (i) => (Math.abs(pad?.axes[i]) > 0.18 ? pad.axes[i] : 0);
    const key = (k) => Number(pressed.has(k));
    const x = key("d") - key("a") + axis(0),
      z = key("w") - key("s") - axis(1),
      y =
        key("e") -
        key("q") +
        (pad?.buttons[7]?.value || 0) -
        (pad?.buttons[6]?.value || 0);
    const yaw = key("arrowright") - key("arrowleft") + axis(2);
    const pitch = key("arrowdown") - key("arrowup") + axis(3);
    if (pad) {
      const held = pad.buttons.map((x) => x.pressed);
      const once = (i) => held[i] && !buttons[i];
      if (once(8)) actions.focus();
      else if (once(2)) actions.map();
      else if (once(9)) actions.home();
      else if (actions.board()) actions.board().pad(once);
      else if (!panel.hidden && panel.querySelector("#matches")) {
        // Browsing every station from a controller does not require a
        // virtual keyboard. A activates the focused search result.
        if (once(1)) actions.close();
        if (once(12) || once(13) || once(0)) {
          const results = Array.from(panel.querySelectorAll(".result"));
          const cursor = results.indexOf(document.activeElement);
          const next = once(0)
            ? Math.max(cursor, 0)
            : cursor < 0
              ? 0
              : clamp(cursor + (once(12) ? -1 : 1), 0, results.length - 1);
          if (once(0)) results[next]?.click();
          else results[next]?.focus();
        }
      } else {
        if (panel.hidden) {
          const dx = Number(once(15)) - Number(once(14));
          const dy = Number(once(12)) - Number(once(13));
          if (dx || dy || once(11)) actions.tile(dx, dy, once(11));
        }
        if (!panel.hidden) {
          if (panel.querySelector("#packetLane")) {
            const x = Number(once(15)) - Number(once(14));
            const y = Number(once(13)) - Number(once(12));
            if (x || y) tensorMove(x, y);
          } else
            panel.scrollTop +=
              ((held[13] ? 1 : 0) - (held[12] ? 1 : 0)) * dt * 415;
          if (panel.querySelector(".neighbors") && (once(14) || once(15)))
            actions.step(once(14) ? -1 : 1);
        }
        if (once(0)) {
          const record = panel.hidden
            ? null
            : panel.querySelector("#source-record");
          if (record) {
            record.open = !record.open;
            if (record.open) record.scrollIntoView({ block: "center" });
          } else if (!panel.hidden && panel.querySelector("#resumeSignal"))
            panel.querySelector("#resumeSignal").click();
          else actions.inspect();
        }
        if (once(1)) actions.close();
        if (once(3)) actions.tour();
        if (once(4) || once(5)) actions.step(once(4) ? -1 : 1);
      }
      buttons = held;
    } else buttons = [];
    if (x || z || y || yaw || pitch) {
      world.interrupt();
      const move = V(x, y, -z)
        .applyQuaternion(camera.quaternion)
        .multiplyScalar(dt * 7);
      controls.target.add(move);
      camera.position.add(move);
      if (yaw || pitch) {
        angle.setFromVector3(camera.position.clone().sub(controls.target));
        angle.theta -= yaw * dt * 1.55;
        angle.phi = clamp(
          angle.phi + pitch * dt * 1.55,
          0.025,
          Math.PI - 0.025,
        );
        camera.position.setFromSpherical(angle).add(controls.target);
      }
      controls.update();
    }
    const moved = !!(x || z || y || yaw || pitch);
    if (document.body.classList.contains("riding") || !panel.hidden)
      return moved;
    const t = controls.target;
    lastYaw =
      (Math.atan2(camera.position.x - t.x, camera.position.z - t.z) * 180) /
      Math.PI;
    const transform =
      "translate(" +
      clamp(80 + t.x * 5, 3, 157) +
      " " +
      clamp(
        map.classList.contains("pair") ? 37.5 + t.z * (25 / 11) : 25 + t.z * 5,
        3,
        47,
      ) +
      ") rotate(" +
      -lastYaw +
      ")";
    if (cursor.getAttribute("transform") !== transform)
      cursor.setAttribute("transform", transform);
    return moved;
  }
  return tick;
}
