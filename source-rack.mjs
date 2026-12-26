import { sockets } from "./cartridge.mjs";
export const sourceWidth = (n) => Math.min(0.713, 4.05 / n);
export const sourceLane = (i, n) =>
  -11 + (i - (n - 1) / 2) * Math.min(0.86, 5 / n);
export const axis = 2.399;
export function sourceRack({ encoder, tokens }) {
  const n = encoder.tokens.length;
  const rack = sockets(encoder, (i) => sourceLane(i, n), axis, sourceWidth(n));
  rack.forEach(({ cells }, query) => {
    for (const cell of cells) {
      cell.caption = "Source " + (query + 1) + " · " + cell.caption;
      cell.section = "Source input";
      cell.key = { query, channel: cell.d };
      cell.token = tokens.length - 1;
    }
  });
  return rack;
}
