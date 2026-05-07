## MODIFIED Requirements

### Requirement: World map renders as navigable 2D top-down map
The home page (`index.html`) SHALL display a full-screen 2D top-down map in the style of a Pokémon village (Pallet Town aesthetic), with CSS-drawn buildings as level nodes, SVG feTurbulence grass texture as the base, dirt-path divs connecting buildings, decorative CSS-drawn trees filling empty space, and a canvas-drawn pixel sprite representing the player.

#### Scenario: Map loads with sprite at start position
- **WHEN** the user opens `index.html`
- **THEN** the map renders with all building nodes visible, dirt paths connecting them, grass texture covering the background, and the sprite positioned at the START node (your house building)

#### Scenario: Map shows all pages as distinct CSS buildings
- **WHEN** the map is rendered
- **THEN** six buildings are visible — your house (START), library (CV), workshop (RL), bunker (Halo), dojo (R6), colosseum (COD) — each with a unique roof color, wall texture, windows, and door

#### Scenario: Buildings show lit windows when sprite is present
- **WHEN** the sprite arrives at a building node
- **THEN** the windows of that building glow (warm yellow background), indicating the player is inside

#### Scenario: Building labels show both game name and CV section
- **WHEN** the map is rendered
- **THEN** each building displays two labels: the CV section name (larger, e.g. "SKILLS") and the game name (smaller, e.g. "Rocket League") below it

---

### Requirement: Sprite animates with walking frames
The sprite SHALL cycle through walking animation frames during movement, rendered on a `<canvas>` element via JS-defined pixel arrays.

#### Scenario: Sprite is moving
- **WHEN** the sprite is animating along a path
- **THEN** the canvas alternates between left-step and right-step pixel frames approximately every 250ms, creating a visible walk cycle

#### Scenario: Sprite faces direction of travel
- **WHEN** the sprite moves left
- **THEN** the canvas draws the sprite mirrored horizontally (facing left); when moving right, the sprite faces right

#### Scenario: Sprite is idle
- **WHEN** the sprite is stationary at a node
- **THEN** the canvas displays the idle frame (feet together, no cycling)

#### Scenario: Sprite casts a shadow
- **WHEN** the sprite is rendered at any position
- **THEN** a small dark ellipse is drawn beneath the sprite feet, visually grounding it on the path

---

## ADDED Requirements

### Requirement: Map background uses SVG feTurbulence grass texture
The world map background SHALL use an SVG `feTurbulence` fractalNoise filter embedded as a CSS data URI to generate an organic grass texture, replacing the flat radial-gradient.

#### Scenario: Grass texture is visible
- **WHEN** `index.html` loads
- **THEN** the background shows subtle high-frequency color variation consistent with a top-down grass surface, not a uniform gradient

#### Scenario: Tile grid overlay is subtle
- **WHEN** `index.html` loads
- **THEN** a faint 16px grid is overlaid on the grass, suggesting individual ground tiles without dominating the visual

---

### Requirement: Dirt paths connect buildings as styled div elements
The connections between building nodes SHALL be rendered as positioned `<div>` elements with the visual appearance of dirt roads, not as dashed SVG lines.

#### Scenario: Paths are visible between adjacent buildings
- **WHEN** the map renders
- **THEN** each connection between adjacent buildings shows as a ~28px-wide beige/brown path div with its own faint texture, clearly distinct from the grass background

---

### Requirement: Map sky adapts to user's local time
The top portion of the world map SHALL render a day or night sky based on the user's current local hour.

#### Scenario: Daytime sky (7:00–19:00)
- **WHEN** `index.html` loads between 7am and 7pm local time
- **THEN** the top of the map shows a light blue gradient suggesting a daytime sky

#### Scenario: Nighttime sky (19:00–7:00)
- **WHEN** `index.html` loads between 7pm and 7am local time
- **THEN** the top of the map shows a dark indigo gradient with a star field generated via box-shadow

---

### Requirement: Decorative trees fill empty map space
The world map SHALL include CSS-drawn tree elements positioned between buildings to create a sense of a populated village environment.

#### Scenario: Trees are visible and styled
- **WHEN** the map renders
- **THEN** at least 10 tree elements are visible, each consisting of one or two stacked green circles (foliage) and a narrow brown rectangle (trunk), non-interactive
