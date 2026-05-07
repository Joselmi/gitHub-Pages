## Why

The current website implementation has moved ahead of the OpenSpec documentation: the live map is now a larger canvas-rendered FireRed-style world with custom sprite, signs, doors, fullscreen support, and CV-focused interior pages, while several specs still describe older DOM-node maps, 640x480 assumptions, or game-trivia content. This change aligns documentation with the actual repository so future work starts from a trustworthy contract.

## What Changes

- **BREAKING**: Update map documentation from the archived 20x15 / 640x480 canvas contract to the current 40x30 world with a 1120x800 camera viewport and responsive CSS scaling.
- **BREAKING**: Remove or supersede obsolete `visual-overhaul` world-map assumptions: DOM buildings, `.map-sky`, `.map-path`, standalone `#sprite`, click-to-node navigation, and day/night sky.
- Update sprite documentation to the current custom chibi sprite palette and dimensions instead of the FireRed red-cap palette.
- Update game page documentation from "why the user likes this game" content to CV sections framed by game aesthetics.
- Update page theming documentation to the current room-interior model: perspective floor, themed panels, and animated lighting.
- Update select-player/photo overlay documentation to match the implemented session behavior and pixelation sequence.
- Update loading-screen documentation to describe link interception and door-tile entry, not node confirmation.
- Fix main spec structure so all active specs validate with `openspec validate --specs --strict`.
- Reconcile the active `visual-overhaul` change by retaining its valid content-page documentation and removing or replacing obsolete map deltas.

## Capabilities

### New Capabilities

_(none)_

### Modified Capabilities

- `world-map`: Current map size, canvas viewport, movement, signs, doors, fullscreen behavior, and removal of obsolete DOM-node map requirements.
- `canvas-tile-renderer`: Current 40x30 world, 1120x800 viewport, camera rendering, tile palette, building/sign/door rendering, Pokemon decorations, and custom sprite drawing.
- `custom-sprite`: Current sprite palette, 16x18 rendered body, walking frames, mirroring, and generated PNG parity.
- `viewport-scaling`: Current 1120x800 canvas scaling rules instead of 640x480 / 4:3 assumptions.
- `game-pages`: CV-section content across game pages instead of game trivia.
- `page-theming`: Interior-room backgrounds, perspective floor, themed panels, and animated lighting.
- `loading-screen`: Internal link interception plus door-tile navigation from the canvas map.
- `select-player-screen`: Session-gated player selection overlay, stats, keyboard activation, and transition behavior.
- `photo-overlay-integration`: Actual `assets/photo.png` fallback behavior and implemented pixelation order.

## Impact

- OpenSpec documentation only; application HTML/CSS/JS behavior should not change.
- Affected docs: `openspec/specs/**/*.md`, `openspec/changes/visual-overhaul/*`, and any new delta specs under this change.
- Validation target: `openspec validate --specs --strict` should pass after implementation.
- Workflow impact: future changes can rely on specs that match the current repository rather than archived or superseded map designs.
