## ADDED Requirements

### Requirement: Game background props use side-safe composition
Game-themed content pages SHALL place primary recognizable props in visible side zones outside the main content panel on desktop.

#### Scenario: Desktop props remain visible beside content
- **WHEN** a game-themed content page renders at desktop dimensions
- **THEN** the main recognizable props are visible to the left and/or right of the central content panel rather than hidden behind the panel

#### Scenario: Central reading area remains clean
- **WHEN** a user reads the central content panel
- **THEN** primary props do not sit directly behind readable text or reduce the panel's text clarity

#### Scenario: Ambient room effects remain present
- **WHEN** props are repositioned
- **THEN** existing ambient elements such as scanners, radar, displays, torches, windows, neon lighting, or arches remain visible unless they directly conflict with readability

### Requirement: Rocket League uses a high-quality local Octane asset
The Rocket League themed page SHALL use a high-quality local transparent raster asset for the Octane-style car when replacing the SVG placeholder.

#### Scenario: Octane asset is local
- **WHEN** `rocket-league.html` renders the Octane-style car
- **THEN** the image source resolves to a local project asset rather than a hotlinked third-party URL

#### Scenario: Octane asset is crisp
- **WHEN** the Octane-style car appears on desktop
- **THEN** it is displayed at a size that does not visibly pixelate or blur the image

#### Scenario: Rocket League composition preserves other props
- **WHEN** the Rocket League page renders on desktop
- **THEN** the Octane, ball, and goal are all visible around the skills panel
