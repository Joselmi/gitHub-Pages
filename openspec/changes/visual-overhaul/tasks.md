## 1. SVG Texture Utilities

> Note: world-map work from sections 1-6 and final checks 15.1-15.4 was superseded by the canvas-based map now documented in `sync-documentation-with-current-site`. This change's remaining useful scope is the content-page visual overhaul: page interiors, themed panels, and CV content distribution.

- [x] 1.1 Write a `makeSVGTexture(type, color)` JS helper that returns a `data:image/svg+xml` URI string for a given feTurbulence configuration (grass, stone, metal, wood, space, concrete)
- [x] 1.2 Define feTurbulence parameters for each of the 6 texture types (baseFrequency, numOctaves, feColorMatrix values) and document them in a comment block in `css/themes.css`

## 2. Village Map — Background & Layout

- [x] 2.1 Replace `body.theme-map::before` gradient with SVG feTurbulence grass texture (fractalNoise, baseFrequency 0.4, octaves 4, green colorMatrix)
- [x] 2.2 Add a 16px subtle tile-grid overlay on `body.theme-map::after` (very faint dark lines, opacity ~0.12)
- [x] 2.3 Add a `.map-sky` div to `index.html` (position: fixed, top 0, full width, ~20vh height) — day/night determined by `world-map.js`
- [x] 2.4 Implement day/night logic in `world-map.js`: read `new Date().getHours()`, set sky gradient and star-field box-shadow accordingly
- [x] 2.5 Write `generateStarField(n)` in `world-map.js` that returns a box-shadow string of `n` random 1–2px white dots across the viewport

## 3. Village Map — Dirt Paths

- [x] 3.1 Remove `#map-paths` SVG line generation from `world-map.js` (keep the SVG element but stop generating `<line>` elements)
- [x] 3.2 Add `.map-path` CSS class to `css/world-map.css`: `position: absolute`, `background: #8b6914`, `border-radius: 4px`, with SVG feTurbulence dirt texture overlay
- [x] 3.3 Add 6 `.map-path` divs to `index.html` for each building connection: START→library, START→workshop, library→bunker, library→dojo, workshop→dojo, workshop→colosseum — positioned and sized to visually connect building pairs

## 4. Village Map — CSS Buildings

- [x] 4.1 Define `.building`, `.b-chimney`, `.b-roof`, `.b-wall`, `.b-door`, `.b-window`, `.b-shadow`, `.b-sign` CSS classes in `css/world-map.css`
- [x] 4.2 Implement roof as a separate div with `clip-path: polygon(0% 100%, 50% 0%, 100% 100%)` — the most important visual element
- [x] 4.3 Implement window glow state: `.building.sprite-here .b-window` gets `background: #ffe08a; box-shadow: 0 0 8px #ffe08a`
- [x] 4.4 Replace all 6 `.map-node` divs in `index.html` with `.building` stacks: your house (red roof, white walls), library (dark green roof, cream walls), workshop (blue-grey roof, dark grey walls), bunker (military green flat roof, concrete walls), dojo (black roof, dark brick walls), colosseum (ruined stone parapets, no traditional roof)
- [x] 4.5 Add `.b-sign` div under each building with two-line label: CV section name (larger pixel font) + game name (smaller)
- [x] 4.6 Add chimney smoke animation to your house and library: `@keyframes smoke-rise` in `css/animations.css`, tiny grey circle rising and fading above the chimney div
- [x] 4.7 Update `world-map.js` adjacency/navigation logic to reference new building IDs (`node-house`, `node-library`, `node-workshop`, `node-bunker`, `node-dojo`, `node-colosseum`) — keep same graph structure

## 5. Village Map — Trees & Decoration

- [x] 5.1 Add `.tree` CSS class to `css/world-map.css`: two stacked green circles (foliage, `border-radius: 50%`) + brown rectangle trunk, absolutely positioned
- [x] 5.2 Add a small optional `.map-lake` CSS class: a soft-edged blue ellipse with SVG feTurbulence blue water texture and subtle animated shimmer (`@keyframes water-shimmer`)
- [x] 5.3 Add 12–16 `.tree` divs to `index.html`, positioned in the gaps between buildings and around the map edges
- [x] 5.4 Add 1 `.map-lake` div to `index.html` in a natural position (e.g., lower-left area, away from paths)

## 6. Canvas Sprite — Walking Animation

