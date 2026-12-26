import {
  MathUtils,
  Matrix4,
  PerspectiveCamera,
  Vector2,
  Vector3,
  WebGLRenderTarget,
} from "three";

// Reflect the eye and axes about y = height. A camera must stay
// right-handed, so the mirror image is upside down. Flip the vertical
// lens shift too, including when a reader is docked to one edge.
export function reflectedView(camera, height, mirror) {
  mirror.position.copy(camera.position);
  mirror.position.y = height * 2 - camera.position.y;
  mirror.quaternion.copy(camera.quaternion);
  mirror.quaternion.x *= -1;
  mirror.quaternion.z *= -1;
  mirror.projectionMatrix.copy(camera.projectionMatrix);
  mirror.projectionMatrix.elements[9] *= -1;
  mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
  mirror.updateMatrixWorld();
  return mirror;
}

export function reflection(scene, base) {
  const target = new WebGLRenderTarget(1, 1);
  const mirror = new PerspectiveCamera();
  const uniforms = {
    horizon: { value: scene.background },
    groundY: { value: base.position.y },
  };
  const projection = new Matrix4();
  const eye = new Vector3();
  const pixel = new Vector2();
  Object.assign(uniforms, {
    reflected: { value: null },
    mirrorView: { value: projection },
    mirrorEye: { value: eye },
    mirrorPixel: { value: pixel },
    strength: { value: 0 },
  });
  let valid = false;
  function reset() {
    valid = false;
    uniforms.reflected.value = null;
  }
  function render(renderer, camera, clip, w, h, amount, fast, software) {
    const ground = base.position.y;
    uniforms.strength.value = 0;
    const strength =
      amount * MathUtils.smoothstep(camera.position.y - ground, 0.12, 1.5);
    if (strength <= 0.0001) return;
    // Keep the last reflection attached to world coordinates during
    // performance previews. Fade it per ray as the viewing angle changes.
    if (!fast) {
      reflectedView(camera, ground, mirror);
      target.setSize(Math.ceil(w / 5), Math.ceil(h / 8));
      clip(target.height, true, mirror);
      base.visible = false;
      try {
        renderer.setRenderTarget(target);
        renderer.render(scene, mirror);
      } finally {
        base.visible = true;
      }
      // On a CPU rasterizer submit the reflected scene before recording the
      // main one. Keep the same submission order on subsequent redraws.
      if (software) renderer.getContext().flush();
      valid = true;
      projection.multiplyMatrices(
        mirror.projectionMatrix,
        mirror.matrixWorldInverse,
      );
      eye.copy(camera.position);
      pixel.set(1 / w, 1 / h);
      uniforms.reflected.value = target.texture;
    }
    if (valid) uniforms.strength.value = strength;
  }
  return { uniforms, reset, render, target };
}
