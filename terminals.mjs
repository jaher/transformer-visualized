import { Box3, Sphere, Vector3 } from "three";

export const ringSpacing = 0.247;
export const terminalRadius = 0.087;

// Every globe carries the four components of this token's own query.
// Keep exact values for inspection. Only the lit fraction is compressed.
export function lumens(v) {
  return (v < 0 ? -1 : 1) * (0.09 + 0.91 * Math.abs(Math.tanh(v)));
}

export function terminal(x, z, l, head, token, q) {
  const sphere = new Sphere(new Vector3(x, 0.62, z), terminalRadius);
  const at = new Vector3();
  const zone = {
    section: "Attention",
    caption: "",
    box: sphere.getBoundingBox(new Box3()),
    l,
    head,
    token,
    contact(ray) {
      if (sphere.containsPoint(ray.origin) || !ray.intersectSphere(sphere, at))
        return Infinity;
      return at.distanceTo(ray.origin);
    },
    resolve() {
      const h = (at.y - sphere.center.y) / sphere.radius;
      const band = Math.min(3, Math.max(0, Math.floor(2 - h / ringSpacing)));
      return {
        ...zone,
        key: { band },
        caption:
          "H" +
          (head + 1) +
          " · Q" +
          (token + 1) +
          " · C" +
          (band + 1) +
          " · " +
          q[band].toFixed(5),
      };
    },
  };
  return zone;
}
