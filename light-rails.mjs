// BoxGeometry starts with the eight corners of the opposing X faces.
// A strip emits the same color on every face. Reuse the eight positions
// and supply all six faces in the order expected by the visibility pass.
// The order within each pair also preserves the original triangle diagonal.
export const railFaces = [
  0, 2, 1, 2, 3, 1, 4, 6, 5, 6, 7, 5,
  4, 5, 1, 5, 0, 1, 7, 6, 2, 6, 3, 2,
  5, 7, 0, 7, 2, 0, 1, 3, 4, 3, 6, 4,
];
