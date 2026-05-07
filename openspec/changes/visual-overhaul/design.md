## Context

The site uses vanilla HTML/CSS/JS with no build step and deploys to GitHub Pages. All visual effects must be achievable with pure CSS, inline SVG, or lightweight JS — no external image files, no canvas libraries, no WebGL. The current backgrounds use CSS radial-gradients + repeating-linear-gradients; they are mathematically smooth and lack organic texture. The world map uses absolute-positioned emoji-in-a-box nodes with dashed SVG lines.

## Goals / Non-Goals

**Goals:**
- World map feels like a Pokémon-style village (Pallet Town aesthetic): grass, paths, buildings, trees
- Each page background renders as the interior of the building you just entered: perspective floor, walls, atmospheric lighting
- All textures generated from SVG `feTurbulence` embedded as data URIs — zero external image files
- Sprite has a canvas-drawn 3-frame walk cycle with directional facing
- Game pages carry real CV content framed by each game's aesthetic
- Production quality: animations smooth, performance acceptable on mid-range laptop

**Non-Goals:**
- WebGL, Three.js, or any runtime library
- Isometric perspective (top-down orthographic only for the map)
- Sound or audio
- Mobile responsiveness optimization (desktop-first is acceptable for this project)
- Real-time multiplayer or server-side anything

## Decisions

### D1: SVG feTurbulence for all organic textures

**Decision:** All textures (grass, stone, metal, wood, space dust) are SVG `feTurbulence` filters embedded as `background-image: url("data:image/svg+xml,...")` CSS values.

**Rationale:** feTurbulence generates Perlin/fractal noise — the kind of high-frequency variation that makes surfaces look organic. It's available in all modern browsers, produces zero network requests, and can be parameterized per theme (baseFrequency, numOctaves, type: turbulence vs fractalNoise). No real image file can match this flexibility at zero byte cost.

**Alternatives considered:**
- Real JPEG/WebP textures: better quality ceiling but requires 5-10 external files, complicates the asset pipeline
- CSS gradient approximations: mathematically smooth, can never simulate noise/texture regardless of layer count

**Parameters by theme:**
```
Grass (map):      fractalNoise, baseFreq 0.4, octaves 4, green feColorMatrix
Stone (COD):      turbulence,   baseFreq 0.65, octaves 3, dark grey/brown
Metal (RL):       fractalNoise, baseFreq 1.2, octaves 2, dark grey/blue tint
Space dust (Halo):fractalNoise, baseFreq 0.08, octaves 4, very dark with faint blue
Wood (CV):        fractalNoise, baseFreq 0.3, octaves 5, warm brown
Concrete (R6):    turbulence,   baseFreq 0.8, octaves 2, cold grey
```

### D2: CSS buildings via clip-path + pseudo-elements, no SVG

**Decision:** Each building on the map is a stack of HTML divs styled with CSS only (clip-path for rooftop triangle, ::before/::after for windows and door, box-shadow for depth).

**Rationale:** Keeps all markup in index.html as static HTML. Buildings are decorative — they don't need to be reusable components. The clip-path triangle roof is the most important visual element and requires no JS.

**Building structure:**
```html
<div class="building building-library">
  <div class="b-chimney"></div>
  <div class="b-roof"></div>
  <div class="b-wall">
    <div class="b-door"></div>
  </div>
  <div class="b-shadow"></div>
</div>
```
Roof: `clip-path: polygon(0% 100%, 50% 0%, 100% 100%)` on a colored div.
Windows: `::before` and `::after` on `.b-wall`.

### D3: Perspective room interiors via CSS transform, not actual 3D

**Decision:** The floor perspective effect uses `transform: perspective(600px) rotateX(45deg)` on a `.room-floor` div positioned in the bottom half of the viewport. Walls are flat divs at the sides. No WebGL, no real 3D.

**Rationale:** True 3D would require a library. CSS perspective transform on a 2D element creates a convincing floor illusion at near-zero complexity. The "walls" are colored panels with gradient overlays — the brain fills in the room.

