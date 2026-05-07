## 1. Select Player Markup

- [x] 1.1 Update `index.html` to show the full name `JOSE LUIS SANTIAGO HEREDIA` in the Select Player panel
- [x] 1.2 Restructure the Select Player identity area so name, class, guild/location, and level are distinct readable elements
- [x] 1.3 Add missing CV stats to the Select Player screen: Excel and R
- [x] 1.4 Preserve required IDs/classes used by `select-player.js`: `#sp-canvas`, `#sp-sprite-img`, `#sp-placeholder`, `#sp-select-btn`, and `.stat-track[data-fill]`

## 2. Select Player Layout CSS

- [x] 2.1 Convert `.sp-panel` from a sparse flex row to a grid-based character-card layout
- [x] 2.2 Increase useful panel width/height and rebalance photo, identity, stats, and button areas
- [x] 2.3 Resize and restyle `.sp-photo-slot`, canvas, and sprite image so the visual area feels intentional
- [x] 2.4 Add responsive rules so the panel stacks cleanly on narrow or short viewports
- [x] 2.5 Ensure full name text fits without clipping or overlapping

## 3. Stats Presentation

- [x] 3.1 Lay out stats in a denser desktop arrangement, preferably two columns
- [x] 3.2 Keep stat bars pixel-style and readable with the existing `fillStatBars()` logic
- [x] 3.3 Confirm the PRESS START button remains visible and aligned after stat layout changes

## 4. Verification

- [x] 4.1 Open `index.html` and verify the Select Player overlay shows the full name
- [x] 4.2 Verify photo pixelation and sprite fade-in still work after pressing START
- [x] 4.3 Verify returning to `index.html` in the same session still skips the overlay
- [x] 4.4 Verify layout at desktop and narrow viewport sizes
- [x] 4.5 Run `openspec validate improve-select-player-screen-layout --strict`
