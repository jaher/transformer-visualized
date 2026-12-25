# WebGL measurements

Run `node tests/profile.cjs http://localhost:8080/ label` after starting the static server. The test saves native-scale screenshots in /tmp/proof and counts WebGL draws and submitted triangles per frame. It estimates base-level 2D texture allocations, including depth, excluding the browser framebuffer, driver overhead and geometry buffers. The zoom test sends wheel input every 32 ms. The moving results average all frames during that interaction. The separate overview measurement starts after 3 seconds of warmup.

These measurements used headless Chromium with SwiftShader at device pixel ratio 1. They do not measure a physical foldable or a desktop GPU.

| Revision | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| 2eff4ab | 1360 × 850 | 11.2 | 10 | 71076 | 0 |
| 2eff4ab | Desktop zoom | 11.3 | 10 | 71076 | 0 |
| 2eff4ab | 344 × 790 | 12.1 | 10 | 71076 | 0 |
| 2eff4ab | Fold zoom | 12.2 | 10 | 71076 | 0 |
| Optics | 1360 × 850 | 59.9 | 2 | 2 | 24.53 |
| Optics | Desktop zoom | 44.2 | 12.9 | 36753 | 4.49 |
| Optics | 344 × 790 | 59.9 | 2 | 2 | 6.10 |
| Optics | Fold zoom | 59.8 | 10.8 | 29691 | 1.06 |

Stationary views reuse the lit scene and its depth texture. The two draws composite that buffer and animate a depth-tested point cloud. The scene is rendered again on camera, selection, model or size changes. The software path merges small meshes and previews at reduced resolution while moving. Long prompts generate more arcs. Dense close-ups, cold shader compilation and continuous movement can fall below the 60 FPS target.

The navigation build adds a 1024² RGBA lettering atlas. Its base level uses 4 MiB, with about 1.33 MiB more in mipmaps outside the estimates.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| 1360 × 850 | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 45.1 | 13.7 | 36648 | 8.49 |
| 344 × 790 | 60.0 | 2 | 2 | 10.10 |
| Fold zoom | 59.6 | 11.9 | 31036 | 5.06 |

With the paged vault and separate query and KV projections, using the default five-token prompt and FP32 storage, the same test measured the following.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| 1360 × 850 | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 47.2 | 13.1 | 33988 | 8.49 |
| 344 × 790 | 59.9 | 2 | 2 | 10.10 |
| Fold zoom | 58.1 | 13.1 | 33956 | 5.06 |

Shared station shelves and two-sided strips reduce the number of faces submitted while navigating.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| 1360 × 850 | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 58.7 | 14.1 | 24738 | 8.49 |
| 344 × 790 | 59.9 | 2 | 2 | 10.10 |
| Fold zoom | 58.9 | 12.7 | 21853 | 5.06 |

With the optional encoder enabled, the default source has three tokens and the default decoder has five. Both banks use the same lens and lettering textures.

| Architecture and view | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Decoder 1360 × 850 | 60.2 | 2 | 2 | 28.53 |
| Decoder desktop zoom | 58.3 | 13.8 | 23997 | 8.49 |
| Decoder 344 × 790 | 60.0 | 2 | 2 | 10.10 |
| Decoder fold zoom | 60.0 | 12.8 | 22070 | 5.06 |
| Both 1360 × 850 | 60.1 | 2 | 2 | 28.53 |
| Both desktop zoom | 58.7 | 13.4 | 28178 | 8.49 |
| Both 344 × 790 | 59.9 | 2 | 2 | 10.10 |
| Both fold zoom | 60.0 | 13.3 | 28070 | 5.06 |

## Tracking shot and playback controls

Set `RIDE=1` to include a 3.1 s measurement starting 4.2 s into Fly through. It follows the first attention and feed-forward chambers. Auto mode now shades solid surfaces per vertex on CPU rasterizers and fades large glow sprites close to the lens. The desktop interior measured 47.6 FPS with the earlier fragment lighting, 15 draws, 26484 triangles and 8.49 MiB of textures. At the same point the fold viewport measured 60.0 FPS, 15 draws, 26484 triangles and 5.06 MiB. Full-quality Cinematic mode keeps the post-processing pipeline during movement, even on slower systems.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 59.3 | 11 | 18424 | 8.49 |
| Desktop inside | 59.2 | 15 | 26484 | 8.49 |
| Fold overview | 59.9 | 2 | 2 | 10.1 |
| Fold zoom | 59.3 | 9.9 | 16121 | 5.06 |
| Fold inside | 58.3 | 15 | 26484 | 5.06 |

## Continuous attention ribbons and head selection

Ribbons now share adjacent vertices and the mask reads all four heads in one separate draw. The extra curvature samples increase the triangle count. Lighting and picking follow the raised head positions. This run used the same default prompt, camera and Auto setting as the previous table.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.2 | 2 | 2 | 28.53 |
| Desktop zoom | 58.7 | 11.5 | 21155 | 8.49 |
| Desktop inside | 55.3 | 16 | 31302 | 8.49 |
| Fold overview | 60 | 2 | 2 | 10.1 |
| Fold zoom | 58.6 | 10.8 | 19779 | 5.06 |
| Fold inside | 60 | 16 | 31302 | 5.06 |