- [x] 6.1 Define 3 pixel-art frame arrays in `world-map.js` as RGBA Uint32 data: `FRAME_IDLE`, `FRAME_STEP_L`, `FRAME_STEP_R` — 16×24 pixel character matching the existing `generate-sprite.html` design but with leg alternation
- [x] 6.2 Replace the `#sprite` emoji div in `index.html` with a `<canvas id="sprite" width="16" height="24">` element styled at 48×72px via CSS (`image-rendering: pixelated`)
- [x] 6.3 Write `drawSpriteFrame(frame, facingLeft)` in `world-map.js`: uses `ctx.putImageData` (or `ctx.drawImage` from offscreen canvas), applies `ctx.scale(-1,1)` for left-facing
- [x] 6.4 Write `drawSpriteShadow()`: draws a dark semi-transparent ellipse (8×3px) at the sprite's foot position before drawing the character
- [x] 6.5 Integrate frame cycling into `animateSpriteTo()`: advance frame every 250ms during movement via `setInterval`, reset to `FRAME_IDLE` on arrival
- [x] 6.6 Update sprite directional facing: track last horizontal movement direction, pass `facingLeft` boolean to `drawSpriteFrame()`

## 7. Page Backgrounds — Room Interiors Base

- [x] 7.1 Add `.room-floor`, `.room-walls`, `.room-ceiling` CSS classes to `css/base.css`: shared structural layout (position, z-index, pointer-events: none)
- [x] 7.2 Implement `.room-floor` perspective: `transform: perspective(600px) rotateX(45deg); transform-origin: center top;` — positioned in the bottom 40% of the viewport
- [x] 7.3 Add `.room-floor`, `.room-walls` divs to `rocket-league.html`, `halo.html`, `rainbow-six.html`, `cod.html`, `cv.html`

## 8. Page Backgrounds — Rocket League (Workshop Interior)

- [x] 8.1 Replace `body.theme-rl::before` with metallic SVG feTurbulence texture (fractalNoise, baseFrequency 1.2, dark grey/blue colorMatrix) as room ceiling/wall gradient
- [x] 8.2 Style `.room-floor` for RL: dark metal SVG texture + linear-gradient horizontal shine stripe simulating floor reflectivity
- [x] 8.3 Add `.rl-neon-ceiling` div: a horizontal bar at the top of the viewport with `box-shadow: 0 0 20px #00cfff, 0 0 40px #ff6a00` alternating neon strip effect
- [x] 8.4 Add `.rl-car-silhouette` div using `clip-path: polygon(...)` to suggest a side-profile car shape in the background (subtle, low opacity)
- [x] 8.5 Add `@keyframes neon-pulse` in `css/animations.css` and apply to `.rl-neon-ceiling`

## 9. Page Backgrounds — Halo (UNSC Bunker Interior)

- [x] 9.1 Replace `body.theme-halo::before` with dark space dust SVG feTurbulence (fractalNoise, baseFrequency 0.08, very dark blue colorMatrix)
- [x] 9.2 Style `.room-floor` for Halo: metal grid pattern via `repeating-linear-gradient` creating a fine grating texture, in perspective
- [x] 9.3 Add `.halo-displays` divs (2–3 rectangular panels) on the left and right wall areas with green `box-shadow` glow and a sweeping scan line `::after` animation
- [x] 9.4 Add `.halo-window` div at the top center: a rectangular area showing the star field background (box-shadow generated stars visible through it, dark blue)
- [x] 9.5 Add `@keyframes holo-scan` in `css/animations.css`: a thin green line translating top-to-bottom on display panels

## 10. Page Backgrounds — Rainbow Six (Tactical Ops Room Interior)

- [x] 10.1 Replace `body.theme-r6::before` with concrete SVG feTurbulence (turbulence, baseFrequency 0.8, cold grey colorMatrix)
- [x] 10.2 Style `.room-floor` for R6: dark concrete SVG texture + subtle orange grid overlay in perspective
- [x] 10.3 Add `.r6-screens` divs (3–4 small panels arranged on the top wall) with orange border glow and a blueprint grid pattern inside (repeating-linear-gradient orange lines)
- [x] 10.4 Add `.r6-radar` div: a circle in one corner with a rotating sweep `::after` line (orange, `@keyframes radar-sweep`)
- [x] 10.5 Add `@keyframes radar-sweep` in `css/animations.css`: `transform: rotate(0deg)` to `rotate(360deg)` over 4s

## 11. Page Backgrounds — COD Zombies (Stone Catacombs Interior)

