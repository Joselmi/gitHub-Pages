## ADDED Requirements

### Requirement: Loading screen plays between internal page navigations
A full-screen retro loading overlay SHALL play before every internal page navigation to create a game-like transition effect.

#### Scenario: User triggers navigation to another page
- **WHEN** the user clicks any internal navigation link or the sprite arrives at a node and confirms entry
- **THEN** a full-screen loading overlay appears instantly, covering the current page

#### Scenario: Loading screen completes and navigation occurs
- **WHEN** the loading animation finishes (~1.5 seconds)
- **THEN** `window.location` is set to the destination URL and the browser navigates

---

### Requirement: Loading screen has retro PS1/arcade visual style
The loading overlay SHALL look like a classic gaming loading screen with scanlines, pixelated text, and an animated progress bar.

#### Scenario: Loading screen visual elements are present
- **WHEN** the loading overlay is displayed
- **THEN** it shows: solid black background, CSS scanline effect (horizontal lines via pseudo-element), pixelated "NOW LOADING" text, an animated progress bar that fills left-to-right, and a small looping sprite or blinking cursor

#### Scenario: Loading screen text uses a pixel/retro font
- **WHEN** the loading screen renders
- **THEN** all text uses a monospace or pixel-style font (e.g. `Press Start 2P` from Google Fonts or a CSS-compatible pixel font)

---

### Requirement: Loading screen does not flash or flicker on fast connections
The loading screen SHALL always play for its full duration regardless of how quickly the next page would load.

#### Scenario: Navigation on a fast connection
- **WHEN** the destination page would load in under 100ms
- **THEN** the loading screen still displays for its full ~1.5 second duration before navigating