**Room layout per page:**
```
┌── .room-ceiling (gradient, top 30%) ──┐
│   [wall decorations: bookshelves,      │
│    screens, arches — CSS divs]         │
├── .room-horizon (wall color band) ────┤
│   [content panel floats here]          │
├── .room-floor (perspective rotateX) ──┤
│   [SVG texture tile in perspective]    │
└────────────────────────────────────────┘
```

### D4: Canvas sprite with JS-defined pixel frames

**Decision:** The world map sprite is a `<canvas>` element. `world-map.js` defines 3 pixel-art frames as RGBA arrays and draws the current frame each animation tick. No external PNG spritesheet required.

**Rationale:** The user cannot easily create a proper spritesheet PNG. Defining frames as pixel arrays in JS gives full control over the animation, allows directional flipping via `ctx.scale(-1,1)`, and requires no external assets.

**Walk cycle:**
```
Frame 0 (idle):   feet together, standing
Frame 1 (step-L): left foot forward
Frame 2 (step-R): right foot forward
```
Frame cycling: advance frame every ~250ms during movement, freeze at frame 0 when idle.
Direction: `ctx.scale(-1, 1)` + `ctx.translate(-width, 0)` for left-facing.

### D5: Dirt paths as positioned divs, not SVG lines

**Decision:** The connections between buildings are HTML `<div>` elements with fixed pixel positions, `border-radius` for curves, and the dirt texture color. SVG lines are removed.

**Rationale:** SVG lines cannot have width, texture, or border-radius. Div paths can be visually thick tiles that look like actual dirt roads, consistent with the Pokémon map aesthetic.

**Trade-off:** Paths must be manually laid out in CSS/HTML. If node positions change, paths must be updated. Acceptable for a fixed 6-node layout.

### D6: CV content distribution across game pages

**Decision:** Each game page is renamed from "why I play this game" to a CV section framed by that game's vocabulary:

| Page | CV Content | Game Frame |
|------|-----------|-----------|
| `rocket-league.html` | Technical Skills (SQL, Python, Power BI, etc.) | "Player Loadout" |
| `halo.html` | Work Experience & Projects | "Mission Log" |
| `rainbow-six.html` | Education & Certifications | "Operator Dossier" |
| `cod.html` | Achievements & Extracurriculars | "Easter Eggs Found" |
| `cv.html` | Full Character Sheet (overview) | "Player Profile" |

The game connection is preserved in the framing vocabulary and the visual theme, not in video game trivia.

### D7: Day/night map sky

**Decision:** `world-map.js` reads `new Date().getHours()`. Between 7-19: day sky (light blue gradient at top). Otherwise: night sky (dark indigo + JS-generated star field via box-shadow).

**Rationale:** Zero-cost personalization. The first person to visit at night gets a star field; daytime gets a cheerful sky. Memorable without adding complexity.

## Risks / Trade-offs

**[SVG data URI length]** → Some very complex feTurbulence SVGs may hit CSS property length limits in older browsers. Mitigation: keep SVG filter definitions minimal; test in Chrome/Firefox/Safari.

**[Perspective floor on small screens]** → `rotateX(45deg)` looks great on a 1080p screen but may clip oddly on smaller viewports. Mitigation: the floor div is in the bottom 40% of the viewport — worst case it just shows less floor.

**[Canvas sprite readability at small size]** → A 16×24 pixel sprite at actual size is very small. Mitigation: render on a canvas element set to 48×72px via CSS scaling (`image-rendering: pixelated` + `width: 48px`), so the sprite appears 3× larger.

**[Building layout on different screen ratios]** → The village positions are hardcoded in percentages. On very wide (21:9) or very tall screens the buildings may feel sparse. Mitigation: acceptable for a school project; if it becomes an issue, add clamp() constraints on positions.

**[Content depth in CV sections]** → Each game page now carries a real CV section. The content must be accurate and sufficiently detailed. Mitigation: this is specified per-page in the game-pages spec.

## Open Questions

- Should the map have a small visible lake/water body? (purely decorative, using SVG blue feTurbulence) — default: YES if it fits the layout
- Should the loading screen "door open" transition replace or augment the current overlay? — default: augment (door opens, then NOW LOADING text appears inside)
- Should building labels show the CV section name (e.g., "SKILLS") or the game name (e.g., "ROCKET LEAGUE") or both? — default: both (game name smaller, CV section name larger)
