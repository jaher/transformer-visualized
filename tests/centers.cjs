// Project the center of the selected face independently of renderer state.
const { PerspectiveCamera, Vector3 } = require("three");
const { readFileSync } = require("node:fs");
module.exports = async function centers(width, height) {
  const { files, stations } = await import("../stations.mjs");
  const { stationCamera } = await import("../station-camera.mjs");
  const catalog = Object.fromEntries(
    Object.entries(files).map(([k, v]) => [
      k,
      JSON.parse(readFileSync("data/" + v + ".json")),
    ]),
  );
  const camera = new PerspectiveCamera(42, width / height, 0.09, 180);
  return Object.fromEntries(
    stations(catalog).map((entry) => {
      const pose = stationCamera(entry, width, height);
      const point = new Vector3(...entry.point);
      point.z += entry.side * 0.19;
      camera.position.set(...pose.target).add(new Vector3(...pose.offset));
      camera.lookAt(...pose.target);
      camera.updateMatrixWorld();
      point.project(camera);
      return [
        "#node/" + entry.id,
        {
          clientX: (0.5 + point.x * 0.5) * width,
          clientY: (0.5 - point.y * 0.5) * height,
        },
      ];
    }),
  );
};
