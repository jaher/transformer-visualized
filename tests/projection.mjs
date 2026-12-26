import assert from "node:assert/strict";
import * as T from "three";
import { decode } from "../decoder.mjs";
import {
  signedTiles,
  projectionGrid,
  projectionColumn,
  cellY,
  columnZ,
  wallX,
} from "../projection.mjs";
let n = 0,
  rays = 0,
  columns = 0;
const close = (a, b) => assert(Math.abs(a - b) < 1e-11, [a, b]);
for (const checkpoint of ["Initial", "Trained"])
  for (const temperature of [0.05, 0.42, 1, 1.8])
    for (const architecture of ["Decoder", "Encoder–decoder"])
      for (const attention of ["MHA", "GQA", "MQA", "MLA"]) {
        const model = decode("The future of intelligence is", {
          checkpoint,
          temperature,
          architecture,
          attention,
        });
        const grid = projectionGrid(model);
        const tiles = signedTiles(model);
        const peak = Math.max(...tiles.map((t) => Math.abs(t.value)));
        assert.equal(tiles.length, 304);

        const count = model.ranking.length;
        for (let i = 0; i < count; i++) {
          const col = projectionColumn(model, i);
          const index = model.vocab.indexOf(col.item.token);
          close(
            col.products.reduce((a, b) => a + b, 0),
            model.logits[index],
          );
          close(col.numerator / col.total, col.item.p);
          assert(col.shifted <= 1e-10 && col.total >= 1 && col.total <= count);
          const z = columnZ(i, count);
          for (const [d, value] of col.products.entries()) {
            const target = new T.Vector3(wallX, cellY(d), z);
            for (const s of [-1, 1]) {
              const origin = target
                .clone()
                .add(new T.Vector3(0.72 * s, 0.17, 0.09));
              const ray = new T.Ray(
                origin,
                target.clone().sub(origin).normalize(),
              );
              const point = ray.intersectBox(grid.box, new T.Vector3());
              const hit = grid.resolve(point);
              assert(hit.box.containsPoint(target));
              assert.deepEqual(hit.key, { rank: i, channel: d });
              assert.equal(hit.rank, i);
              assert(hit.caption.includes(value.toFixed(5)));
              rays++;
            }
            const t = tiles[i * 16 + d];
            close(t.y, cellY(d));
            close(t.z, z);
            close(t.value, value);
            close(t.fraction, Math.abs(value) / peak);
            close(t.threshold, Math.cos(Math.PI * t.fraction));
            close(value, model.final.output[d] * model.unembedding[index][d]);
            n++;
          }
          columns++;
        }
        assert.equal(grid.resolve(new T.Vector3(wallX, 0, 0)), null);
        assert.equal(grid.resolve(new T.Vector3(wallX, 3, 0)), null);
      }
console.log(
  columns +
    " logits, " +
    n +
    " products, " +
    rays +
    " two-sided ray hits and stable softmax matched",
);
