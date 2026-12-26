export function tower(i, ranking, scale = "Root") {
  const fraction = ranking[i].p / ranking[0].p;
  const row = Math.floor(i / 5);
  return {
    x: 12.55 + 1.036 * row,
    z: [0, 1.36, -1.36, 2.72, -2.72][i % 5],
    height: 7.1 * (scale === "Linear" ? fraction : Math.sqrt(fraction)),
  };
}
export function skylineCamera(width, height) {
  const fold = width / height < 0.76;
  const dist = fold ? Math.max(1.47, 530 / width) : Math.max(1, 770 / height);
  return {
    target: [13.74, fold ? 0.09 : 0.51, 0],
    offset: [16.42, 8.46, 8.75].map((n) => n * dist),
  };
}

export const podium = -2.37;
export function fan({ x, z }, port, t, out) {
  return out.set(
    12.025 + (x - 12.025) * t,
    -2.47 + 0.33 * Math.sin(Math.PI * t),
    port + (z - port) * t,
  );
}
