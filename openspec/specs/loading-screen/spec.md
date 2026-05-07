## Purpose

Define the shared retro loading transition used for internal link navigation and canvas-map door entry.

## Requirements

### Requirement: Loading screen plays between internal page navigations
A full-screen retro loading overlay SHALL play before internal page navigation triggered by content links or by entering a building door from the canvas map.

#### Scenario: User clicks an internal navigation link
- **WHEN** the user clicks an internal `<a href>` link that is not an anchor, external URL, or mail link
- **THEN** a full-screen loading overlay appears instantly, covering the current page

#### Scenario: Sprite enters a door tile
- **WHEN** the sprite moves onto a door tile in the canvas map
- **THEN** the same loading overlay appears before navigation to the destination page

#### Scenario: Loading screen completes and navigation occurs
- **WHEN** the loading animation finishes
- **THEN** `window.location.href` is set to the destination URL and the browser navigates

### Requirement: Loading screen has retro PS1/arcade visual style
The loading overlay SHALL look like a classic gaming loading screen with scanlines, pixelated text, an animated progress bar, and a small sprite/cursor element.

#### Scenario: Loading screen visual elements are present
- **WHEN** the loading overlay is displayed
- **THEN** it shows a solid black background, CSS scanline effect, pixelated "NOW LOADING" text, progress bar, and small sprite/cursor

#### Scenario: Loading screen text uses a pixel/retro font
- **WHEN** the loading screen renders
- **THEN** all text uses a monospace or pixel-style font

### Requirement: Loading screen does not flash or flicker on fast connections
The loading screen SHALL always play for its configured duration regardless of how quickly the next page would load.

#### Scenario: Navigation on a fast connection
- **WHEN** the destination page would load immediately
- **THEN** the loading screen still displays long enough for the transition animation to be visible before navigating
