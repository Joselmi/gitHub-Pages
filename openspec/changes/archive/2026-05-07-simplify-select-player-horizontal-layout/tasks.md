## 1. Simplify Select Player Markup

- [x] 1.1 Keep the full name `JOSE LUIS SANTIAGO HEREDIA` visible in `index.html`
- [x] 1.2 Simplify the identity metadata so class, guild/location, and level appear compactly near the name
- [x] 1.3 Preserve required JS hooks: `#sp-canvas`, `#sp-sprite-img`, `#sp-placeholder`, `#sp-select-btn`, and `.stat-track[data-fill]`

## 2. Restore Horizontal Presentation Layout

- [x] 2.1 Rework `.sp-panel` to a desktop horizontal card with photo/sprite on the left and info on the right
- [x] 2.2 Remove internal scrolling from `.sp-panel` in the normal desktop layout
- [x] 2.3 Keep photo/sprite sizing close to the earlier presentation-card feel
- [x] 2.4 Ensure the full name does not clip or overlap in the horizontal layout

## 3. Lengthen Skill Bars

- [x] 3.1 Return stats to a simple compact flow rather than a dashboard-like vertical card
- [x] 3.2 Lengthen `.stat-track` and stat blocks so skill bars use more horizontal space
- [x] 3.3 Confirm `fillStatBars()` still fills every `.stat-track[data-fill]`

## 4. Verification

- [x] 4.1 Capture or inspect desktop layout and confirm it reads as a horizontal presentation card
- [x] 4.2 Confirm no internal scrollbar appears in the desktop Select Player panel
- [x] 4.3 Confirm the full name and longer skill bars are visible
- [x] 4.4 Confirm PRESS START remains visible and photo pixelation still uses the preserved IDs
- [x] 4.5 Run `openspec validate simplify-select-player-horizontal-layout --strict`
