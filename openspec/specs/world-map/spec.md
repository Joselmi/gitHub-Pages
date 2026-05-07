## ADDED Requirements

### Requirement: World map renders as navigable 2D top-down map
The home page (`index.html`) SHALL display a full-screen 2D top-down map in the style of a classic Mario World Map, with level nodes connected by visible paths and a pixel sprite character representing the player.

#### Scenario: Map loads with sprite at start position
- **WHEN** the user opens `index.html`
- **THEN** the map renders with all level nodes visible, paths connecting them, and the sprite positioned at the designated START node

#### Scenario: Map shows all pages as level nodes
- **WHEN** the map is rendered
- **THEN** nodes for CV, Rocket League, Halo, Rainbow Six Siege, and Call of Duty Zombies are all visible and labeled

---

### Requirement: Sprite navigates to node on click
The sprite character SHALL animate along the map path to any clicked level node.

#### Scenario: User clicks a reachable node
- **WHEN** the user clicks on a level node on the map
- **THEN** the sprite animates along the path from its current position to the clicked node, walking frame by frame

#### Scenario: User clicks the node the sprite is already on
- **WHEN** the user clicks the node where the sprite currently stands
- **THEN** a page navigation to that page's URL is triggered (same as pressing Enter/confirm)

---

### Requirement: Sprite navigates via arrow keys
The sprite SHALL respond to keyboard arrow key input to move between adjacent nodes.

#### Scenario: Arrow key pressed toward an adjacent node
- **WHEN** the user presses an arrow key (Up, Down, Left, Right)
- **THEN** the sprite animates to the adjacent node in that direction, if one exists

#### Scenario: Arrow key pressed with no adjacent node in that direction
- **WHEN** the user presses an arrow key with no node in that direction
- **THEN** the sprite does not move and no error occurs

---

### Requirement: Arriving at a node triggers page entry
When the sprite arrives at a node, the user can enter that page.

#### Scenario: Sprite arrives at a node and user confirms
- **WHEN** the sprite finishes walking to a node AND the user clicks the node again or presses Enter
- **THEN** the loading screen plays and navigation to that page's URL begins

---

### Requirement: Sprite animates with walking frames
The sprite SHALL cycle through walking animation frames during movement.

#### Scenario: Sprite is moving
- **WHEN** the sprite is animating along a path
- **THEN** the sprite image cycles through its walking frames using spritesheet `background-position` offsets

#### Scenario: Sprite is idle
- **WHEN** the sprite is stationary at a node
- **THEN** the sprite displays an idle frame (no walking animation)