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

## Projection wall, skyline and visibility

The unembedding wall and skyscrapers initially took the interior to 33594 triangles in 16 draws. The desktop measured 54.7 FPS and the fold 59.9 FPS. The software path now tests boxes and parametric curves against the camera frustum and uploads a compact visible index list. Faces within 0.085 scene units of edge-on are retained to avoid winding differences after rasterization. A controlled comparison at 1360 × 850 with fixed particle times and the same star seed produced identical canvas pixels across all 11 districts and 16 flight frames.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.1 | 2 | 2 | 28.53 |
| Desktop zoom | 59.9 | 11.6 | 17230 | 8.49 |
| Desktop inside | 38.2 | 16 | 20095 | 8.49 |
| Fold overview | 59.9 | 2 | 2 | 10.1 |
| Fold zoom | 59.9 | 10.7 | 15480 | 5.06 |
| Fold inside | 59.9 | 16 | 17198 | 5.06 |

The 38.2 FPS interior reading was low enough to warrant repeating the full ride. The three consecutive desktop runs below include both the descent and exit as well as the narrow passage. These use the browser animation clock and include missed frames. Each approach had one interval above 50 ms. In this run the first frame callback occurred 139 ms after navigation and the next at 1150 ms with a cold WebGL pipeline. Warm motion and startup have different costs.

| Run | Approach FPS | Interior FPS | Exit FPS | Full ride FPS | Frame p95 ms | Maximum ms |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 55.7 | 56.7 | 59.0 | 57.8 | 16.8 | 66.6 |
| 2 | 56.4 | 57.1 | 60.0 | 58.5 | 16.8 | 66.7 |
| 3 | 56.4 | 57.7 | 60.0 | 58.7 | 16.8 | 66.7 |

Run `FULL=1 TRIALS=3 node tests/timing.cjs` for a repeat. Optional flags include `LONG=1` for 16 tokens, `FOLD=1` for 344 × 790, `DPR=3` for a high density screen and `MODE=Performance` to override automatic quality.

## Dense prompts and cold loading

The live FPS counter now begins after the first presented frame. Current desktop startup under SwiftShader is about 1.05 s to the next animation frame. The initial scene shares a lighting shader across the machine and station markers. An unchanged prompt or model keeps its geometry when Run starts.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.2 | 2 | 2 | 28.53 |
| Desktop zoom | 58.3 | 11.4 | 16737 | 8.49 |
| Desktop inside | 57 | 16 | 20019 | 8.49 |
| Fold overview | 59.9 | 2 | 2 | 10.1 |
| Fold zoom | 58.3 | 11.5 | 17014 | 5.06 |
| Fold inside | 59.9 | 16 | 17332 | 5.06 |

The 16-token test averaged 42.2 FPS across the approach and interior before the change. Drawing the latest query by default raised this to 52.6. Capping the moving software preview at 304000 pixels at 16 tokens raised the two subsequent tests to 55.8 and 56.5. The cap is 420000 pixels at eight tokens or fewer and scales down linearly between eight and sixteen. The explicit Cinematic mode overrides this preview. Stationary rendering retains supersampling. Selecting All queries renders every connection and can slow the view down again.

A 344 × 790 viewport emulating DPR 3 measured 59.6 FPS across a full ride with no intervals over 50 ms on the five-token prompt. The canvas caps DPR at 1.65.

## Position dials and normalization gates

The two instruments open only at their stations. Their illuminated parts share a batch and the steel assemblies share another. The text atlas adds 1 MiB of base texture storage on first use, outside the standard route below. Opening an inspector offsets the camera projection to leave the selected object visible, preserving the orientation and distance to the target. Automated picking checks include all 256 markers.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 57.6 | 12.2 | 18183 | 8.49 |
| Desktop inside | 55 | 16 | 19898 | 8.49 |
| Fold overview | 60 | 2 | 2 | 10.1 |
| Fold zoom | 58.4 | 10.9 | 15908 | 5.06 |
| Fold inside | 60 | 16 | 17332 | 5.06 |

## Feed-forward chamber

Selecting a feed-forward block adds three meshes and one point cloud. Only the animated points draw over the cached scene when the camera is stationary. The chamber shares the 1 MiB lettering atlas with the gates. The ordinary flight numbers below exclude the opened chamber. The two-column arrangement can hide short towers behind taller neighbors. The inspector selectors reach every scalar regardless of the viewing angle.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 58.7 | 12 | 17883 | 8.49 |
| Desktop inside | 55.4 | 16 | 19985 | 8.49 |
| Fold overview | 60 | 2 | 2 | 10.1 |
| Fold zoom | 58.6 | 10.8 | 15683 | 5.06 |
| Fold inside | 60 | 16 | 17361 | 5.06 |

## KV drawers

The vault uses the same three batches and separate animated point cloud as the feed-forward chamber. The shared label texture now occupies 2 MiB at its base level after opening any of these instruments. Short token names are easier to read than long ones at the 16-token limit. The drawer tooltip and inspector retain the full token.

