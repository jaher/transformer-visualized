// Leave room for the prompt bar on short displays. Portrait screens
// look along the sequence, landscape screens look across its blocks.
export function overview(width, height) {
  const aspect = width / height;
  const narrow = aspect < 0.9;
  const distance = narrow
    ? Math.max(1, 0.51 / aspect, 0.52 + 364 / height)
    : Math.max(0.84, 1.46 / aspect, 0.56 + 295 / height);
  return {
    target: [-1.6, 0.02, 0],
    offset: (narrow ? [-39.5, 24.14, 3.06] : [-16.35, 14.1, 30.29]).map(
      (v) => distance * v,
    ),
  };
}
