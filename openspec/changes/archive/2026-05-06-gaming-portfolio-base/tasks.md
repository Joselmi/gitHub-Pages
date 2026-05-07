## 1. Project Structure & Base CSS

- [x] 1.1 Create directory structure: `css/`, `js/`, `assets/`
- [x] 1.2 Create `css/base.css` — CSS reset, shared typography, layout variables, and global defaults
- [x] 1.3 Create `css/themes.css` — CSS custom property definitions for all 6 themes (`theme-cv`, `theme-rl`, `theme-halo`, `theme-r6`, `theme-cod`, `theme-map`)
- [x] 1.4 Create `css/animations.css` — shared keyframe animations (flicker, pulse, scanlines, progress-bar fill)
- [x] 1.5 Create `css/world-map.css` — layout and styles specific to the world map page

## 2. Loading Screen

- [x] 2.1 Create `js/loading.js` — intercept internal `<a>` clicks, inject overlay, delay navigation
- [x] 2.2 Add loading screen HTML structure to a reusable `<template>` or inject via JS
- [x] 2.3 Style loading overlay in `css/animations.css`: black bg, scanlines pseudo-element, `NOW LOADING` pixelated text, progress bar
- [x] 2.4 Verify loading screen plays for full duration (~1.5s) before navigating

## 3. Page Theming & Shared Navigation

- [x] 3.1 Create shared `<nav>` HTML snippet with links to all pages
- [x] 3.2 Style navigation in `css/base.css` using CSS variables so it adapts to each theme
- [x] 3.3 Implement Rocket League CSS background in `themes.css` (dark arena, neon blue/orange grid, gradient lighting)
- [x] 3.4 Implement Halo CSS background (deep space, ring silhouette via CSS shapes, UNSC green glow)
- [x] 3.5 Implement Rainbow Six Siege CSS background (dark tactical bg, blueprint grid overlay, orange accents)
- [x] 3.6 Implement COD Zombies CSS background (gothic arena inspired by the IX map, dark bg with red/orange/bone accents)
- [x] 3.7 Implement CV/RPG background (dark dungeon/terminal aesthetic)

## 4. World Map (Home Page)

- [x] 4.1 Create `index.html` with SVG layer for paths and HTML `<div>` nodes for levels
- [x] 4.2 Define map layout: node positions for START, CV, Rocket League, Halo, R6, COD Zombies
- [x] 4.3 Draw SVG `<line>` or `<path>` connections between nodes
- [x] 4.4 Add `assets/sprite.png` placeholder (or use CSS-drawn fallback sprite)
- [x] 4.5 Create `js/world-map.js` — sprite position state, click handler, adjacency map for arrow keys
- [x] 4.6 Implement sprite walk animation along path segments (step-by-step `translate` with walking frame cycling)
- [x] 4.7 Implement arrow key navigation (move to adjacent node in pressed direction)
- [x] 4.8 Implement node arrival: double-click or Enter triggers loading screen + navigation
- [x] 4.9 Apply `theme-map` body class and style the world map background (fantasy/gaming world top-down art in CSS)

## 5. Select Player Screen

- [x] 5.1 Create `js/select-player.js` — session check, overlay rendering, event listeners
- [x] 5.2 Build Select Player HTML layout: character slot (photo/canvas), stats panel, SELECT button
- [x] 5.3 Style Select Player screen in `css/base.css`: dark bg, pixel font, stat bars as block characters
- [x] 5.4 Implement Canvas pixelation effect: draw `assets/photo.png` at decreasing block sizes on each animation frame
- [x] 5.5 Implement post-pixelation swap: fade canvas out, fade sprite PNG in, then dismiss overlay and show world map
- [x] 5.6 Add `sessionStorage` check so Select Player only shows on first visit per session
- [x] 5.7 Add photo fallback: if `assets/photo.png` missing, show silhouette placeholder

## 6. CV Page

- [x] 6.1 Create `cv.html` with `theme-cv` body class and shared nav
- [x] 6.2 Build Character Sheet layout: sprite avatar column, name/class/guild/level header
- [x] 6.3 Implement pixel-style skill bars for SQL, Python, Math, Power BI, Excel
- [x] 6.4 Add languages section with filled bars (Spanish 10/10, English 8/10, French 4/10)
- [x] 6.5 Style achievements as trophy/badge items (CSS icons or Unicode glyphs)
- [x] 6.6 Add experience section styled as "Quest Log" or "Mission History"

## 7. Game Pages

- [x] 7.1 Create `rocket-league.html` with `theme-rl` body class, nav, and RL content section
- [x] 7.2 Create `halo.html` with `theme-halo` body class, nav, and Halo content section
- [x] 7.3 Create `rainbow-six.html` with `theme-r6` body class, nav, and R6 content section
- [x] 7.4 Create `cod.html` with `theme-cod` body class, nav, and COD Zombies content section
- [x] 7.5 Write brief personal content for each game page (why you like it, memorable moments, etc.)

## 8. Assets & Final Polish

- [ ] 8.1 Add `assets/photo.png` (user provides their photo)
- [ ] 8.2 Add `assets/sprite.png` (user creates pixel sprite in Piskel or PixilArt)
- [x] 8.3 Verify all internal links work correctly (no 404s on GitHub Pages paths)
- [x] 8.4 Test loading screen fires on all navigation links
- [x] 8.5 Test world map keyboard and click navigation end-to-end
- [x] 8.6 Test Select Player screen shows only on first session visit
- [ ] 8.7 Deploy to GitHub Pages and verify all pages load correctly