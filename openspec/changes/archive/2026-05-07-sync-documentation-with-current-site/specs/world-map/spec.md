## MODIFIED Requirements

### Requirement: World map renders as navigable 2D top-down map
The home page (`index.html`) SHALL display a full-screen 2D top-down tile map in the style of Pokemon FireRed/LeafGreen, rendered on a single HTML canvas. The world SHALL be larger than the visible camera viewport, with the player sprite kept near the center while the camera follows movement.

#### Scenario: Map loads with sprite at start position
- **WHEN** the user opens `index.html` and dismisses the select-player overlay
- **THEN** the canvas renders the tile map with the sprite positioned near the center, all main page buildings reachable, and the arrow-key hint shown

#### Scenario: Map shows all pages as buildings
- **WHEN** the map is rendered
- **THEN** buildings for CV, Rocket League, Halo, Rainbow Six Siege, and Call of Duty Zombies are visible as canvas-drawn structures, each with a nearby sign label and a door tile

### Requirement: Sprite navigates via arrow keys
The sprite SHALL move one tile at a time in response to held arrow keys, with smooth lerp animation between tile positions.

#### Scenario: Arrow key held - sprite moves one tile
- **WHEN** the user holds an arrow key (Up, Down, Left, Right)
- **THEN** the sprite moves one tile in that direction every repeat interval after an initial delay

#### Scenario: Arrow key released - sprite stops
- **WHEN** the user releases all arrow keys
- **THEN** the sprite stops at its current tile and displays the idle frame

#### Scenario: Arrow key pressed toward a blocked tile
- **WHEN** the user presses an arrow key and the target tile is a tree, bush, fence, sign, building block, water, or other non-walkable tile
- **THEN** the sprite does not move; no error or visible glitch occurs

### Requirement: Sprite animates with walking frames
The sprite SHALL cycle through walking animation frames during movement.

#### Scenario: Sprite is moving
- **WHEN** the sprite is animating to a new tile
- **THEN** the sprite alternates between STEP_L and STEP_R frames on consecutive steps

#### Scenario: Sprite is idle
- **WHEN** the sprite is stationary
- **THEN** the sprite displays the IDLE frame with no animation

### Requirement: Walking into a door tile triggers page navigation
When the sprite steps onto a DOOR tile, the site SHALL navigate to that building's page through the shared loading screen.

#### Scenario: Sprite steps onto a door tile
- **WHEN** the player moves onto a tile marked as a DOOR constant (DOOR_CV, DOOR_RL, DOOR_HALO, DOOR_R6, DOOR_COD)
- **THEN** the loading screen plays and navigation begins to the corresponding page URL (`cv.html`, `rocket-league.html`, `halo.html`, `rainbow-six.html`, `cod.html`)

## ADDED Requirements

### Requirement: Map signs display contextual CV section information
The world map SHALL include sign tiles near each building that open a dialog with the CV section name and short guidance when the player bumps into or interacts near the sign.

#### Scenario: Player interacts with a sign
- **WHEN** the player presses Enter or Space while adjacent to a sign tile, or attempts to walk into a sign tile
- **THEN** a pixel-style dialog appears with the sign title and body text for that building's CV section

### Requirement: Fullscreen map control is available
The world map SHALL provide a fullscreen control through both the visible fullscreen button and the `F` key.

#### Scenario: Player toggles fullscreen
- **WHEN** the player clicks the fullscreen button or presses `F` while no dialog is open
- **THEN** the map screen enters or exits browser fullscreen mode

## REMOVED Requirements

### Requirement: Map background uses SVG feTurbulence grass texture
**Reason**: The current map renders grass as canvas tiles, not a CSS SVG turbulence background.
**Migration**: Use the `canvas-tile-renderer` requirements for grass/tile rendering.

### Requirement: Dirt paths connect buildings as styled div elements
**Reason**: The current map renders paths as canvas tiles, not positioned HTML divs.
**Migration**: Use path tile rendering in the canvas map.

### Requirement: Map sky adapts to user's local time
**Reason**: The current map does not implement `.map-sky`, day/night gradients, or generated star fields.
**Migration**: Treat time-adaptive sky as a future feature proposal if desired.

### Requirement: Decorative trees fill empty map space
**Reason**: The current map renders trees as canvas tiles and decorative sprites, not CSS-drawn tree elements.
**Migration**: Use tree tile and decor rendering in `canvas-tile-renderer`.
