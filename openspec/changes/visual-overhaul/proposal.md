## Why

The current site has the right structure but insufficient visual quality: CSS gradient backgrounds read as flat colored rectangles, world map nodes are plain icon-in-a-box UI elements, and the game pages contain video game trivia instead of actual CV content. The site's creative potential demands a full visual overhaul prioritizing quality over speed.

## What Changes

- **World map redesigns as a Pokémon-style village (Pallet Town aesthetic)**: grass texture via SVG feTurbulence, dirt paths between buildings, CSS-drawn buildings replacing icon nodes, decorative trees filling empty space, optional day/night sky based on local time
- **Each map node becomes a CSS building** with a distinct architectural personality: roof shape, wall color, windows with hover lighting, chimney smoke animation
- **Page backgrounds replace CSS gradients with SVG feTurbulence textures + perspective room interiors**: each page renders as the inside of the building you just entered — floor in perspective, walls, atmospheric lighting, animated elements
- **Game pages replace video game content with CV sections** framed by each game's aesthetic vocabulary
- **Canvas-drawn sprite with walking animation**: 3-frame walk cycle (idle / step-L / step-R), direction flip, ground shadow — all programmatic via JS pixel arrays, no external PNG required
- **Loading screen transition upgrades**: door-opening clip-path reveal instead of plain fade

## Capabilities

### New Capabilities

_(none — all changes are to existing capabilities)_

### Modified Capabilities

- `world-map`: nodes become CSS buildings; background becomes SVG-textured grass village with dirt paths and trees; sprite gains canvas-drawn walking animation; paths become solid tile divs instead of dashed SVG lines
- `page-theming`: backgrounds replace CSS gradient+grid with SVG feTurbulence texture overlays; each page adds a perspective room layer (floor, walls, ceiling) with animated lighting elements unique to each theme
- `game-pages`: content changes from video game trivia to CV sections (Skills, Experience, Education, Achievements) framed by each game's vocabulary; cv.html remains the comprehensive Character Sheet overview

## Impact

- `css/themes.css` — full rewrite of all `::before`/`::after` backgrounds
- `css/world-map.css` — node styles rewritten for building architecture; new `.building-*` classes; path divs replace SVG lines
- `css/animations.css` — new keyframes: chimney smoke, torch flicker, holographic scan, door-open transition
- `js/world-map.js` — building DOM generation; canvas sprite renderer with walk cycle; day/night sky logic
- `index.html` — building divs replace `.map-node` emoji boxes; tree divs added; sky/water elements
- `rocket-league.html`, `halo.html`, `rainbow-six.html`, `cod.html` — room interior layout + CV content replaces game info
- `cv.html` — minor polish; remains the overview Character Sheet
