## 1. Revert lavender-town-map

- [x] 1.1 Delete `openspec/changes/lavender-town-map/` directory and all its contents
- [x] 1.2 Restore `js/world-map.js` to its visual-overhaul state (node-based map, canvas sprite with walk animation) — this is the baseline before lavender-town-map rewrote it
- [x] 1.3 Restore `css/world-map.css` to its visual-overhaul state (building node layout, path divs, no world-viewport/world/camera CSS)
- [x] 1.4 Restore `index.html` map section to its visual-overhaul state (`.map-container` with `.map-node` building divs and `#map-paths`, no `#world-viewport`/`#world` structure)
- [x] 1.5 Restore `css/themes.css` `body.theme-map` section — remove purple Lavender Town palette, restore green/daylight colors

## 2. HTML — Canvas Setup

- [x] 2.1 In `index.html`, replace the entire map section content with a single `<canvas id="map-canvas" width="640" height="480"></canvas>` inside a `#map-screen` wrapper div
- [x] 2.2 Add `#map-hint` div below the canvas with text: `ARROW KEYS TO WALK · WALK INTO A BUILDING TO ENTER`
- [x] 2.3 Remove `<canvas id="sprite">` — the sprite will be drawn directly on `map-canvas`

## 3. CSS — Canvas Centering