The previous chamber release 599d89a passed the complete public browser suite. The seven checked Pages files matched the commit byte for byte, including the 624329-byte script. The green [Pages run](https://github.com/jaher/transformer-visualized/actions/runs/51827970962) listed aa1eedb as its head, so the deployed bytes and the run metadata gave different revision identifiers.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 28.53 |
| Desktop zoom | 58 | 12 | 17804 | 8.49 |
| Desktop inside | 54.4 | 16 | 20185 | 8.49 |
| Fold overview | 60 | 2 | 2 | 10.1 |
| Fold zoom | 58.7 | 11 | 16095 | 5.06 |
| Fold inside | 60 | 16 | 17333 | 5.06 |

## Bit-level KV precision

The precision dial and comparison bars share the existing instrument batches and atlas. Retaining pre-storage values for the inspector uses CPU memory, separate from the actual typed KV records. Math tests compare full and incremental evaluation on a five-token prompt across 48 combinations of KV grouping, precision and position method. Small rounding differences are easiest to read from the digits. At FP32 the two bars normally look identical.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 58 | 10.8 | 15718 | 8.49 |
| Desktop inside | 55.6 | 16 | 20047 | 8.49 |
| Fold overview | 60.3 | 2 | 2 | 10.1 |
| Fold zoom | 58.5 | 10.5 | 15270 | 5.06 |
| Fold inside | 60 | 16 | 17333 | 5.06 |

## Supervised output step

The candidate gradient and new 19 × 16 matrix are computed once per model or training change. They do not run in the animation loop. The training view adds three batches and its own stream of particles. A single example can raise one word’s score dramatically without improving the model’s language ability. Reset returns to the original weights.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 58 | 11.2 | 16413 | 8.49 |
| Desktop inside | 54.3 | 16 | 19927 | 8.49 |
| Fold overview | 59.9 | 2 | 2 | 10.1 |
| Fold zoom | 58.7 | 10.7 | 15545 | 5.06 |
| Fold inside | 59.9 | 16 | 17330 | 5.06 |

## Residual channel tracing

The 16 paths use the instrument’s existing batches. A point shader moves the pulse between segments, reusing the stationary color and depth buffers. Segment heights in between operations are interpolated for motion. Only the labeled junctions are tensor values. Cross-attention introduces an additional junction. Channels near the rear can be partially hidden by closer strands, so the front bank provides 16 individual contacts.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.1 | 2 | 2 | 28.53 |
| Desktop zoom | 58.6 | 12.1 | 18021 | 8.49 |
| Desktop inside | 56.5 | 16 | 20025 | 8.49 |
| Fold overview | 60.2 | 2 | 2 | 10.1 |
| Fold zoom | 60 | 10.4 | 14942 | 5.06 |
| Fold inside | 60 | 16 | 17364 | 5.06 |

## Moving preview and camera stops

For larger software-rendered frames, the automatic preset now presents the preview directly at the motion resolution. It avoids one full-screen copy. On the desktop test the moving drawing buffer is 788 × 492, composited to 1360 × 850. Particles are also softer in motion. At a stop, two views of the same pose blend for 210 ms. A further camera move or scene update discards the held view. The hold texture occupies about 1.48 MiB for that short transition.

On the first 8.1 seconds of a flight, two control runs at 9836370 measured 55.66 and 55.18 FPS with 28 and 30 frame intervals above 24 ms. Direct presentation plus reduced HUD reads reached 58.89 and 57.90 FPS. Skipping the hidden minimap as well gave 59.01 FPS twice, with 3 and 5 intervals above 24 ms. The 95th percentile fell from 33.3 ms to 16.7–16.8 ms. Chromium layout events dropped from 460 and 456 to 63 per run. Independent full flights with the first two optimizations averaged 59.8 and 59.9 FPS including the exit. Initial startup, manual orbit and instrument rebuilds are separate workloads.

The stationary refinement test samples 22 real frames with a controlled clock after jumping to the residual view. It checks for a return to full drawing-buffer dimensions and rejects an abrupt single-frame change. The largest mean 8-bit channel change fell from 4.00 to 1.02 in a desktop capture.


| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 59.3 | 10.8 | 16871 | 7 |
| Desktop inside | 60.1 | 15 | 19997 | 7 |
| Fold overview | 59.9 | 2 | 2 | 10.1 |
| Fold zoom | 60 | 10.5 | 15211 | 5.06 |
| Fold inside | 59.2 | 16 | 17295 | 5.06 |

## Raised attention rails

The 3D mask and token faces share the instrument meshes, a 1024 × 512 lettering atlas and one packet batch. The atlas is allocated on demand and then reused when visiting other instruments. It costs 2 MiB at the base level and remains allocated after leaving the rack. The desktop overview and zoom measurements precede its allocation. The in-flight samples follow the visit to Attention.

The default five-token prompt shows percentages rounded to one decimal place. With more than five tokens the lights retain the full weights and the exact pair is available on inspection. Narrow screens place the grid below the rails. A compacted text label is only a display abbreviation. The model and inspector use the complete string.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 57 | 10.9 | 17114 | 7 |
| Desktop inside | 60.1 | 15 | 20131 | 9 |
| Fold overview | 60.3 | 2 | 2 | 10.1 |
| Fold zoom | 60 | 10.7 | 15615 | 5.06 |
| Fold inside | 58.3 | 16 | 17321 | 7.06 |

For isolated inspection, set `DETAIL=flight/4/2` on the profile command. Add `DENSE=1` for 16 tokens. This measures zoom after the selected instrument is fully deployed. The long prompt uses the automatic last-query filter on the ribbons and computes and draws the entire 16 × 16 mask.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous, 5 | Desktop detail | 59.9 | 2 | 2 | 28.53 |
| Previous, 5 | Desktop zoom | 59.9 | 10.5 | 12548 | 7 |
| Previous, 5 | Fold detail | 59.9 | 2 | 2 | 10.1 |
| Previous, 5 | Fold zoom | 60 | 10.8 | 11003 | 5.06 |
| Raised, 5 | Desktop detail | 59.9 | 3 | 2 | 30.53 |
| Raised, 5 | Desktop zoom | 59.3 | 13.3 | 14958 | 9 |
| Raised, 5 | Fold detail | 60 | 3 | 2 | 12.1 |
| Raised, 5 | Fold zoom | 59.9 | 14 | 15247 | 7.06 |
| Raised, 16 | Desktop detail | 59.9 | 3 | 2 | 30.53 |
| Raised, 16 | Desktop zoom | 60 | 13.4 | 21005 | 8.35 |
| Raised, 16 | Fold detail | 59.9 | 3 | 2 | 12.1 |
| Raised, 16 | Fold zoom | 60 | 14.6 | 22973 | 7.06 |

The 16-token desktop sample scaled to 697 × 435 during movement. The five-token run used 788 × 492. This change in resolution helps maintain frame cadence. It does not indicate that the denser mask is cheaper to draw.

## Catalog stations in front and behind the machine

The 256 markers are grouped into contiguous banks beside their components. The camera approaches rear racks from behind, avoiding the crossing beams. The selected rack gains a labeled face and an instanced frame. A shared 1024² texture is populated for one bank at a time and adds 4 MiB plus mipmaps after the first visit. Each coordinate is checked against rendered pixels and control bounds as well as the picking ray. These checks cover the selected station at 1360 × 850 and 344 × 790. At phone width, neighboring labels can extend beyond the viewport.


| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 58 | 11.3 | 17967 | 7 |
| Desktop inside | 60 | 15 | 20203 | 9 |
| Fold overview | 60 | 2 | 2 | 10.1 |
| Fold zoom | 60 | 10.9 | 15907 | 5.06 |
| Fold inside | 60.1 | 16 | 17381 | 7.06 |

The additional profile compares `DETAIL=node/attention-gqa` before and after, starting from a fresh load. The camera direction and the visible scene differ between the two builds. The old view could put machinery in front of the selected marker.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous, 5 | Desktop detail | 59.9 | 2 | 2 | 28.53 |
| Previous, 5 | Desktop zoom | 60.1 | 11.9 | 4055 | 7 |
| Previous, 5 | Fold detail | 60.2 | 2 | 2 | 10.1 |
| Previous, 5 | Fold zoom | 60 | 12.2 | 4351 | 5.06 |
| Name plates, 5 | Desktop detail | 60 | 2 | 2 | 32.53 |
| Name plates, 5 | Desktop zoom | 59.9 | 11.3 | 6964 | 11 |
| Name plates, 5 | Fold detail | 59.9 | 2 | 2 | 14.1 |
| Name plates, 5 | Fold zoom | 59.9 | 12.2 | 5593 | 9.06 |

## Reading and search

The browsing panel indexes the four source arrays once at startup. Search filters the 256 entries on the main thread and ranks exact names, aliases and identifiers ahead of incidental matches. Selecting a station generates the readable fields, up to three related links and one expandable source record. The coverage check compares the entire stored record, then separately checks displayed values after removing the original and related records. The rendering workload of the overview is unchanged. Small differences here include run-to-run timing and wheel input sampling.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 60 | 11.7 | 18635 | 7 |
| Desktop inside | 59.3 | 15 | 20225 | 9 |
| Fold overview | 60 | 2 | 2 | 10.1 |
| Fold zoom | 60 | 10.7 | 15637 | 5.06 |
| Fold inside | 58.9 | 16 | 17383 | 7.06 |

## Materials, shadows and spherical emitters

Floor lighting is a procedural approximation of the colored light and reflections under each block. The film pass includes the surface in its depth and bloom samples. The metal shader computes edge widths in world units. Each attention endpoint uses two triangles with an analytic ray–sphere intersection for color and depth. Projected landmarks clear the upper station silhouettes. The lighting adds fragment work while the endpoints reduce geometry compared with the previous mesh.

The test in `tests/paths.cjs` renders the same three frames via both the merged and instanced variants, verifies which code ran, then checks the mean absolute RGB difference at reduced resolution. SwiftShader executes both paths. This checks the shaders and appearance without measuring physical GPU performance. On this run desktop zoom decreased by 2.4 FPS. The triangle totals vary with the timing of wheel input and camera positions.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 57.6 | 11.3 | 17157 | 7 |
| Desktop inside | 58.8 | 15 | 18935 | 9 |
| Fold overview | 60.2 | 2 | 2 | 10.1 |
| Fold zoom | 59.9 | 10.5 | 14578 | 5.06 |
| Fold inside | 59.8 | 16 | 16302 | 7.06 |

## Beveled gates, station mounts and camera framing

All eight decoder portals use one indexed mesh. The shader places seams, insets and illumination at physical distances along the eight sides of each opening. The station rails, supports and floor plates join the box batches. The revised overview looks along the model on a phone and across it on a larger display. That change affects visibility counts during zoom. The entrance and interior use the same tracking path as before.

The station test now includes 13 initial screen sizes. The projected center of every station must clear the visible controls. A separate test flies to each marker and checks its pixels at 1360 × 850 and 344 × 790. The rendering comparison checks actual geometry submission at boot and again at each moving pose because the first ride frame can reuse the initial view.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 28.53 |
| Desktop zoom | 58 | 10 | 16056 | 7 |
| Desktop inside | 60.1 | 15 | 20272 | 9 |
| Fold overview | 60.2 | 2 | 2 | 10.1 |
| Fold zoom | 60.3 | 11.3 | 17324 | 5.06 |
| Fold inside | 60 | 16 | 17035 | 7.06 |

## Input channels and position offsets

The entrance now exposes 16 live signed scalars per token. Full rows remain selectable on dense prompts by shortening the protruding contacts as the column pitch shrinks. The browser suite projects every contact on a 16-token input with every possible column selected, for 8,192 ray checks over the two screens. Five-token entrance measurements use `DETAIL=flight/1`. The extra 2 MiB is the 1024 × 512 lettering texture. The third stationary draw sends signals between the chosen input and its sum.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Token tray, 5 | Desktop detail | 59.6 | 2 | 2 | 28.53 |
| Token tray, 5 | Desktop zoom | 49.2 | 10.9 | 12923 | 7 |
| Token tray, 5 | Fold detail | 59.9 | 2 | 2 | 10.1 |
| Token tray, 5 | Fold zoom | 59.9 | 11.5 | 7581 | 5.06 |
| Lookup, 5 | Desktop detail | 60 | 3 | 2 | 30.53 |
| Lookup, 5 | Desktop zoom | 43.8 | 14.2 | 21012 | 9 |
| Lookup, 5 | Fold detail | 60.2 | 3 | 2 | 12.1 |
| Lookup, 5 | Fold zoom | 59.1 | 15.4 | 21794 | 7.06 |

The first standard profile fell below target on desktop. These are the original results, including the slow interior run. No entrance contact geometry is active in the overview or the flight.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 58 | 2 | 2 | 28.53 |
| Desktop zoom | 44.7 | 10.4 | 16859 | 7 |
| Desktop inside | 37.7 | 15 | 19917 | 9 |
| Fold overview | 59.9 | 2 | 2 | 10.1 |
| Fold zoom | 59.8 | 10.8 | 16449 | 5.06 |
| Fold inside | 60 | 16 | 17034 | 7.06 |

I repeated the desktop motion samples in a single browser in A–B–B–A order, with fresh navigations. This time the browser skipped the visit to the attention deck before the inside measurement, saving its 2 MiB label texture. The host load varied during testing. The initial slowdown did not reproduce at the same magnitude, and 60 FPS is still a target.

| Build | Motion | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Gate frames | zoom | 57.7 | 9.7 | 15419 | 7 |
| Gate frames | inside | 58.7 | 15 | 20249 | 7 |
| Input channels | zoom | 56.7 | 10.2 | 16421 | 7 |
| Input channels | inside | 56.1 | 15 | 20261 | 7 |
| Input channels | zoom | 59.9 | 9.9 | 15818 | 7 |
| Input channels | inside | 58.2 | 15 | 20297 | 7 |
| Gate frames | zoom | 59.2 | 10 | 15990 | 7 |
| Gate frames | inside | 58.7 | 15 | 20438 | 7 |

## Dense displays and WebGL recovery

Repeated the standard route with `HD=1 DPR=2 RIDE=1`, first on the previous build. The desktop CSS viewport is 1920 × 1080 and the fold is 344 × 790. The desktop overview previously allocated a 3168 × 1782 drawing buffer. The zoom and flight used 1203 × 677.

### Before the pixel budget

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 26 | 2 | 2 | 69.2 |
| Desktop zoom | 49.5 | 10.8 | 17584 | 10.3 |
| Desktop inside | 41.5 | 15 | 20221 | 12.3 |
| Fold overview | 59.9 | 2 | 2 | 20.55 |
| Fold zoom | 59.3 | 10.5 | 17203 | 5.92 |
| Fold inside | 59.7 | 15 | 16968 | 7.92 |

### With the pixel budget

Auto limits software WebGL to 1691 × 951 for this desktop, and zoom and flight used 864 × 486. The fold retained its 567 × 1303 drawing buffer at rest. DPR-aware UI, ray casting and card composition keep their CSS pixel coordinates.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.27 |
| Desktop zoom | 56.7 | 11 | 18048 | 7.25 |
| Desktop inside | 60.1 | 15 | 20215 | 9.25 |
| Fold overview | 60 | 2 | 2 | 20.55 |
| Fold zoom | 57.1 | 10.7 | 17434 | 5.92 |
| Fold inside | 59.9 | 15 | 16999 | 7.92 |

### Standard route at DPR 1

Motion quality can fall further if several moving frames take longer than 22 ms. It recovers between motions to avoid oscillation. This trades sharpness in transit for frame time. The comparison includes normal host variation and a revision to indexed geometry. The desktop entrance still draws more triangles during zoom than the overview. The context-loss tests use the WebGL extension at a station, in mid-pass and with a paused resize. They do not simulate a physical device running out of memory.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 57.3 | 10 | 15944 | 7 |
| Desktop inside | 60.1 | 15 | 20274 | 9 |
| Fold overview | 60 | 2 | 2 | 10.1 |
| Fold zoom | 60 | 10.5 | 15877 | 5.06 |
| Fold inside | 60 | 16 | 17034 | 7.06 |

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 60 | 3 | 2 | 30.53 |
| Before, 5 | Desktop zoom | 43.8 | 14.2 | 21012 | 9 |
| Before, 5 | Fold detail | 60.2 | 3 | 2 | 12.1 |
| Before, 5 | Fold zoom | 59.1 | 15.4 | 21794 | 7.06 |
| After, 5 | Desktop detail | 59.9 | 3 | 2 | 30.53 |
| After, 5 | Desktop zoom | 58.5 | 15 | 22412 | 9 |
| After, 5 | Fold detail | 59.9 | 3 | 2 | 12.1 |
| After, 5 | Fold zoom | 59.3 | 14.4 | 20027 | 7.06 |

## Moving token vectors

The stationary scene and the first frame stay on the previous path. During Run and Fly through, a single instanced draw sends up to 16 packets to the shared depth pass. A single-channel 512 × 2048 texture adds 1 MiB before mipmaps. Comparing the standard DPR 1 route to the previous table, the desktop and fold interiors both add one draw. Packet opacity fades near the camera so it can pass through an occupied lane. Long names on the moving tops are limited to fourteen code points. The full token stays in the inspector.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 28.53 |
| Desktop zoom | 59.6 | 10.1 | 16185 | 7 |
| Desktop inside | 59.1 | 16 | 20413 | 10 |
| Fold overview | 60 | 2 | 2 | 10.1 |
| Fold zoom | 60.1 | 10.7 | 16213 | 5.06 |
| Fold inside | 59.9 | 17 | 17542 | 8.06 |

At each operation the browser test reads the actual four vertex attribute buffers and compares every instance to the model. It covers 2,096 decoder scalars at 1360 × 850 and 4,112 encoder–decoder scalars at 344 × 790. Debug readback is confined to the test and excluded from profiling.

One live context-loss test on the previous revision caught a 4/1000 discrepancy between a throttled slider and the frozen frame. The retry passed. Pause now synchronizes the slider to the displayed frame before control returns to the browser. A separate test clicks between two rate-limited slider updates. An opaque panel header also produced a mirrored blank patch in Chromium software rendering. A composited screenshot assertion covers that patch.

## Source and target connections

Measured `DETAIL=flight/cross` with three source and five target tokens. The previous camera looked down the full corridor. The new camera frames four query ports and one source drawer per key. Camera placement changes the visible triangle set, especially on the fold. A 1024 × 512 texture adds 2 MiB and a point draw animates the value flow.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Corridor, 3 | Desktop detail | 60.2 | 2 | 2 | 28.53 |
| Corridor, 3 | Desktop zoom | 59.6 | 9.9 | 14017 | 6.87 |
| Corridor, 3 | Fold detail | 59.9 | 2 | 2 | 10.1 |
| Corridor, 3 | Fold zoom | 59.9 | 11.4 | 5558 | 5.06 |
| Raised ports, 3 | Desktop detail | 59.9 | 3 | 2 | 30.53 |
| Raised ports, 3 | Desktop zoom | 59 | 13.2 | 14492 | 9 |
| Raised ports, 3 | Fold detail | 59.9 | 3 | 2 | 12.1 |
| Raised ports, 3 | Fold zoom | 60 | 15.9 | 19674 | 7.06 |

The active head shows every source key. The other heads show just their highest-weight connections to keep the selected weights legible. Above nine keys, plates show the index and percentage with full words in the selectors. The numerical tests check 1,920 source and cross links. The standard decoder route still dips below 60 FPS on zoom and inside.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 28.53 |
| Desktop zoom | 56.7 | 9.8 | 15534 | 7 |
| Desktop inside | 59.4 | 16 | 20404 | 10 |
| Fold overview | 60.2 | 2 | 2 | 10.1 |
| Fold zoom | 60 | 10.7 | 16300 | 5.06 |
| Fold inside | 58.8 | 17 | 17554 | 8.06 |

## Flight map

The previous section gives the baseline with no open map. In the map, the camera rises and the shader dims everything outside the selected volume. A frame captured after the camera settles includes the highlight. The zoom sample moves the camera with the highlight present. Open the selector with M or the location heading. The map reuses the scene geometry. Visiting the attention deck first loads its 2 MiB text atlas.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Map, 5 | Desktop detail | 59.9 | 2 | 2 | 30.53 |
| Map, 5 | Desktop zoom | 58.3 | 10.9 | 16513 | 8.87 |
| Map, 5 | Fold detail | 59.9 | 2 | 2 | 12.1 |
| Map, 5 | Fold zoom | 60 | 10.5 | 14847 | 7.06 |

The normal route with the map closed is below. The extra map controls cost scrolling on a tall phone. The selection highlights one district in one layer at a time. Comparing a pair of layers requires switching the block selector. On cancel, a before and after image test measured a 0.084 mean channel difference on a 0–255 scale.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 28.53 |
| Desktop zoom | 57.4 | 11.1 | 18138 | 7 |
| Desktop inside | 60 | 16 | 20900 | 9.43 |
| Fold overview | 59.9 | 2 | 2 | 10.1 |
| Fold zoom | 60 | 11.3 | 17281 | 5.06 |
| Fold inside | 59.3 | 17 | 17573 | 8.06 |

## Sampling and the return to the input

The map section shows the previous run. Below, the standard route uses the same five-word prompt. The sampler retains the actual sorted probabilities and draw until it starts a new pass or the user changes the input or settings.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 28.53 |
| Desktop zoom | 56.4 | 10.1 | 16217 | 7 |
| Desktop inside | 60 | 16 | 20899 | 10 |
| Fold overview | 60.3 | 2 | 2 | 10.1 |
| Fold zoom | 60 | 10.4 | 15740 | 5.06 |
| Fold inside | 59.3 | 17 | 17572 | 8.06 |

The previous version started the next pass immediately. With `SAMPLE=1` the profile seeks to just before sampling and measures the first 1.55 seconds of the new 2.45-second return arc. The extra draws render a tube, its sparks and the real 16-channel embedding. The frame counter can include an extra frame in a short interval. The display is limited to about 60 Hz. The throughput figure excludes the rebuild on arrival. The fold projects most of the trip onto a narrow strip at the right.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop return | 60.5 | 5 | 1454 | 29.53 |
| Fold return | 60.5 | 5 | 1454 | 11.1 |

## Trained decoder

The preceding release provides the baseline using seeded case-sensitive inputs. With the checkpoint baked into the bundle, the script grew from 725,660 to 810,836 bytes. The same 19 output words and 256 catalog entries remain available. Opening Compare weights computes one extra forward pass on demand. The per-frame rendering loop uses the computed tensors.

The first trained run missed the desktop interior target. The next two runs explicitly selected each checkpoint through Model and followed the same route. Both operated at 591 × 369 inside. The earlier release sustained a larger moving buffer. Render workloads on this shared software renderer can vary sharply. Both checkpoints slowed down and neither sustained 60 FPS in motion in these paired runs. The profile alone cannot assign a cause.

| Checkpoint | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Trained | Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Trained | Desktop zoom | 58.3 | 9.7 | 15364 | 7 |
| Trained | Desktop inside | 47.4 | 16 | 20272 | 8.69 |
| Trained | Fold overview | 59.9 | 2 | 2 | 10.1 |
| Trained | Fold zoom | 59.2 | 11.2 | 17188 | 5.06 |
| Trained | Fold inside | 57.1 | 17 | 17019 | 7.6 |
| Initial, paired | Desktop overview | 59.8 | 2 | 2 | 28.53 |
| Initial, paired | Desktop zoom | 51.6 | 10.2 | 16574 | 6.02 |
| Initial, paired | Desktop inside | 47.1 | 16 | 20424 | 8.69 |
| Initial, paired | Fold overview | 59.9 | 2 | 2 | 10.1 |
| Initial, paired | Fold zoom | 59.6 | 10.6 | 16211 | 5.06 |
| Initial, paired | Fold inside | 55.1 | 17 | 17483 | 7.6 |
| Trained, paired | Desktop overview | 60 | 2 | 2 | 28.53 |
| Trained, paired | Desktop zoom | 53.4 | 9.9 | 15813 | 6.43 |
| Trained, paired | Desktop inside | 50.1 | 16 | 20173 | 8.69 |
| Trained, paired | Fold overview | 60 | 2 | 2 | 10.1 |
| Trained, paired | Fold zoom | 58 | 11.6 | 17998 | 5.06 |
| Trained, paired | Fold inside | 58 | 17 | 17029 | 7.6 |

## Readable output towers

The trained prompt puts most of the mass on two words. At linear height the other towers can be almost flat. The default now shows square-root height, with a control to switch to linear at any time. The same probabilities drive all draws and percentages. An instanced shader lights the floors at fixed world-space intervals and the word plates face the approach. Checking both scales across eight viewport sizes and three temperatures gave 456 correct roof selections.

Both runs used `DETAIL=flight/8`. The prior camera looked lower and had a closer zoom. The current camera also exposes all 19 roofs above the controls. Camera and draw-list changes mean these numbers measure the combined effect.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Flat caps, 5 | Desktop detail | 60 | 2 | 2 | 28.53 |
| Flat caps, 5 | Desktop zoom | 55.6 | 10.5 | 16976 | 6.02 |
| Flat caps, 5 | Fold detail | 60 | 2 | 2 | 10.1 |
| Flat caps, 5 | Fold zoom | 59.9 | 11.4 | 9743 | 5.06 |
| Readable roofs, 5 | Desktop detail | 60.2 | 2 | 2 | 28.53 |
| Readable roofs, 5 | Desktop zoom | 59.9 | 11.4 | 17538 | 7 |
| Readable roofs, 5 | Fold detail | 59.9 | 2 | 2 | 10.1 |
| Readable roofs, 5 | Fold zoom | 58.7 | 12.2 | 13181 | 5.06 |

In the standard route, movement costs one more draw to shade the tower facades. The new framing fits the tested prompt and eight viewport sizes. Arbitrary orbit angles can still put a nearer tower in front of another. The inspector lists all words.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.2 | 2 | 2 | 28.53 |
| Desktop zoom | 58.3 | 10.7 | 16293 | 7 |
| Desktop inside | 59 | 17 | 20459 | 10 |
| Fold overview | 60 | 2 | 2 | 10.1 |
| Fold zoom | 59.9 | 12.6 | 18600 | 5.06 |
| Fold inside | 59.3 | 18 | 17576 | 8.06 |

## Depth, curve culling and display changes

Subdividing only the index ranges of a curve lets the renderer skip offscreen spans without resampling the centerline or changing any edge normals. The opaque floor now draws after the machine. In a frame comparison with the output tower build, these changes were pixel-identical at 32 fixed poses. Reconstructing world positions from interpolated camera rays exposed a threshold artifact on faces close to the boundary of the passing light. A smooth transition over 0.06 world units fixes the hard boundary. With all changes the largest mean absolute per-channel difference across those poses was 0.033 on a 0 to 255 scale.

On a reduced-motion rotation from desktop to 344 × 790 at DPR 2, Auto could briefly switch from 567 × 1303 to 329 × 756 and back. One live test encountered this while checking the trained model. Resizing with a camera cut now keeps the full buffer. Three local runs reached it on the first frame, after 61, 20 and 32 ms respectively. The regression test checks the first twelve frames as well as the settled size in both directions.

On the standard inside segment the desktop submitted 18,656 triangles, down from 20,459. Fold fell from 17,576 to 14,294. Both kept the same draw counts. This saved geometry, with no consistent improvement in frame rate. Zoom was slower in this sample, especially on desktop, where it went from 58.3 to 56.1 FPS. Desktop inside used a 771 × 481 adaptive surface this time.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 28.53 |
| Desktop zoom | 56.1 | 10.9 | 16648 | 7 |
| Desktop inside | 59.4 | 17 | 18656 | 9.87 |
| Fold overview | 60.2 | 2 | 2 | 10.1 |
| Fold zoom | 58 | 12.1 | 17611 | 5.06 |
| Fold inside | 58.7 | 18 | 14294 | 7.86 |

## Attention heads and shared records

The attention camera now fits the arc envelope, Q/K/V rails, illuminated KV groups and live mask together. The angle is constant across a mask change. Prompt length changes refit the camera after an inspection tap and preserve a manually adjusted view. The head controls include the grouping selector at 320 and 344 pixels.

An initial probe used 220 head, bank and mask checks. The regression suite checks 210 positions across five viewport sizes and 96 full-precision inspector components against the decoder. These points include the center of each grouping and all four head ports across one, five and sixteen tokens. On a long prompt, individual mask cells on a phone are still small. The matrix in the tensor inspector remains available for selection.

Both detail runs used block two at the trained five-token prompt. The new banks use the existing mesh, lettering and particle batches. The camera now shows a larger region. Fold zoom submits about 1,900 additional triangles, with no regression in its measured cadence.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Lower rails, 5 | Desktop detail | 59.9 | 3 | 2 | 30.53 |
| Lower rails, 5 | Desktop zoom | 58.4 | 14.2 | 15060 | 9 |
| Lower rails, 5 | Fold detail | 59.9 | 3 | 2 | 12.1 |
| Lower rails, 5 | Fold zoom | 59.9 | 14.9 | 15114 | 7.06 |
| Raised groups, 5 | Desktop detail | 60.2 | 3 | 2 | 30.53 |
| Raised groups, 5 | Desktop zoom | 59 | 13.7 | 14482 | 9 |
| Raised groups, 5 | Fold detail | 60 | 3 | 2 | 12.1 |
| Raised groups, 5 | Fold zoom | 60 | 15 | 16983 | 7.06 |

Standard route with the same input

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 59.6 | 10.2 | 15235 | 7 |
| Desktop inside | 58 | 17 | 18407 | 10 |
| Fold overview | 60 | 2 | 2 | 10.1 |
| Fold zoom | 58 | 11.9 | 17326 | 5.06 |
| Fold inside | 60 | 18 | 14741 | 8.06 |

## A synchronized forward-pass tour

The tour walks the same operation rows used in Run. At each stop it fits the actual instrument between the caption and the controls. A timed dual-stack run in Chromium advanced through all 25 stops in order and sampled at 214.5 seconds. A separate test read 2,096 float32 values from the packet buffers for all 29 decoder operations on desktop and 4,112 across all 65 encoder–decoder operations on the fold. The two vocabulary steps use DOM readouts and the output skyline. A pause over 12 seconds preserved the precise operation and position.

For the following comparison both routes were sampled during “Four attention heads” with the default five-token prompt, using `TOUR=1 DETAIL=flight/0`. The new camera highlights H1’s strongest key and keeps the beams and mask clear of the narration. Zoom also moves the sweep and carries the active packet rows.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Caption only, 5 | Desktop detail | 59.9 | 3 | 2 | 30.53 |
| Caption only, 5 | Desktop zoom | 58.7 | 19.8 | 27065 | 9 |
| Caption only, 5 | Fold detail | 60 | 3 | 2 | 12.1 |
| Caption only, 5 | Fold zoom | 59 | 20.8 | 27046 | 7.06 |
| Live packets, 5 | Desktop detail | 60 | 4 | 542 | 31.53 |
| Live packets, 5 | Desktop zoom | 55.7 | 20.8 | 25589 | 10 |
| Live packets, 5 | Fold detail | 59.9 | 4 | 542 | 13.1 |
| Live packets, 5 | Fold zoom | 60 | 21.8 | 25755 | 8.06 |

One moving draw adds 540 triangles for the five 16-channel packets. The word texture adds 1 MiB. The desktop lost 3 FPS during sustained zoom in this trial. Once the camera settled both viewports ran at about 60 FPS. The standard inside shot used a smaller 709 × 443 adaptive buffer on desktop.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 59.3 | 10.8 | 16311 | 7 |
| Desktop inside | 60.1 | 17 | 18376 | 9.43 |
| Fold overview | 60 | 2 | 2 | 10.1 |
| Fold zoom | 60 | 12.3 | 18031 | 5.06 |
| Fold inside | 59.8 | 18 | 14754 | 8.06 |

## Inspect and resume a narrated operation

Select Values to hold the tour and inspect a particular channel or output. Tests compared 1,177 displayed scalars with the decoder across all 65 operations. Maximum absolute error was 2.22 × 10⁻¹⁵. Pointer, keyboard, touch emulation and a virtual gamepad all resumed at the selected operation. A simulated speech service exercised interruption and long utterances. Speech cadence and physical controllers still depend on the device.

The comparison replays the attention caption and normal wheel motion with the panel closed. Opening the panel pauses playback and reframes the selected instrument.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Live caption, 5 | Desktop detail | 60 | 4 | 542 | 31.53 |
| Live caption, 5 | Desktop zoom | 55.7 | 20.8 | 25589 | 10 |
| Live caption, 5 | Fold detail | 59.9 | 4 | 542 | 13.1 |
| Live caption, 5 | Fold zoom | 60 | 21.8 | 25755 | 8.06 |
| Inspectable caption, 5 | Desktop detail | 60.2 | 4 | 542 | 31.53 |
| Inspectable caption, 5 | Desktop zoom | 59.9 | 20.8 | 25683 | 10 |
| Inspectable caption, 5 | Fold detail | 60 | 4 | 542 | 13.1 |
| Inspectable caption, 5 | Fold zoom | 60 | 21.8 | 25981 | 8.06 |

In one trial the still desktop attention pose remained in preview at 709 × 443, with 21 draws and 25,912 triangles each frame. The exact matrix comparison picked up changes as small as 9 × 10⁻¹⁶ from converting the orbit coordinates. The lens now compares against the last accepted pose with a 10⁻¹⁰ tolerance. Slow inputs accumulate against that pose. The same 18-stop test that failed at seven stops now returns to 1360 × 850 and at most five draws at every stop.

The standard flight comparison follows. The inside shot still misses the 60 FPS target by 2.5 FPS on desktop in this run.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 59.9 | 9.2 | 13330 | 7 |
| Desktop inside | 57.5 | 17 | 19178 | 10 |
| Fold overview | 60.3 | 2 | 2 | 10.1 |
| Fold zoom | 58.7 | 9.7 | 13531 | 5.06 |
| Fold inside | 58.7 | 18 | 14773 | 8.06 |

## Raised encoder and cross-attention bridges

The upper deck now has an input record and a normalized memory tower per source token, eight faceted gates, 32 product columns per block and animated paths in both directions. The heading, token and stage plaques reuse texture slots across blocks. New contacts identify the strongest of the source keys on each cross-attention head. A browser test projected 380 targets across five viewports for one, three and sixteen source words, including 180 checks of the key and its softmax percentage.

The comparison uses `DETAIL=flight/dual` with the same three-word source and five-word target on both builds. The new geometry has more work to do in motion. Settled shots reuse color and depth while moving particles follow the curves.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| First deck, 3 + 5 | Desktop detail | 60 | 2 | 2 | 28.53 |
| First deck, 3 + 5 | Desktop zoom | 59.9 | 9.2 | 15948 | 6.02 |
| First deck, 3 + 5 | Fold detail | 60 | 2 | 2 | 10.1 |
| First deck, 3 + 5 | Fold zoom | 59.9 | 9.7 | 15895 | 5.06 |
| Raised deck, 3 + 5 | Desktop detail | 60.2 | 2 | 2 | 28.53 |
| Raised deck, 3 + 5 | Desktop zoom | 59.8 | 9.2 | 20104 | 7 |
| Raised deck, 3 + 5 | Fold detail | 60.2 | 2 | 2 | 10.1 |
| Raised deck, 3 + 5 | Fold zoom | 60 | 9.7 | 20186 | 5.06 |

The two moving desktop trials used different adaptive surfaces, 646 × 404 before and 788 × 492 after. This accounts for the increase in texture allocation. The overview adds geometry only when the encoder is enabled. The regular decoder comparison follows.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.2 | 2 | 2 | 28.53 |
| Desktop zoom | 59.3 | 9.2 | 13474 | 7 |
| Desktop inside | 58.2 | 17 | 18671 | 10 |
| Fold overview | 59.9 | 2 | 2 | 10.1 |
| Fold zoom | 58.4 | 9.7 | 13461 | 5.06 |
| Fold inside | 59.6 | 18 | 14754 | 8.06 |

## Bounding the cost of curved beams

Moving performance previews select spans of the original path from a precomputed table of chord errors. This adds CPU metadata and index storage. The vertex stream, stationary paths, moving particles and pick coordinates retain their original samples. The extra index storage is outside the texture estimates.

Five interleaved 72-frame trials per build at 1360 × 850 used the same clock, inputs and drawing buffer dimensions. Each trial synchronizes WebGL before and after the batch. This isolates rendering throughput from the display refresh limit. It includes JavaScript and excludes the browser's normal inter-frame scheduling. Reproduce with `node tests/throughput.cjs <before-url> <after-url>`. Values below are medians.

| Sequence | Buffer width | Full arcs, ms/frame | Adaptive arcs, ms/frame | Triangles before → after |
|---|---:|---:|---:|---:|
| Decoder, zoom | 788 | 10.664 | 10.433 | 25,009 → 19,259 |
| Decoder, flying | 788 | 13.021 | 12.922 | 21,787 → 20,147 |
| Encoder + decoder, 3 + 5 | 788 | 13.217 | 11.878 | 37,327 → 27,815 |
| Encoder + decoder, 16 + 16 | 697 | 17.063 | 16.014 | 62,637 → 50,058 |

The densest case still took 17.739 ms in one paired trial and 18.167 ms in a separate single-build check, above a 60 Hz frame budget. The gain for the short single-deck ride is within the noise of these measurements. Comparing the same pose in Chromium with a fixed clock and seed, five settled views were pixel-identical. Mean absolute RGB channel differences for five moving views stayed below 0.55 on a scale of 255.

The following samples use the actual browser frame clock with normal scheduling, including idle frames once a given wheel movement finishes.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Original arcs, 3 + 5 | Desktop detail | 60.2 | 2 | 2 | 28.53 |
| Original arcs, 3 + 5 | Desktop zoom | 59.8 | 9.2 | 20104 | 7 |
| Original arcs, 3 + 5 | Fold detail | 60.2 | 2 | 2 | 10.1 |
| Original arcs, 3 + 5 | Fold zoom | 60 | 9.7 | 20186 | 5.06 |
| Adaptive arcs, 3 + 5 | Desktop detail | 60 | 2 | 2 | 28.53 |
| Adaptive arcs, 3 + 5 | Desktop zoom | 59.9 | 9.2 | 14949 | 7 |
| Adaptive arcs, 3 + 5 | Fold detail | 60 | 2 | 2 | 10.1 |
| Adaptive arcs, 3 + 5 | Fold zoom | 59.6 | 9.8 | 13848 | 5.06 |
| Original arcs, 16 + 16 | Desktop detail | 60 | 2 | 2 | 30.53 |
| Original arcs, 16 + 16 | Desktop zoom | 58.2 | 9.3 | 33945 | 8.35 |
| Original arcs, 16 + 16 | Fold detail | 59.9 | 2 | 2 | 12.1 |
| Original arcs, 16 + 16 | Fold zoom | 59.8 | 9.7 | 33806 | 7.06 |
| Adaptive arcs, 16 + 16 | Desktop detail | 60 | 2 | 2 | 30.53 |
| Adaptive arcs, 16 + 16 | Desktop zoom | 59.9 | 9.3 | 26600 | 8.35 |
| Adaptive arcs, 16 + 16 | Fold detail | 60 | 2 | 2 | 12.1 |
| Adaptive arcs, 16 + 16 | Fold zoom | 59.8 | 9.7 | 23454 | 7.06 |

Decoder-only overview and interior flight, adaptive arcs


| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.53 |
| Desktop zoom | 59.3 | 9.2 | 10318 | 7 |
| Desktop inside | 60 | 17 | 17642 | 10 |
| Fold overview | 60 | 2 | 2 | 10.1 |
| Fold zoom | 58.7 | 9.7 | 9676 | 5.06 |
| Fold inside | 57.9 | 18 | 13598 | 8.06 |

## Two-stack navigation

The minimap links to each of the three encoder blocks, the three cross-attention bridges and the three decoder blocks. The labels follow the projected bounds only in the home pose. During camera movement they leave the screen. The new camera fit changes some culling decisions. The dual comparison uses the original source and target lengths in both runs.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Earlier map, 3 + 5 | Desktop detail | 60 | 2 | 2 | 28.53 |
| Earlier map, 3 + 5 | Desktop zoom | 59.9 | 9.2 | 14949 | 7 |
| Earlier map, 3 + 5 | Fold detail | 60 | 2 | 2 | 10.1 |
| Earlier map, 3 + 5 | Fold zoom | 59.6 | 9.8 | 13848 | 5.06 |
| Two rows, 3 + 5 | Desktop detail | 60 | 2 | 2 | 28.53 |
| Two rows, 3 + 5 | Desktop zoom | 59.6 | 9.3 | 15005 | 7 |
| Two rows, 3 + 5 | Fold detail | 59.9 | 2 | 2 | 10.1 |
| Two rows, 3 + 5 | Fold zoom | 60 | 9.7 | 13742 | 5.06 |

The decoder flight at this revision still dips below 60 FPS. Desktop adaptive resolution fell from 788 × 492 to 709 × 443 inside the machine.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.2 | 2 | 2 | 28.53 |
| Desktop zoom | 59.6 | 9.2 | 10268 | 7 |
| Desktop inside | 58.6 | 17 | 17554 | 9.43 |
| Fold overview | 60 | 2 | 2 | 10.1 |
| Fold zoom | 58.3 | 9.7 | 9625 | 5.06 |
| Fold inside | 57.5 | 18 | 13551 | 8.06 |

## Light volumes, focus and motion continuity

The camera integrates colored light along its rays through each stack, up to the first surface. The light and the broad bloom kernel share one low-resolution texture in both preview and full-detail modes. The full lens darkens nearby contacts, limits distant blur and favors the center sample on flat gradients. The far floor fades to the sky before the edge of its mesh.

A separate test, `node tests/settle.cjs <before-url> <after-url>`, measures the time to first view and the cost of redrawing fully after a wheel event. Each new browser starts with an empty profile. It waits for the first frame and reads a WebGL pixel, then times seven input and refinement pairs after two warm-ups. Timings are medians of three trials with the order of the builds rotated. A synchronized readback waits for the GPU at each step. That extra wait makes these latency figures distinct from normal playback and sustained rendering throughput.

| View | First frame, ms | Full refresh, ms | Wheel, ms | Full refresh draws | Triangles |
|---|---:|---:|---:|---:|---:|
| Desktop, earlier lens | 1,804 | 58.0 | 18.3 | 20 | 26,102 |
| Desktop, shared light | 1,759 | 50.2 | 18.6 | 21 | 26,104 |
| Fold, earlier lens | 1,586 | 20.7 | 10.6 | 20 | 26,244 |
| Fold, shared light | 1,700 | 18.8 | 10.7 | 21 | 26,246 |

A full refresh can still take several display intervals. The fold took longer to load on these runs. The texture budget also increases slightly.

The lens check casts 450 rays across the back edge of the floor. The mean blue-channel jump across that edge dropped from −3.63 to +0.17 on a 0–255 scale. It then nudges the camera by a fraction of a pixel. Comparing the first preview with the fully lit view reveals discontinuities that would otherwise only show up on the first frame of an interaction. Each value is the average absolute change in mean channel intensity over 20 × 20 pixel regions. This comparison is sensitive to the change in lighting while tolerating differences in antialiasing.

| Scene | Desktop before | Desktop after | Fold before | Fold after |
|---|---:|---:|---:|---:|
| Overview | 5.94 | 1.40 | 7.19 | 1.43 |
| Attention | 2.32 | 1.03 | 2.76 | 1.37 |
| Output | 5.04 | 1.36 | 5.39 | 1.51 |
| Both stacks | 5.57 | 1.16 | 6.19 | 1.91 |

The following figures use the real frame clock on the same two displays.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 28.81 |
| Desktop zoom | 56.4 | 9.7 | 10269 | 7.04 |
| Desktop inside | 57.8 | 18 | 18016 | 10.04 |
| Fold overview | 60.3 | 2 | 2 | 10.17 |
| Fold zoom | 58.4 | 10.3 | 9731 | 5.07 |
| Fold inside | 60.1 | 19 | 13590 | 8.07 |

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Earlier lens, 3 + 5 | Desktop detail | 60 | 2 | 2 | 28.53 |
| Earlier lens, 3 + 5 | Desktop zoom | 59.6 | 9.3 | 15005 | 7 |
| Earlier lens, 3 + 5 | Fold detail | 59.9 | 2 | 2 | 10.1 |
| Earlier lens, 3 + 5 | Fold zoom | 60 | 9.7 | 13742 | 5.06 |
| Shared light, 3 + 5 | Desktop detail | 60.2 | 2 | 2 | 28.81 |
| Shared light, 3 + 5 | Desktop zoom | 59 | 9.8 | 15009 | 7.04 |
| Shared light, 3 + 5 | Fold detail | 60 | 2 | 2 | 10.17 |
| Shared light, 3 + 5 | Fold zoom | 58 | 10.3 | 13754 | 5.07 |

The desktop zoom rate in the decoder-only browser run dropped from 59.6 FPS to 56.4. In five paired throughput trials at identical drawing buffer sizes, the median time per frame went from 10.521 to 10.768 ms in the decoder zoom, 12.333 to 12.894 ms inside the machine and 16.156 to 16.831 ms with two 16-token stacks. The last test is sensitive to other work on the software renderer.

## Context loss at the boundary between preview and full detail

The normal restoration test sometimes caught a WebGL error when the full-resolution station image replaced a preview. A deterministic test now interrupts the blend after a wheel event. Running this test against the previous revision caught a framebuffer and texture from the lost context being deleted in the restored one. The same fault could be triggered by a later prompt change or resize.

The renderer now releases the existing scene resources on loss, then uploads from the original model, geometry arrays and text canvases on restore. The recovery test forces five interruptions on each geometry path, including a resize while paused. It checks both the GL error state and the context that created each released object. There is no new per-frame work in this change.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 28.81 |
| Desktop zoom | 58.6 | 9.7 | 10318 | 7.04 |
| Desktop inside | 59.7 | 18 | 17556 | 10.04 |
| Fold overview | 60 | 2 | 2 | 10.17 |
| Fold zoom | 58.3 | 10.2 | 9629 | 5.07 |
| Fold inside | 58.8 | 19 | 13549 | 8.07 |

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 3 + 5 | Desktop detail | 60.2 | 2 | 2 | 28.81 |
| Before, 3 + 5 | Desktop zoom | 59 | 9.8 | 15009 | 7.04 |
| Before, 3 + 5 | Fold detail | 60 | 2 | 2 | 10.17 |
| Before, 3 + 5 | Fold zoom | 58 | 10.3 | 13754 | 5.07 |
| After, 3 + 5 | Desktop detail | 60 | 2 | 2 | 28.81 |
| After, 3 + 5 | Desktop zoom | 59.9 | 9.7 | 14929 | 7.04 |
| After, 3 + 5 | Fold detail | 59.9 | 2 | 2 | 10.17 |
| After, 3 + 5 | Fold zoom | 59.9 | 10.3 | 13739 | 5.07 |

## Floor reflections from the visible machine

The floor samples a vertically mirrored view rendered at one fifth the scene width and one eighth the height. The blur and grazing-angle response share the low-resolution atmosphere pass. Quick movement reuses the last image at its world coordinates, fading it as the viewing direction changes. Close instrument views suppress the reflection.

The camera check compares 2,160 projections, including off-axis reading views and roll. At a fixed clock the reflected light brightened 143,480 desktop pixels and 13,360 fold pixels in the test scene. A full scene draw used 12 additional draw calls. The fast preview used no additional calls.

The texture estimate below includes the smaller levels of mipmapped textures for both revisions. Earlier tables count the largest level alone. Neither method counts driver overhead, the depth renderbuffers, or the browser compositor.

### Earlier floor with the revised texture accounting

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.2 | 2 | 2 | 30.14 |
| Desktop zoom | 57 | 9.6 | 10156 | 8.37 |
| Desktop inside | 57.5 | 18 | 17646 | 12.37 |
| Fold overview | 59.9 | 2 | 2 | 11.5 |
| Fold zoom | 57.7 | 10.2 | 9630 | 6.4 |
| Fold inside | 58.3 | 19 | 13524 | 10.4 |

### Reflected floor

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 57 | 9.7 | 10282 | 8.62 |
| Desktop inside | 58.1 | 18 | 17360 | 12.05 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 57.7 | 10.2 | 9611 | 6.47 |
| Fold inside | 59.6 | 19 | 13580 | 10.47 |

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Earlier floor, 3 + 5 | Desktop detail | 59.9 | 2 | 2 | 30.14 |
| Earlier floor, 3 + 5 | Desktop zoom | 59.9 | 9.7 | 14924 | 8.37 |
| Earlier floor, 3 + 5 | Fold detail | 60 | 2 | 2 | 11.5 |
| Earlier floor, 3 + 5 | Fold zoom | 59.3 | 10.3 | 13738 | 6.4 |
| Reflected floor, 3 + 5 | Desktop detail | 60.2 | 2 | 2 | 30.39 |
| Reflected floor, 3 + 5 | Desktop zoom | 59 | 9.8 | 15016 | 8.62 |
| Reflected floor, 3 + 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Reflected floor, 3 + 5 | Fold zoom | 59.7 | 10.3 | 13771 | 6.47 |

In three paired browser launches, the median time to the first synchronized frame rose from 1.78 to 2.30 seconds at desktop size and from 1.64 to 2.27 seconds on the fold. A full redraw after movement went from 52.1 to 55.8 ms and 19.4 to 25.5 ms respectively. These were local software WebGL runs with a cold browser, including shader startup. Full redraws are costlier than sustained camera motion or reusing the settled image.

In five trials at identical drawing buffer sizes the median time per frame went from 10.77 to 11.09 ms during zoom and 12.89 to 13.24 ms in the decoder aisle. On the heaviest two-stack test with 16 source and 16 target tokens the median went from 16.83 to 16.76 ms.

## Tracking the full encoder before decoding

In a cold pass with both stacks, the camera now follows the encoder as it processes source tokens. The decoder flight continues on the same time scale. A bearing interpolated on a consistent angular branch keeps the camera facing its moving target, even when departing from a rear view. A single source height calculation drives the drawn packets, the camera and picking.

The path tests evaluated 602,064 poses for 144 combinations of viewport and source length. They also checked 968 departure angles, with a maximum turn of 2.01° per frame at 60 Hz. The browser check drives a controlled clock for 27 distinct encoder views and compares 1,296 submitted floats with decoder results per viewport. The FPS tables use the actual browser clock.

### Decoder flight

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 57 | 9.7 | 10291 | 8.62 |
| Desktop inside | 60 | 18 | 17586 | 12.62 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 9651 | 6.47 |
| Fold inside | 58.8 | 19 | 13576 | 10.47 |

### Encoder and decoder

The start rows measure the first 3 seconds of the flight from the two-stack overview. The source rows measure 4.2 to 7.3 seconds. The old path was in its decoder approach by that point. The current path is passing the encoder heads. The paired timing compares the same time intervals with the same prompts.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Earlier, 3 + 5 | Desktop detail | 59.9 | 2 | 2 | 30.39 |
| Earlier, 3 + 5 | Desktop zoom | 58.3 | 9.8 | 15024 | 8.62 |
| Earlier, 3 + 5 | Desktop start | 59.5 | 3.1 | 489 | 9.96 |
| Earlier, 3 + 5 | Desktop source | 54.5 | 18 | 25882 | 9.38 |
| Earlier, 3 + 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Earlier, 3 + 5 | Fold zoom | 60 | 10.3 | 13696 | 6.47 |
| Earlier, 3 + 5 | Fold start | 57.6 | 3 | 326 | 12.9 |
| Earlier, 3 + 5 | Fold source | 55.7 | 18.7 | 17028 | 7.8 |
| Encoder flight, 3 + 5 | Desktop detail | 60 | 2 | 2 | 30.39 |
| Encoder flight, 3 + 5 | Desktop zoom | 57.7 | 9.8 | 15032 | 8.62 |
| Encoder flight, 3 + 5 | Desktop start | 53.8 | 17.3 | 23309 | 9.96 |
| Encoder flight, 3 + 5 | Desktop source | 58.4 | 16.2 | 13058 | 9.96 |
| Encoder flight, 3 + 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Encoder flight, 3 + 5 | Fold zoom | 58.7 | 10.3 | 13708 | 6.47 |
| Encoder flight, 3 + 5 | Fold start | 51 | 18 | 17463 | 7.8 |
| Encoder flight, 3 + 5 | Fold source | 59 | 17 | 9065 | 7.8 |

The earlier route left the camera stationary during most of the first three seconds, allowing the lit background to be reused. The moving approach fell below the 60 FPS goal on the software renderer. The tracking shot over the encoder was closer at 58.4 FPS on desktop and 59 on the fold.

## Expanding the prompt on focus

At 344 pixels the earlier single-line field clipped the last words of the default prompt. On narrow screens the controls now share the status row and the whole lower row is available to the prompt and Run. The text area grows within a height limit while editing. It scrolls to the most recent sample when playback takes over. Twelve viewport changes from 320 × 568 to 1360 × 850 kept the default prompt in view and the controls separated.

The previous tables cover the original controls. The following runs repeat the decoder route and the two-stack zoom. The frame samples are for playback and flight. They exclude the time spent editing and showing a software keyboard.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 57.4 | 9.8 | 10328 | 8.62 |
| Desktop inside | 56.8 | 18 | 17977 | 12.62 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 58.4 | 10.2 | 9612 | 6.47 |
| Fold inside | 58.8 | 19 | 13593 | 10.47 |

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Single line, 3 + 5 | Desktop detail | 60 | 2 | 2 | 30.39 |
| Single line, 3 + 5 | Desktop zoom | 57.7 | 9.8 | 15032 | 8.62 |
| Single line, 3 + 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Single line, 3 + 5 | Fold zoom | 58.7 | 10.3 | 13708 | 6.47 |
| Expandable, 3 + 5 | Desktop detail | 60.2 | 2 | 2 | 30.39 |
| Expandable, 3 + 5 | Desktop zoom | 59 | 9.8 | 15013 | 8.62 |
| Expandable, 3 + 5 | Fold detail | 59.9 | 2 | 2 | 11.56 |
| Expandable, 3 + 5 | Fold zoom | 60 | 10.3 | 13698 | 6.47 |

Desktop flight measured 56.8 FPS here, down from 60 in the previous run, while the fold flight stayed at 58.8. Changes to the input leave the scene and its shaders unchanged. The mobile tests exercise Chromium touch events and viewport changes, and do not drive a physical keyboard.

## Restoring a view from a link

The previous run used the same prompt and rendering setup. New links store the optional angle as a target and camera offset in world coordinates. The script applies a linked configuration before building the initial scene. Ordinary links still use responsive framing. The resize handler leaves a tracked flight or a manual bearing alone, including a late event after changing orientation.

The normal and two-stack measurements below are for the scene with the share control available. The copy dialog is closed.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 43.1 | 11.3 | 12424 | 8.62 |
| Desktop inside | 56.4 | 18 | 18077 | 12.62 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 9650 | 6.47 |
| Fold inside | 57.9 | 19 | 13520 | 10.47 |

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Prompt controls, 3 + 5 | Desktop detail | 60.2 | 2 | 2 | 30.39 |
| Prompt controls, 3 + 5 | Desktop zoom | 59 | 9.8 | 15013 | 8.62 |
| Prompt controls, 3 + 5 | Fold detail | 59.9 | 2 | 2 | 11.56 |
| Prompt controls, 3 + 5 | Fold zoom | 60 | 10.3 | 13698 | 6.47 |
| Share view, 3 + 5 | Desktop detail | 59.9 | 2 | 2 | 30.39 |
| Share view, 3 + 5 | Desktop zoom | 60 | 9.7 | 14924 | 8.62 |
| Share view, 3 + 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Share view, 3 + 5 | Fold zoom | 60 | 10.3 | 13697 | 6.47 |

The 43.1 FPS desktop zoom result was lower than the preceding 57.4 FPS, so a second test compared three runs on each build. This check starts the same wheel wave at the start of each sample. It alternates order on the same browser. All six runs include the first change from settled detail to motion preview. The original result is retained above.

| Build | Desktop zoom FPS | Median | Worst frame per run in ms | 95th percentile per run in ms |
|---|---|---:|---|---|
| 99867f2 | 56.38, 57.33, 59.6 | 57.33 | 133.40, 100.10, 33.30 | 16.70, 16.80, 16.70 |
| Share view | 57.02, 52.84, 57.03 | 57.02 | 100.00, 183.40, 100.00 | 16.80, 16.80, 16.80 |

The repeated medians differed by 0.31 FPS. Both builds had occasional long frames during zoom. The longest lasted 183.4 ms on the new build, well above the 16.7 ms frame budget.

## Residual junctions on both sides of the decoder

Six additions in a decoder pass and nine in a combined pass now sit on the bypass paths at their actual positions in the timeline. The new geometry shares the existing light, metal, ribbon and particle passes. The display brightness of each active contact depends on the RMS of the final token's update. The numerical check covers 3,840 additions, including 1,913 in which the largest absolute change was negative. The GPU and pointer checks include clicks from both sides and from upstream strands.

The previous section covers the original bypass during ordinary flight. Here are the same decoder views with the new junctions.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 59.9 | 9.7 | 10519 | 8.62 |
| Desktop inside | 59 | 18 | 18172 | 12.62 |
| Fold overview | 59.9 | 2 | 2 | 11.56 |
| Fold zoom | 57.4 | 10.3 | 10045 | 6.47 |
| Fold inside | 59 | 19 | 13367 | 10.47 |

For a close view of the neighboring self and cross-attention additions, both builds target (−6.73, 0.25, 3.83) from an offset of (0, 0.46, 4.71) in encoder–decoder mode.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Original, 3 + 5 | Desktop detail | 60 | 2 | 2 | 30.39 |
| Original, 3 + 5 | Desktop zoom | 59.6 | 9.2 | 9906 | 8.62 |
| Original, 3 + 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Original, 3 + 5 | Fold zoom | 60 | 9.7 | 5739 | 6.47 |
| Residual junctions, 3 + 5 | Desktop detail | 59.2 | 2 | 2 | 30.39 |
| Residual junctions, 3 + 5 | Desktop zoom | 55.7 | 9.4 | 10445 | 8.62 |
| Residual junctions, 3 + 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Residual junctions, 3 + 5 | Fold zoom | 60 | 9.7 | 5926 | 6.47 |

In these single samples the CPU rasterizer held 59 FPS during both interior flights. The new contacts increased the triangle count on a close approach by 539 on desktop and 187 on fold. Desktop zoom at this angle missed the 60 FPS target. The 43.1 to 59.9 change at the default angle includes the outlier discussed above and should not be attributed to the new geometry.

## Keeping hover values readable

Pointer hits still update the selection synchronously. The final hit in a frame schedules one layout pass to measure the caption and visible controls. Placement first protects the projected bounds if available. When that cannot fit, the pointer and controls take priority. A test of 4,000 small layouts checks every returned position and exhaustively searches every integer position in the 1,487 layouts where the solver returned no space.

The browser check exercises an addition, attention, the skyline, embeddings and the two-stack views on five display sizes. The profiles below cover normal flight without an active caption. They measure rendering and do not isolate pointer latency.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 55.4 | 9.8 | 10679 | 8.62 |
| Desktop inside | 58.7 | 18 | 17455 | 11.58 |
| Fold overview | 59.9 | 2 | 2 | 11.56 |
| Fold zoom | 57.4 | 10.3 | 10043 | 6.47 |
| Fold inside | 57.7 | 19 | 13341 | 10.47 |

A separate overview of the two stacks keeps the source and target lengths fixed at three and five. The prior table for the single stack includes the new residual junctions. The earlier two-stack baseline below predates those junctions.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Share view, 3 + 5 | Desktop detail | 59.9 | 2 | 2 | 30.39 |
| Share view, 3 + 5 | Desktop zoom | 60 | 9.7 | 14924 | 8.62 |
| Share view, 3 + 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Share view, 3 + 5 | Fold zoom | 60 | 10.3 | 13697 | 6.47 |
| Caption clearance, 3 + 5 | Desktop detail | 60.2 | 2 | 2 | 30.39 |
| Caption clearance, 3 + 5 | Desktop zoom | 59.6 | 9.9 | 15698 | 8.49 |
| Caption clearance, 3 + 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Caption clearance, 3 + 5 | Fold zoom | 60 | 10.3 | 14311 | 6.47 |

All 129 hover contacts shown during the browser sweep stayed clear of the controls and pointer. The flight profile used a smaller intermediate texture on desktop at 638 × 399, down from 788 × 492 on the preceding build. Full detail returns when the camera settles. Desktop zoom in the default overview measured 55.4 FPS and both interior measurements were below 60.

## Station faces on software WebGL

The CPU path joins the diamond markers to the emissive geometry. The picking mesh stays instanced, with its original station IDs. A plane test on each face removes triangles turned away from the eye, including in the mirror view. The software path keeps an extra margin near grazing angles. In 256 camera poses, all 61,056 potentially front-facing station triangles were kept. The renderer submitted 63,556 triangles out of 524,288 across those views. The hardware path continues to draw instanced diamonds.

The first pass through new pipelines can stall on SwiftShader. To compare launch and interaction, `tests/settle.cjs` waits for the loader, reads back one pixel, then times the first wheel input and the return to full detail separately. Each measurement includes GPU synchronization. The first motion and settle numbers cover drawing only, excluding the delay while waiting for motion to stop. Warm results exclude the first two wheel cycles. Each row below is the median of three fresh Chromium processes. Runs rotate build order.

| Build | View | Launch ms | First move ms | First settle ms | Warm move ms | Warm settle ms | Full draws | Full triangles |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| 6eb3864 | Desktop | 2324.9 | 128.8 | 85.5 | 18.4 | 56.3 | 33 | 44,966 |
| Shared indicators | Desktop | 1880.9 | 137.3 | 82.1 | 18.1 | 54.9 | 31 | 42,902 |
| 6eb3864 | Fold | 2344.1 | 15.5 | 29.5 | 12.2 | 28.2 | 33 | 44,434 |
| Shared indicators | Fold | 1773.6 | 119.2 | 51.3 | 10.9 | 26.7 | 31 | 42,387 |

A separate pixel comparison used a fixed animation time and the same seeded particles for five views on each display. Mean absolute RGB error peaked at 0.000166 on a 0–255 scale. In the desktop overview, ten pixels changed by more than four levels. The maximum channel difference was 56. The remaining desktop shots differed by at most two levels, and all five fold views were within one level. This comparison measures the image only.

The revised build submits every reflected view before recording the main view on software WebGL. The driver can start work at that boundary. A trial splitting only the initial submission delayed the first return to full detail to 436.2 ms on desktop and 407 ms on fold. A second trial warming a tiny extra preview left the first movement at 144.8 and 121.6 ms. Neither change shipped.

Launch improved by 444 and 571 ms. In this comparison the fold's first input was 104 ms slower. Individual results varied substantially. A fresh browser can still spend more than 100 ms on the first interaction. A synchronized full redraw also remains above 16.7 ms on both displays. Live frame rates below include the benefit of reusing lit frames.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 30.39 |
| Desktop zoom | 49.9 | 9.5 | 10516 | 8.62 |
| Desktop inside | 57.4 | 17 | 16681 | 12.05 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 58 | 9.8 | 9517 | 6.47 |
| Fold inside | 60.1 | 18 | 11342 | 10.47 |

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Encoder flight, 3 + 5 | Desktop detail | 60 | 2 | 2 | 30.39 |
| Encoder flight, 3 + 5 | Desktop zoom | 57.7 | 9.8 | 15032 | 8.62 |
| Encoder flight, 3 + 5 | Desktop start | 53.8 | 17.3 | 23309 | 9.96 |
| Encoder flight, 3 + 5 | Desktop source | 58.4 | 16.2 | 13058 | 9.96 |
| Encoder flight, 3 + 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Encoder flight, 3 + 5 | Fold zoom | 58.7 | 10.3 | 13708 | 6.47 |
| Encoder flight, 3 + 5 | Fold start | 51 | 18 | 17463 | 7.8 |
| Encoder flight, 3 + 5 | Fold source | 59 | 17 | 9065 | 7.8 |
| Shared indicators, 3 + 5 | Desktop detail | 60 | 2 | 2 | 30.39 |
| Shared indicators, 3 + 5 | Desktop zoom | 59.3 | 9.2 | 14572 | 7.63 |
| Shared indicators, 3 + 5 | Desktop start | 54.6 | 16 | 19499 | 8.63 |
| Shared indicators, 3 + 5 | Desktop source | 59.5 | 15.4 | 10770 | 8.63 |
| Shared indicators, 3 + 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Shared indicators, 3 + 5 | Fold zoom | 60 | 9.7 | 13806 | 6.47 |
| Shared indicators, 3 + 5 | Fold start | 48.4 | 16.9 | 15773 | 7.8 |
| Shared indicators, 3 + 5 | Fold source | 59.8 | 16 | 7051 | 7.8 |

The two-stack table uses the first encoder flight release as a benchmark. The camera has to move across both stacks for the start sample. It spends that interval under 60 FPS. The desktop motion surface during this approach was 591 × 369, down from 788 × 492 in the earlier run. Fold rendered at 344 × 790. The rate improved over the encoder itself. The first desktop zoom result in the normal overview fell to 49.9 FPS, so the same timed wheel input was repeated three times for each build, alternating the order.


| Build | Desktop zoom FPS | Median | Worst frame per run in ms | 95th percentile per run in ms |
|---|---|---:|---|---|
| 6eb3864 | 53.77, 59.43, 55.07 | 55.07 | 216.60, 33.30, 166.70 | 16.80, 16.80, 16.70 |
| Shared indicators | 52.18, 54.72, 51.51 | 52.18 | 233.30, 166.60, 166.70 | 16.80, 16.80, 16.80 |

The 95th percentile in these six runs stayed between 16.7 and 16.8 ms. The new median was 2.89 FPS lower, with a 233.3 ms stall in one run. Station culling reduces submitted work and the measured cold launch time. First-motion latency remains a separate issue.

## Projection and reuse in the decoder vault

Each attention bank now shows the two halves of each stored pair, one compressed record for MLA, or a thin mint divider on a reused row. The playback shader reads a three-element count of rows already filled, including partial progress through the current row. The byte count only advances after a whole row is complete. This changes the existing emissive batch and particle buffer. It needs no separate render target.

The CPU checks cover 416 fresh and incremental passes with 6,240 staged writes. A browser test reads the counts used by WebGL during playback and checks 16 drawer taps. At the same magnification, compare the first bank from the same front angle with the profile argument below.

```sh
DETAIL="flight/0?view=1&pose=-7.9,-2.47,4.03,-1.12,0.525,5.7" node tests/profile.cjs http://localhost:8080/ vault
```

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.6 | 2 | 2 | 30.39 |
| Desktop zoom | 43.5 | 10.1 | 11581 | 8.62 |
| Desktop inside | 48.8 | 17 | 15568 | 11.29 |
| Fold overview | 59.9 | 2 | 2 | 11.56 |
| Fold zoom | 56 | 9.8 | 9808 | 6.47 |
| Fold inside | 57 | 18 | 10924 | 10.1 |

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Original, 5 | Desktop detail | 59.9 | 2 | 2 | 30.39 |
| Original, 5 | Desktop zoom | 49.5 | 9.3 | 5359 | 8.62 |
| Original, 5 | Fold detail | 59.9 | 2 | 2 | 11.56 |
| Original, 5 | Fold zoom | 59.9 | 9.2 | 2589 | 6.47 |
| Animated vault, 5 | Desktop detail | 60 | 2 | 2 | 30.39 |
| Animated vault, 5 | Desktop zoom | 57 | 8.8 | 5104 | 8.62 |
| Animated vault, 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Animated vault, 5 | Fold zoom | 60 | 9.2 | 2599 | 6.47 |


The four close views stayed near 60 FPS after settling. The vault close-up zoom increased from 49.5 to 57 desktop FPS in this run, with the number of submitted faces depending on the pose when sampled. The wider zoom and ride regressed to 43.5 and 48.8 desktop FPS. The interior test submitted fewer triangles and the adaptive software preview ended at 591 × 369. First-motion stalls and the loss of fine detail at that resolution are still visible. These single profiles use real browser time. The functional test for the progress indicator uses a controlled clock.

## First input after a cold start

The first software-rendered motion preview now ends with an explicit WebGL flush. This submits the commands for that preview before the switch to a supersampled frame. A restored context also gets one flush. Hardware renderers keep their normal submission path. All subsequent previews run without the new hint. Measurements below compare the same KV build in fresh browser profiles, with no flush, a flush on every motion frame, and one flush at the first preview. All three retain the existing reflection submission.

Run `TRIALS=3 node tests/settle.cjs before-url always-url first-url` with the three builds. Each value is the median of three cold Chromium runs at the given viewport width. The timing test reads one pixel to separate work on consecutive frames. The site itself does no pixel readback for presentation. The first column of times includes loading. The following columns measure the first wheel frame, the first return to full resolution, and the typical wheel and redraw costs after those stages. All times are milliseconds.

| WebGL submission | Width | Cold | First wheel | First redraw | Warm wheel | Warm redraw | Full triangles |
|---|---:|---:|---:|---:|---:|---:|---:|
| Default | 1360 | 1967.5 | 141.0 | 84.2 | 18.8 | 57.5 | 43430 |
| Every preview | 1360 | 2061.2 | 22.7 | 86.2 | 19.3 | 57.1 | 43430 |
| First preview | 1360 | 2109.8 | 20.3 | 83.8 | 19.7 | 56.5 | 43430 |
| Default | 344 | 1855.1 | 131.2 | 53.7 | 11.5 | 26.8 | 43011 |
| Every preview | 344 | 1983.6 | 13.7 | 51.3 | 11.9 | 27.0 | 43011 |
| First preview | 344 | 1960.0 | 15.4 | 52.5 | 12.1 | 28.2 | 43011 |

All full redraws used 31 draw calls. Most of the first wheel delay moves into loading, which took an additional 142.3 and 104.9 ms at desktop and fold widths. The first redraw still exceeds a 16.7 ms frame budget. Extra submissions after the first preview showed little benefit.

The real-time check `TRIALS=3 node tests/motion.cjs before-url first-url` reverses order between trials, sends one wheel event every 32 ms for 3.1 seconds and counts animation callbacks. These are desktop measurements. Each pair of tests used the same browser process. The maximum frame interval for the revised build was still 166.7 ms. The callbacks include frames between wheel events when the scene can be reused.

| Preview submission | FPS by run | Median FPS | Worst frame by run in ms | 95th percentile by run in ms |
|---|---|---:|---|---|
| Default | 53.48, 52.83, 52.51 | 52.83 | 216.7, 283.4, 283.2 | 16.8, 16.7, 16.7 |
| First preview | 55.73, 57.99, 58.30 | 57.99 | 166.7, 100.0, 83.3 | 16.7, 16.7, 16.7 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 59.9 | 9.2 | 10116 | 8.62 |
| Desktop inside | 60 | 17 | 16536 | 12.62 |
| Fold overview | 59.9 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 9.7 | 9659 | 6.47 |
| Fold inside | 59 | 18 | 11345 | 10.47 |

The isolated standard profile includes a 4.2-second approach before measuring the interior. Desktop motion finished at 788 × 492, up from 591 × 369 on the preceding run. The change in texture use reflects the larger buffers still held at the end of the measurements. A 60 FPS average after the approach can coexist with a longer first frame on entering a new view.

## Inspecting query, key and value projections

The selected channel now exposes the dot product, optional rotary pair and storage error. The expression uses the actual model weights, including encoder projections and the learned checkpoint. The browser builds the product list when the inspector opens. The new controls add no WebGL resources or per-frame draw calls.

Across 96 model and storage combinations, the unit test recomputes 89,856 scalars from 1,216,512 individual products. It checks 20,736 rotations, 18,432 reconstructed channels and 16,200 values changed by finite-precision storage. The tests allow a small tolerance on trigonometric results. The panel rounds its summaries for reading and keeps full precision available for each term.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.2 | 2 | 2 | 30.39 |
| Desktop zoom | 58.3 | 9.3 | 10288 | 8.62 |
| Desktop inside | 56 | 17 | 15918 | 12.05 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 59.9 | 9.7 | 9657 | 6.47 |
| Fold inside | 58.7 | 18 | 11285 | 10.47 |

Chromium checked 34 actual taps in the live encoder and decoder panels and all 448 product rows they opened. The interior measured 56 FPS on desktop and 58.7 on the fold, down from 60 and 59. The desktop adaptive preview ended at 709 × 443. That smaller render target reduces the texture estimate and can soften text inside the machine during movement. The panel itself stays at the browser's resolution.

## Weighted attention during playback

A single dynamic point buffer follows the same curves as the attention ribbons. The decoder reuses it for self-attention and the encoder bridge. The encoder uses it on its two visible query rows. The buffer can hold 544 simultaneous causal edges with seven samples per trail. It adds one draw during transfers, writes only the active range and allocates no textures. The frame test matched 126,000 samples and excluded 43,440 masked or previously computed edges.

The first intensity setting obscured the center of the head bank. In a fixed 356 × 310 crop, 5,312 to 7,090 pixels had all three channels above 237 at 33%, 57% and 79% through the operation. The lower gain brought the range down to 1,436 to 1,971. The previous ambient-only version had 567 to 761 such pixels. These are three paused views of one prompt. Dense prompts with every query enabled can still have overlapping light.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 30.39 |
| Desktop zoom | 59.3 | 9.2 | 10223 | 8.62 |
| Desktop inside | 60.1 | 17.1 | 16121 | 12.05 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 9.7 | 9661 | 6.47 |
| Fold inside | 58.5 | 18.2 | 11333 | 10.47 |

The two viewport tests read 4,734 pulse positions and weights from WebGL over 54 steps, then paused and verified that the points held their coordinates. Interior draw counts increased by 0.1 on desktop and 0.2 on the fold when averaged over the ride. The texture estimate stayed constant. The desktop run reached 60.1 FPS at the same 709 × 443 internal resolution as the previous run. This reflects one adaptive sample, with no evidence that adding lights improves rendering speed.

## Playback speed and operation stepping

Run and Fly through now use one continuous pass clock for beam positions, travelling vectors, vault writes, the active timeline band and the tracking camera. Changing rate shifts the origin of that clock and leaves the displayed operation in place. The timeline builds a small SVG once per pass, with one rectangle per operation. It changes a highlight on each step and has no GPU texture or WebGL draw cost.

11,592 timing checks cover rate changes at boundaries, scrubbing, encoder approaches and incremental decoding. The browser test reads the clocks and token poses with simulated timing. Its displayed FPS cannot be used as a performance measurement. The independent runs below use real browser time.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.8 | 2 | 2 | 30.39 |
| Desktop zoom | 43.2 | 10.1 | 11642 | 8.62 |
| Desktop inside | 41.2 | 17.1 | 15808 | 11.29 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 9.7 | 9673 | 6.47 |
| Fold inside | 57.9 | 18.1 | 10689 | 10.1 |

Desktop zoom dropped to 43.2 FPS and the interior to 41.2 under high CPU load. The host reported 42 to 46 runnable or blocked tasks on a one-minute average with 20 logical CPUs at the start and end of the paired test. In one browser with four three-second trials per build, reversing order between rounds, median zoom was 41.54 FPS for 83a3509 and 44.66 FPS for this version. Both had a median 95th-percentile frame gap of 33.4 ms. The median longest gap increased from 100.0 to about 125 ms. Neither version sustained 60 FPS on this workload. The earlier 60.1 FPS desktop flight was a separate run. CPU contention was not recorded for it. The browser also matched all 94 requested step positions and 28 speed changes and found no control overlaps in the 37 tested layouts.

## Feed-forward cells in the stack

The three decoder blocks now expose 336 activation cells for the final token. They have octagonal profiles and one material batch. On software rendering, only the indices of potentially visible faces are uploaded while the camera moves. All front faces survived the geometry test, which kept 180,128 of 366,912 candidate triangles across its sample views. The independent picking check compared 13,104 rays to the mesh and found 12,987 matching hits and 117 matching misses. The numerical test checked 53,760 activations and 960 paths.

For the preceding playback build, [the successful Pages run](https://github.com/jaher/transformer-visualized/actions/runs/51878605808) listed 83a3509 as its head. All 17 deployed files matched 06d6a30 byte for byte, including the 872,796-byte bundle. The workflow metadata alone does not establish which version was live.

The live browser also passed 54 test scripts for that version. For the chamber comparison, the camera looks down at block two with a five-token prompt. The next table uses the same target and offset in both builds.


| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Original, 5 | Desktop detail | 60 | 2 | 2 | 30.39 |
| Original, 5 | Desktop zoom | 60 | 9.2 | 6966 | 8.62 |
| Original, 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Original, 5 | Fold zoom | 59.7 | 9.2 | 2188 | 6.47 |
| Machined cells, 5 | Desktop detail | 60.2 | 2 | 2 | 30.39 |
| Machined cells, 5 | Desktop zoom | 59 | 9.8 | 7759 | 8.62 |
| Machined cells, 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Machined cells, 5 | Fold zoom | 60.2 | 9.7 | 2528 | 6.47 |

The full overview and the standard ride follow.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 30.39 |
| Desktop zoom | 54.4 | 9.8 | 11338 | 8.62 |
| Desktop inside | 60.2 | 18.1 | 18339 | 12.05 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10624 | 6.47 |
| Fold inside | 59.6 | 19.2 | 11518 | 10.1 |

All 27 gate, up, product, down and expert taps selected the expected final-token row and contribution. Close-up zoom measured 59.0 desktop and 60.2 fold FPS. The extra geometry added about one draw in the standard ride. It reached 60.2 desktop FPS at 709 × 443 and 59.6 on the fold. Host load was lighter than during the preceding build, so this does not establish a speedup. Desktop overview zoom still missed 60 FPS.

## Following a product into the down projection

The cell tracks, their wire geometry, and the coordinates for picking all use the same paths. The existing interleaved particle buffer also serves the decoder’s feed-forward step. A lead carries a single signed contribution, including the selected expert’s probability. Down shows the sum over the full expansion. Each sign is preserved in the buffer. Particle energy uses the square root of the hyperbolic tangent of the magnitude to keep the display readable.

The CPU test sampled 6,096 leads and cells over 4,848 playback positions. It checked 803,136 generated samples. The independent browser test reads the buffer bound by the WebGL draw call.

For the isolated feed-forward test, use the `OPERATION=17` command in the README with the default trained five-token decoder. The script seeks to operation 17 of 29, waits for a settled camera, then runs at 0.1×. Measurements cover 2.1 seconds of real time. It checks the selected operation before and after the interval. For a shorter operation, reduce `WINDOW_MS`. The scripted screenshots follow the measurement. Draw and triangle counts include the pass through the cached scene and the five live token packets.

| Build, 5 tokens | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before | Desktop detail | 59.9 | 2 | 2 | 30.39 |
| Before | Desktop operation | 59.9 | 3 | 542 | 31.72 |
| Before | Fold detail | 60 | 2 | 2 | 11.56 |
| Before | Fold operation | 59.9 | 3 | 542 | 12.9 |
| Animated | Desktop detail | 59.9 | 2 | 2 | 30.39 |
| Animated | Desktop operation | 59.9 | 4 | 542 | 31.72 |
| Animated | Fold detail | 60.2 | 2 | 2 | 11.56 |
| Animated | Fold operation | 59.9 | 4 | 542 | 12.9 |

One point draw lights the selected step. It adds no triangles or texture allocations. Both versions measured 59.9 FPS on desktop and fold during this isolated operation. The six measurements below include camera movement and adaptive resolution.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.6 | 2 | 2 | 30.39 |
| Desktop zoom | 56.4 | 9.8 | 11320 | 8.62 |
| Desktop inside | 60.2 | 18.3 | 17282 | 11.29 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10624 | 6.47 |
| Fold inside | 60.1 | 19.3 | 12436 | 10.47 |

The browser matched 13,524 signed samples on the GPU over 108 frames and 45 direct taps on the cells and their connections. Desktop inside held 60.2 FPS by reducing the surface from 709 × 443 to 591 × 369. Fold inside measured 60.1 FPS. Its higher preview resolution cost 0.37 MiB. The 56.4 desktop zoom still misses 60 FPS. These real-time results exclude the tests that advance a controlled clock.

## Choosing a renderer across browsers

When the standard WebGL renderer string already identifies a software rasterizer, the scene can use its CPU-specific batches directly. Generic WebKit strings can still use the optional renderer extension to detect SwiftShader. When no usable description is available, the scene falls back to hardware instancing. Nine synthetic adapter cases check both the choice and the number of extension calls.

The browser smoke test samples a strip of the actual WebGL color buffer in the overview, at the attention heads, on a 344 × 790 viewport and in the encoder–decoder view. It also reads the sixteen-channel weighted value panel and uses touch to search all 256 records. On Linux ARM64, Firefox 162.0.1 and WebKit 27.2 passed locally with Mesa software rendering on a virtual X display. I measured one browser at a time after the regression tests finished. The left value is the previous build, the right value uses the standard renderer query first, and a single value means the two readings were equal. The display was 1360 × 850 or 344 × 790 at device scale 1. Render size is the WebGL drawing buffer, which can be smaller than the viewport.

The profiler starts flight in the page and records the scrubber before and after the 3.1 second sample. Both readings must land inside the same ride and show progress. This avoids counting frames of the output view if a browser is late returning from a click. The first desktop WebKit reference screenshot showed the output, so that window was discarded and every engine was rerun with the playback guard. An earlier Firefox run on the updated build measured 54.8 FPS on fold zoom and 47.7 on fold flight. Single-run differences include variability on the host.

| Engine | View | FPS | Draws | Triangles | Texture MiB | Render size |
|---|---|---:|---:|---:|---:|---:|
| Firefox | Desktop overview | 59 | 2 | 2 | 30.39 | 1360×850 |
| Firefox | Desktop zoom | 58 → 57 | 9.9 → 10.1 | 11516 → 11719 | 8.62 | 788×492 |
| Firefox | Desktop inside | 57.7 → 56.8 | 18.3 | 17869 → 17876 | 11.29 | 591×369 |
| Firefox | Fold overview | 59 → 59.3 | 2 | 2 | 11.56 | 344×790 |
| Firefox | Fold zoom | 58.6 → 59 | 10.4 | 10856 → 10796 | 6.47 | 344×790 |
| Firefox | Fold inside | 59 | 19.3 | 12430 → 12437 | 10.47 | 344×790 |
| WebKit | Desktop overview | 50.8 → 50 | 2 | 2 | 30.39 | 1360×850 |
| WebKit | Desktop zoom | 21.5 → 21.2 | 26.4 → 27 | 85908 → 88032 | 11.51 → 9.8 | 1360×850 |
| WebKit | Desktop inside | 25.8 → 25.7 | 20.3 | 54844 | 13.97 | 1360×850 |
| WebKit | Fold overview | 60.2 → 59.9 | 2 | 2 | 11.56 | 344×790 |
| WebKit | Fold zoom | 41 → 38.3 | 21 → 22.7 | 68723 → 74833 | 8.53 | 344×790 |
| WebKit | Fold inside | 50.1 → 50.6 | 20.3 | 54844 | 10.43 | 344×790 |

WebKit on this machine describes its Mesa device as “Apple GPU”, so this change alone leaves it on the instanced path. It spends 54,844 triangles per frame inside the decoder and falls short of 60 FPS. This test used Playwright’s Linux build. It does not measure a physical Apple device.

The standard comparison below uses Chromium 156 with SwiftShader.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 30.39 |
| Desktop zoom | 59.6 | 9.7 | 11152 | 8.62 |
| Desktop inside | 58.5 | 18.3 | 17914 | 11.29 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10628 | 6.47 |
| Fold inside | 60 | 19.3 | 12439 | 10.47 |

All 57 Chromium scripts passed, including all 256 records. The guarded desktop flight measured 58.5 FPS with an internal buffer of 591 × 369. The fold stayed at 60 FPS at 344 × 790. The earlier desktop sample was 60 FPS at 788 × 492. The tighter timing check still leaves run-to-run variation. The largest remaining gap is WebKit moving through the fully instanced scene.

## Maintaining motion on anonymously reported GPUs

WebKit on this host reports a generic device name. A first experiment rebuilt the geometry once the animation slowed, producing a 291 ms frame on a busy desktop. That version was discarded. The new path prepares compact, clipped geometry once at startup for generic GPU names. Auto begins at full motion quality and may reduce resolution without replacing any geometry. Recognized hardware still uses instancing. An unavailable device name with no optional renderer extension still falls back to the hardware path.

The monitor checks motion in groups of twelve consecutive intervals. It requires a mean above 20.5 ms, at least four intervals over 23 ms and either a spread above 6 ms or a peak above 39 ms. It ignores idle frames, hidden tabs, long gaps and isolated hitches. Uniform 30 Hz pacing stays at full quality. A busy system can still trigger the smaller budget on a capable device. Cinematic overrides that choice.

The automated replay uses a controlled clock and renderer descriptions in Chromium to reproduce both paths. At 1360 × 850 and 344 × 790 it compares the camera matrices, token buffers and playhead for 34 frames each. It also starts a second prompt. The number of submitted box instances excludes the boxes already merged into indexed meshes. The triangle figures below count the work on both paths.


| Engine | View | FPS | Draws | Triangles | Texture MiB | Render size |
|---|---|---:|---:|---:|---:|---:|
| Firefox | Desktop overview | 59 | 2 | 2 | 30.39 | 1360×850 |
| Firefox | Desktop zoom | 57 → 54.8 | 10.1 | 11719 → 11827 | 8.62 | 788×492 |
| Firefox | Desktop inside | 56.8 → 53.2 | 18.3 | 17876 → 17878 | 11.29 | 591×369 |
| Firefox | Fold overview | 59.3 → 59 | 2 | 2 | 11.56 | 344×790 |
| Firefox | Fold zoom | 59 | 10.4 → 10.3 | 10796 → 10687 | 6.47 | 344×790 |
| Firefox | Fold inside | 59 | 19.3 | 12437 → 12440 | 10.47 | 344×790 |
| WebKit | Desktop overview | 50 → 45.7 | 2 | 2 | 30.39 | 1360×850 |
| WebKit | Desktop zoom | 21.2 → 31.8 | 27 → 13.2 | 88032 → 17000 | 9.8 → 8.48 | 1360×850 → 788×492 |
| WebKit | Desktop inside | 25.7 → 32.9 | 20.3 → 18.3 | 54844 → 17814 | 13.97 → 11.29 | 1360×850 → 591×369 |
| WebKit | Fold overview | 59.9 → 60 | 2 | 2 | 11.56 | 344×790 |
| WebKit | Fold zoom | 38.3 → 56.7 | 22.7 → 10.1 | 74833 → 10959 | 8.53 → 6.43 | 344×790 |
| WebKit | Fold inside | 50.6 → 52.8 | 20.3 → 19.3 | 54844 → 11841 | 10.43 → 10 | 344×790 |

The controlled replay switched on frame 12 in both viewports. The full-quality desktop run submitted 4,704 box instances and the compact run 27. On the fold the comparison was 7,116 and 16. Both replayed the same 16-value packets. In a separate 6.5 s WebKit wheel test, the last 3.3 s measured 35.3 FPS on desktop (39 ms p95, 44 ms maximum) and 58.8 FPS on the fold (27 ms p95, 34 ms maximum). The longest startup interval in that test was 74 ms.

The results below use the same Chromium route as the preceding release.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 57 | 9.7 | 11191 | 8.62 |
| Desktop inside | 58.5 | 18.3 | 17884 | 11.29 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10615 | 6.47 |
| Fold inside | 60 | 19.3 | 12442 | 10.47 |

The 58 Chromium scripts passed, including all 256 records. Chromium held 58.5/60 FPS inside the machine on desktop/fold. Its desktop zoom and Firefox’s desktop ride both ran slower in this sample. WebKit’s desktop ride improved from 25.7 to 32.9 FPS, still well below 60 FPS. A separate WebKit page clearing a single empty WebGL canvas at 591 × 369 and displaying it at 1360 × 850 sustained 60 FPS. The remaining cost needs a comparison that includes the overlaid controls and the draw workload.

## A clear view for flights and tours

The presentation controls leave the camera, model and playback clock in place. The browser script checks the header at 45 sizes, enters and leaves fullscreen when available, freezes a running flight and compares the playhead after restoring the controls. It uses a simulated gamepad, opens the map, switches to a 344-pixel touch viewport, steps through a captioned tour and opens the inspector. The normal profile keeps the complete interface visible for comparison with prior releases.

In a separate 1360 × 850 WebKit wheel test, I alternated the interface and clear view, then ran the same comparison with WebGL draws temporarily replaced by a clear. Each of eight 2.45 s windows followed a 400 ms settling interval. WebKit used a 788-pixel drawing buffer throughout. With the controls visible the two normal runs reached 38.7 and 37.9 FPS. Clear view reached 52.8 and 51.8 FPS. Clearing the buffer without drawing geometry reached 60 FPS in all four windows. These runs submitted different average draw counts (10.1–10.2 versus 9.1–9.2) and the zoom phase varied. They suggest testing moving labels and compositing independently before attributing the difference to individual elements.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 55.1 | 9.7 | 11233 | 8.62 |
| Desktop inside | 59.4 | 18.3 | 18556 | 12.62 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 59.9 | 10.3 | 10627 | 6.47 |
| Fold inside | 59.4 | 19.3 | 12064 | 10.13 |

All 59 Chromium scripts passed, including all 256 records. Desktop and fold flights reached 59.4 FPS. Adaptive desktop resolution stayed at 788 × 492 in this run, up from 591 × 369. Desktop zoom fell from 57 to 55.1 FPS. Fullscreen availability depends on the browser and embedding permissions. Fold and controller inputs were simulated.

## Feed-forward detail above the experts

The raised view uses the same metal and light shader as the decoder. It keeps all 112 cells in one mesh, computes sight lines in world coordinates and tests the actual cylinder faces for pointer hits. A rose band on the lid makes negative signs visible from above. The deck now clears the tallest possible expert by more than 0.3 scene units. The camera, connected leads and focus lighting all follow its new height.

Across the model cases, 53,760 activations included 26,533 negative caps. Tests checked spacing, bank scales, the expert clearance, the SiLU product and the routed sum. Chromium selected a cap and a junction in all four banks on desktop and fold. All 16 contacts opened the expected token, layer, neuron, output and contribution.

The extra comparison below opens block two in MoE mode with the five-token default prompt. The standard flight follows it.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 59.6 | 3 | 2 | 33.06 |
| Before, 5 | Desktop zoom | 56.7 | 12.4 | 16552 | 11.29 |
| Before, 5 | Fold detail | 59.9 | 3 | 2 | 14.23 |
| Before, 5 | Fold zoom | 59.6 | 12.9 | 12675 | 9.13 |
| After, 5 | Desktop detail | 60 | 3 | 2 | 33.06 |
| After, 5 | Desktop zoom | 55 | 12.9 | 13063 | 11.29 |
| After, 5 | Fold detail | 60.2 | 3 | 2 | 14.23 |
| After, 5 | Fold zoom | 60 | 13.3 | 10497 | 9.13 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 59.6 | 9.7 | 11153 | 8.62 |
| Desktop inside | 59.8 | 18.3 | 18064 | 11.58 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 59.6 | 10.3 | 10685 | 6.47 |
| Fold inside | 60 | 19.3 | 12461 | 10.47 |

The 60 local browser scripts passed, including all 256 records. Inside the decoder, Chromium reached 59.8/60 FPS on desktop/fold, using a 638 × 399 preview on desktop. MoE zoom submitted about 21% fewer triangles on desktop and 17% fewer on the fold. It added roughly half a draw per frame and desktop MoE zoom slowed from 56.7 to 55 FPS. Short cells can still be hidden when looking along the bank. Their values remain accessible through the channel and neuron selectors.

## Signed contributions to the Down projection

For each of the 16 outputs, two rails show the positive and negative totals. The model still computes the dot product in neuron order, then multiplies it by the selected route probability. The visual split groups the signed terms after weighting, so floating-point rounding can affect the final few bits. The displayed net uses the actual model output.

The numeric checks compare 245,760 routed terms, 15,360 signed rails and 7,680 output sums. The browser test opens 12 rails, verifies the largest positive or negative term, checks 210 terms and totals and changes the selected neuron 18 times. It checks the resulting scroll position and focus inside the inspector. The additional profile repeats the five-token MoE view in block two.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 60 | 3 | 2 | 33.06 |
| Before, 5 | Desktop zoom | 55 | 12.9 | 13063 | 11.29 |
| Before, 5 | Fold detail | 60.2 | 3 | 2 | 14.23 |
| Before, 5 | Fold zoom | 60 | 13.3 | 10497 | 9.13 |
| After, 5 | Desktop detail | 49.7 | 3 | 2 | 33.06 |
| After, 5 | Desktop zoom | 18.2 | 14.3 | 15657 | 11.29 |
| After, 5 | Fold detail | 59.9 | 3 | 2 | 14.23 |
| After, 5 | Fold zoom | 59.9 | 13.3 | 11051 | 9.13 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 54.2 | 9.9 | 11542 | 8.62 |
| Desktop inside | 38.8 | 18.3 | 17691 | 11.29 |
| Fold overview | 59.9 | 2 | 2 | 11.56 |
| Fold zoom | 59.9 | 10.3 | 10632 | 6.47 |
| Fold inside | 54.2 | 19.3 | 11802 | 10 |

All 61 local Chromium scripts passed, including 256 records. Desktop zoom in the MoE chamber fell to 18.2 FPS in the first run. The inside flight fell to 38.8/54.2 FPS on desktop/fold. The host had about 30 runnable or blocked tasks on a one-minute average with 20 logical CPUs. Neither the desktop nor the fold met the flight target in this sample.

To separate run variability from the cost of the new lights, I alternated builds in a single browser, reversing the order between trials. Each trial opened the scene directly and measured 3.1 seconds on a real browser clock. These runs skip the earlier visit to Attention and use fewer textures. Two interior flights per version gave 25.8 and 56.1 FPS before, 45.9 and 41.9 after. Both used 18.3 draws and 8.63 MiB. Four MoE zoom trials per version moved from 53.8 to 51.1 median FPS, 12.95 to 13.55 draws and 13,165 to 14,620 triangles at the same 11.04 MiB. The slowest frame with the rails took 300 ms. The extra geometry is a cost in close view. The different results across trials leave the exact timing effect uncertain.

## Signed products on the unembedding wall

The 304 lights share the attention matrix draw. Each quad has a normalized signed value and a threshold for the illuminated arc. At distance, the shader fades the fine steel rim and ring into a uniform light. The picking code first checks one box around the whole surface, then resolves a cell in constant time. The two faces use the same token and channel coordinates.

The independent checks cover 1,216 logits, 19,456 products and 38,912 two-sided contacts. The browser test includes 14 physical taps, 46 factor checks and 38 probabilities. The close-up below places the camera on the input side of the wall.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 60 | 2 | 2 | 30.39 |
| Before, 5 | Desktop zoom | 60.2 | 8.7 | 905 | 8.62 |
| Before, 5 | Fold detail | 59.9 | 2 | 2 | 11.56 |
| Before, 5 | Fold zoom | 60 | 9.2 | 885 | 6.47 |
| After, 5 | Desktop detail | 59.9 | 2 | 2 | 30.39 |
| After, 5 | Desktop zoom | 57.4 | 9.2 | 1265 | 8.62 |
| After, 5 | Fold detail | 59.6 | 2 | 2 | 11.56 |
| After, 5 | Fold zoom | 59.9 | 9.7 | 1261 | 6.47 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 54.8 | 9.8 | 11445 | 8.62 |
| Desktop inside | 58.8 | 18.3 | 18302 | 12.05 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10625 | 6.47 |
| Fold inside | 60 | 19.3 | 12494 | 10.47 |

All 62 local Chromium scripts passed. During close zoom the desktop rendered 360 more triangles on average at 57.4 FPS. Fold zoom increased by 376 triangles at 59.9 FPS. Memory in this view stayed the same. The flight through the stack recovered to 58.8 and 60 FPS. Host load and dynamic resolution vary, so this timing change cannot be attributed to the new material. The free camera still allows downstream beams to cross a product at this angle. The next increment gives the surface its own unobstructed framing.

## Inspecting the projection wall at Output

The camera fits the final state, all 304 signed products, the rank and channel labels and the 19 logits into the available space. Zoom targets a single term using the same column coordinates as the physical wall. The outlined term, inspector and shared link use the same rank and channel.

The browser test covers 5,785 on-screen tile centers across 16 viewports, 15 direct taps, zoom, a simulated controller, orientation changes and link restoration. The first table measures the raised wall with a five-token prompt. The second uses the standard route.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Logits, 5 | Desktop detail | 60.2 | 2 | 2 | 33.06 |
| Logits, 5 | Desktop zoom | 55.1 | 12.8 | 2271 | 11.29 |
| Logits, 5 | Fold detail | 60 | 2 | 2 | 14.23 |
| Logits, 5 | Fold zoom | 60 | 13.9 | 8226 | 9.13 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 30.39 |
| Desktop zoom | 54.5 | 9.9 | 11499 | 8.62 |
| Desktop inside | 58.4 | 18.3 | 18586 | 12.62 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10610 | 6.47 |
| Fold inside | 60 | 19.3 | 12475 | 10.47 |

All 63 local Chromium scripts passed. Both overviews hit 60 FPS and desktop flight stayed near 58 FPS at the same draw count. The fitted surface makes every term accessible without steering around the fan of beams. Its extra labels and geometry cost 2.67 MiB in the settled view compared with looking directly at the wall from the input side. The desktop zoom sample of 55.1 FPS still falls short. Each cell is small on the fold at full fit, so the selectors and Zoom are the more reliable touch targets.

## From final normalization to the skyline

The 304 products, 19 signed logits and 19 sampling probabilities use the existing trail buffer at different points on the operation clock. The tower bases, curved paths and roof positions come from the same geometry as the skyline. The raised view transforms those values onto the projection wall. Both paths use the active prompt, checkpoint and temperature.

The numerical test covers 912 logits, 1,275,264 trail samples and 3,456 frame states. The browser reads 31,360 samples from the submitted WebGL buffers across 60 controlled frames on desktop and fold, including held frames and both output views. The first table measures 1.85 seconds of operation 28, Logits, in the raised view at 0.1×. The second measures the standard route through the stack.

| Build, 5 tokens | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before | Desktop detail | 59.9 | 2 | 2 | 33.06 |
| Before | Desktop operation | 59.9 | 2 | 2 | 34.39 |
| Before | Fold detail | 60 | 2 | 2 | 14.23 |
| Before | Fold operation | 60.3 | 2 | 2 | 15.56 |
| After | Desktop detail | 59.3 | 2 | 2 | 33.06 |
| After | Desktop operation | 59.3 | 3 | 2 | 34.39 |
| After | Fold detail | 60 | 2 | 2 | 14.23 |
| After | Fold operation | 60.4 | 3 | 2 | 15.56 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 30.39 |
| Desktop zoom | 52.6 | 10 | 11753 | 8.62 |
| Desktop inside | 54 | 18.3 | 17913 | 11.29 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10607 | 6.47 |
| Fold inside | 58.4 | 19.3 | 12440 | 10.47 |

All 64 local Chromium scripts passed. The extra point draw during Logits kept the same estimated texture allocation and landed at 59.3 FPS on desktop and 60.4 on the fold. The interior flight stayed below target at 54 and 58.4 FPS. Auto reduced the desktop buffer to 591 × 369 during that flight. These are individual runs under variable host load.

## Input channels on the token cases

Each case shares the metal and light buffers of the surrounding structure. The front displays the raw embedding. The old contacts showed the sum of the embedding and the sinusoidal offset. The inspector keeps both values and the offset available.

The numerical tests check 396 closed cases, 16,632 faces, 57,024 rays, 1,984 sinusoidal offsets and 2,898 negative embedding channels. The browser taps 16 lights, including the dense 16-token fold view. The first comparison uses a fixed camera looking at the entrance.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 58.5 | 2 | 2 | 30.39 |
| Before, 5 | Desktop zoom | 43.1 | 11.4 | 5764 | 8.62 |
| Before, 5 | Fold detail | 59.9 | 2 | 2 | 11.56 |
| Before, 5 | Fold zoom | 60 | 9.7 | 2169 | 6.47 |
| After, 5 | Desktop detail | 54.9 | 2 | 2 | 30.39 |
| After, 5 | Desktop zoom | 27.9 | 13 | 6923 | 8.62 |
| After, 5 | Fold detail | 60.1 | 2 | 2 | 11.56 |
| After, 5 | Fold zoom | 59.9 | 9.7 | 2302 | 6.47 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.6 | 2 | 2 | 30.39 |
| Desktop zoom | 35.4 | 11.7 | 14309 | 8.62 |
| Desktop inside | 38.7 | 18.3 | 18228 | 11.29 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10716 | 6.47 |
| Fold inside | 51.7 | 19.3 | 12254 | 10 |

All 65 local Chromium scripts passed. The desktop timing dropped during this test. In a separate interleaved run with five trials of 72 frames per view, the median cost changed from 24.754 to 24.889 ms for overview motion, from 36.517 to 37.842 ms inside the machine and from 23.615 to 25.760 ms at the cases. That last view submitted 8,760 then 8,903 triangles with 16.375 draws in both builds. The trials overlap in all three views. Both revisions fell short of 60 FPS on this busy software renderer. The new case shader and geometry are most expensive near the entrance.

## Fitting the token cases into the open viewport

The input view uses the existing physical cases. The camera frames their outer corners and keeps the highlighted channel in view on a close approach. A shared link saves the view, token and channel, with prompt text optional.

The geometry test checks 24,448 corners. The browser checks 464 channel contacts and 96 controls in 16 viewports, including 4 direct selections, controller and keyboard input, rotation and link restoration.

The first pair of runs compares Bars with Tokens. The second table follows the standard route through the stack.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Bars, 5 | Desktop detail | 60 | 3 | 2 | 33.06 |
| Bars, 5 | Desktop zoom | 48.5 | 12.3 | 13935 | 11.29 |
| Bars, 5 | Fold detail | 60.2 | 3 | 2 | 14.23 |
| Bars, 5 | Fold zoom | 59.9 | 12.8 | 12987 | 9.13 |
| Tokens, 5 | Desktop detail | 60 | 2 | 2 | 30.39 |
| Tokens, 5 | Desktop zoom | 58.7 | 10.3 | 6078 | 8.62 |
| Tokens, 5 | Fold detail | 60 | 2 | 2 | 11.56 |
| Tokens, 5 | Fold zoom | 60 | 10.8 | 8380 | 6.47 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 30.39 |
| Desktop zoom | 59.6 | 9.7 | 11242 | 8.62 |
| Desktop inside | 58.1 | 18.3 | 18540 | 11.58 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10699 | 6.47 |
| Fold inside | 60 | 19.3 | 12377 | 10 |

All 66 local Chromium scripts passed. The Tokens camera submits fewer triangles and uses one fewer label texture than the Bars camera at rest. The moving views use adaptive resolution. The host was less busy during the standard run than during the preceding release, so the change in desktop FPS on that route cannot be attributed to this camera. Desktop flight still fell just short of 60 FPS.

## Lighting the input path

The Embedding step sends signed values across the faces and along the two shoulders. Position carries the combined values into the stream. RoPE still applies later, to queries and keys. The raised columns share the same clock as the physical cases. Prefix reuse keeps the old tokens still.

The checks follow 4,128 continuous channel paths through 318,732 samples, exclude 36,480 cached channels and inspect 900 frame states. The browser checks 16,296 GPU samples over 64 frames on desktop and fold, including pause and incremental decoding.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 59.6 | 9.7 | 11238 | 8.62 |
| Desktop inside | 58.4 | 18.3 | 18769 | 12.05 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10690 | 6.47 |
| Fold inside | 57.7 | 19.3 | 12883 | 10.47 |

All 67 local Chromium scripts passed. The new path uses the existing pulse draw. Desktop zoom remained at 59.6 FPS, and flight ran at 58.4 FPS with a 709 × 443 buffer compared with 58.1 FPS at 638 × 399. Fold flight dropped from 60 to 57.7 FPS at 344 × 790. In flight both paths allocated about 0.47 MiB more estimated texture memory in this sample. The timing measurements use a real clock. The frame-by-frame checks use a controlled clock to inspect writes.

## Position pairs at the entrance

The position arch uses the same projections and frequencies as the model. The geometry checks cover 1,360 markers, 65,270 curve samples, 5,440 rays, 9,600 angles and 3,840 projections. Browser checks include both faces, 12 taps and 92 full-precision rows across position and KV modes.

A separate interleaved trial compared drawing the face on its own with batching it into the existing instrument. Across five 72-frame runs the latter reduced the median for the overview from 19.426 to 18.604 ms and the average draws from 17.333 to 16.375. Inside the stack the median stayed near 19.6 ms with one fewer draw. Below, the first comparison looks directly at the position arch.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 60 | 2 | 2 | 30.39 |
| Before, 5 | Desktop zoom | 50.8 | 9.9 | 12094 | 8.62 |
| Before, 5 | Fold detail | 59.9 | 2 | 2 | 11.56 |
| Before, 5 | Fold zoom | 59.9 | 10 | 4077 | 6.47 |
| After, 5 | Desktop detail | 52.8 | 2 | 2 | 30.39 |
| After, 5 | Desktop zoom | 24.9 | 11.6 | 15521 | 8.62 |
| After, 5 | Fold detail | 59.9 | 2 | 2 | 11.56 |
| After, 5 | Fold zoom | 59.9 | 9.7 | 4353 | 6.47 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.6 | 2 | 2 | 30.39 |
| Desktop zoom | 58.6 | 9.8 | 11780 | 8.62 |
| Desktop inside | 51.1 | 18.3 | 18392 | 11.29 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10900 | 6.47 |
| Fold inside | 59.3 | 19.3 | 12991 | 10.47 |

All 68 local Chromium scripts passed. A separate alternating test repeated the same motion six times for each build with 72 frames per trial at a fixed width of 788 pixels. The median time changed from 33.900 to 34.339 ms inside the machine at 18.39 draws and 21,955 then 21,989 triangles. At the gate the median changed from 34.009 to 33.103 ms at 16.375 draws and 22,084 then 23,284 triangles. All four ranges overlapped. Both revisions were well over the 16.7 ms target on this loaded software renderer. The much larger single-run difference at the gate did not reproduce with matched views.

## Culling hidden faces of the frame

The frame now submits runs of triangles whose faces can point toward the camera. A conservative margin keeps silhouette faces at grazing angles. The color and normal attributes, triangle order and surface positions stay fixed. This optimization applies to the compact geometry path.

Across 552 views, all 311,004 required front triangles survived. Of 1,644,224 possible triangles the frame submitted 322,954. A second test compared 32 seeded WebGL captures at desktop and 32 at fold width across districts and the tracking shot. All 23,930,832 desktop pixels and 8,696,320 fold pixels matched their references exactly. The comparison uses the drawing buffers at their actual render resolutions.

In five interleaved trials per route, the 72-frame median with a synchronized WebGL read changed from 12.426 to 12.440 ms for overview motion, 15.483 to 15.433 ms for flight, and 18.882 to 18.650 ms with 16 tokens. The matched runs submitted 623, 1,166 and 1,381 fewer triangles respectively, with the same number of draws. The timings overlap, especially for the five-token views. The 16-token sample still exceeds the 16.7 ms budget.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 30.39 |
| Desktop zoom | 57.4 | 9.8 | 11305 | 8.62 |
| Desktop inside | 53 | 18.3 | 17325 | 11.98 |
| Fold overview | 60.3 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10581 | 6.47 |
| Fold inside | 58.6 | 19.3 | 11406 | 10.26 |

The 68 local browser cases passed, including all 256 station records. In this isolated Chromium run the desktop flight used a larger adaptive buffer, rising from 591 × 369 to 700 × 437. That increased its estimated texture use by 0.69 MiB. During flight the new pass drew about 1,067 fewer triangles per frame on desktop and 1,585 fewer at fold width. The desktop average of 53 FPS remains below the 60 FPS goal.

## Matching the position dials to KV writes

The hands in the entrance and the raised Position view share a phase. Sinusoidal offsets use the Position step. RoPE uses the projected pairs during the first KV step. Both preserve reused prefix angles. The animation interpolates between computed states.

The geometry checks cover 168,570 intermediate samples, 810 rotations, 3,248 retained hands in incremental mode and 1,800 frame states. The browser reads 5,544 GPU phase samples and checks 24 completed hands over 120 frames, both viewport sizes and all three position modes.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 2 | 2 | 30.39 |
| Desktop zoom | 49.5 | 9.8 | 11386 | 8.62 |
| Desktop inside | 54 | 18.4 | 16983 | 11.29 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10568 | 6.47 |
| Fold inside | 60 | 19.5 | 11629 | 10.47 |

All 69 browser cases passed locally. The desktop zoom run fell from 57.4 to 49.5 FPS. Five alternating 72-frame trials on a fixed clock gave overlapping zoom times, with medians of 14.29 and 14.97 ms and the same 21,067 triangles. The tracking shot changed from 15.55 to 16.54 ms at 20,823 triangles, with the position pulses adding 0.40 draws per frame in that interval. This leaves little headroom for 60 FPS. These controlled timings include a GPU synchronization and differ from the browser cadence in the table.

## Framing one position dial

Position can follow a selected token. The camera fits the physical dial into the space between the controls as the token count and viewport change. Hover captions respect the projected face. The geometry checks cover 226,304 corners and a minimum diameter of 89.4 CSS pixels in the tested configurations. Chromium checks 286 points, 110 controls and 5 direct taps, including rotation, edits, keyboard, controller and shared selections.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 58.6 | 2 | 2 | 30.39 |
| Desktop zoom | 46.4 | 10.1 | 11858 | 8.62 |
| Desktop inside | 35.1 | 18.5 | 16971 | 11.29 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 58.7 | 10.4 | 10829 | 6.47 |
| Fold inside | 55.3 | 19.5 | 11096 | 10 |

All 70 browser cases passed locally. Desktop flight fell from 54 to 35.1 FPS. To check that result, five alternating 72-frame batches used the same clock, camera path and 788-pixel render width. Median zoom costs were 28.89 ms before and 32.80 ms after, both at 16.38 draws and 21,067 triangles. The flight medians were 28.47 and 29.65 ms, both at 18.79 draws and 20,823 triangles. Flight times ranged from 25.83 to 31.58 ms before and 23.91 to 30.89 ms after. These ranges overlap. Host CPU pressure varied and both builds exceeded the 16.7 ms target in these trials.

## Sharpening text on the machine

Instrument labels now use the three color channels of a single atlas as independent coverage masks. Each channel gets a separate stencil, including for color emoji. Guard bands and bounded mip levels prevent edges from leaking into adjacent rows. The shader tracks screen derivatives so the labels also downsample smoothly at a distance.

At five words a token label grows from 244 × 39 to 984 × 158 texels. At sixteen it grows from 171 × 44 to 486 × 125. These are source dimensions at the same total texture allocation. Layout tests cover 20,880 rectangles and 324,864 gutter checks. Chromium reads 322 masks over 11,369,936 pixels, 371 quads and five simulated color glyphs. The first version was unstable at fold width. Using a bounded gradient kept the largest measured difference in the 20-pixel bins near the previous range.

The first comparison below focuses on one position dial. The following run uses the usual route.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 58.4 | 2 | 2 | 33.06 |
| Before, 5 | Desktop zoom | 51.8 | 11.5 | 15648 | 11.29 |
| Before, 5 | Fold detail | 59.9 | 2 | 2 | 14.23 |
| Before, 5 | Fold zoom | 60 | 11.8 | 14099 | 9.13 |
| After, 5 | Desktop detail | 59.9 | 2 | 2 | 33.06 |
| After, 5 | Desktop zoom | 57.7 | 11.5 | 15602 | 11.29 |
| After, 5 | Fold detail | 60 | 2 | 2 | 14.23 |
| After, 5 | Fold zoom | 60 | 11.8 | 14105 | 9.13 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.2 | 2 | 2 | 30.39 |
| Desktop zoom | 57.1 | 9.7 | 11243 | 8.62 |
| Desktop inside | 60 | 18.5 | 17233 | 11.29 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10580 | 6.47 |
| Fold inside | 59.7 | 19.5 | 11609 | 10.47 |

All 71 local browser cases passed. The close-up held the same estimated texture allocation at both screen sizes. The usual desktop zoom stayed under the target at 57.1 FPS. Flight recovered from 35.1 to 60 FPS on desktop and from 55.3 to 59.7 on the fold as host load dropped. The two runs differ in contention, so that change does not isolate the effect of lettering. The display still limits legibility for short text viewed from across the machine.

## Following the source expansion

Each of the three encoder banks exposes 32 products, 16 Down outputs and a highlighted path for the strongest contribution. The encoder reuses the cylinder material and keeps all banks in one draw. The checks cover 33,408 activations including 17,041 negative values, and 1,570,176 clearance tests. Chromium checks 18 contact points and 30 contributions, including 16 source tokens with a single decoder token.

A before/after screenshot check also exposed a distance fade that hid the input words in the overview. The display now uses the shorter projected face dimension in CSS pixels so packing other glyphs cannot change the fade. The Chromium check reads the finished frame at all ten tray centers across both sizes. It runs alongside the mask, bleed, color fallback and UV checks.

The first comparison faces an encoder MoE chamber. The decoder measurements follow it.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 60.3 | 2 | 2 | 30.39 |
| Before, 5 | Desktop zoom | 57 | 9.3 | 3471 | 8.62 |
| Before, 5 | Fold detail | 60.2 | 2 | 2 | 11.56 |
| Before, 5 | Fold zoom | 60.2 | 9.7 | 1663 | 6.47 |
| After, 5 | Desktop detail | 52 | 2 | 2 | 30.39 |
| After, 5 | Desktop zoom | 38 | 10.8 | 3997 | 8.62 |
| After, 5 | Fold detail | 59.6 | 2 | 2 | 11.56 |
| After, 5 | Fold zoom | 60.1 | 9.8 | 1511 | 6.47 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 2 | 2 | 30.39 |
| Desktop zoom | 52 | 9.9 | 11564 | 8.62 |
| Desktop inside | 25.9 | 18.4 | 16900 | 11.29 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 55.6 | 10.9 | 11442 | 6.47 |
| Fold inside | 45.4 | 19.5 | 11074 | 10 |

All 72 local Chromium cases passed, including repeat checks of the first 26 cases with the new label shader. The first live encoder link test on the prior release passed on retry. The harness now waits for the canonical address. The desktop encoder zoom measured 38 FPS. The standard flight measured 25.9 and 45.4 FPS. Software rendering under contention remains the main weakness.

In a separate controlled camera comparison, four alternating trials of 72 frames gave median renderer times of 21.59 → 22.53 ms in flight, 32.60 → 34.03 ms with two stacks and 38.96 → 33.17 ms at full length. The last two scenes drew 714 and 416 fewer triangles. Host CPU pressure rose from 8.8% to 56.4% over the experiment. These are rendering times with an instrumented clock and GPU synchronization, separate from the real-time FPS measurements.

## Following an encoder product during playback

The encoder reuses the particle buffer for the router, SiLU gate, up projection, product, selected term and Down outputs. The path tests check 1,321,128 samples, 12,924 endpoints and 7,200 frame states. In Chromium, 31,290 GPU samples across 204 frames matched the corresponding signed values for encoder and decoder.

A resource-heavy test also revealed that shader recovery could consume a running pass while the loading message was visible. The clock now preserves the last visible pose through context creation and both warmup frames. A browser test simulates a twelve-second driver delay, checks the first visible step, pauses immediately after playback advances, restores again at 344px and resumes through the on-screen control. The delayed run resumed at step 108 of 1,000, matching the last displayed step.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 58.4 | 2 | 2 | 30.39 |
| Desktop zoom | 42.8 | 10.6 | 12535 | 8.62 |
| Desktop inside | 58.9 | 18.4 | 17127 | 11.29 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 60 | 10.3 | 10570 | 6.47 |
| Fold inside | 60 | 19.5 | 11611 | 10.47 |

All 72 browser cases passed on the amended build, including reruns of the first 44 after the recovery fix. In a second delayed run, the last visible and first recovered steps both read 113. The decoder tracking shot recorded 58.9 and 60 FPS, up from 25.9 and 45.4. This change concerns the encoder path and recovery. Host load changed between runs, so the comparison cannot establish a speedup. Desktop attention zoom fell from 52 to 42.8 FPS and remains a weak spot.

## Opening a source token

The source cases now expose the raw channel values before any offset. The combined geometry tests cover 792 cases, 33,264 faces and 114,048 rays. Chromium verified 32 direct channel taps across both widths and both stacks. The source inspector includes the third encoder block.

The source, memory and prompt lights now account for their projected separation at the current viewing angle. In the 100 × 60 pixel patch above a full input row viewed end-on, 3,306 desktop and 2,772 fold pixels previously exceeded 230 in green. The updated pair had zero at either width, with green means of about 87 and 82. The new check reads the browser image at both sizes. A single input keeps its original intensity.

The first table measures the same end-on view with 16 tokens before and after the change. The second table uses the standard five-token prompt.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 16 | Desktop detail | 59.6 | 2 | 2 | 30.39 |
| Before, 16 | Desktop zoom | 57.7 | 9.4 | 7343 | 7.96 |
| Before, 16 | Fold detail | 60.2 | 2 | 2 | 11.56 |
| Before, 16 | Fold zoom | 60 | 8.7 | 2527 | 6.47 |
| After, 16 | Desktop detail | 59.9 | 2 | 2 | 30.39 |
| After, 16 | Desktop zoom | 56.3 | 9.4 | 7466 | 7.96 |
| After, 16 | Fold detail | 60.3 | 2 | 2 | 11.56 |
| After, 16 | Fold zoom | 60 | 8.7 | 2527 | 6.47 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 51.1 | 2 | 2 | 30.39 |
| Desktop zoom | 44.6 | 10.7 | 12848 | 8.62 |
| Desktop inside | 46 | 18.4 | 16906 | 11.29 |
| Fold overview | 60 | 2 | 2 | 11.56 |
| Fold zoom | 59.9 | 10.3 | 10562 | 6.47 |
| Fold inside | 59 | 19.5 | 11631 | 10.47 |

All 72 browser cases passed. The end-on desktop zoom recorded 56.3 FPS compared with 57.7, while the fold held 60. Desktop tracking slowed from 58.9 to 46 FPS with unchanged draw counts and a slightly smaller submitted mesh. The 344px run reached 59 FPS. The gap to the desktop target remains visible in these measurements.

## Turning between opposite faces

A move from behind the second expansion chamber could cross the camera pole and flip the frame. The camera now follows the shorter horizontal turn and interpolates elevation independently. A small rise and extra distance keep the stack in view on long transfers. The camera reaches the same position and target in 1.2 seconds with zero velocity and acceleration at the ends. It discards any unused orbit inertia while preserving the pose on screen.

For a half turn, the browser test reads the view matrix sent to WebGL every 50 ms. It then releases a 63 px drag and immediately requests a new flight. The numerical tests also sampled 1,764 reversible paths at 73 times each, including steep approaches, opposite faces and both zoom limits. The maximum orientation step at 60 Hz was 5.303°.

| Half turn | Prior peak step | New peak step | Prior release jump | New release jump |
|---|---:|---:|---:|---:|
| 1360 × 850 | 162.885° | 11.278° | 20.196° | <0.00001° |
| 344 × 790 | 164.392° | 11.278° | 21.730° | <0.00001° |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.1 | 2 | 2 | 30.39 |
| Desktop zoom | 59.3 | 9.7 | 11156 | 8.62 |
| Desktop inside | 45.7 | 18.5 | 17674 | 11.29 |
| Fold overview | 60.1 | 2 | 2 | 11.56 |
| Fold zoom | 56 | 10.7 | 11193 | 6.47 |
| Fold inside | 51.8 | 19.5 | 11062 | 10 |

All 73 local Chromium cases passed, including all 256 station panels. The previous flight samples were 46 and 59 FPS. The revised route shows more of the machine in mid-turn and still misses the 60 FPS target in motion. Each flight covers the same interval of the pass, but time-based camera samples and software renderer load can vary.

## Presenting a settled frame on software WebGL

When the image already matches the canvas and no sweep or blend is active, the renderer can copy the color buffer directly, then draw the animated particles. That replaces a two-triangle background draw with **one framebuffer blit**. The profiler counts these transfers separately. A first version could lose the copied image on the next particle draw because Chromium deferred a clear. The renderer now clears the back buffer before the copy. Six checks across real display frames found a maximum RGB difference of zero. A separate seeded WebGL comparison matched all 32,627,152 pixels in 64 frames at desktop and fold widths.

For a controlled comparison I alternated both builds in one Chromium process, warmed each view and synchronized with a pixel read on each side of a batch. These are five-trial medians for 60 frames each, at 1360 × 850.

| Settled view | Previous ms per frame | New ms per frame | Draws | Blits |
|---|---:|---:|---:|---:|
| Overview | 11.468 | 4.298 | 2 → 1 | 0 → 1 |
| Token entrance | 11.278 | 7.075 | 2 → 1 | 0 → 1 |

These timings measure throughput at rest. Motion, live highlights, resizing and refinement still use shaders. In a heavy concurrent run of the copy prototype, motion samples fell to 7.96, 14.16 and 15.74 FPS. The previous controller discarded gaps over 100 ms. The revised one responds to six consecutive slow software frames and ignores gaps over 500 ms. In a repeatable test at 125 ms intervals the moving surface stepped from 788 to 646 to 591 pixels wide, then returned to 1360. On a 344 px screen the offscreen widths were 200, 164, 150 and 344. All 68 sampled camera and packet states matched.

An early build applied this rule to reduced-motion jumps and dimmed four amber station borders below the 1.6% coverage threshold. The controller now excludes instant jumps and viewport cuts from timing feedback. In each viewport a sequence of 16 jumps immediately after slow wheel movement kept its normal preview width. All 512 station border checks passed without changing the threshold.

I repeated the five-trial comparison on the corrected build with the benchmark and the browser suite assigned separate CPU cores. Median frame time fell from 8.227 to 4.035 ms at rest and 9.993 to 6.705 ms at the entrance. The two sets of absolute times differ with load. Each pair compares identical CPU assignments and viewport sizes.

The HUD now measures submission intervals after the first image. The test delayed the first two frames by three seconds each, then measured 20 FPS, under 1 FPS during a real stall in the visible interval, and 10 FPS on resuming after 17 seconds hidden. These checks control time explicitly. The table below uses the browser clock.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.2 | 1 | 0 | 30.39 |
| Desktop zoom | 29.6 | 11.8 | 14308 | 8.62 |
| Desktop inside | 36.9 | 18.4 | 17075 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 59.1 | 10.3 | 10712 | 6.47 |
| Fold inside | 53.7 | 19.5 | 10976 | 10 |

All 73 local Chromium cases passed, including a field comparison for 256 stations. Firefox and WebKit passed the cross-browser sample. The overview takes one additional blit per frame. Zoom and flight take none. In the standard route desktop zoom dropped from 59.3 to 29.6 FPS. I checked the same two builds in two alternating trials of three batches per route, reversing the tab order for the second trial. Each batch contained 72 frames at 788 px wide. Across the six batches the median moving frame time was 22.75 → 22.11 ms for zoom and 32.07 → 30.97 ms for flight. The faster build changed with the trial order. Both submitted 21,067 triangles for zoom and 20,823 for flight. Motion still falls short of 60 FPS on this software renderer.

## Loading every station before opening the scene

The page requests the four JSON files in parallel with the WebGL script. Each response must carry the expected number of distinct, named entries. A failed or stalled read gets one fresh attempt after 240 ms, with a six-second timeout per request. A missing script or a second failed read exposes a reload button and a link to the reference. The reload keeps the location hash.

The numerical suite tested disconnection, HTTP 502, timeout, invalid JSON, a short list and a duplicate. Each case retried just one request and produced the exact 256 entries in order. A permanently incomplete list failed closed. The browser test delayed the script, observed four early requests and checked that a short attention list triggered one refresh. It then blocked the catalog and script in separate visits, reloaded at 344 px and recovered the Grouped-Query Attention entry. These faults are simulated within the test browser.

I also held the engine request in Chromium and captured the pending screen on a 1360 × 850 desktop and a 344 × 790 phone. The previous page started zero catalog requests while waiting. The new page started all four. After release each page fetched each file once and opened the same Grouped-Query Attention link. This checks request ordering independently of network speed.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 1 | 0 | 30.39 |
| Desktop zoom | 53.7 | 9.8 | 11487 | 8.62 |
| Desktop inside | 40.4 | 18.4 | 16938 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 59 | 10.3 | 10697 | 6.47 |
| Fold inside | 59 | 19.4 | 11175 | 10.1 |

All 74 local Chromium groups passed. Firefox and WebKit opened the 3D scene and inspected the same model and catalog. Desktop and fold flight measured 40.4/59 FPS, previously 36.9/53.7. The overview ran at 60/60 FPS with one frame copy and one particle draw. The loader changes request order. Frame rates vary with the host. Recovery still requires a working network connection.

## Fitting the machine between the controls

The home camera now fits seven bounding boxes to the perspective frustum. It uses the slopes of the unobstructed edges to solve for the closest distance and optical centre. A smooth blend brings the view back to the wide composition as the aspect ratio grows. The headings also use smaller type at very narrow widths.

I recorded interface rectangles in Chromium at 65 sizes. I projected 256 station centres and 56 corners of the cases and rails into each set. The previous camera left 48 centres within two pixels of a control or behind it, and at least one sampled corner crossed a boundary on 51 layouts. The new counts were zero for both. At 344 × 790 the minimum station margin increased from 20 to 24 CSS pixels and the nearest sampled corner went from 3 to 9. The automated regression test exercises 29 layouts. These checks cover the default home pose. Free flight can still take an object behind a control.

I repeated the layout check with both stacks turned on. The first revision hid at least one route on 19 of 76 screens, including Decoder at 320 × 568. The camera now leaves room for a row of three routes above the stacks on short screens, and reserves space for the heading on tall tablets. All three appeared on all 76 screens. The browser test checks the positions at 30 sizes and exercises the mouse and touch shortcuts.

A second sweep used copies of the actual overview markup and the camera and label code in a Chromium iframe. In 1,269 layouts per view it projected 324,864 single-stack station centres and 60,912 points of the dual-stack envelope. None fell under the main controls. All three route buttons remained visible and none of the tested control groups overlapped by more than one pixel in both dimensions. The iframe test measures layout independently of WebGL.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.2 | 1 | 0 | 30.39 |
| Desktop zoom | 51.9 | 10 | 11794 | 8.62 |
| Desktop inside | 55.2 | 18.4 | 17010 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 60 | 10.2 | 10213 | 6.47 |
| Fold inside | 59 | 19.4 | 11602 | 10.47 |

All 74 Chromium groups passed on the revised view, including the 414 × 392 Inspect target in the embedding and position views. Firefox and WebKit passed on desktop and fold layouts. Desktop and fold flight measured 55.2/59 FPS, previously 40.4/59. The overview ran at 60.2/60 FPS with one frame copy and one particle draw. The projection tests use composed home views. A free camera can still fly behind a control.

## Exploring the district strip by touch

The eleven icons identify the components on compact screens. A press on the strip temporarily uses the title area to show a district and the count drawn from its actual stations. Selection changes only on release. The preview uses the existing camera and adds no WebGL textures or draws.

Chromium checked all 55 title and count pairs across 280 × 620, 320 × 568, 344 × 790, 812 × 375 and 760 × 980. The test includes a slide, cancellation, leaving the strip, a tap, keyboard activation and the desktop mouse path. The same 65 overview layouts retained clearance for all stations and the sampled outer corners.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 1 | 0 | 30.39 |
| Desktop zoom | 59.7 | 9.7 | 11213 | 8.62 |
| Desktop inside | 56.8 | 18.4 | 17101 | 11.29 |
| Fold overview | 60.3 | 1 | 0 | 11.56 |
| Fold zoom | 60 | 10.2 | 10219 | 6.47 |
| Fold inside | 60 | 19.5 | 11617 | 10.47 |

All 75 Chromium groups passed. Firefox and WebKit loaded all 256 links and passed the desktop and fold checks. Desktop and fold flight measured 56.8/60 FPS, previously 55.2/59. The overview ran at 60/60.3 FPS with one frame copy and one particle draw. The compact strip uses smaller targets than the wide layout. Sliding across the strip gives a larger area for correcting a tap before release.

## Preparing the first camera move before opening the scene

A first visit started with a motion preview, even when the initial camera was stationary. The next frame hid the loader while the driver was still preparing the full view. In one trace the following submission arrived 907 ms later. Drawing only the full view moved the cost to the first wheel input. In an initial comparison it rose from 42 to 452 ms on desktop. Exercising the preview shaders on a tiny framebuffer still took 221 ms on that input.

For an initial camera jump on software WebGL, the first callback now runs the preview and the complete transition at the same pose. The loader stays on screen. The next callback can display the supersampled image from the cache, with particles moving independently. Live playback, hardware rendering and normal camera motion retain their paths. The FPS counter and the 1.2 second measurement interval are unchanged.

I ran three cold launches per build and size with Chromium and SwiftShader, alternating order alongside two other browser checks. I timed WebGL submissions from the first callback that hid the loader through a second after the initial FPS display. These medians measure time to reveal, that first displayed rate and the longest gap after reveal. Column pairs give the old and new results.

| Viewport | Reveal ms | First FPS | Longest gap ms |
|---|---:|---:|---:|
| 1360 × 850 | 2,333.7 → 3,101.5 | 29 → 60 | 611 → 28 |
| 344 × 790 | 2,548.3 → 2,939.8 | 33 → 60 | 378 → 23 |

In separate runs of `TRIALS=3 node tests/settle.cjs before-url after-url`, a readback synchronized the first image and each wheel step. Time to the first synchronized image went from 3,702 to 3,407 ms on desktop and 2,915 to 3,191 ms on the fold. First input rose from 46 to 50 ms and 21 to 27 ms. First full redraw rose from 176 to 188 ms and 86 to 96 ms. Later wheel steps cost 39.6 and 24.7 ms on the new build. These numbers include host contention. The paired startup tests do not predict uninterrupted flight speed.

I also fixed the browser tests for links to the dial, input and output wall. A shared link can drop the deployment query and reload the page. One production dial test probed targets that were still behind the loader. The tests now wait for the newly opened scene to dismiss it before taking measurements. The target assertions are unchanged.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 1 | 0 | 30.39 |
| Desktop zoom | 37.2 | 10.5 | 12529 | 8.62 |
| Desktop inside | 36.5 | 18.4 | 16666 | 11.29 |
| Fold overview | 60.2 | 1 | 0 | 11.56 |
| Fold zoom | 56 | 10.8 | 10853 | 6.47 |
| Fold inside | 41.9 | 19.5 | 10920 | 10 |

All 75 Chromium groups passed locally. The three reload cases passed again with distinct revision queries. Firefox and WebKit passed on desktop and fold layouts. Desktop and fold flight measured 36.5/41.9 FPS, previously 56.8/60. The overview ran at 59.9/60.2 FPS with one frame copy and one particle draw. Warming the pipeline adds time before the loader opens. The opening measurements above cover software WebGL. Live motion still misses 60 FPS on this renderer.

I repeated the flight measurement because the two desktop results differed by 20.3 FPS. With four other browsers working, the old and new builds managed 17.7/12.4 and 12.4/11.4 FPS on desktop/fold. With those browsers closed, I alternated the same two builds, using a fresh page and the same section of the flight each time. The first and second runs favored different builds. The loader change prevents the initial stall, but this test shows no consistent gain in continuous flight.

| Build | Desktop FPS | Fold FPS | Mean draws, desktop/fold | Mean triangles, desktop/fold | Mean texture MiB, desktop/fold |
|---|---|---|---|---|---|
| e2c7cb0 | 59.9, 48.3 | 53.9, 58.7 | 18.45/19.45 | 16,993/11,461 | 11.29/10.37 |
| ab115e3 | 43.7, 58.7 | 58.3, 56.4 | 18.5/19.4 | 17,318/11,229 | 11.29/10.24 |

## Reading normalized encoder memory

The 256 test towers have 12,288 pickable surfaces and 6,009 negative channel values. The camera test checks 2,176 rounded contacts on 16 screens, including 568 × 320. Chromium verified 20 roof and wall taps and 1,152 last-state and normalized channels, plus the existing 380 source, memory and cross-attention targets.

When I changed rendering quality and closed the settings panel with reduced motion enabled, the framing snapped into place while WebGL submitted a lower-resolution frame. The initial 1,360 × 850 test read a width of 819 instead of 1,604 after 680 ms on a busy host. A frame trace reproduced the change from 819 × 512 to 1,604 × 1,003. Immediate panel changes at rest now keep the selected resolution. The first twelve frames after closing held at 454 × 1,042 on the fold in Performance and 1,604 × 1,003 on desktop in Auto, both at DPR 2. The test still checks the settled size, aspect ratio, GL error state and rotation.

These samples use the same camera overlooking the memory towers with three source tokens and five decoder tokens. The zoom follows wall-clock time, so a faster run can submit a different mix of viewing angles. All measurements use Chromium software WebGL.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 59.9 | 1 | 0 | 30.39 |
| Before, 5 | Desktop zoom | 43.5 | 10.7 | 4733 | 8.62 |
| Before, 5 | Fold detail | 60 | 1 | 0 | 11.56 |
| Before, 5 | Fold zoom | 60 | 9.2 | 1263 | 6.47 |
| After, 5 | Desktop detail | 60 | 1 | 0 | 30.39 |
| After, 5 | Desktop zoom | 60 | 9.7 | 4233 | 8.62 |
| After, 5 | Fold detail | 60 | 1 | 0 | 11.56 |
| After, 5 | Fold zoom | 60 | 9.2 | 1225 | 6.47 |

The standard decoder route follows.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 1 | 0 | 30.39 |
| Desktop zoom | 53.5 | 9.8 | 11526 | 8.62 |
| Desktop inside | 58.7 | 18.5 | 17399 | 11.58 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 60 | 10.2 | 10212 | 6.47 |
| Fold inside | 60.1 | 19.5 | 11626 | 10.47 |

All 76 Chromium groups and the Firefox and WebKit samples passed. The data still contains all 256 records. Desktop and fold flight measured 58.7/60.1 FPS, previously 36.5/41.9. The overview ran at 59.9/60 FPS with one frame copy and one particle draw. Rates vary with host load. At maximum source length the towers overlap from some angles. Rotate to expose the other side or use the source and channel selectors.

## Carrying source inputs into the first gate

The source entrance connects 6,240 paths under the supported sequence lengths and position modes. Tests compare 463,932 samples across 1,080 states. Chromium inspected 36,904 GPU samples over 96 frames, including frozen states and reuse during incremental decoding.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 1 | 0 | 30.39 |
| Desktop zoom | 59.6 | 9.7 | 11218 | 8.62 |
| Desktop inside | 56.3 | 18.4 | 17271 | 11.29 |
| Fold overview | 59.9 | 1 | 0 | 11.56 |
| Fold zoom | 59.6 | 10.2 | 10221 | 6.47 |
| Fold inside | 58.1 | 19.4 | 11551 | 10.47 |

All 76 local Chromium groups passed, including all 256 panels. Firefox and WebKit passed on both layouts. Desktop and fold flight measured 56.3/58.1 FPS, previously 58.7/60.1. The overview ran at 60/59.9 FPS with one frame copy and one particle draw. Source flow is visible in encoder–decoder mode. Measurements use software WebGL and vary with host load.

## Filling the encoder memory towers

The source memory checks cover 36,864 junctions and 2,939,904 path samples over 2,040 states. Peak occupancy stayed at 3,584 of 3,808 available particles. Chromium checked 28,224 GPU samples over 12 frames including the pause and handoff to the decoder.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 1 | 0 | 30.39 |
| Desktop zoom | 52.5 | 10 | 11747 | 8.62 |
| Desktop inside | 57.9 | 18.5 | 17315 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 59.9 | 10.2 | 10211 | 6.47 |
| Fold inside | 54.5 | 19.5 | 11513 | 10.47 |

All 77 local Chromium groups passed, including all 256 panels. Firefox and WebKit passed at both widths. Desktop and fold flight measured 57.9/54.5 FPS, previously 56.3/58.1. The overview ran at 60/60 FPS with one frame copy and one particle draw. At 16 source tokens the side walls overlap from some angles. The usual tracking shot follows the decoder and does not isolate the cost of filling the encoder towers.

## From one score to a weighted value

The inspector expands a full softmax row for decoder, encoder and cross-attention. A masked score becomes −∞ before the maximum is subtracted, so its exponential and weight are zero. The numerical checks cover 43,008 rows, 523,392 keys, 126,144 masked entries and 2,093,568 products. Chromium checks 38 key selections and 874 values.

The first desktop flight was slow. To check whether this tracked the code change, I ran both bundles in alternating order in separate Chromium processes. Here are the repeat measurements on the same host.

| Repeat | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous A | Desktop overview | 60.2 | 1.0 | 0 | 30.39 |
| Previous A | Desktop zoom | 38.2 | 10.3 | 12228 | 8.62 |
| Previous A | Desktop flight | 47.3 | 18.5 | 16864 | 11.29 |
| Previous A | Fold overview | 60.0 | 1.0 | 0 | 11.56 |
| Previous A | Fold zoom | 59.6 | 10.2 | 10159 | 6.47 |
| Previous A | Fold flight | 55.6 | 19.4 | 10927 | 10.0 |
| Current A | Desktop overview | 59.9 | 1.0 | 0 | 30.39 |
| Current A | Desktop zoom | 42.9 | 10.6 | 12676 | 8.62 |
| Current A | Desktop flight | 30.9 | 18.4 | 17191 | 11.29 |
| Current A | Fold overview | 60.1 | 1.0 | 0 | 11.56 |
| Current A | Fold zoom | 55.1 | 10.5 | 10545 | 6.47 |
| Current A | Fold flight | 45.3 | 19.4 | 10743 | 10.0 |
| Current B | Desktop overview | 60.2 | 1.0 | 0 | 30.39 |
| Current B | Desktop zoom | 27.6 | 10.7 | 12807 | 8.62 |
| Current B | Desktop flight | 36.8 | 18.4 | 17410 | 11.29 |
| Current B | Fold overview | 60.0 | 1.0 | 0 | 11.56 |
| Current B | Fold zoom | 59.3 | 10.2 | 10122 | 6.47 |
| Current B | Fold flight | 36.9 | 19.5 | 11094 | 10.0 |
| Previous B | Desktop overview | 59.6 | 1.0 | 0 | 30.39 |
| Previous B | Desktop zoom | 28.3 | 11.9 | 14433 | 8.62 |
| Previous B | Desktop flight | 26.6 | 18.5 | 17014 | 11.29 |
| Previous B | Fold overview | 59.9 | 1.0 | 0 | 11.56 |
| Previous B | Fold zoom | 52.8 | 11.3 | 11495 | 6.47 |
| Previous B | Fold flight | 38.0 | 19.4 | 10933 | 10.0 |

The main table below retains the first measurement. The inspector was closed on both flights. The timings include browser scheduling and the software renderer. They do not isolate the cost of selecting a key.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.7 | 1 | 0 | 30.39 |
| Desktop zoom | 31.4 | 10.5 | 12575 | 8.62 |
| Desktop inside | 22.6 | 18.5 | 17462 | 11.29 |
| Fold overview | 59.6 | 1 | 0 | 11.56 |
| Fold zoom | 55.4 | 10.5 | 10495 | 6.47 |
| Fold inside | 55.8 | 19.4 | 10988 | 10 |

All 78 local Chromium groups passed, including 256 panels. Firefox and WebKit passed both layouts. Desktop and fold flight measured 22.6/55.8 FPS, previously 57.9/54.5. The overview ran at 59.7/59.6 FPS with one frame copy and one particle draw. Flight speeds varied between runs. In the reverse-order test the current build measured 36.8/36.9 FPS and the previous build measured 26.6/38 FPS. The desktop ordering flipped. Neither reached 60 FPS in both repeats.

## A softmax row in the decoder

The wheel uses one sector per key and one blade per scalar product. The tests check 9,696 sectors, 5,460 masked positions, 12,708 weighted selections, 38,784 lights and 6,120 projected contacts. The smallest tested wheel diameter is 128.8 CSS pixels. Chromium checks 648 contacts across 16 viewports and 10 direct taps.

The first recovery check timed out after resuming on a fold. A separate trace showed that the first frame was correct, but the next advance could skip 47% of the pass on a loaded software renderer. The test now adds a 4.1 s clock jump just after reveal in addition to the 12 s delay behind the banner. It reproduced a 51.3% skip on the original score view. Limiting the first four post-recovery advances to 100 ms gave 1.2%, 1.5% and 1.3% across three trials. All three also restored a paused frame exactly after resizing to 344 px and allowed playback to resume. The test requires an advance of at most 3%. This changes the playback clock only during recovery. It leaves the FPS clock and ordinary playback alone.

The first comparison uses block two with the same five tokens. Before shows the attention arcs. After shows the new score wheel for head two, query four and key three.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 58.5 | 2 | 0 | 33.06 |
| Before, 5 | Desktop zoom | 26.6 | 15.1 | 13359 | 11.29 |
| Before, 5 | Fold detail | 60 | 2 | 0 | 14.23 |
| Before, 5 | Fold zoom | 46.9 | 14.8 | 13129 | 9.13 |
| After, 5 | Desktop detail | 59.9 | 1 | 0 | 33.06 |
| After, 5 | Desktop zoom | 31.6 | 13.8 | 11498 | 11.29 |
| After, 5 | Fold detail | 59.9 | 1 | 0 | 14.23 |
| After, 5 | Fold zoom | 39 | 15.4 | 16811 | 9.13 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 1 | 0 | 30.39 |
| Desktop zoom | 21.3 | 13.4 | 16741 | 8.62 |
| Desktop inside | 26.3 | 18.5 | 17145 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 56.1 | 10.7 | 10802 | 6.47 |
| Fold inside | 37 | 19.4 | 10863 | 10 |

All 79 local Chromium groups passed, including 256 full records, 648 wheel contacts on 16 screens and the two recovery delays. Firefox and WebKit passed both layouts. Desktop and fold flight measured 26.3/37 FPS, previously 22.6/55.8. The overview ran at 59.9/60 FPS with one frame copy and one particle draw. The wheel held 59.9 FPS at rest on both screens. Its 344 px zoom submitted more triangles than the arcs and reached 39 FPS. Movement remains below the 60 FPS target on the software renderer.

## Following the weighted value operation

The wheel and the playback timeline use the same clock. The selected query can be a reused row. The tests follow 1,100,976 samples through 12,240 states, including 1,224 masked positions, 96 reused rows and 840 active arcs. The browser checks 1,715 GPU samples and 14 pauses.

| Build, 5 tokens | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous | Desktop detail | 60.1 | 1 | 0 | 33.06 |
| Previous | Desktop operation | 59.9 | 3.9 | 542 | 34.39 |
| Previous | Fold detail | 60 | 1 | 0 | 14.23 |
| Previous | Fold operation | 60.1 | 3.9 | 542 | 15.56 |
| Current | Desktop detail | 59.9 | 1 | 0 | 33.06 |
| Current | Desktop operation | 40.8 | 4 | 542 | 34.39 |
| Current | Fold detail | 60.2 | 1 | 0 | 14.23 |
| Current | Fold operation | 60.3 | 4 | 542 | 15.56 |

Detail holds the wheel at block 2, H2, Q4, K3. Operation measures 1.9 seconds of weighted values at 0.1×. The camera stays still for both.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.3 | 1 | 0 | 30.39 |
| Desktop zoom | 54.7 | 9.7 | 11274 | 8.62 |
| Desktop inside | 45.5 | 18.5 | 17280 | 11.29 |
| Fold overview | 59.9 | 1 | 0 | 11.56 |
| Fold zoom | 59.3 | 10.3 | 10215 | 6.47 |
| Fold inside | 44 | 19.5 | 11021 | 10 |

All 80 local Chromium groups passed, including 256 complete records and the animation at 14 paused phases. Firefox and WebKit passed both layouts. Desktop and fold flight measured 45.5/44 FPS, previously 26.3/37. The overview ran at 59.3/59.9 FPS with one frame copy and one particle draw. The desktop wheel animation ran at 40.8 FPS, down from 59.9. The fold ran at 60.3 FPS, previously 60.1. Both kept the triangle and texture budgets. Host load and adaptive resolution vary between runs, so the flight increase is not a measured speedup from this change.

## Replaying a single query

The short replay reads the chosen query and head without sampling or updating the model. Chromium checks 3,954 samples, 21 seeks and 24 held frames on desktop, fold and short landscape displays.

Use `REPLAY=1 node tests/profile.cjs http://localhost:8080/ row` for a real-time benchmark of block 2, H2, Q4, K3. The two consecutive windows cover about 8.3 seconds of the nine-second replay. The test checks that the full pass stays stopped and the prompt stays the same.

| Display | Window | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Desktop | Still camera | 60.1 | 1 | 0 | 33.06 |
| Desktop | First 4.15 s | 60 | 2 | 0 | 33.06 |
| Desktop | Next 4.15 s | 59.9 | 2 | 0 | 33.06 |
| Fold | Still camera | 60 | 1 | 0 | 14.23 |
| Fold | First 4.15 s | 59.7 | 2 | 0 | 14.23 |
| Fold | Next 4.15 s | 59.9 | 2 | 0 | 14.23 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.2 | 1 | 0 | 30.39 |
| Desktop zoom | 27.1 | 11.7 | 14183 | 8.62 |
| Desktop inside | 25.1 | 18.4 | 16880 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 47.4 | 11.8 | 12118 | 6.47 |
| Fold inside | 44.3 | 19.4 | 10859 | 10 |

All 81 local Chromium groups passed, including all 256 records. Firefox and WebKit passed on desktop and fold. Desktop and fold flight measured 25.1/44.3 FPS, previously 45.5/44. The overview ran at 60.2/60 FPS with one frame copy and one particle draw. The single-row replay used two point draws and a single framebuffer copy, holding 59.7–60.0 FPS across both windows. The flight path had no active replay. The software renderer remains sensitive to system load.

## Distinguishing normalization sites

Tapping the second physical normalization gate used to open the calculation for the first. The inspector now resolves the site, including the post-attention residual or post-cross-attention residual that feeds the MLP. The numerical checks cover 6,144 gate and token selections and 98,304 channels. Chromium checks 12 gates and 1,728 terms.

A paired browser check aimed at block 2 from inside the search volume of head 4. The previous picker selected that head even on a clear ray. It now checks the ribbons and continues to the gate when the ray misses them. From lower down the old picker reached the gate but used the wrong residual. With source “The sky”, target “we see the clear sky”, GQA and MoE, channel 14 of token 2 changed from 0.3427 to 0.792689 for LayerNorm and from 0.5748 to 1.540763 for RMSNorm. The new values agree with the post-cross-attention residual to within 5 × 10⁻¹⁶.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 1 | 0 | 30.39 |
| Desktop zoom | 42.1 | 10.7 | 12775 | 8.62 |
| Desktop inside | 35.6 | 18.4 | 16997 | 11.29 |
| Fold overview | 59.9 | 1 | 0 | 11.56 |
| Fold zoom | 59.3 | 10.3 | 10322 | 6.47 |
| Fold inside | 57.8 | 19.4 | 10963 | 10 |

All 82 local Chromium groups passed, including 256 complete records and 1,728 normalization terms. Firefox and WebKit passed both layouts. Desktop and fold flight measured 35.6/57.8 FPS, previously 25.1/44.3. The overview ran at 59.9/59.9 FPS with one frame copy and one particle draw. Desktop flight remains below 60 FPS. The picker change has no effect on the idle geometry, so the variation in frame time should be interpreted with caution. Changing sites still requires the inspector.

## Focusing the normalization gate

The shared location now retains normalization site, token and channel. The camera accounts for the top of the attention arch, the gate controls and the available height in landscape. Numerical checks cover 1,632 links, 6,144 site selections and 98,304 channels. Chromium checks 544 bar tips and 85 controls on 17 layouts.

The detail comparison uses the same block 2 link with LayerNorm, site Cross, token 3 and channel 7. The old control ignored the site and token. The new view centers on the requested pre-cross-attention input.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 60.2 | 1 | 0 | 33.06 |
| Before, 5 | Desktop zoom | 47 | 11.6 | 13519 | 11.29 |
| Before, 5 | Fold detail | 60.2 | 1 | 0 | 14.23 |
| Before, 5 | Fold zoom | 59.9 | 11.8 | 12240 | 9.13 |
| After, 5 | Desktop detail | 59.9 | 1 | 0 | 33.06 |
| After, 5 | Desktop zoom | 46 | 11.2 | 10368 | 11.29 |
| After, 5 | Fold detail | 60 | 1 | 0 | 14.23 |
| After, 5 | Fold zoom | 59.6 | 11.8 | 12044 | 9.13 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 1 | 0 | 30.39 |
| Desktop zoom | 56.7 | 9.9 | 11586 | 8.62 |
| Desktop inside | 53.5 | 18.4 | 16931 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 60 | 10.2 | 10211 | 6.47 |
| Fold inside | 59.3 | 19.5 | 11618 | 10.47 |

All 83 local Chromium groups passed, including the 256 full station records. Firefox and WebKit passed on both layouts. Desktop and fold flight measured 53.5/59.3 FPS, previously 35.6/57.8. The overview ran at 60/60 FPS with one frame copy and one particle draw. The desktop zoom at the raised gate dropped from 47 to 46 FPS. Switching between views can still stall even when the destination holds 60 FPS.

## Lighting both sides of the normalization equation

Each decoder arch uses a common scale for the input and normalized channels. The strips share the existing frame geometry and material. The tests check 1,728 strips, 13,824 pairs, 7,047 negative values and 207,360 angled selections. The browser also checks 36 front, rear and roof taps in a paired model with MLA, INT4 storage and MoE. It compares the signed inputs and outputs for both RMSNorm and LayerNorm.

The comparison looks across channels 9 through 16 on the first decoder arch with LayerNorm. The camera faces the same physical beam on both builds.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 59.9 | 1 | 0 | 30.39 |
| Before, 5 | Desktop zoom | 48.7 | 9.9 | 11347 | 8.62 |
| Before, 5 | Fold detail | 59.9 | 1 | 0 | 11.56 |
| Before, 5 | Fold zoom | 60 | 10.2 | 7063 | 6.47 |
| After, 5 | Desktop detail | 60 | 1 | 0 | 30.39 |
| After, 5 | Desktop zoom | 58.3 | 9.6 | 11057 | 8.62 |
| After, 5 | Fold detail | 60.2 | 1 | 0 | 11.56 |
| After, 5 | Fold zoom | 60 | 10.2 | 7182 | 6.47 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 1 | 0 | 30.39 |
| Desktop zoom | 58 | 9.7 | 11525 | 8.62 |
| Desktop inside | 58.4 | 18.5 | 17363 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 60 | 10.2 | 10409 | 6.47 |
| Fold inside | 58.4 | 19.4 | 11613 | 10.47 |

All 84 local Chromium groups passed, including all 256 complete records. Firefox and WebKit passed at both widths. Desktop and fold flight measured 58.4/58.4 FPS, previously 53.5/59.3. The overview ran at 59.9/60 FPS with one frame copy and one particle draw. At this view the fold zoom adds 119 triangles and stays at 60 FPS. The arch display is limited to the last token. The raised gate lets you choose any token.

## Reading the source arches and attention edges

The encoder has its own token index. Where geometry overlaps, the nearest physical arch or ribbon wins. The numerical checks now cover 2,592 strips, 20,736 pairs, 10,674 negative values and 311,040 selections. Chromium checks 72 input and output taps, 24 source edges and four overlapping targets.

The detail comparison approaches the first encoder arch with LayerNorm from the same position on both builds.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 59.9 | 1 | 0 | 30.39 |
| Before, 5 | Desktop zoom | 58 | 9.8 | 9254 | 8.62 |
| Before, 5 | Fold detail | 59.9 | 1 | 0 | 11.56 |
| Before, 5 | Fold zoom | 60 | 9.7 | 3890 | 6.47 |
| After, 5 | Desktop detail | 59.9 | 1 | 0 | 30.39 |
| After, 5 | Desktop zoom | 47.1 | 10.2 | 9934 | 8.62 |
| After, 5 | Fold detail | 60 | 1 | 0 | 11.56 |
| After, 5 | Fold zoom | 60 | 9.7 | 4023 | 6.47 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 1 | 0 | 30.39 |
| Desktop zoom | 57.6 | 9.7 | 11496 | 8.62 |
| Desktop inside | 55.1 | 18.5 | 17224 | 11.29 |
| Fold overview | 60.3 | 1 | 0 | 11.56 |
| Fold zoom | 60 | 10.2 | 10409 | 6.47 |
| Fold inside | 54.5 | 19.5 | 11474 | 10.26 |

All 85 local Chromium groups passed, including 256 complete records. Firefox and WebKit passed both layouts. Desktop and fold flight measured 55.1/54.5 FPS, previously 58.4/58.4. The overview ran at 59.9/60.3 FPS with one frame copy and one particle draw. The encoder arch zoom measured 47.1 FPS on desktop, down from 58 in the preceding run. The new channel lights stay fixed during playback.

## Animating normalization

The playback projects each signed input into its normalized channel. Reused rows are excluded from the write sequence. Numerical checks cover 13,104 frames, 16,704 signed paths and 1,950,804 samples with 1,512 reused rows. Chromium compares 33,152 GPU samples across 104 frames, including pause and token changes.

At the same LayerNorm encoder arch as the previous comparison, two desktop visits to each build in reverse order on the second round gave four zoom samples apiece. The medians were 25.35 FPS before adding the encoder lights and 25.85 FPS after. During these runs the shared host reported elevated CPU pressure. A separate repeat of the regular route follows, using a single browser at a time. These figures retain the slower measurements for both implementations. The two additional screenshots compare the same instant 59.1% of the way through the second decoder block’s cross-attention normalization.

Previous build during the slowdown

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 1 | 0 | 30.39 |
| Desktop zoom | 32.5 | 11.9 | 14872 | 8.62 |
| Desktop inside | 29 | 18.5 | 17241 | 11.29 |
| Fold overview | 59.9 | 1 | 0 | 11.56 |
| Fold zoom | 55 | 11 | 11414 | 6.47 |
| Fold inside | 43.5 | 19.5 | 10989 | 10 |

Animated gates during the slowdown

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.1 | 1 | 0 | 30.39 |
| Desktop zoom | 29.6 | 11.7 | 14386 | 8.62 |
| Desktop inside | 28.2 | 18.6 | 17216 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 51.7 | 11.2 | 11728 | 6.47 |
| Fold inside | 44.7 | 19.6 | 10953 | 10 |

First measurement of the animated gates

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 1 | 0 | 30.39 |
| Desktop zoom | 30.1 | 12 | 15033 | 8.62 |
| Desktop inside | 29.4 | 18.6 | 17337 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 51.7 | 11.4 | 11979 | 6.47 |
| Fold inside | 50.3 | 19.6 | 10913 | 10 |

All 86 local Chromium groups passed. Firefox and WebKit passed both widths. All 256 records matched. Desktop and fold flight measured 29.4/50.3 FPS, previously 55.1/54.5. The overview ran at 60/60 FPS with one frame copy and one particle draw. A close repeat during high CPU pressure gave 29/43.5 FPS before and 28.2/44.7 FPS after. Moving views remain well below 60 FPS under load.

## Mounting the cross-attention gates

Each bridge has a separate normalization gate turned toward the source memory. Checks cover 46,716 clearances with a minimum separation of 0.698 scene units. They cover 3,024 strips, 24,192 pairs, 362,880 angled contacts and 2,312,064 path samples. In 552 views the clipping test kept all 358,863 required triangles. Chromium checks 90 gate taps, 41,216 light samples over 128 frames and 30 adder and skip paths. An initial design blocked the cross-attention adder with a transparent hit box and the preceding feed-forward adder with the rim. The revised gate uses the rendered rim triangles for contacts and leaves room for the previous adder beyond the jamb.

The detail comparison approaches the second cross-attention arch with LayerNorm from the same position on both builds.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 60.2 | 1 | 0 | 30.39 |
| Before, 5 | Desktop zoom | 59.6 | 9.2 | 3352 | 8.62 |
| Before, 5 | Fold detail | 59.9 | 1 | 0 | 11.56 |
| Before, 5 | Fold zoom | 60 | 9.7 | 1742 | 6.47 |
| After, 5 | Desktop detail | 60.2 | 1 | 0 | 30.39 |
| After, 5 | Desktop zoom | 54.2 | 9.4 | 3485 | 8.62 |
| After, 5 | Fold detail | 60 | 1 | 0 | 11.56 |
| After, 5 | Fold zoom | 60 | 9.7 | 1789 | 6.47 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 1 | 0 | 30.39 |
| Desktop zoom | 53.7 | 9.9 | 11803 | 8.62 |
| Desktop inside | 60 | 18.6 | 17332 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 59.3 | 10.3 | 10418 | 6.47 |
| Fold inside | 60 | 19.6 | 11471 | 10.26 |

All 86 local Chromium groups passed, including 256 complete records and both approaches to the adders. Firefox and WebKit passed both layouts. Desktop and fold flight measured 60/60 FPS, previously 29.4/50.3. The overview ran at 59.9/60 FPS with one frame copy and one particle draw. The previous sample ran under heavier CPU contention. The difference in flight speed cannot be attributed to the new bridges. The first visit to Attention can still pause on software WebGL.

## Finding controls in flight

The flight guide lists the current model choices and provides shortcuts to the relevant block. The camera makes space for the guide while preserving the selected view. Chromium checks 408 guide targets, 6,144 unobstructed station centers, 12 direct flights, search, both stacks and two tours. These checks include touch and simulated controller inputs.

The first and second tables retain the paired repeat and the original sample, respectively. For the repeat I ran the previous release and then this build in separate Chromium processes on the same host. Both used the same camera sequence.

| Repeat | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous | Desktop overview | 60.1 | 1.0 | 0 | 30.39 |
| Previous | Desktop zoom | 21.2 | 13.1 | 16565 | 8.62 |
| Previous | Desktop flight | 22.2 | 18.6 | 17200 | 11.29 |
| Previous | Fold overview | 59.9 | 1.0 | 0 | 11.56 |
| Previous | Fold zoom | 51.8 | 11.4 | 11938 | 6.47 |
| Previous | Fold flight | 44.5 | 19.6 | 10985 | 10.0 |
| Current | Desktop overview | 60.0 | 1.0 | 0 | 30.39 |
| Current | Desktop zoom | 32.8 | 11.7 | 14460 | 8.62 |
| Current | Desktop flight | 53.9 | 18.6 | 17116 | 11.29 |
| Current | Fold overview | 60.0 | 1.0 | 0 | 11.56 |
| Current | Fold zoom | 58.4 | 10.4 | 10579 | 6.47 |
| Current | Fold flight | 43.4 | 19.6 | 11119 | 10.0 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.1 | 1 | 0 | 30.39 |
| Desktop zoom | 28.2 | 12.2 | 15304 | 8.62 |
| Desktop inside | 24.1 | 18.7 | 16824 | 11.29 |
| Fold overview | 59.9 | 1 | 0 | 11.56 |
| Fold zoom | 47.7 | 12.1 | 12778 | 6.47 |
| Fold inside | 31.9 | 19.6 | 10839 | 10 |

All 87 Chromium groups and both Firefox and WebKit checks passed. The reader matched all 256 entries. Desktop and fold flight measured 24.1/31.9 FPS, previously 60/60. The overview ran at 60.1/59.9 FPS with one frame copy and one particle draw. The repeat measured 22.2/44.5 FPS on the previous build and 53.9/43.4 here. With the guide closed and near-identical geometry, the timing spread on this shared software renderer is too large to attribute the difference to the guide. The controller input was emulated.

## Screen culling for stars and mask rows

On a software adapter, the renderer skips groups of star sprites, mask rows and projection columns that cannot enter the view. Both the main and reflected camera use a margin around the visible area. Across 480 camera samples, 840,500 out of 2,592,000 stars and 351,458 out of 562,560 matrix triangles were submitted. All 822,530 visible stars and 343,003 visible triangles remained. I compared 32 views per screen, including close approaches and turns. All 32,627,152 pixels matched.

In five repeated 72-frame samples the median time per frame on the ordinary flight path moved from 14.760 to 14.176 ms. Overview movement went from 11.364 to 10.668 ms. The dense case went from 19.622 to 19.340 ms, a small difference given run-to-run variation.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.6 | 1 | 0 | 30.39 |
| Desktop zoom | 40 | 10.6 | 12916 | 8.62 |
| Desktop inside | 27.6 | 18.6 | 16648 | 11.29 |
| Fold overview | 60.1 | 1 | 0 | 11.56 |
| Fold zoom | 60 | 10.2 | 10415 | 6.47 |
| Fold inside | 58.1 | 19.6 | 11269 | 10.26 |

The 87 Chromium groups passed, with 256 records intact. Under heavy load one startup exceeded 12 seconds. Three launchers reported cleanup failures after I changed their scheduling. All four passed individually with fresh browsers and the original limits. Firefox and WebKit passed too. Desktop and fold flight measured 27.6/58.1 FPS, previously 24.1/31.9. The overview ran at 59.6/60.1 FPS with one frame copy and one particle draw. Desktop flight is still below the target. Timings include scheduling on this shared machine.

## Read the query on the head

Each decoder query sphere carries four light bands in the same order as the query vector. The new material uses a single fixed attribute for all query, position and cross-attention terminals. The geometry checks include 1,056 globes, 4,224 channels, 1,970 negative values and 135,168 surface contacts. Browser checks trace eight taps to 32 displayed channels and 384 factors.

The close-up approaches the same INT4 decoder query from the front on both builds.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 60 | 1 | 0 | 30.39 |
| Before, 5 | Desktop zoom | 54.1 | 9.3 | 2065 | 8.62 |
| Before, 5 | Fold detail | 60.2 | 1 | 0 | 11.56 |
| Before, 5 | Fold zoom | 60 | 9.7 | 923 | 6.47 |
| After, 5 | Desktop detail | 59.9 | 1 | 0 | 30.39 |
| After, 5 | Desktop zoom | 59.3 | 9.2 | 2061 | 8.62 |
| After, 5 | Fold detail | 59.6 | 1 | 0 | 11.56 |
| After, 5 | Fold zoom | 57.4 | 9.8 | 934 | 6.47 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.2 | 1 | 0 | 30.39 |
| Desktop zoom | 59.6 | 9.7 | 11435 | 8.62 |
| Desktop inside | 60.1 | 18.6 | 17224 | 11.29 |
| Fold overview | 59.9 | 1 | 0 | 11.56 |
| Fold zoom | 59.3 | 10.3 | 10412 | 6.47 |
| Fold inside | 48.4 | 19.6 | 10937 | 10.26 |

All 88 Chromium cases, 256 complete records, Firefox and WebKit passed at both widths. Desktop and fold flight measured 60.1/48.4 FPS, previously 27.6/58.1. The overview ran at 60.2/59.9 FPS with one frame copy and one particle draw. The fold did not sustain 60 FPS during the tracking shot. The camera still pauses on a cold approach to an instrument. Shared CPU load varies across runs.

## Start the flight preview on the first camera frame

An input event can arrive after the browser assigns a timestamp to its next frame. A new destination then draws once at the old pose before the camera moves. On software WebGL with adaptive resolution, a dirty scene and a pending camera or gate animation now start the motion preview immediately. A cut still goes straight to full quality.

A controlled browser test visits Attention, KV cache, Feed-forward and Position. The first frame of Attention with a 9 ms timestamp lag went from 30 draws to 18 on desktop and 19 on the fold. Its geometry pass went from 2,040 to 788 pixels wide on desktop and from 534 to 200 on the fold. The fold presents the result through a native 344-pixel quad. All four approaches use the same geometry resolution on the first two frames, then recover the full 1,360 or 344-pixel canvas with two or three draws at rest. This test counts work submitted to WebGL. The timings below use the real browser clock.

Two fresh desktop clicks per version, in alternating order, showed the same reduction from 48,582 to 22,348 triangles on the first frame. During reduced-resolution frames the median rate went from 23.2 to 16.4 FPS. The median longest frame interval fell from 508 to 433 ms. Both versions settled at 60 FPS. The smaller first frame saves work, but these short samples do not establish a faster flight. A separate replay with a fixed clock and a forced GPU wait after each frame measured 118 ms before and 35 ms after on the opening frame. A trace with a wait per draw exposed a remaining first-use cost for the raised housing.

To check the large change in desktop frame rate, I alternated the two builds on the same host and replayed three identical batches of 42 frames per motion. Each batch used a fixed animation clock and waited once for WebGL completion. The medians exclude browser presentation. The independent real-time profiles follow.

| Desktop motion | Before ms/frame | After ms/frame | Before triangles | After triangles | Draws before/after | Buffer width |
|---|---:|---:|---:|---:|---:|---:|
| Tracking shot | 22.45 | 21.36 | 21249 | 21249 | 19/19 | 788 |
| Zoom | 15.58 | 16.68 | 21294 | 21294 | 16.29/16.29 | 788 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 56.8 | 1 | 0 | 30.39 |
| Desktop zoom | 31.7 | 11.7 | 14401 | 8.62 |
| Desktop inside | 26.4 | 18.6 | 16896 | 11.29 |
| Fold overview | 59.9 | 1 | 0 | 11.56 |
| Fold zoom | 59.8 | 10.3 | 10544 | 6.47 |
| Fold inside | 55.9 | 19.6 | 11302 | 10.26 |

All 89 Chromium groups passed, with 256 intact records and Firefox and WebKit checks on both widths. Desktop and fold flight measured 26.4/55.9 FPS, previously 60.1/48.4. The overview ran at 56.8/59.9 FPS with one frame copy and one particle draw. The two desktop samples had different host loads. The first approach can still stall as the plated surfaces are compiled.

## Lighting raised instruments with the stack material

Moving housings now use the same shader as the load-bearing plates. The machined borders follow each face’s original dimensions. Reflection and light direction stay in world coordinates during a lift, including boxes scaled along only one axis. Tests recover the edge lengths at 5,184 corners and check 1,296 transformed normal directions. The browser identified one shared program on both widths across 130 fixed and 102 raised draws.

I repeated the same camera path in two fresh Chromium sessions and made the software driver complete each individual draw. Across ten frames starting when the housing appeared, the longest frame took 212 ms before and 106 ms after. The median went from 36 to 38.5 ms. Both runs submitted an average of 21 draws and 26,522 triangles per frame. The program count dropped from 22 to 21. The unlit inlays still needed a separate shader on first use. Forced waits change the timing of the graphics pipeline. Use the separate real-time samples below for playback rates.

The detail views use the five-token RoPE dials. In a separate check of 24 paired views across nine raised instruments, both stacks, cross-attention and the overview, I compared 17,133,120 native pixels with the merged and instanced paths on software WebGL. The highest mean channel difference on a scale of 0 to 255 was 0.5621 on desktop and 0.3272 on the fold. A low tracking shot outside those views exposed missing edges on the thin light rails.

| Build and prompt | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Before, 5 | Desktop detail | 60.2 | 1 | 0 | 33.06 |
| Before, 5 | Desktop zoom | 49.2 | 11.3 | 17547 | 11.29 |
| Before, 5 | Fold detail | 60 | 1 | 0 | 14.23 |
| Before, 5 | Fold zoom | 60 | 11.8 | 16524 | 9.13 |
| After, 5 | Desktop detail | 59.9 | 1 | 0 | 33.06 |
| After, 5 | Desktop zoom | 49.3 | 11.3 | 17623 | 11.29 |
| After, 5 | Fold detail | 60.2 | 1 | 0 | 14.23 |
| After, 5 | Fold zoom | 60 | 11.8 | 16524 | 9.13 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.2 | 1 | 0 | 30.39 |
| Desktop zoom | 58.7 | 9.7 | 11376 | 8.62 |
| Desktop inside | 59.4 | 18.6 | 17463 | 11.58 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 60 | 10.2 | 10410 | 6.47 |
| Fold inside | 50 | 19.5 | 11116 | 10.47 |

The 90 Chromium groups, 256 records and both additional browser engines passed. Desktop and fold flight measured 59.4/50 FPS, previously 26.4/55.9. The overview ran at 60.2/60 FPS with one frame copy and one particle draw. The fold ran below 60 during the ride. A separate material for the inlays still has a first-use cost.

## Close the light rails through the residual stream

The software renderer used to draw only the widest pair of faces on thin lights. A rail viewed from the end could lose most of its silhouette. The compact mesh now shares eight vertices across all six faces, with the same 36 triangle indices after remapping as a full box. The visibility pass keeps the facing sides and both faces at a grazing angle.

In a matched Cinematic view 7.41 seconds into the tracking shot, the full-size desktop image had a mean absolute channel difference of 7.826 out of 255 against the instanced path. The closed rails brought that to 0.007. Pixels with any channel more than ten levels apart fell from 221,167 to 446. The software path submitted 15,648 indexed triangles in non-instanced draws at that pose, previously 13,804. Both rendering paths ran on SwiftShader. The browser regression compares downsampled colors including the inter-layer tracking shot.

On the 344-pixel fold at the same instant the mean channel difference fell from 4.622 to below 0.001. The largest single-channel deviation after the change was one level out of 255. Indexed triangles outside the instanced draws went from 8,208 to 9,142.

The medians below alternate four 42-frame batches per version. Each uses a fixed animation clock and waits once for GPU completion. These are batch costs, separate from the displayed frame rates. The GPU process used about 4% more CPU time per frame during tracking and 7% more in zoom.

| Desktop motion | Before ms/frame | After ms/frame | Before triangles | After triangles | Draws before/after | Buffer width |
|---|---:|---:|---:|---:|---:|---:|
| Tracking shot | 21.49 | 20.25 | 21249 | 23991 | 19/19 | 788 |
| Zoom | 14.57 | 15.18 | 21294 | 25386 | 16.29/16.29 | 788 |

The first and second tables retain the paired repeat and the original sample, respectively. For the repeat I ran the previous release and then this build in separate Chromium processes on the same host. Both used the same camera sequence.

| Repeat | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous | Desktop overview | 59.3 | 1.0 | 0 | 30.39 |
| Previous | Desktop zoom | 47.7 | 9.9 | 11832 | 8.62 |
| Previous | Desktop flight | 57.3 | 18.6 | 17124 | 11.29 |
| Previous | Fold overview | 60.2 | 1.0 | 0 | 11.56 |
| Previous | Fold zoom | 60.0 | 10.2 | 10409 | 6.47 |
| Previous | Fold flight | 59.0 | 19.6 | 11472 | 10.47 |
| Current | Desktop overview | 59.9 | 1.0 | 0 | 30.39 |
| Current | Desktop zoom | 52.1 | 9.8 | 13852 | 8.62 |
| Current | Desktop flight | 57.5 | 18.6 | 19354 | 11.29 |
| Current | Fold overview | 60.0 | 1.0 | 0 | 11.56 |
| Current | Fold zoom | 60.0 | 10.2 | 12625 | 6.47 |
| Current | Fold flight | 59.7 | 19.6 | 12551 | 10.47 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 1 | 0 | 30.39 |
| Desktop zoom | 40.9 | 10.4 | 14929 | 8.62 |
| Desktop inside | 42.1 | 18.6 | 19410 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 59.6 | 10.3 | 12695 | 6.47 |
| Fold inside | 58.6 | 19.6 | 12278 | 10.24 |

All 90 Chromium checks, all 256 records, Firefox and WebKit passed. Desktop and fold flight measured 42.1/58.6 FPS, previously 59.4/50. The overview ran at 60/60 FPS with one frame copy and one particle draw. Closing the rails adds triangles with the same number of draws in the repeat. Tracking in that pair moved from 57.3/59 to 57.5/59.7 FPS. The lower desktop rate in the first run did not repeat. Neither pair guarantees a steady 60 FPS.

## Select projected Q, K and V channels in 3D

The browser checks 1,680 rounded cell centers, 24 taps, 288 signed values and 672 projection terms. Adjacent channels can be less than a pixel apart on a short landscape phone with 16 tokens. Selecting each of the 16 larger token labels at 653 × 280 reached all 192 channels. The initial layout selected seven wrong cells at 568 × 320. Wider spacing and registration against the front of the deck fixed those hits.

The sign check reads all 8,640 bar positions and colors for a five-token prompt across three blocks, four heads, twelve channels, four attention modes and three cache precisions. It found 180 exact zeros. They use a white line at the center of the cell and a neutral value in the inspector. The original sign test incorrectly classified quantized zero as positive.

The first and second tables retain the paired repeat and the original sample, respectively. For the repeat I ran the previous release and then this build in separate Chromium processes on the same host. Both used the same camera sequence.

| Repeat | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous | Desktop overview | 59.9 | 1.0 | 0 | 30.39 |
| Previous | Desktop zoom | 12.5 | 12.4 | 18384 | 8.62 |
| Previous | Desktop flight | 24.9 | 18.6 | 19105 | 11.29 |
| Previous | Fold overview | 59.0 | 1.0 | 0 | 11.56 |
| Previous | Fold zoom | 41.9 | 12.7 | 16379 | 6.47 |
| Previous | Fold flight | 38.4 | 19.6 | 12107 | 10.0 |
| Current | Desktop overview | 59.9 | 1.0 | 0 | 30.39 |
| Current | Desktop zoom | 27.3 | 11.3 | 16637 | 8.62 |
| Current | Desktop flight | 25.9 | 18.6 | 19149 | 11.29 |
| Current | Fold overview | 60.2 | 1.0 | 0 | 11.56 |
| Current | Fold zoom | 50.1 | 11.4 | 14516 | 6.47 |
| Current | Fold flight | 42.6 | 19.6 | 11837 | 10.0 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.7 | 1 | 0 | 30.39 |
| Desktop zoom | 20.5 | 12.8 | 19158 | 8.62 |
| Desktop inside | 29.5 | 18.6 | 19136 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 56.4 | 10.7 | 13287 | 6.47 |
| Fold inside | 46.3 | 19.6 | 11871 | 10 |

All 91 Chromium groups passed, along with 256 complete records in the scene and checks in Firefox and WebKit. Desktop and fold flight measured 29.5/46.3 FPS, previously 42.1/58.6. The overview ran at 59.7/60 FPS with one frame copy and one particle draw. In the repeat on a loaded host, flight went from 24.9/38.4 to 25.9/42.6 FPS. A single narrow light can be difficult to target on landscape phones.

## Read beside the machine in short landscape

On screens at least 480 pixels wide and at most 500 pixels high, the reader uses a full-height side panel. The camera keeps the selected station or attention head in the remaining space. Seven layouts covered 1,792 record and center checks and 1,218 points around the attention arcs. The narrowest reading area was 212 pixels. A double scroll allowance had clipped the last button at 480 × 308. The test now opens the bottom of the panel and rotates back to 344 × 790.

The first and second tables retain the paired repeat and the original sample, respectively. For the repeat I ran the previous release and then this build in separate Chromium processes on the same host. Both used the same camera sequence.

| Repeat | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous | Desktop overview | 59.9 | 1.0 | 0 | 30.39 |
| Previous | Desktop zoom | 48.0 | 9.7 | 13833 | 8.62 |
| Previous | Desktop flight | 60.0 | 18.6 | 19473 | 11.29 |
| Previous | Fold overview | 59.0 | 1.0 | 0 | 11.56 |
| Previous | Fold zoom | 55.8 | 10.3 | 12730 | 6.47 |
| Previous | Fold flight | 60.2 | 19.6 | 12141 | 10.1 |
| Current | Desktop overview | 56.7 | 1.0 | 0 | 30.39 |
| Current | Desktop zoom | 45.1 | 9.7 | 13768 | 8.62 |
| Current | Desktop flight | 36.7 | 18.6 | 19551 | 11.29 |
| Current | Fold overview | 60.0 | 1.0 | 0 | 11.56 |
| Current | Fold zoom | 60.0 | 10.2 | 12628 | 6.47 |
| Current | Fold flight | 46.6 | 19.5 | 11857 | 10.0 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 58.6 | 1 | 0 | 30.39 |
| Desktop zoom | 52.5 | 9.8 | 13891 | 8.62 |
| Desktop inside | 51.5 | 18.7 | 19378 | 11.29 |
| Fold overview | 59.6 | 1 | 0 | 11.56 |
| Fold zoom | 58.4 | 10.3 | 12705 | 6.47 |
| Fold inside | 55 | 19.6 | 12342 | 10.26 |

All 92 Chromium groups, 256 records, Firefox and WebKit passed. Desktop and fold flight measured 51.5/55 FPS, previously 29.5/46.3. The overview ran at 58.6/59.6 FPS with one frame copy and one particle draw. The matched repeat gave 60/60.2 then 36.7/46.6 FPS, reversing the change in flight performance. This layout change makes no speed claim. Long entries still scroll in short landscape.

## Reproduce the browser and asset checks

Run `npm run verify -- --list` to see every Chromium group. The command checks that the built bundle agrees with the sources before starting browser jobs. The local server uses a free loopback port. The live option compares all 17 served files byte for byte with the checkout. Build tags are derived from the JS bundle and CSS so an unchanged asset keeps its URL.

The original lockfile only recorded an esbuild binary package for Linux ARM64. Selecting Linux x64 with install scripts disabled left the package directory empty. Regenerating the lockfile without a local dependency tree added the 25 other optional platforms, keeping the existing versions, URLs and integrity hashes. Repeating the x64 install selected the x86-64 executable. The build ran on ARM64 and matched the deployed JavaScript from the previous revision byte for byte.

The runner rejected stale JavaScript and CSS, duplicate versioned URLs, a source edit without a matching rebuild, an unknown case and worker counts outside one to four. Two consecutive runs of the versioning step produced an identical page.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 1 | 0 | 30.39 |
| Desktop zoom | 44.5 | 10 | 14347 | 8.62 |
| Desktop inside | 59.2 | 18.6 | 19413 | 11.29 |
| Fold overview | 60.3 | 1 | 0 | 11.56 |
| Fold zoom | 60 | 10.2 | 12626 | 6.47 |
| Fold inside | 59.5 | 19.6 | 12309 | 10.23 |

All 92 Chromium groups ran through the new command. The 256 records and Firefox and WebKit checks passed. Desktop and fold flight measured 59.2/59.5 FPS, previously 51.5/55. The overview ran at 59.9/60.3 FPS with one frame copy and one particle draw. The JavaScript bundle is unchanged. The difference is run-to-run variation. The software driver can still miss frames under load.

## Let a still reduced-motion view rest

After a reduced-motion view settles, the compositor retains the image. In a six-image comparison spanning 144 browser callbacks, the renderer performed no draws or copies. The initial prototype could keep a low-resolution preview after preparing both render paths. A fresh draw of the same camera pose revealed the mistake. The finished frame now lands before the loader closes and matches a forced refresh on both desktop and fold. Input, resizing, a change in the motion preference and explicit playback all woke it. An early version of the test missed the separate clock used for single-row replays. Checking the preview signal fixed this. The replay test then passed 3,954 samples and 24 frozen frames.

A channel-color test originally sampled an empty WebGL drawing buffer after the browser composited the frame. It now reads the visible screenshot first and requests a fresh draw at the same pose. All 32 query channels matched the sign of the live tensor in both images.

The first and second tables retain the paired repeat and the original sample, respectively. For the repeat I ran the previous release and then this build in separate Chromium processes on the same host. Both used the same camera sequence.

| Repeat | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous | Desktop overview | 58.0 | 1.0 | 0 | 30.39 |
| Previous | Desktop zoom | 38.0 | 9.7 | 13811 | 8.62 |
| Previous | Desktop flight | 49.8 | 18.6 | 19418 | 11.29 |
| Previous | Fold overview | 60.0 | 1.0 | 0 | 11.56 |
| Previous | Fold zoom | 59.6 | 10.3 | 12694 | 6.47 |
| Previous | Fold flight | 51.1 | 19.6 | 12489 | 10.0 |
| Current | Desktop overview | 57.0 | 1.0 | 0 | 30.39 |
| Current | Desktop zoom | 57.7 | 9.7 | 13747 | 8.62 |
| Current | Desktop flight | 52.7 | 18.6 | 19457 | 11.29 |
| Current | Fold overview | 58.7 | 1.0 | 0 | 11.56 |
| Current | Fold zoom | 55.0 | 10.5 | 13015 | 6.47 |
| Current | Fold flight | 41.2 | 19.5 | 11500 | 10.0 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 1 | 0 | 30.39 |
| Desktop zoom | 38 | 10.5 | 15116 | 8.62 |
| Desktop inside | 45 | 18.6 | 19295 | 11.29 |
| Fold overview | 60.3 | 1 | 0 | 11.56 |
| Fold zoom | 56.4 | 10.2 | 12581 | 6.47 |
| Fold inside | 46 | 19.5 | 11509 | 10 |

All 93 Chromium groups, 256 records, Firefox and WebKit passed. Desktop and fold flight measured 45/46 FPS, previously 59.2/59.5. The overview ran at 59.9/60.3 FPS with one frame copy and one particle draw. The sign of the desktop flight difference changed in the repeat. The timing samples do not establish a speedup in motion. The still view continues to poll for input.

## Directional highlights on attention ribbons

The shader uses a cylindrical light profile and two fine lines along each ribbon. The lines fade when their spacing approaches a pixel. Across 32 desktop views sampled during the transition and token flight, 1,229 of 23,930,832 pixels differed with a maximum difference of five in any channel. All 8,696,320 pixels of the 32 fold views matched. I also compared 15 views after the full image had settled at each size. On desktop 7,947 pixels of 17,340,000 changed with a peak of five channel levels. All 4,076,400 fold pixels matched. The effect is concentrated on close views of wide arcs.

A public map run sampled the WebGL drawing buffer after compositing. The image difference rose to 29.66 on a 0–255 scale even though a check of the displayed vault found no change after cancelling the map. The comparison now uses two browser screenshots with the controls hidden. Each must show a lit scene before the original difference limit of five applies.

I measured the attention deck separately after the camera arrived and again with continuous wheel input. All four windows lasted 3.1 seconds. The public smoke test samples an overlapping interval during the approach while other browsers may still be active.

| Attention | Camera | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Desktop | Stationary | 59.6 | 2 | 0 | 33.06 |
| Desktop | Zooming | 45.7 | 12.4 | 15218 | 11.29 |
| Fold | Stationary | 60 | 2 | 0 | 14.23 |
| Fold | Zooming | 60 | 12.8 | 13996 | 9.13 |

The first and second tables retain the paired repeat and the original sample, respectively. For the repeat I ran the previous release and then this build in separate Chromium processes on the same host. Both used the same camera sequence.

| Repeat | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous | Desktop overview | 60.1 | 1.0 | 0 | 30.39 |
| Previous | Desktop zoom | 40.1 | 10.1 | 14535 | 8.62 |
| Previous | Desktop flight | 48.6 | 18.6 | 19493 | 11.29 |
| Previous | Fold overview | 58.7 | 1.0 | 0 | 11.56 |
| Previous | Fold zoom | 56.4 | 10.3 | 12721 | 6.47 |
| Previous | Fold flight | 48.1 | 19.5 | 11806 | 10.24 |
| Current | Desktop overview | 60.0 | 1.0 | 0 | 30.39 |
| Current | Desktop zoom | 39.3 | 10.2 | 14690 | 8.62 |
| Current | Desktop flight | 43.5 | 18.6 | 18935 | 11.29 |
| Current | Fold overview | 60.0 | 1.0 | 0 | 11.56 |
| Current | Fold zoom | 54.2 | 10.4 | 12814 | 6.47 |
| Current | Fold flight | 60.0 | 19.6 | 12176 | 10.1 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 1 | 0 | 30.39 |
| Desktop zoom | 29 | 11.5 | 17058 | 8.62 |
| Desktop inside | 41.5 | 18.6 | 19274 | 11.29 |
| Fold overview | 59.3 | 1 | 0 | 11.56 |
| Fold zoom | 59 | 10.4 | 12834 | 6.47 |
| Fold inside | 53.1 | 19.6 | 11896 | 10 |

All 93 Chromium groups, 256 records and the Firefox and WebKit checks passed. Desktop and fold flight measured 41.5/53.1 FPS, previously 45/46. The overview ran at 59.9/59.3 FPS with one frame copy and one particle draw. The desktop zoom change narrowed to 40.1 versus 39.3 FPS in the paired repeat. Software flight remains sensitive to host load. Very thin diagonals can still step on narrow screens.

## Switch attention windows without losing the first key

The numerical checks include 213,696 scores, 141,696 masked pairs, 4,128 retained first-key contributions, 5,760 reused rows and 95,040 cross-attention checks. Window and sink masks affect decoder self-attention. Both keep the full KV store available to the inspector.

The first and second tables retain the paired repeat and the original sample, respectively. For the repeat I ran the previous release and then this build in separate Chromium processes on the same host. Both used the same camera sequence.

| Repeat | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous | Desktop overview | 59.9 | 1.0 | 0 | 30.39 |
| Previous | Desktop zoom | 14.2 | 11.5 | 17129 | 8.62 |
| Previous | Desktop flight | 32.4 | 18.6 | 19337 | 11.29 |
| Previous | Fold overview | 60.0 | 1.0 | 0 | 11.56 |
| Previous | Fold zoom | 59.6 | 10.3 | 12695 | 6.47 |
| Previous | Fold flight | 41.8 | 19.6 | 11547 | 10.0 |
| Current | Desktop overview | 59.6 | 1.0 | 0 | 30.39 |
| Current | Desktop zoom | 40.8 | 10.1 | 14487 | 8.62 |
| Current | Desktop flight | 46.3 | 18.6 | 19105 | 11.29 |
| Current | Fold overview | 60.0 | 1.0 | 0 | 11.56 |
| Current | Fold zoom | 59.8 | 10.2 | 12626 | 6.47 |
| Current | Fold flight | 46.1 | 19.6 | 11563 | 10.0 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 1 | 0 | 30.39 |
| Desktop zoom | 41.8 | 9.6 | 13500 | 8.62 |
| Desktop inside | 29.9 | 18.6 | 19281 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 56.4 | 10.5 | 13076 | 6.47 |
| Fold inside | 39.3 | 19.5 | 11314 | 10 |

All 94 Chromium groups and the Firefox and WebKit checks passed. The seven layouts showed the full contents of all 256 records. Desktop and fold flight measured 29.9/39.3 FPS, previously 41.5/53.1. The overview ran at 59.9/60 FPS with one frame copy and one particle draw. In the paired repeat, flight went from 32.4/41.8 to 46.3/46.1 FPS. The two runs disagree about the direction of change. Window masks limit what the query can see. The inspector keeps the full KV store.

## Smooth the top of a long arc

At close range, the loop can use 40 samples with a continuous tangent at the top. The geometry test measures 17,114 chord errors over 677 spans. The peak deviation fell from 0.002956 to 0.000482 scene units, an 83.7% reduction. A settled view of 60 full arcs can use 2,880 additional triangles. Movement retains the previous coarse levels.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 58.7 | 1 | 0 | 30.39 |
| Desktop zoom | 36.2 | 10.3 | 14924 | 8.62 |
| Desktop inside | 46.1 | 18.6 | 19624 | 11.29 |
| Fold overview | 60.2 | 1 | 0 | 11.56 |
| Fold zoom | 59.3 | 10.3 | 12631 | 6.47 |
| Fold inside | 52.2 | 19.6 | 12169 | 10.26 |

All 94 Chromium groups passed along with Firefox and WebKit. All 256 entries matched. Desktop and fold flight measured 46.1/52.2 FPS, previously 29.9/39.3. The overview ran at 58.7/60.2 FPS with one frame copy and one particle draw. The previous build also reached 46.3/46.1 FPS on a repeat, so these samples do not establish a speedup. Near the raised attention deck, rendering every loop at the closest level adds up to 2,880 triangles for five tokens.

## Inspect up to 256 matrix cells

The camera frames the existing 3D probability plate and labels both axes. Tests check 67,320 corners and 20,002 label intervals, then project 8,704 cells across 34 screens. Initial tests missed a title under the mask control on a 320 × 568 screen. The browser now checks the entire plate against the controls at three context lengths, including the title, axes and bottom caption. A separate CSS sweep projected the same frame against 5,005 viewport layouts. The first pass found 186 gaps below one pixel at the map strip or camera buttons. Allowing for their relative position resolved all 186. The fold view lifts the plate above nearby structures, and the share control remains accessible in short landscape.

The first fold shader dimmed the Q row captions when the matrix held 16 tokens. Extending the lit section to include the whole column raised the minimum count of bright violet pixels per caption from 1 to 32 at 344 × 790. A regression test reads all 16 labels back from the browser screenshot.

The first and second tables retain the paired repeat and the original sample, respectively. For the repeat I ran the previous release and then this build in separate Chromium processes on the same host. Both used the same camera sequence.

| Repeat | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous | Desktop overview | 57.9 | 1.0 | 0 | 30.39 |
| Previous | Desktop zoom | 23.5 | 11.7 | 17310 | 8.62 |
| Previous | Desktop flight | 22.2 | 18.5 | 19429 | 11.29 |
| Previous | Fold overview | 60.0 | 1.0 | 0 | 11.56 |
| Previous | Fold zoom | 45.8 | 12.0 | 15377 | 6.47 |
| Previous | Fold flight | 39.5 | 19.5 | 11817 | 10.0 |
| Current | Desktop overview | 59.9 | 1.0 | 0 | 30.39 |
| Current | Desktop zoom | 33.0 | 11.7 | 17351 | 8.62 |
| Current | Desktop flight | 23.2 | 18.6 | 19666 | 11.29 |
| Current | Fold overview | 59.9 | 1.0 | 0 | 11.56 |
| Current | Fold zoom | 51.2 | 11.4 | 14545 | 6.47 |
| Current | Fold flight | 43.2 | 19.6 | 12077 | 10.0 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60.1 | 1 | 0 | 30.39 |
| Desktop zoom | 29.1 | 12 | 17867 | 8.62 |
| Desktop inside | 20.8 | 18.6 | 19043 | 11.29 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 46.7 | 11.7 | 14957 | 6.47 |
| Fold inside | 40.4 | 19.6 | 12324 | 10 |

All 95 Chromium groups passed along with Firefox and WebKit. The browser opened all 256 records. An initial fold sample began at 203 per thousand of the flight. The timing guard rejected it and the unchanged test passed on retry. Desktop and fold flight measured 20.8/40.4 FPS, previously 46.1/52.2. The overview ran at 60.1/60 FPS with one frame copy and one particle draw. The paired repeat measured 22.2/39.5 FPS on the previous build and 23.2/43.2 on this build. Dense matrices still have small tap targets on the fold.

## Compact-screen motion

On software WebGL in Auto, a compact screen now presents the camera preview directly. In the fold test the drawing buffer measured 199 pixels across during movement. It previously held a second, enlarged image at 344 pixels across. The compositor enlarges the preview for the CSS viewport while pointer coordinates stay in CSS pixels. Labels and the instrument settle back to the native 344 pixels. The desktop preview stays at 788 pixels across, returning to 1,360 pixels. During a token flight the fold keeps its native presentation pass for the moving text and the returning sample.

The test follows 14 motion updates at both widths and verifies the size of the drawing surface against the actual scene pass. It also compares a fresh presentation with the frame retained after compositing. The mean difference in all six settled camera poses was zero on the software renderer.

The first and second tables retain the paired repeat and the original sample, respectively. For the repeat I ran the previous release and then this build in separate Chromium processes on the same host. Both used the same camera sequence.

| Repeat | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous | Desktop overview | 60.2 | 1.0 | 0 | 30.39 |
| Previous | Desktop zoom | 43.8 | 9.9 | 14166 | 8.62 |
| Previous | Desktop flight | 59.3 | 18.6 | 19777 | 11.29 |
| Previous | Fold overview | 60.0 | 1.0 | 0 | 11.56 |
| Previous | Fold zoom | 59.6 | 10.1 | 12430 | 6.47 |
| Previous | Fold flight | 60.0 | 19.6 | 12745 | 10.47 |
| Current | Desktop overview | 59.9 | 1.0 | 0 | 30.39 |
| Current | Desktop zoom | 43.5 | 10.2 | 14727 | 8.62 |
| Current | Desktop flight | 56.0 | 18.6 | 19566 | 11.29 |
| Current | Fold overview | 60.0 | 1.0 | 0 | 11.56 |
| Current | Fold zoom | 53.2 | 9.8 | 12763 | 6.11 |
| Current | Fold flight | 59.7 | 19.6 | 12759 | 10.47 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 1 | 0 | 30.39 |
| Desktop zoom | 50.6 | 9.9 | 14169 | 8.62 |
| Desktop inside | 59.6 | 18.6 | 19764 | 11.29 |
| Fold overview | 60.3 | 1 | 0 | 11.56 |
| Fold zoom | 49 | 9.9 | 12995 | 6.11 |
| Fold inside | 57.4 | 19.6 | 12653 | 10.47 |

All 95 local Chromium groups passed with Firefox and WebKit smoke tests. The first run of the touch rail test read the cue too early. On a replay of 80 cancellations, one CDP command returned before its pointer event and the cue disappeared synchronously in all 80 events. A revised test checks the event itself and the resulting screen. It passed twice at all five widths. Desktop and fold flight measured 59.6/57.4 FPS, previously 20.8/40.4. The overview ran at 59.9/60.3 FPS with one frame copy and one particle draw. With lighter host contention, the paired flight ran at 59.3/60 FPS on the previous release and 56/59.7 on this build. Moving fold preview texture use fell from 6.47 to 6.11 MiB, with one fewer presentation pass on a changed pose. The paired fold zoom was slower at 53.2 versus 59.6 FPS. The timing samples do not establish a speedup.

## Keep a scroll smooth between delayed callbacks

The renderer measures the interval after a newly submitted camera pose. A callback that reuses the last pose keeps the timing history intact. During a wheel gesture, a delayed callback can outlast the normal 160 ms settling interval. In Auto on software WebGL with motion enabled, a gap longer than 67 ms at the deadline can extend the preview once by 34 ms. The renderer counts a reused frame as part of the gesture. It restores native size if at least 600 ms have passed since the last pose. Reduced motion restores full detail and reflections at the first idle deadline. The first implementation delayed this for one more callback, which failed the 240 ms mirror test. The revised test also checks the first idle callback at 190, 295 and 550 ms on both widths.

For each screen size the browser test repeats a gesture 28 times. A 16 ms interval after movement held the initial motion resolution. At 40 ms the buffer width went from 788 to 646 pixels on desktop and from 199 to 163 on the fold. With longer delays it reached 591 and 149 pixels. A separate replay with 14 intervals of 190 ms and 14 of 295 ms across two widths found 56 premature full presentations before this change and none after it. Two extra cases reproduce the timing of real hitches. One included a reused frame and a 300 ms gap. The other involved a 550 ms gap. Both kept the preview and a second stationary callback after the extension restored full size. Every sequence returned to native size. These simulated delays measure how resolution responds to missed frames. Real-time flight measurements follow below.

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 59.9 | 1 | 0 | 30.39 |
| Desktop zoom | 59.9 | 9.7 | 13579 | 8.62 |
| Desktop inside | 57.9 | 18.6 | 19969 | 11.58 |
| Fold overview | 60 | 1 | 0 | 11.56 |
| Fold zoom | 58.7 | 9.7 | 12632 | 6.11 |
| Fold inside | 60 | 19.6 | 12515 | 10.26 |

All 96 local Chromium groups passed after the reduced-motion fix, along with Firefox and WebKit smoke tests. The browser opened all 256 records. The wheel benchmark now includes the wait from the last animation timestamp to the timer callback in its gap statistics. Desktop and fold flight measured 57.9/60 FPS, previously 59.6/57.4. The overview ran at 59.9/60 FPS with one frame copy and one particle draw. Delays lasting 600 ms or longer can still trigger a full resolution redraw. Two additional fold runs during the test suite recorded 33.44 and 34.46 FPS with worst gaps of 516.7 and 400 ms.

## Keep fine attention ribbons continuous

At a distance the renderer keeps the original coverage. As a head rises or the camera approaches a self-attention ribbon, the shader integrates the colored edge and brighter center across each pixel. The physical width still follows the attention weight. A narrow margin gives slanted edges room to fade over the background.

The browser test captures the shaders that WebGL linked. It replays them on 189 straight strips covering nine radii, seven angles and three offsets. The reference integrates 16 by 16 samples per pixel. Over 104,211 pixels in the test band, the root mean square error in the green channel fell from 19.12 to 1.10 on a scale of 0 to 255. Before filtering, 20,414 pixels were black where the reference exceeded 5. After filtering there were none. This measures the strip profile in isolation. It does not measure the final glow or the behavior of every possible beam crossing.

The first table records the paired repeat. The last table retains the original sample. For the repeat I ran the previous release and then this build in separate Chromium processes on the same host. Both used the same camera sequence.

| Repeat | View | FPS | Draws | Triangles | Texture MiB |
|---|---|---:|---:|---:|---:|
| Previous | Desktop overview | 59.8 | 1.0 | 0 | 30.39 |
| Previous | Desktop zoom | 21.5 | 12.3 | 17757 | 7.29 |
| Previous | Desktop flight | 23.2 | 18.6 | 19671 | 11.29 |
| Previous | Fold overview | 60.2 | 1.0 | 0 | 11.56 |
| Previous | Fold zoom | 24.0 | 10.8 | 14279 | 5.88 |
| Previous | Fold flight | 44.6 | 19.5 | 12247 | 10.0 |
| Current | Desktop overview | 60.2 | 1.0 | 0 | 30.39 |
| Current | Desktop zoom | 14.1 | 13.5 | 20415 | 7.63 |
| Current | Desktop flight | 29.0 | 18.6 | 19738 | 11.29 |
| Current | Fold overview | 60.0 | 1.0 | 0 | 11.56 |
| Current | Fold zoom | 33.9 | 10.8 | 14295 | 5.8 |
| Current | Fold flight | 40.4 | 19.6 | 11758 | 10.0 |

I also replayed both renderers in a single Chromium process under CPU contention. Each trial advanced the camera in 16.67 ms increments, independently of frame callbacks. A one-pixel readback completed the GPU work before and after timing each batch. These timings include driver overhead. The GPU process column measures CPU time over multiple SwiftShader threads and can exceed elapsed time.

Each row compares the medians of four batches of 32 frames. Both builds drew at 788 pixels wide and submitted the same number of triangles. Test order alternated each round.

| Camera | Triangles per frame | Previous ms | New ms | Previous GPU process ms | New GPU process ms |
|---|---:|---:|---:|---:|---:|
| Zoom | 24983 | 35.97 | 37.29 | 84.38 | 83.91 |
| Inside | 24733 | 71.50 | 59.21 | 166.56 | 152.81 |
| Attention | 21600 | 46.65 | 39.92 | 115.31 | 90.63 |

| View | FPS | Draws | Triangles | Texture MiB |
|---|---:|---:|---:|---:|
| Desktop overview | 60 | 1 | 0 | 30.39 |
| Desktop zoom | 59.3 | 9.7 | 13738 | 8.62 |
| Desktop inside | 57.9 | 18.6 | 19743 | 11.29 |
| Fold overview | 59.9 | 1 | 0 | 11.56 |
| Fold zoom | 46.7 | 9.7 | 12685 | 6.11 |
| Fold inside | 53.2 | 19.6 | 11964 | 10 |

All 97 local Chromium groups passed, with Firefox and WebKit smoke tests and 256 complete records. The first and second screen profiles ran under different host loads. Desktop and fold flight measured 57.9/53.2 FPS, previously 57.9/60. The overview ran at 60/59.9 FPS with one frame copy and one particle draw. In the interleaved test, median zoom took 1.32 ms longer. The other two medians decreased. The timing spread was large and these samples do not establish a speedup.
