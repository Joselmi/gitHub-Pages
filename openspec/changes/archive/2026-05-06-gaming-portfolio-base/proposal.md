## Why

This is a school project personal website deployed on GitHub Pages. The goal is to create a visually creative, gaming-themed multi-page site that showcases a CV in the style of a video game player profile. Creativity is the primary evaluation criterion.

## What Changes

- Create the entire site from scratch (currently only a README and a CV markdown file exist)
- Build a multi-page HTML/CSS/JS site with a unified gaming aesthetic
- Each page has a distinct game-themed background generated in CSS
- A 2D world map on the home page serves as the navigation hub (Mario World Map style)
- A pixel sprite character walks between map nodes; player controls it via click or arrow keys
- A retro loading screen transitions between pages
- The CV page begins with a "Select Your Player" intro screen

## Capabilities

### New Capabilities

- `world-map`: Interactive 2D top-down map (home page) where a pixel sprite navigates between level nodes representing each page. Supports click and keyboard (arrow keys) movement.
- `page-theming`: CSS variable-based theming system giving each page its own game-inspired visual identity (palette, background, typography accent) while sharing a common layout shell.
- `loading-screen`: Retro-styled full-screen transition overlay that plays between page navigations, inspired by PS1/arcade loading screens.
- `select-player-screen`: Intro screen on the CV page showing a real photo that pixelates into a pixel sprite on selection, followed by a character sheet layout displaying CV data as game stats.
- `game-pages`: Individual themed pages for Rocket League, Halo, Rainbow Six Siege, and Call of Duty Zombies — each with CSS-generated backgrounds inspired by the game's visual language.

### Modified Capabilities

## Impact

- New files: `index.html`, `cv.html`, `rocket-league.html`, `halo.html`, `rainbow-six.html`, `cod.html`
- New directories: `css/`, `js/`, `assets/` (for photo and sprite PNG)
- No external dependencies — vanilla HTML, CSS, JavaScript only
- GitHub Pages compatible (static files, no build step)