- [x] 3.1 Replace all existing `css/world-map.css` rules with: `#map-screen` (position:fixed, inset:0, display:flex, align-items:center, justify-content:center, background:#1a1a1a), `#map-canvas` (display:block, image-rendering:pixelated, image-rendering:crisp-edges), `#map-hint` (position:fixed, bottom:24px, text styling)
- [x] 3.2 Update `css/themes.css` `body.theme-map` variables: `--color-primary: #78c840`, `--color-accent: #4a9a20`, `--color-bg: #1a2e0a`, `--color-text: #e8f8c0`

## 4. JavaScript — Constants & Tile Map

- [x] 4.1 Start fresh `js/world-map.js` IIFE. Define tile constants: `GRASS=0, WALL=1, PATH=2, WATER=3, FLOWER=4, DOOR_CV=5, DOOR_RL=6, DOOR_HALO=7, DOOR_R6=8, DOOR_COD=9`
- [x] 4.2 Define `DOOR_URLS` mapping each DOOR constant to its page URL
- [x] 4.3 Define `TILE_SIZE=32, COLS=20, ROWS=15, W=640, H=480`
- [x] 4.4 Define `BUILDINGS` array: `{ name, col, row, roofColor, labelLine1, labelLine2, doorTile:{col,row}, doorConst }` for all 5 navigable buildings — lay them out across the 20×15 grid with enough spacing for paths between them
- [x] 4.5 Author the 20×15 `MAP` 2D array: WALL border (row 0, row 14, col 0, col 19), tree WALL clusters in corners and midpoints, WATER patch (3×2 tiles), PATH corridors connecting start tile to all building doors, FLOWER patches scattered on GRASS, building footprint WALLs, DOOR tiles at building entrances

## 5. JavaScript — Tile Drawing

- [x] 5.1 Write `drawTile(ctx, col, row, tileType, frame)` dispatcher that calls the appropriate tile draw function
- [x] 5.2 Implement `drawGrass(ctx, x, y, col, row)`: `fillRect` `#78c840`; add 5 variation pixels `#5aa030` at deterministic offsets `(col*7+row*13) % 6` etc.
- [x] 5.3 Implement `drawTree(ctx, x, y)`: grass base, dark circle `#2a6a10` radius 14 centered at (x+16, y+18), lighter circle `#4a9a20` radius 12 centered at (x+14, y+14)
- [x] 5.4 Implement `drawWater(ctx, x, y, frame)`: `fillRect` `#3878d0`; two shimmer lines `#6aaaf0` at y+10 and y+22, offset `(frame * 0.5) % 32` horizontally, width 32, height 2
- [x] 5.5 Implement `drawPath(ctx, x, y)`: `fillRect` `#c8a870`; 1px border `#a88050` on all 4 edges
- [x] 5.6 Implement `drawFlower(ctx, x, y)`: grass base first; draw 3 small arcs radius 3 `#FF3333` at fixed offsets (x+6,y+8), (x+16,y+14), (x+24,y+6)
- [x] 5.7 Implement `drawDoor(ctx, x, y)`: PATH base; centered dark rect `#6b3a1a` width 16 height 24 at (x+8, y+8)
- [x] 5.8 Implement `drawBuildingTile(ctx, x, y, roofColor)`: wall fill `#e8d8a0`; roof rect (full width, top 10px) filled with `roofColor`

## 6. JavaScript — Sprite Drawing

- [x] 6.1 Copy FRAMES pixel arrays from old `world-map.js` (TOP + BOTTOM_IDLE + BOTTOM_STEP_L + BOTTOM_STEP_R, each 16×N px)
- [x] 6.2 Update color constants to FireRed palette: `R=0xFF2222FF` (cap), `C=0x4488EEFF` (jacket), `S=0xF8C888FF` (skin), `H=0x220000FF` (hair), `X=0xD0B860FF` (shoes), keep `W`, `B`, `G`, `L` as-is
- [x] 6.3 Write `drawSprite(ctx, frameIdx, facingLeft)`: use `ctx.save()`/`ctx.restore()` with `ctx.scale(-1,1)` + translate for flip; use `createImageData(16,24)` + `putImageData` at canvas center (x=312, y=228) — 2 px from center so feet are below center
- [x] 6.4 Write `drawShadow(ctx)`: semi-transparent dark ellipse under sprite at (320, 246), radii (10, 4)

## 7. JavaScript — Game Loop & Movement

- [x] 7.1 Define player state: `playerCol=10, playerRow=8` (map center-ish), `facingLeft=false`, `walkFrame=0`, `isAnimating=false`, `moveReady=false`, `keyDownAt=0`
- [x] 7.2 Add `keydown`/`keyup` listeners tracking `keysHeld` for ArrowLeft/Right/Up/Down; `preventDefault()` on arrow keys
- [x] 7.3 Write `tryMove(now)`: if animating, return; read `keysHeld` priority (Left > Right > Up > Down); check first-move delay (200 ms) and repeat delay (150 ms); look up target tile in `MAP`; if GRASS/PATH/FLOWER → move; if DOOR → `enterBuilding(tileVal)`; if WALL → block
- [x] 7.4 Write `animateStep(fromCol, fromRow, toCol, toRow, onDone)`: lerp sprite pixel position over 150 ms using `requestAnimationFrame` sub-loop; on complete call `onDone()`
- [x] 7.5 Write `gameLoop(timestamp)`: call `tryMove(timestamp)`, then `drawFrame(timestamp)`
- [x] 7.6 Write `drawFrame(timestamp)`: `ctx.clearRect`; loop all tiles calling `drawTile`; call `drawShadow`; call `drawSprite` with current `walkFrame` and `facingLeft`
- [x] 7.7 Write `enterBuilding(doorConst)`: call loading screen overlay, then `location.href = DOOR_URLS[doorConst]`

## 8. JavaScript — Select Player Integration

- [x] 8.1 Move `requestAnimationFrame(gameLoop)` start call to fire after the select-player "PRESS START" confirm button is clicked (same hook as old implementation)
- [x] 8.2 Confirm `select-player.js` overlay still dismisses cleanly before canvas game loop starts — no changes needed to that file

## 9. Verification

- [x] 9.1 Open `index.html` — verify canvas is centered, map tiles render with correct FireRed colors (green grass, round trees, blue water, tan paths)
- [x] 9.2 Walk sprite to all 4 edges — confirm WALL tiles block movement and no glitch/void appears
- [x] 9.3 Walk into each building door tile — confirm loading screen plays and correct page loads
- [x] 9.4 Verify sprite colors are bright and readable (red cap, blue jacket) at game canvas resolution
- [x] 9.5 Verify walk animation: frames alternate on movement, idle on stop, sprite flips when moving left
- [x] 9.6 Verify water shimmer animates (shimmer lines move slowly)
- [x] 9.7 Confirm select-player overlay still appears on first load and disappears on confirm
