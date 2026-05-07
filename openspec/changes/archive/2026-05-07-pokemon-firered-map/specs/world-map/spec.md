## MODIFIED Requirements

### Requirement: World map renders as navigable 2D top-down map
The home page (`index.html`) SHALL display a full-screen 2D top-down tile map in the style of Pokémon FireRed/LeafGreen, rendered on a single HTML canvas. The player sprite is always visible at the canvas center; the map is 20×15 tiles (640×480 px) and fits within the viewport without scrolling.

#### Scenario: Map loads with sprite at start position
- **WHEN** the user opens `index.html` and dismisses the select-player overlay
- **THEN** the canvas renders the 20×15 tile map with the sprite positioned at the designated start tile (near the center of the map), all buildings visible, and arrow-key hint shown

#### Scenario: Map shows all pages as buildings
- **WHEN** the map is rendered
- **THEN** buildings for CV, Rocket League, Halo, Rainbow Six Siege, and Call of Duty Zombies are visible as canvas-drawn structures, each with a sign label

---

### Requirement: Sprite navigates via arrow keys
The sprite SHALL move one tile at a time in response to held arrow keys, with smooth lerp animation between tile positions.

#### Scenario: Arrow key held — sprite moves one tile
- **WHEN** the user holds an arrow key (Up, Down, Left, Right)
- **THEN** the sprite moves one tile in that direction every 150 ms as long as the key is held (first move fires after 200 ms initial delay)

#### Scenario: Arrow key released — sprite stops
- **WHEN** the user releases all arrow keys
- **THEN** the sprite stops at its current tile and displays the idle frame

#### Scenario: Arrow key pressed toward a WALL tile
- **WHEN** the user presses an arrow key and the target tile is a WALL
- **THEN** the sprite does not move; no error or visible glitch occurs

### Requirement: Sprite animates with walking frames
The sprite SHALL cycle through walking animation frames during movement.

#### Scenario: Sprite is moving
- **WHEN** the sprite is animating to a new tile
- **THEN** the sprite alternates between STEP_L and STEP_R frames on consecutive steps

#### Scenario: Sprite is idle
- **WHEN** the sprite is stationary
- **THEN** the sprite displays the IDLE frame with no animation

---

## ADDED Requirements

### Requirement: Walking into a door tile triggers page navigation
When the sprite steps onto a DOOR tile, the site SHALL navigate to that building's page.

#### Scenario: Sprite steps onto a door tile
- **WHEN** the player moves onto a tile marked as a DOOR constant (DOOR_CV, DOOR_RL, DOOR_HALO, DOOR_R6, DOOR_COD)
- **THEN** the loading screen plays and `location.href` changes to the corresponding page URL (`cv.html`, `rocket-league.html`, `halo.html`, `rainbow-six.html`, `cod.html`)

---

## REMOVED Requirements

### Requirement: Sprite navigates to node on click
**Reason**: Replaced by free tile-walking movement. Click-to-jump navigation is incompatible with the canvas tile map which has no DOM click targets on individual tiles.
**Migration**: Use arrow keys to walk the sprite to a building's door tile to navigate.

### Requirement: Arriving at a node triggers page entry
**Reason**: Replaced by door-tile detection — walking into the door tile automatically triggers navigation without a second click/confirm step.
**Migration**: Walking directly into a building door tile triggers page entry immediately.