- [x] 11.1 Replace `body.theme-cod::before` with stone SVG feTurbulence (turbulence, baseFrequency 0.65, dark grey-brown colorMatrix) as ceiling/wall texture
- [x] 11.2 Style `.room-floor` for COD: high-frequency stone SVG turbulence texture in perspective, very dark with brown/grey tones
- [x] 11.3 Add `.cod-torch` divs (2–4, positioned at the sides of the room) each consisting of a rectangle (torch body) + animated flame (`::after` with `@keyframes torch-flicker`: randomized scale/opacity/color transitions)
- [x] 11.4 Add `.cod-arches` div at the top: suggests stone arch silhouettes via `clip-path` polygons, low opacity
- [x] 11.5 Add `@keyframes torch-flicker` in `css/animations.css`: irregular opacity + slight scale + warm-to-hot color animation, 1.5–2s duration, ease-in-out

## 12. Page Backgrounds — CV (Library Interior)

- [x] 12.1 Replace `body.theme-cv::before` with warm wood SVG feTurbulence (fractalNoise, baseFrequency 0.3, warm brown colorMatrix) as ceiling/wall
- [x] 12.2 Style `.room-floor` for CV: checkerboard stone pattern (dark/light grey alternating) via `repeating-conic-gradient` in perspective
- [x] 12.3 Add `.cv-bookshelves` divs (left and right sides) with stacked rectangle "book spines" (varying heights and muted warm colors)
- [x] 12.4 Add `.cv-candle` divs (2, on the sides) with an animated flame `::after` using the same `torch-flicker` keyframes but scaled down and warm gold/cream color
- [x] 12.5 Apply a strong warm vignette on `body.theme-cv::after`: heavy radial-gradient `rgba(0,0,0,0.7)` at edges, transparent center

## 13. Content Panels — Styling per Page

- [x] 13.1 Add `.content-panel` base CSS class to `css/base.css`: `position: relative; z-index: 10; max-width: 760px; margin: 0 auto; padding: 40px;`
- [x] 13.2 Style `.panel-parchment` for CV page: warm cream background with noise texture, inset box-shadow, dark brown border, aged-paper feel
- [x] 13.3 Style `.panel-metal` for RL page: dark grey background with linear-gradient sheen, neon blue/orange border with glow, rounded-none sharp corners
- [x] 13.4 Style `.panel-screen` for Halo page: very dark background, 1px green border with `box-shadow: 0 0 12px #5aff8a`, subtle scan-line overlay via `::before`
- [x] 13.5 Style `.panel-briefing` for R6 page: near-black background, 2px orange border with glow, inner orange grid lines via background-image
- [x] 13.6 Style `.panel-stone` for COD page: rough dark surface (SVG noise background), worn stone border using `box-shadow` inset + outer, warm red inner glow

## 14. Game Pages — CV Content Replacement

- [x] 14.1 Rewrite `rocket-league.html` content: replace game trivia with Skills section — skill bars for SQL (8/10), Python (7/10), Power BI (5/10), Excel (7/10), Math/Stats (9/10), R (5/10). Use `.panel-metal` wrapper. Section title: "PLAYER LOADOUT — Technical Skills"
- [x] 14.2 Rewrite `halo.html` content: replace game trivia with Work Experience & Projects section — list each role/project as a "Mission" entry with organization, date, and 2–3 bullet outcomes. Use `.panel-screen`. Section title: "MISSION LOG — Experience & Projects"
- [x] 14.3 Rewrite `rainbow-six.html` content: replace game trivia with Education section — ITAM, Actuaría + Ciencia de Datos, expected graduation, relevant courses, any certifications. Use `.panel-briefing`. Section title: "OPERATOR DOSSIER — Education"
- [x] 14.4 Rewrite `cod.html` content: replace game trivia with Achievements & Extracurriculars section — academic awards, competitions, clubs, notable projects outside work. Use `.panel-stone`. Section title: "EASTER EGGS FOUND — Achievements"
- [x] 14.5 Update `cv.html` to add a "NAVIGATE YOUR STATS" reference section at the bottom listing the 4 game pages and their CV content areas

## 15. Final Integration & Polish

- [x] 15.1 Superseded by current canvas map: building DOM click navigation no longer applies
- [x] 15.2 Superseded by current canvas map: door-tile loading behavior is documented in `loading-screen` and `world-map`
- [x] 15.3 Superseded by current canvas map: sprite is rendered inside `#map-canvas`
- [x] 15.4 Superseded by current canvas map: day/night `.map-sky` logic is not part of the current implementation
- [x] 15.5 Confirm all room interiors show perspective floor and animated lighting on their respective pages
- [x] 15.6 Confirm content panel styling is readable (contrast, font size) on all 5 pages
- [x] 15.7 Verify `generate-sprite.html` still works and the walking frames are visually coherent with the idle frame design
