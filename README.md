# Transformer Atlas

[Enter the WebGL scene](https://jaher.github.io/transformer-visualized/) or [open the original reference tools](https://jaher.github.io/transformer-visualized/reference.html#home). GitHub Pages serves the repository root on main. The shared catalog stays in four JSON arrays.

## Explore

Drag to orbit. Pinch or scroll to zoom. Right-drag or use two fingers to pan. Use the minimap to jump between blocks. Select a colored station to read the full record or click a component to inspect tensors. Try [RoPE](https://jaher.github.io/transformer-visualized/#node/techniques-rope) or [attention in block 2](https://jaher.github.io/transformer-visualized/#flight/4/2).

| Control | Action |
|---|---|
| W A S D, Q E | Fly in camera coordinates |
| Arrows | Orbit |
| [ and ] | Previous and next district or tour stop |
| Home, Escape | Reset camera, close a panel or tour |
| H, F | Hide or restore controls, toggle fullscreen in the clear view |
| M | Open or close the flight map |
| R, Space | Start a tracking shot, pause or resume playback |
| /, I, T | Search, inspect tensors, start or end a tour |
| Gamepad | Sticks fly and orbit, triggers change elevation, bumpers step, A inspects, B closes, Y tours, Start resets |

Click the prompt to edit multiple lines. Use **Shift+Enter** for a line break, **Enter** to run, or **Escape** to fold the editor without running. On narrow screens the flight and loop buttons move above the prompt. When the editor closes, it shows the end of the text. The model reads the last 16 tokens.

After you pause typing for 220 ms, the model updates the scene and inspector. Run plays the forward pass. **Fly through** follows a camera path along the token lanes. Drag in the scene to take back control or scrub the playback bar to hold a stage. Select **Model → Rendering** to override adaptive resolution with Performance or Cinematic mode. The loop button feeds each sample back. Tour captions use the current prompt and weights. Optional narration uses the browser's speech synthesis service when available.

When you switch districts, the camera takes a level turn around the stack. You can interrupt it with a drag or the flight controls. With reduced motion enabled, a jump goes straight to its destination.

In portrait orientation the overview looks along the token lanes from the entrance. The nearest cartridges hold your prompt. The gold output towers mark the far end. Use **Home** to return to the overview after turning your device.

On small screens, hold an icon on the district strip and slide to see each district’s name and number of entries at the top. Lift to fly there or move off the strip before lifting to cancel. A single tap also works.

Press **?** to open the flight guide. The guide shows the current model configuration, KV storage and shortcuts to calculations. Switch between touch, keyboard and gamepad controls. From Overview, pressing the right stick also opens the guide. Opening it during flight holds the current step.

### Give the machine the whole screen

Press **H**, select **Hide controls** in the header or use **View/Select** on a gamepad. The upper-right buttons still let you start a flight, pause playback or restore the interface. Tour captions stay on screen. **F** toggles fullscreen when the browser supports it. **Escape** or gamepad **B** restores the controls. Opening a record or inspecting a tensor brings back the interface automatically.

### Take a narrated tour

**Start tour** follows all 29 operations across 18 stops in the decoder. With an encoder the full pass has 65 operations and 25 stops. The decoder projects and stores keys and values before it mixes them. The attention stop isolates H1 and highlights the strongest key for the final query. The encoder starts by showing how the first source token reads the last.

The strip under the title shows the active operation. Mint and rose show the signs and magnitudes of the final token’s channels, then the 19 logits and probabilities in vocabulary order. The line below it tracks progress within the stop. Pause holds the operation while you look around. Press Play to resume from that point. With reduced motion, the tour starts paused. The route menu also offers shorter Attention and Generation tours. Finishing at Output samples a word.

Select **Values** under the tour title, press **I** or use gamepad **A** to hold the displayed operation. Step through tensors with the panel arrows, brackets or bumpers. Selecting a scalar changes the corresponding instrument where a channel, head or output tower is available. With a value focused, use Left and Right for channels and Up and Down for tokens. The D-pad works the same way.

**Resume tour** continues from the selected operation. Closing the inspector, Escape or gamepad B returns to the caption with playback paused. Voice playback depends on the speech service in the browser.

### Choose a destination

Select the location name or press **M**. The camera flies above the same machine. Hover or move with arrow keys to highlight a district, then press Enter to fly to it. The adjacent list button opens its records. The numbers across all eleven lists add up to 256. Use the three block buttons or brackets to choose a layer. Escape restores the previous view.

On a gamepad, **X** opens the map, the D-pad navigates, the bumpers change the block, **A** selects and **B** closes. The D-pad also navigates search results. While reading, up and down scroll, left and right switch records and **A** expands the original fields.

### Share a view

Open the link button on the camera rail or select **Share view** on a record. The link preserves the destination, block and model options. It can also preserve the selected head, encoder or cross-attention edge, embedding component, beam scope and skyline scale where applicable. Try [block two with grouped attention and FP8 storage](https://jaher.github.io/transformer-visualized/#flight/4/2?view=1&attention=GQA&precision=FP8&h=3).

The camera angle and text are opt-in each time. Leave the angle out for automatic framing on a different screen. The prompt limit for links is 1,024 characters and the optional encoder source has a 180-character limit. Text travels in the URL fragment. Anyone with the link can read it. Without text the recipient keeps the prompts in their tab. Training edits, sampling history and playback position stay local. **Copy link** selects the URL for manual copying if clipboard access fails.

### Follow a token

Fly to the front of an input lane to read its 16 embedding channels. The first eight run down the left column, followed by eight on the right. Mint and rose indicate the sign. The lit length is proportional to magnitude, with the largest absolute value in the prompt filling a slot. The lights show **E** before positional encoding. Select a light to compare it with the position offset **P** and **E + P**.

Select **Run** or **Fly through** to launch a packet for each active token. The amber rim marks the last token. Cached prefix tokens stay in memory during incremental decoding. The sides carry sixteen live channels, read left to right across each row from the top. Mint means nonnegative and pink means negative. Intensity increases with absolute value.

In [Encoder–decoder](https://jaher.github.io/transformer-visualized/#flight/dual), **Fly through** follows source packets across the raised encoder, past the last expansion bank and into source memory. It then turns back toward the decoder entrance. The source journey takes about 18.3 seconds and the decoder takes 16.5 seconds. **Run** keeps the shorter timing of 3.2 seconds to encode a source and 8 seconds to decode. A reused prefix skips the source journey.

The colored strip maps the full pass. Each band spans one operation, including its approach. Use the two step buttons, **[** and **]**, or the gamepad bumpers during a run to pause at the previous or next operation. The inspector follows the same clock. Step through the causal mask and weighted values with the camera held on [the first attention bank](https://jaher.github.io/transformer-visualized/#flight/4/1), or follow them in flight.

The speed menu ranges from **0.1×** to **2×**. Try **0.25×** to see a trail move from value to query. Changing speed keeps the current position. Play continues at your chosen rate. The tour has a separate narration clock.

Select a moving packet, or **Values** above the playback bar, to pause and open its current tensor. Select a cell for the full scalar. Use the panel arrows, brackets or gamepad bumpers to step through the operations. **Resume** continues a tracking shot. The panel includes the per-head weighted sums before output projection, each residual sum, and the final 19 logits and temperature-adjusted probabilities. The demo computes the forward pass locally and replays discrete values while the packets move between stages.

### Inspect the sampled word

After the final projection, select **Sampled** above the prompt or the gold packet at the output. The inspector shows the actual random draw, its probability interval and the complete distribution in descending order. Move the slider or select a different row to see what another draw would have produced. **Original draw** restores the recorded one. Exploring does not edit the prompt.

Turn on the loop next to **Run** for autoregression. A gold trail connects the selected output tower to its next input lane. The packet carries the sampled word’s embedding. Opening the sample inspector pauses the trip. Choose **Resume** to continue. Up to the context limit, the next pass reads the stored prefix. As soon as a token falls out of the window the positions shift and the model rebuilds the 16-token context.

### Rendering and recovery

The four catalogs load in parallel with the engine. The startup screen tracks the number of verified stations. An interrupted or incomplete file gets one retry with a fresh response. If a file is still unavailable, choose **Try again** to return to the same link. **Open reference** takes you to the original atlas.

**Auto** uses a lower resolution during sustained slow movement and restores detail when you stop. If the browser reports only a generic device class, the engine prepares compact geometry at startup. It begins at full motion resolution. After repeated slow moving frames, Auto can use the smaller software rendering budget for the rest of the page session. Cinematic restores full rendering detail on either geometry path. The 3D drawing buffer is capped at about 1.61 million pixels on detected software WebGL and 2.7 million on other renderers. **Performance** uses a smaller fixed budget. **Cinematic** allows up to 8.29 million pixels. UI text and picking use the display’s CSS coordinates in all modes. The device ratio is limited to 1.65, with a separate driver limit for the largest texture.

When software WebGL starts at a fixed location, Auto prepares the motion and sharpening shaders behind the loader. The full-quality image is ready before the controls appear. Subsequent drags still blend into full detail when the view settles.

With reduced motion enabled, opening or closing a panel at rest keeps the drawing surface at the selected resolution.

The FPS indicator counts frames submitted after the scene appears. It starts fresh if you switch tabs or WebGL restarts. A long pause while the tab is visible counts toward the rate. On software WebGL, six consecutive moving frames of at least 48 ms can lower the motion resolution. Settling the camera restores detail, and the lights keep moving over the cached view.

The same light volumes and bloom follow the machine in the moving preview and at rest. The renderer integrates each volume up to the nearest surface, combines it with scattered light and then shades the full-resolution geometry. The settled view also uses depth of field, contact shadows and a contrast-sensitive edge filter. The floor reflects both decks using a second camera. Fast previews reuse the last reflection, matching its surface coordinates and fading it as the angle changes. The reflection fades out when inspecting a component.

If WebGL loses its context, the renderer shows a recovery banner and holds playback. It releases graphics handles while the old context is still lost, keeping the backing arrays and canvases for the next upload. When the browser restores the context, the site recreates the cached view and preserves the selected record, prompt and playback state. A driver can still stall immediately after recovery. For the first four callbacks, each advances the playback clock by at most 100 ms before the speed multiplier. The FPS counter measures actual elapsed time throughout.

If the browser requests reduced motion, the renderer stops submitting unchanged frames once the camera settles. **Still** in the status area means the last presented frame is being retained. You can still play a prompt or a single attention row.

### Find a station

Hover over a component for a value, then click or tap to open the inspector. Captions look for space clear of the projected part, pointer and controls. When the part fills the window they can sit over its surface. If the viewport has no free space around the controls and pointer, the caption stays hidden and selection still works.

A colored diamond marks a catalog entry. Select it or use **Search atlas** to approach the labeled bank. The amber outline marks the open record. The plate shows its district number, year and a short name. Full names and all original record fields stay in the side panel. Click another plate to follow it. On a narrow screen the camera centers the selected plate. Brackets and gamepad bumpers move between entries while a record is open.

Use ↑ or ↓ to move through search results and Enter to open one. Exact names, slugs and aliases rank first. Select a tag to search across all districts. **Related stations** links variants of the same method across collections, then other entries with a shared source, tags or family. **Fly to** opens the component for this bank. Use the browser’s Back command to return from that flight. When available, **Try** also changes the model. Expand **Original record** for the unchanged stored fields.

On a short landscape screen, the article or tensor opens beside the machine. Scroll the panel independently and close it to regain the full camera area.

### Inspect an embedding

Open [Embedding](https://jaher.github.io/transformer-visualized/#flight/1) to lift one column per input token. Each extended bar encodes a signed component of the 16-value embedding. Mint means positive and rose means negative. Select a bar or choose the token and channel below it. The highlighted line connects the selected value to the calculation at the entrance. **E** is the embedding, **P** is the positional offset and **IN** is their sum. Sinusoidal mode adds the offset. RoPE rotates queries and keys during attention, so P is zero.

In the view menu, change **Bars** to [Tokens](https://jaher.github.io/transformer-visualized/#flight/1/tokens) to face the physical input lanes. **Zoom** follows the selected token. Use **Z** to switch between Tokens and Zoom, or use the controller to move between tokens and channels. The shared link remembers the view and selection.

During **Embedding**, each channel lights up and travels along one side of its token case. At **Position**, the combined vector moves toward normalization. The raised Bars view traces each lookup and its offset. In incremental decoding, only the new token travels this path.

The tensor inspector gives the original token count, active position, omitted prefix length and unrounded scalar values on hover. The display numbers tokens and channels from one. Positions begin at zero in the active context.

### Position and normalization

Select **Position** to compare the RoPE dials, sinusoidal offsets and no positional encoding. Click a dial to inspect the token and angle. At **Normalization**, switch between RMSNorm and LayerNorm. Pick any of the 16 channels to follow the raw input through centering, scaling and the normalized output. The channel and block selectors update both the readout and the 3D view.

At the physical position gate, RoPE shows the two angles in a four-channel head. Sinusoidal encoding uses eight pairs across the 16 embedding channels. **None** leaves the sockets empty. Choose a pair on the gate to see its sine, cosine, angle and operands.

During playback, sinusoidal markers move as the offsets join the embedding. In RoPE mode, watch the query and key pairs rotate as each KV record is written. The hands reach the model angle at the completed record. Cached keys stay at their previous angles.

Choose a token at Position to [frame its dial](https://jaher.github.io/transformer-visualized/#flight/2/dial?view=1&q=3). Use **Z** to switch between the selected token and the whole row. The token selection travels with the shared view. The D-pad also moves the selection.

Choose **Normalization** in the inspector. Compare the inputs before self-attention and before feed-forward. In a paired model you can also inspect the input before cross-attention. For a token vector **x**, RMSNorm divides each channel by `√(mean(x²) + ε)`. LayerNorm subtracts the channel mean first and divides by `√(mean((x − mean(x))²) + ε)`. Both use ε = 0.00001 and unit gain in this model.

At the raised gate, use **Z** or press the right stick to cycle through **Self**, **Cross** and **MLP** where available. Keep **Last** to follow generation or select a token. The D-pad moves between tokens and channels. This [cross-attention example](https://jaher.github.io/transformer-visualized/#flight/3/2?view=1&site=cross&architecture=Encoder%E2%80%93decoder&norm=LayerNorm&c=7&q=3) uses LayerNorm on the third target token in block two.

The decoder arches show the last token at the gate. Each pair has a violet input and a mint output. The bars extend from the center according to the sign of the channel. You can select a bar on any of the three lit faces.

Run a prompt to trace each input through the gate to its output. When a token is pinned at the raised gate, the playback readout identifies the token and shows its norm statistics. Open **Values** to follow the same channel.

### Trace the residual stream

Follow the four cyan strands on either side of the decoder to the illuminated **+** contacts. Amber marks self-attention, rose marks cross-attention and violet marks the feed-forward network. During playback the active contact brightens with the RMS of the update for the final token. Click a strand or a contact to open the receiving sum and inspect the channel with the largest absolute change. Both banks show the same values. The four strands trace the route of the full 16-channel stream.

In [Residual](https://jaher.github.io/transformer-visualized/#flight/6/2), pick a numbered contact to track one of 16 channels. At each junction the bright line reaches the updated value. The incoming branch starts at the prior value on the same vertical scale. The inspector shows each addition on the chosen token. Encoder–decoder mode inserts a cross-attention junction between self-attention and the MLP.

### Follow the feed-forward path

In the stack, look for the two banks of metal cylinders above and below the token lane. They show the final token at that block. Blue is Gate, violet is Up, mint is the product and orange is Down. Rose marks negative values. Fly up to either bank and tap a cap or a side to inspect its exact neuron or output. The illuminated paths trace the strongest term by absolute magnitude from neurons 1–16 into output 1 and from neurons 17–32 into output 9. Each output still sums all 32 terms.

During a forward pass, each block lights its cells in order. In MoE, a gold path starts at the selected expert. The blue and violet leads meet at the product, where SiLU(Gate) multiplies Up. The mint lead carries one weighted contribution toward the orange Down bank. Tap a lead for its neuron and output, or hover over the routed term in the equation for full precision. For a slower look, set playback to 0.1× and step to Feed-forward.

At [Feed-forward](https://jaher.github.io/transformer-visualized/#flight/7/2), choose **SwiGLU** or **MoE**. The raised platform shows 112 cylinders above the block. Tap any of the 32 Gate, Up or Product cylinders to follow a neuron. Tap one of the 16 Down cylinders to choose an output. Each overhead junction also opens its scalar, even if another cylinder hides the cap from this angle. A rose rim and base mark a negative value. Each bank scales height to its own peak magnitude. In MoE mode the highest router probability selects one of four experts. That expert’s output is multiplied by its router probability before the residual addition.

Beside each orange Down cylinder, the mint rail sums the positive contributions and the rose rail sums the negative contributions. The rails share a scale across the 16 outputs. Tap a rail to follow the largest term of that sign. In the inspector, select any of the 32 numbered bars to trace the neuron back to Gate and Up. Those bars use the largest absolute term for the selected output as their scale. **Net** is the routed update before adding it to the residual stream.

### Read an attention edge

Select **Attention** to raise that block’s four heads. Choose H1 through H4 to follow one head, or All to compare. Wider, brighter ribbons carry more probability. A pulse moves from each contributing value toward its query. Point at a ribbon to see the two tokens and weight, then click it to select the same pair in the inspector. In the matrix, rows are queries and columns are keys. Future and out-of-window cells have zero probability. Select a cell to inspect its dot product, scaling, mask and weighted value. Changing the block in this view also moves the camera.

Look at a query globe on a decoder head. The four bands show the four signed components of Q. Mint indicates a positive value and rose a negative one. Longer marks indicate greater magnitude. Select the globe and choose a channel to see the factors that produced it. The light length uses 0.09 + 0.91 tanh(|q|), so use the inspector to compare exact values.

During playback, each trail starts on the value side of its arc and follows the attention weights for the current operation. Brighter, wider trails have larger weights. Heads start a little apart so you can see them move. Masked pairs stay dark. When a new token reuses an existing prefix, only fresh queries fire. Pause to hold those trails in place.

The raised rails follow the token sequence. The three rows of lights under each word show the magnitudes of its four Q, K and V components for the selected head, using H1 in the All view. The key and value come from that head’s KV group. Click a token face to inspect its signed vectors. For short prompts, the softmax plate prints rounded percentages. On longer prompts hover a cell or tap it to read the weight. The plate moves below the rails on tall displays. Select the plate title to switch between the causal mask and the last four positions. Both options also appear in Model.

To trace a projection, tap a light under a token. A mint edge above the cell marks a positive value. A rose edge below marks a negative one. A white bar in the middle marks zero, including zeros from cache quantization. The panel opens the matching channel. On a small display you can tap the larger token label first and choose any of the twelve Q, K and V channels from the panel.

Change **MHA** in the head controls to rewire the four head ports below the rails. MHA stores a separate key and value for each head. GQA shares the first pair between H1 and H2 and the second between H3 and H4. MQA uses one pair for all four. In MLA, the amber bank stores one latent vector and each head reconstructs a distinct pair. The bank shows the selected key or, by default, the final token. Select a head or bank to inspect its actual values.

Compare **Window 2**, **Window 4** and **Window 8** with **Sink + 2** or **Sink + 4**. Each window counts the current token. A sink keeps the first key visible after it leaves the window. It counts that key only once. Rose marks future keys, violet marks older excluded keys and gold highlights the retained first key. Change the mask in Attention or Scores and select a cell to inspect the same pair.

Open [the matrix in block two](https://jaher.github.io/transformer-visualized/#flight/matrix/2?view=1&h=3&mask=Sink+%2B+2) or choose **Matrix** in Attention. Use **Z** or press the right stick to switch views. Rows show queries and columns show keys. Select a cell for its exact weight. The small percentages on the plate are rounded, so they may sum to slightly more or less than 100%.

The **Visible queries** selector in the head controls switches between All queries and Last query. Model → Attention beams also offers Auto. Auto draws the final query above eight tokens to keep the long prompt legible. The full causal matrix stays in the scene and inspector. Choosing another heatmap row reveals that query’s paths.

In the tensor inspector, select **Attention**, **Encoder** or **Cross-attention**. Pick a key in the Softmax row. The panel shows the four products, their sum divided by √4, the mask, and the exponential after subtracting the largest allowed score. Divide by the sum of these exponentials to get the weight. Compare that key’s weighted value with the sum over all keys.

For a spatial view of decoder attention, open **Scores** (Σ) or go straight to [query four in block two](https://jaher.github.io/transformer-visualized/#flight/scores/2?view=1&q=4&k=3&h=2). Each sector represents a key. The four blades show the signed products. Crosses mark masked keys, filled tracks show the exponentials and the inner arc lengths show normalized weights. Select a sector and choose **Inspect** for the calculation. **Arcs** returns to the heads.

Run a prompt with Scores open. During **Weighted values** in the selected block, lights travel from each product to the scaling step. Masked paths stop there. The others pass through the exponential, normalization and multiplication by V. The playback controls pause the same calculation.

To see just this row, use **Play** in Scores or press **P**. The nine-second replay leaves the prompt and model unchanged. Press **P** again or use **Space** to pause and resume. Drag the slider to inspect a step, including earlier steps.

### Rebuild a Q, K or V scalar

Run a prompt or start the tour. At the Q · KV operation, choose **Values** or click a moving token. Choose Q, K or V and one of its channels. Open **Trace projection** to see each normalized input multiplied by its weight. Select a product for the unrounded operands. The signed bars compare products within that row.

When RoPE applies, the panel shows the angle at the token's zero-based position and combines both members of the pair. The storage line shows the change after writing and reading the selected cache format. In the simplified MLA example, the latent projection uses 16 inputs and each reconstructed key or value uses four stored latent channels. Choose **Latent** to inspect the compression itself.

### Explore both stacks

The minimap changes when you enable both stacks. Use the upper teal row for the encoder, the links between the rows for cross-attention and the lower row for the decoder. Each link opens the corresponding block. On a keyboard, focus the minimap and press Enter to open the flight map. The three floating labels in the overview also take you to the encoder, cross-attention and decoder.

Open [Encoder–decoder](https://jaher.github.io/transformer-visualized/#flight/dual). The raised teal deck carries source words through three encoder blocks. Its self-attention arcs show the first and final queries reading in both directions. Heights of the 32 columns in each expansion bank reflect the magnitudes of the final source token’s gated products. Amber memory towers show the final normalized source records. Each tile on a roof represents one of the 16 components.

Three bridges connect those records to the final target query in each decoder block. Each head has a distinct color. Width and brightness encode the source softmax. The light at each crest marks the strongest source key. Select it, another strand, a source word or a memory tower to inspect the corresponding values. For dense bundles, use the key selector in the close-up.

The encoder's teal cylinders show the 32 gated products and the amber row shows their 16 Down outputs. Select a product to follow its strongest contribution or an output to find its strongest input. **Encoder MLP** lets you compare all 32 terms for any source token, even when the target is shorter.

During an encoder pass, follow the gate and up projections into a product. The crest of the wire marks a signed contribution to Down. With MoE selected, the expert probability scales that contribution.

Tap a light on a source token to open **Source input**. Compare the raw embedding with its position offset and sum. The source token selector works independently of the target length.

The side walls of each memory tower repeat the 16 values on its roof. Tap one to trace a component from the last encoder block through normalization to the vector that supplies the cross-attention keys and values.

Run with both stacks enabled to see all 16 channels leave each source case. The embedding and any sinusoidal offset meet on the way into the first encoder gate.

At the end of the encoder pass, the normalized values travel to both walls and the roof of each memory tower. The decoder then reads this memory on each bridge.

The source arches use the same violet and mint channels. In **Encoder norm**, choose a source token and compare the inputs before self-attention and feed-forward. Select a beam above the source sequence to see which query and key it connects.

The gold **PRE · CROSS** arch at each bridge normalizes the decoder’s self-attention residual. Its output forms the cross-attention queries. The encoder memory supplies the keys and values.

### Follow an encoder key

Open [encoder self-attention](https://jaher.github.io/transformer-visualized/#flight/encoder/2) or [cross-attention](https://jaher.github.io/transformer-visualized/#flight/cross/2). Choose a block, head, query and source key. The four controls work on touch screens too. In self-attention, both positions are in the source. In cross-attention, the query comes from the target. Both can read all source positions.

The brightest beam marks the selected key. Each other head shows its strongest connection faintly. The four bars on each port represent its signed value mixture. Select a source, beam or head to see the projected vectors, each product divided by √4, the source softmax and the selected value’s contribution. Long sources show key numbers above the controls, where the full token text remains available.

### Open the KV vault

At the [KV cache](https://jaher.github.io/transformer-visualized/#flight/5), the four connections at the top show which heads share a KV group. Choose **Dense** or **Paged** to see the allocated slots. Each drawer represents one token and group. Blue lamps show the key, violet lamps the value and amber lamps the low-rank latent in MLA mode. Click a drawer or head to see the corresponding token, vectors, storage and padding. Choose **Block** to fly to another vault.

Run a prompt in the [decoder](https://jaher.github.io/transformer-visualized/#overview). At each Q · KV step, a light advances up the bank under that block. Tap the left or right lamp on a drawer to inspect its key and value pair. Blue and violet brightness comes from the respective vector lengths. The single amber lamp in MLA tracks the compressed vector. The thin mint divider marks a reused token.

Pause or drag the timeline through a write. The byte counter counts whole token records in the current layer, including quantization scales. The denominator includes empty slots in the final page. With the loop enabled, only new rows light up in sequence until the context has to be recomputed. The playback spreads writes out so you can follow them. Its timing is illustrative.

### Trace a stored scalar

In [Quantization](https://jaher.github.io/transformer-visualized/#flight/10), compare the same prompt with FP32, FP8, INT8 and INT4 KV storage. Each pair of bars compares the projection before storage with the value actually consumed downstream. The default scalar has the largest absolute error in the selected record. Select a pair or bit to read the error, packed byte offset and reconstructed value.

FP8 uses [E4M3FN](https://onnx.ai/onnx/technical/float8.html#e4m3fn-and-e5m2), rounds to nearest with ties to even and saturates at ±448. Each token’s scale is its largest absolute projection divided by 448 and stored as a float32. All-zero records use a scale of 1. The error display isolates rounding in this record. Earlier blocks also use the selected format, so the input to later blocks can change when precision changes.

### Train the output projection

In [Training](https://jaher.github.io/transformer-visualized/#flight/9), choose a target word. Its blue column shows its probability now and the green column previews the next step. The inspector compares cross-entropy and the gradient with 19 predicted probabilities at temperature 1. Choose a learning rate, plain SGD, a 10% mixture with the uniform target distribution or gradient clipping at a global norm of 1.

**Train ×1** applies the update to the 19 × 16 output matrix. New prompts, sampling and the output skyline use those weights in the current tab. Other parameters stay fixed. The Output temperature slider still controls sampling independently. **Reset** in Training restores the active checkpoint. Reloading the page discards all updates.

### Follow the output projection

In [Output](https://jaher.github.io/transformer-visualized/#flight/8), point at a tower for its word and probability. Select a tower or one of the leading tokens to inspect all 16 signed contributions to that logit. Each column of the projection wall represents one word. Amber and violet indicate positive and negative terms. Pointing at a tower outlines that word’s column and draws a line to it. The default height above each plinth is proportional to √p so lower probabilities remain visible. Choose **p** for linear height. The leader sets the full height on either scale. The percentages and sampler always use the actual probabilities. The temperature control redistributes probability using softmax(logits / T) and changes the distribution used by the sampler. The raw logits stay fixed.

Fly to either side of the projection wall at the end of the decoder. Its 19 columns run from the most to the least likely word as seen from the input side. Channel 1 is at the bottom. Each light shows one final normalized component multiplied by the corresponding unembedding weight. The illuminated fraction of its ring measures the absolute product relative to the largest of all 304 products. Tap a light to see both factors, or choose a different channel in the inspector. **Stable softmax** shows the common maximum subtracted after temperature scaling, the selected exponential and the sum across the vocabulary.

Select **Logits** at Output to [lift the whole wall above the stack](https://jaher.github.io/transformer-visualized/#flight/8/logits). Word ranks run along the bottom. The bars above the columns show each signed logit, and the marks on the right show the final normalized vector. The word and channel selectors move the outline. Select the number beside them to open its calculation.

**Zoom** or **Z** flies toward that term. Use the D-pad to move left and right between words, up and down between channels. Select **Fit wall** to see all the products again, or **Skyline** to return to probabilities. Shared views save the rank, channel and zoom setting. The ranked word can change when the prompt changes.

To watch the projection, start **Run** at Output. Slow playback to **0.25×** and step to **Final norm**. Each signed channel crosses the surface. During **Logits**, 16 products gather at the base of each column. The 19 sums travel to their towers. During **Sampling**, a light climbs each tower to its probability height. In the raised view, the sums light the signed bars and probabilities light the rank plates. Pause or drag the playback bar to freeze the trails.

## The demonstration model

Select **Model → Encoder–decoder** or [open both stacks](https://jaher.github.io/transformer-visualized/#flight/dual). Enter a separate source and choose **Encode source**. Three bidirectional encoder blocks feed each decoder block through full four-head cross-attention between self-attention and the MLP. The source and projected memory are reused on prefix extension. The storage readout covers decoder self-attention only. The overview follows the first and last source queries through self-attention and the final target query through cross-attention. In close-up you can inspect any pair.


The browser computes three pre-normalized blocks, four heads of width four, 16 residual channels and a 32-channel SwiGLU expansion. The last 16 word and punctuation tokens form the context. The default **Trained** model has 8,304 learned scalars. Its 19-word output vocabulary and 76 short hand-written training sentences make it a small, inspectable language exercise. It can repeat or produce nonsense, especially for unfamiliar inputs. “Intelligence” is input-only. Unknown spellings use fixed initial embeddings. Recognized words ignore case.

Select **Compare weights** in [Output](https://jaher.github.io/transformer-visualized/#flight/8) or **Model**. The same prompt runs through two checkpoints. Toggle **Initial** and **Trained** to redraw the machine. The comparison ranks words by their largest probability in either distribution. Choose a row to inspect the active logit. The Training controls keep a separate set of local edits per checkpoint.

On eight held-out sentences the trained model chose the correct next word on 31 of 53 scored positions. The initial weights had zero correct. The alternate architectures use the same matching projections plus deterministic initial values for additional parameters. See the [model description and training instructions](model/README.md) for both sentence lists, the calculation and the limits of the scores.

RoPE operates on query and key pairs. MHA, GQA and MQA provide four, two and one KV groups respectively. The simplified MLA path stores four latent channels and reconstructs per-head K and V. MoE takes the highest-probability expert of four and multiplies its result by the routing probability. Window masks limit each query to its most recent two, four or eight positions including itself. Sink masks also retain the first key. All keys remain stored for inspection.

The KV inspector reports actual payload allocations. A dense store uses a contiguous typed array. Paged storage allocates four-token pages and shares complete prefix pages. Symmetric INT8 and INT4 store one float32 scale per token. The model reads back the payload before attention. These byte counts exclude the extra tensors retained for inspection. Changing a model setting or rolling the context recomputes the sequence. The window mask alone does not evict stored records.

## What it covers

The three Spaces exports contain 244 techniques. A separate architecture catalog adds 12 model variants, for 256 entries in total.

- **120 attention mechanisms** across nine families, including core attention,
  positional methods, sparse and recurrent variants, kernels and hybrid stacks.
- **76 transformer techniques** across eight families, from tokenization
  and embeddings through training and inference.
- **48 KV-cache methods** across five families covering architecture,
  eviction, low-rank methods, quantization and systems.

## Build and verify

The deployed bundle is checked in. Editing the scene requires Node.js and npm. Run `npm ci`, `npm run build`, and `npm test`. Serve the repository root with `python3 -m http.server 8080` and open [localhost](http://localhost:8080/).

Run **`npm run verify`** to check the bundle against the source, run the numerical tests and launch the Chromium suite on a temporary loopback server. The build derives each JavaScript and stylesheet version from its contents to prevent mixed cached releases. The runner checks those URLs and the bytes of both pages, scripts, styles, fonts, logo and four catalogs. It serves only these files, closes the server on completion and leaves screenshots in `/tmp`. Set `CHROMIUM` to your browser executable or install a local copy with `npx playwright install chromium`.

```sh
npm run verify -- --list
npm run verify -- coverage flight navigation
npm run verify -- --jobs 2
npm run verify -- --live
```

Passing case names runs the selected browser checks and the bundle and asset checks. The default runs all cases in sequence. The optional worker count accepts 1 through 4. The **`--live`** flag opens GitHub Pages and compares it with this checkout. Use it after deploying the same revision.

### Measure the renderer

Serve the repository on port 8080 and run one benchmark at a time. Parallel browser tests compete for the same software renderer. The profile records FPS, draw count, triangles, estimated texture use and screenshots at 1360 × 850 and 344 × 790.

```sh
RIDE=1 node tests/profile.cjs http://localhost:8080/ ride
HEADED=1 ENGINE=firefox RIDE=1 node tests/profile.cjs http://localhost:8080/ firefox
HEADED=1 ENGINE=webkit RIDE=1 node tests/profile.cjs http://localhost:8080/ webkit
DETAIL=flight/dual node tests/profile.cjs http://localhost:8080/ dual
SOURCE=16 DENSE=1 DETAIL=flight/dual node tests/profile.cjs http://localhost:8080/ long
node tests/throughput.cjs http://localhost:8080/
node tests/settle.cjs http://localhost:8080/
node tests/motion.cjs http://localhost:8080/
FOLD=1 node tests/motion.cjs http://localhost:8080/
TOUR=1 DETAIL=flight/0 node tests/profile.cjs http://localhost:8080/ tour
SAMPLE=1 node tests/profile.cjs http://localhost:8080/ sample
OPERATION=17 DETAIL="flight/0?view=1&pose=2.26,1.6,0,-2.3,6.38,5.7" node tests/profile.cjs http://localhost:8080/ gate
CHECKPOINT=Initial RIDE=1 node tests/profile.cjs http://localhost:8080/ initial
HD=1 DPR=2 RIDE=1 node tests/profile.cjs http://localhost:8080/ high-density
RIDE=1 node tests/profile.cjs http://localhost:8080/ local
MAP=1 DETAIL=flight/4/2 node tests/profile.cjs http://localhost:8080/ map
DETAIL=flight/4/2 DENSE=1 node tests/profile.cjs http://localhost:8080/ dense
FULL=1 TRIALS=3 node tests/timing.cjs
```

The wheel benchmark reports gaps in milliseconds. Its final interval (`tail`) runs from the last animation timestamp to the actual end of the gesture. It counts toward `p95` and `worst`. FPS, draws and triangles use only the captured frames. A busy graphics driver can delay the timer as well as the animation.

For a three-engine smoke test, install the Playwright browsers and run `node tests/engines.cjs http://localhost:8080/ chromium firefox webkit`. The Chromium binary defaults to `/usr/bin/chromium`. Set `CHROMIUM` if it lives elsewhere. Set `HEADED=1` when using a Linux display for WebKit or Firefox with Mesa. Each engine checks the drawing buffer, plays a new prompt, reads the weighted value channels and opens a complete RoPE entry by touch at 344 pixels.

The `browser` case covers the reference, including comparison, filters, original visualizations, learning paths and responsive layouts. The scene tests check all 256 records against their original fields, WebGL, sampling, tours, keyboard, simulated gamepad, touch, cache storage and quantization. Screenshots stay under /tmp. See [measurements](PERFORMANCE.md), the [catalog schema](data/SCHEMA.md), the [reference specification](SPEC.md) and the [Three.js license](assets/three-license.txt).

## Architecture explorer

[Compare the four data flows](https://jaher.github.io/transformer-visualized/#visuals?tool=Architecture%20explorer).
The [Architecture section](https://jaher.github.io/transformer-visualized/#architectures)
features decoder-only first. Change the source length, decoded token count
and loop passes to compare which positions attend to one another.

For a source of S tokens and a processed target prefix of T tokens, the
examples count persistent KV pairs per KV head for one layer.

- Decoder-only stores S + T pairs.
- Encoder-only uses temporary projections with no persistent decode cache.
- Encoder–decoder retains S cross-attention pairs and T self-attention pairs.
- The causal looped example retains K × (S + T) pairs for K separate passes.
  This assumes per-pass caching. Weight sharing alone does not imply KV sharing.
