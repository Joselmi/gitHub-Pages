## MODIFIED Requirements

### Requirement: CSS-generated backgrounds reflect each game's visual language
Each page's background SHALL use SVG `feTurbulence` filters (embedded as CSS data URIs) to generate organic surface textures, layered with a perspective room interior — floor, walls, ceiling, and animated atmospheric lighting — evoking the inside of the building the player just entered. No raster image files SHALL be required.

#### Scenario: Rocket League page background
- **WHEN** `rocket-league.html` loads
- **THEN** the background shows a dark metal-textured workshop interior: perspective floor with a reflective metallic sheen, neon blue/orange strip lights on the ceiling, a car silhouette suggested by clip-path shapes in the background, and warm orange corner glow

#### Scenario: Halo page background
- **WHEN** `halo.html` loads
- **THEN** the background shows the interior of a UNSC military bunker: dark metal grid floor in perspective, holographic display panels on the walls glowing green, a star field visible through a "window" at the top, and cool green ambient lighting throughout

#### Scenario: Rainbow Six Siege page background
- **WHEN** `rainbow-six.html` loads
- **THEN** the background shows a tactical operations room: dark concrete floor in perspective, multiple screen panels on the walls showing orange blueprint grids, a radar sweep animation visible, and orange accent lighting

#### Scenario: Call of duty zombies page background
- **WHEN** `cod.html` loads
- **THEN** the background shows the stone catacombs beneath the IX colosseum: stone-textured floor in perspective (high-frequency SVG turbulence), animated torch glow from the corners (warm flickering radial gradients), stone arch silhouettes at the top, and deep red/brown vignette

#### Scenario: CV page background
- **WHEN** `cv.html` loads
- **THEN** the background shows a warm medieval library/guild hall interior: wood-textured floor in perspective, bookshelf silhouettes on the side walls, animated candle glow providing warm golden illumination, and a heavy vignette creating a candlelit atmosphere

---

## ADDED Requirements

### Requirement: Each page interior has a perspective floor element
Every content page SHALL include a `.room-floor` div that uses CSS `transform: perspective(600px) rotateX(45deg)` to simulate a floor surface receding toward a vanishing point, tiled with a theme-specific SVG feTurbulence texture.

#### Scenario: Floor perspective is visible below content
- **WHEN** any content page loads
- **THEN** the bottom portion of the viewport shows a textured surface appearing to recede into the distance, consistent with a top-down view entering a room

---

### Requirement: Each page interior has animated atmospheric lighting
Every content page SHALL include at least one animated CSS lighting element: flickering candles (CV), neon pulse (RL), holographic scan line (Halo), radar sweep (R6), or torch flame (COD).

#### Scenario: Lighting animation is visible and continuous
- **WHEN** any content page loads
- **THEN** a subtle animated lighting effect plays continuously in the background without affecting text readability

---

### Requirement: Content panel floats within the room interior
The CV-section content on each game page SHALL be presented inside a styled panel that looks like an in-world object: a parchment scroll (CV/library), a metallic data panel (RL/workshop), a UNSC display screen (Halo/bunker), a tactical briefing board (R6/ops room), or a stone tablet (COD/catacombs).

#### Scenario: Content panel aesthetic matches the room
- **WHEN** any content page loads
- **THEN** the main content is inside a panel whose border, background, and typography match the room's aesthetic (material, lighting, color)
