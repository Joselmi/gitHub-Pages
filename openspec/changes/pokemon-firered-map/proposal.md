## Why

The lavender-town-map implementation produced a buggy, visually poor map: purple SVG-noise backgrounds don't read as grass, CSS-positioned trees have no real shape, and a 50×40 tile world is too large to validate. The reference aesthetic — Pokémon FireRed/LeafGreen — requires a canvas-rendered tile engine where every tile is drawn with canvas primitives rather than DOM+CSS, giving pixel-perfect control over color, texture, and shape.

## What Changes

- **BREAKING**: Revert and delete all lavender-town-map code changes (`js/world-map.js`, `css/world-map.css`, `index.html`, `css/themes.css`) and remove `openspec/changes/lavender-town-map/` directory.
- Replace the reverted files with a canvas-based tile renderer that draws the entire world (tiles + sprite) each frame using `requestAnimationFrame`.
- Shrink the map to 20×15 tiles (640×480 px) so it fits the viewport without scrolling — no camera panning needed.
- Draw tiles as canvas primitives: grass (green fill + subtle variation), trees (dark circle shadow + lighter circle canopy), water (blue fill + animated shimmer lines), dirt path (tan fill), buildings (rectangle walls + triangle/rect roof).
- Rewrite the pixel-art sprite in FireRed-style colors: bright red cap (`#FF2222`), light blue jacket (`#4488EE`), warm skin (`#F8C888`), dark hair — more readable and recognizable than the current dark palette.
- Retain tile-by-tile arrow-key movement with collision and door-tile → page navigation.
- Retain the `select-player` overlay and loading screen transitions unchanged.
- Keep the `visual-overhaul` change's CSS buildings and theming for interior pages; only the world-map canvas is replaced.

## Capabilities

### New Capabilities

- `canvas-tile-renderer`: Canvas-based rendering engine that draws the 20×15 tile grid and sprite every frame. Handles tile palette (grass, tree, water, path, building, wall, door), sprite pixel-art frames, walk animation, and door-tile detection.

### Modified Capabilities

- `world-map`: Requirements change from DOM-node click-navigation to free tile-walking on a canvas-rendered map (FireRed aesthetic, smaller 20×15 grid, arrow keys, walk-into-door entry).

## Impact

- `js/world-map.js`: Full rewrite (~250 lines). Canvas draw loop replaces DOM manipulation.
- `css/world-map.css`: Stripped back — only the canvas centering and hint bar rules remain.
- `index.html`: Map section simplified — one `<canvas id="map-canvas">` element replaces the world-viewport/world/building DOM tree from lavender-town-map.
- `css/themes.css`: `body.theme-map` color variables reset to green/daylight palette; purple Lavender Town overrides removed.
- Interior pages (`cv.html`, `rocket-league.html`, etc.): No changes.
