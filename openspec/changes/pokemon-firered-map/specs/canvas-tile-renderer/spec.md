## ADDED Requirements

### Requirement: Canvas renders all map tiles each frame
The map SHALL be drawn entirely on a single `<canvas>` element using the Canvas 2D API. Every animation frame clears the canvas and redraws all tiles and the sprite.

#### Scenario: Map canvas exists and is sized correctly
- **WHEN** `index.html` loads in the map screen
- **THEN** a `<canvas id="map-canvas">` element exists with `width=640` and `height=480` attributes, centered in the viewport

#### Scenario: All tiles draw with correct visual type
- **WHEN** the canvas is rendered
- **THEN** each tile position in the 20×15 grid draws the correct tile type (grass, tree, water, path, building, door) using canvas 2D primitives with no external image files

---

### Requirement: Tile palette matches Pokémon FireRed aesthetic
Each tile type SHALL render with a specific color palette faithful to the FireRed/LeafGreen visual style.

#### Scenario: Grass tile renders
- **WHEN** a GRASS tile is drawn
- **THEN** the tile fills with `#78c840` and includes 4–6 darker variation pixels (`#5aa030`) at positions derived from the tile's column and row (deterministic, not random each frame)

#### Scenario: Tree tile renders
- **WHEN** a TREE tile is drawn
- **THEN** the tile draws a grass base, a dark circle (`#2a6a10`) for the lower canopy/shadow, and a lighter circle (`#4a9a20`) offset slightly up and left for the upper canopy, producing a round-topped tree silhouette

#### Scenario: Water tile renders with animation
- **WHEN** a WATER tile is drawn
- **THEN** the tile fills with `#3878d0` and two horizontal shimmer lines (`#6aaaf0`) shift their horizontal position each frame at a rate of 1px per 30 frames, creating a subtle looping shimmer

#### Scenario: Path tile renders
- **WHEN** a PATH tile is drawn
- **THEN** the tile fills with `#c8a870` with a 1-pixel darker border (`#a88050`) on all four edges

#### Scenario: Door tile renders
- **WHEN** a DOOR tile is drawn
- **THEN** the tile renders as a dark wooden rectangle (`#6b3a1a`) narrower than the full tile width, centered horizontally, suggesting an entrance opening

---

### Requirement: Sprite renders in FireRed-style pixel art
The player sprite SHALL be drawn on the canvas above all tiles, using a 16×24 pixel grid with FireRed-faithful colors.

#### Scenario: Sprite uses correct FireRed colors
- **WHEN** the sprite is drawn
- **THEN** the cap is bright red (`#FF2222`), the jacket is light blue (`#4488EE`), skin is warm tan (`#F8C888`), hair is near-black (`#220000`), and shoes are tan-brown (`#D0B860`)

#### Scenario: Sprite walk animation cycles frames
- **WHEN** the player moves one tile
- **THEN** the sprite alternates between step-left and step-right frames on consecutive steps, and returns to the idle frame when movement stops

#### Scenario: Sprite flips horizontally when moving left
- **WHEN** the player moves west (left)
- **THEN** the sprite is drawn mirrored horizontally; eastward movement uses the unmirrored sprite

---

### Requirement: Canvas rendering is pixel-crisp (no anti-aliasing blur)
All canvas drawing SHALL be pixel-crisp with no sub-pixel blending or image smoothing.

#### Scenario: Canvas is configured for crisp rendering
- **WHEN** the canvas context is initialized
- **THEN** `ctx.imageSmoothingEnabled` is set to `false` and the canvas CSS size matches its pixel dimensions (no CSS scaling that would blur)
