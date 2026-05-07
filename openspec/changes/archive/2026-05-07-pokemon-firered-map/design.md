## Context

The previous lavender-town-map change built a 50×40 tile world using DOM elements (CSS buildings, SVG turbulence grass, fixed-position sprite canvas) with the camera translating a `#world` div. It shipped with tasks 1–8 done but task-9 verification skipped, producing visible bugs (purple CSS noise instead of textured grass, tree blobs with no real shape, sprite colors too dark to read) and an unwieldy 1600×1280 world hard to navigate.

The reference aesthetic is Pokémon FireRed/LeafGreen (see `pokemon.png`): bright grass green, round-topped trees, red flower patches, blue water with shimmer, clean pixel-art character.

## Goals / Non-Goals

**Goals:**
- Render the entire world on a single `<canvas>` element using canvas 2D primitives — no DOM tiles, no CSS-positioned elements for map content.
- Small map: 20 columns × 15 rows of 32×32 px tiles = 640×480 px canvas. Fits any modern viewport; no camera scrolling needed.
- Tile palette faithful to FireRed: grass, tree-top, tree-shadow, water, dirt path, building wall, building roof, door.
- Sprite: pixel-art Red (FireRed protagonist) with bright, high-contrast colors; 3-frame walk cycle (idle / step-L / step-R); left-flip for westward movement.
- Tile-by-tile arrow-key movement with collision (WALL tiles block), door-tile detection → loading screen + navigation.
- Revert and clean up all lavender-town-map files before implementing the new code.

**Non-Goals:**
- Camera scrolling / maps larger than the viewport.
- Animated sprite via spritesheet PNG (stays programmatic JS pixel arrays).
- Changing interior page theming (cv.html, rocket-league.html, etc.).
- Touch / gamepad input.

## Decisions

### D1: Canvas draws everything (tiles + sprite) — no DOM map elements

**Decision**: One `<canvas id="map-canvas">` sized 640×480, centered in the viewport. Every frame: clear, draw all tiles bottom-to-top, draw sprite on top.

**Alternatives considered**:
- *DOM tile divs*: 300 divs each frame → layout thrash, compositing cost, and you can't easily draw "round tree canopy" with CSS.
- *Hybrid (DOM buildings + canvas sprite)*: Keeps the positioning bugs from lavender-town-map. Rejected.

**Rationale**: Canvas `drawRect` / `arc` / `fillStyle` gives pixel-level control over every tile's look — exactly what Pokémon's tilesets do. Performance for a static 20×15 grid is trivial.

---

### D2: Tile size 32×32, map 20×15 (640×480 px)

**Decision**: 32 px per tile, 20 cols × 15 rows.

**Alternatives considered**:
- *48 px tiles*: Larger tiles, fewer fit; buildings become 1-tile wide.
- *16 px tiles*: More tiles, smaller canvas, sprite becomes tiny (16×24 = too small).

**Rationale**: 32 px balances tile count (enough space for buildings + paths + trees) with readable sprite size (16×24 pixels = crisp at 32 px tile).

---

### D3: Sprite as inline JS pixel arrays (preserve from lavender-town-map)

**Decision**: Keep the FRAMES constant arrays (TOP + BOTTOM_IDLE/STEP_L/STEP_R) but recolor with FireRed palette.

**Rationale**: No external image dependency. Only color constants need changing — no structural rewrite. The 16×24 pixel grid is the right size for a 32 px tile character.

**Color changes**:
```
Before          → After
R=0xAA2222FF   → R=0xFF2222FF  (cap: brighter red)
C=0x1A3A6AFF   → C=0x4488EEFF  (jacket: lighter blue)
S=0xFFC8A0FF   → S=0xF8C888FF  (skin: slightly warmer)
H=0x2A1A0AFF   → H=0x220000FF  (hair: near-black)
X=0xCCCCCCFF   → X=0xD0B860FF  (shoes: tan/brown)
```

---

### D4: Tile rendering via canvas primitives (no images)

Each tile type is a `drawTile(ctx, col, row, type)` function:

| Tile | Drawing |
|------|---------|
| GRASS | `fillRect` `#78c840`; scatter 4–6 random darker pixels (`#5aa030`) seeded by (col×row) |
| TREE | `fillRect` grass base; dark circle `#2a6a10` (shadow/lower canopy); lighter circle `#4a9a20` (upper canopy) offset up-left |
| WATER | `fillRect` `#3878d0`; 2 horizontal shimmer lines `#6aaaf0` at y+10, y+22; lines shift by `(frame/30) % 32` for animation |
| PATH | `fillRect` `#c8a870`; 2-pixel darker border `#a88050` |
| BUILDING_WALL | `fillRect` `#e8d8a0` (cream wall) |
| BUILDING_ROOF | `fillRect` with building-specific color (varies per building) |
| DOOR | `fillRect` `#6b3a1a` (dark wood) |
| WALL (solid) | `fillRect` `#2a6a10` (tree edge / solid block, same as tree shadow) |
| FLOWER | GRASS base + 3 small red arcs `#FF3333` at fixed offsets |

---

### D5: Revert lavender-town-map before implementing

**Decision**: First task block reverts `js/world-map.js`, `css/world-map.css`, `index.html`, `css/themes.css` to their visual-overhaul state, then deletes `openspec/changes/lavender-town-map/`.

**Rationale**: Building on a buggy baseline compounds errors. Cleaner to revert and start fresh.

## Risks / Trade-offs

- **Canvas pixel-art at non-integer DPR** → Mitigation: Set canvas width/height via JS attributes (not CSS), use `ctx.imageSmoothingEnabled = false`, and scale by `devicePixelRatio` if needed.
- **20×15 map may feel cramped with 5 buildings** → Mitigation: Some buildings share rows; paths and trees fill dead space to avoid feeling empty. Can expand to 24×18 later if needed.
- **Revert may miss files** → Mitigation: Tasks list every file touched by lavender-town-map explicitly. Check git diff after revert step.

## Open Questions

- _(none — scope is fully defined)_
