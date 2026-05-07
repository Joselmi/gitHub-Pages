## Purpose

Define how the home-page canvas renderer draws the current tile world, camera viewport, terrain, buildings, decorations, and player sprite.

## Requirements

### Requirement: Canvas renders all map tiles each frame
The map SHALL be drawn entirely on a single `<canvas>` element using the Canvas 2D API. Every animation frame clears the visible viewport and redraws visible tiles, buildings, decorations, dialogs, and the sprite.

#### Scenario: Map canvas exists and is sized correctly
- **WHEN** `index.html` loads in the map screen
- **THEN** a `<canvas id="map-canvas">` element exists with `width=1120` and `height=800` attributes, centered in the viewport

#### Scenario: All visible tiles draw with correct visual type
- **WHEN** the canvas is rendered
- **THEN** each visible tile position from the 40x30 world draws the correct tile type (grass, tree, water, path, sand, flower, fence, bush, sign, building block, or door) using canvas 2D primitives or pre-rendered offscreen canvases

### Requirement: Tile palette matches Pokemon FireRed aesthetic
Each tile type SHALL render with a bright top-down palette inspired by FireRed/LeafGreen while matching the current implementation's colors and decorative details.

#### Scenario: Grass tile renders
- **WHEN** a GRASS tile is drawn
- **THEN** the tile uses a bright green base with darker speckles and lighter highlights

#### Scenario: Tree and bush tiles render
- **WHEN** TREE or BUSH tiles are drawn
- **THEN** they use grass bases with dark green foliage, lighter highlights, and pixel-art silhouettes

#### Scenario: Water tile renders with animation
- **WHEN** a WATER tile is drawn
- **THEN** the tile fills with blue tones and animated shimmer lines that change frame over time

#### Scenario: Path, sand, flower, fence, sign, and door tiles render
- **WHEN** these tile types are drawn
- **THEN** each tile has a distinct pixel-art visual treatment matching its map role

### Requirement: Sprite renders in FireRed-style pixel art
The player sprite SHALL be drawn on the canvas above all tiles using JS-defined pixel arrays and the current custom chibi palette.

#### Scenario: Sprite uses current custom colors
- **WHEN** the sprite is drawn
- **THEN** the sprite uses dark hair (`#1a1010`), warm skin (`#c89060`), blue jacket (`#3f6fd1`), brown pants (`#6b4a2b`), and black shoes (`#050505`)

#### Scenario: Sprite walk animation cycles frames
- **WHEN** the player moves one tile
- **THEN** the sprite alternates between step-left and step-right frames on consecutive steps, and returns to the idle frame when movement stops

#### Scenario: Sprite flips horizontally when moving left
- **WHEN** the player moves west (left)
- **THEN** the sprite is drawn mirrored horizontally; eastward movement uses the unmirrored sprite

### Requirement: Canvas rendering is pixel-crisp (no anti-aliasing blur)
All canvas drawing SHALL be pixel-crisp with no sub-pixel blending or image smoothing.

#### Scenario: Canvas is configured for crisp rendering
- **WHEN** the canvas context is initialized
- **THEN** `ctx.imageSmoothingEnabled` is set to `false` and CSS uses pixelated image rendering for scaled display

### Requirement: Canvas world uses camera viewport over larger map
The renderer SHALL maintain a 40x30 tile world and draw a 1120x800 camera viewport that follows the player while clamped to map bounds.

#### Scenario: Camera follows player
- **WHEN** the player moves away from the initial position
- **THEN** the camera updates so the player remains visible while the viewport never scrolls beyond the world edges

### Requirement: Buildings and Pokemon decorations render as canvas sprites
The renderer SHALL draw buildings and background Pokemon decorations from offscreen canvas sprites layered over terrain.

#### Scenario: Decorative sprites render
- **WHEN** the map frame is drawn
- **THEN** building sprites, smoke effects where applicable, and background Pokemon decorations are drawn in the correct world positions without DOM elements
