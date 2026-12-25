// Three installs disposal callbacks tied to a particular WebGL context.
// Run them while that context is still lost. Otherwise the next resize,
// model rebuild or release of the preview would try to delete objects
// from the old context through the newly restored one.
//
// dispose() releases GPU handles. The scene, typed arrays, text canvases,
// camera transforms and model remain in memory for the next upload.
export function releaseGraphics(roots, targets) {
  const resources = new Set();
  const textures = new Set();
  const attachments = new Set();
  for (const target of targets) {
    for (const texture of target.textures) attachments.add(texture);
    attachments.add(target.depthTexture);
  }
  for (const root of roots) {
    root.traverse((object) => {
      if (object.isInstancedMesh) resources.add(object);
      if (object.geometry) resources.add(object.geometry);
      if (!object.material) return;
      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];
      for (const material of materials) {
        if (resources.has(material)) continue;
        resources.add(material);
        for (const value of Object.values(material))
          if (value?.isTexture) textures.add(value);
        for (const slot of Object.values(material.uniforms ?? {}))
          if (slot.value?.isTexture) textures.add(slot.value);
      }
    });
  }
  for (const obj of resources) obj.dispose();
  for (const map of textures) if (!attachments.has(map)) map.dispose();
  for (const target of targets) target.dispose();
}
