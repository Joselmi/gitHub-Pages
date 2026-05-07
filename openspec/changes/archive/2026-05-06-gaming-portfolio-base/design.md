## Context

Brand-new static site deployed on GitHub Pages. No existing codebase to migrate. Stack is vanilla HTML/CSS/JS — no build tools, no frameworks, no npm. Every file must work as-is when opened from a GitHub Pages URL.

The site has two distinct "layers":
1. **Shell layer** — shared navigation, loading screen, theming system
2. **Content layer** — per-page game themed content and interactions

## Goals / Non-Goals

**Goals:**
- Deliver a visually impressive, interactive gaming-aesthetic site using only HTML/CSS/JS
- Establish a clean file structure and theming contract that future pages can plug into
- Make the world map the central navigational metaphor
- Ensure the site works on GitHub Pages without any build step

**Non-Goals:**
- Backend, forms, or any server-side logic
- Mobile-first responsive layout (desktop is primary for a school creative project)
- Accessibility beyond semantic HTML
- External CSS frameworks (Tailwind, Bootstrap, etc.)

## Decisions

### 1. File structure — flat HTML at root, shared assets in subdirectories

```
/
├── index.html          ← world map (home)
├── cv.html
├── rocket-league.html
├── halo.html
├── rainbow-six.html
├── cod.html
├── css/
│   ├── base.css        ← reset, typography, nav, shared layout
│   ├── themes.css      ← CSS variable overrides per page theme
│   ├── world-map.css   ← map-specific styles
│   └── animations.css  ← keyframes, transitions
├── js/
│   ├── loading.js      ← loading screen + page transition
│   ├── world-map.js    ← sprite movement, node navigation
│   └── select-player.js← pixelation effect, character selection
└── assets/
    ├── photo.png       ← user's real photo (added by user)
    └── sprite.png      ← pixel art spritesheet (added by user)
```

**Why**: GitHub Pages serves static files. Flat structure is simplest; no routing needed. All pages are siblings.

**Alternative considered**: Single-page app with hash routing — rejected because it adds JS complexity and makes each "page" harder to theme independently with a `<body>` class.

---

### 2. Theming system — CSS custom properties on `<body>`

Each page's `<body>` carries a theme class (e.g. `class="theme-rl"`). `themes.css` defines variable overrides per class. All components use variables like `--color-primary`, `--color-bg`, `--color-accent`, `--font-display`.

```css
/* themes.css pattern */
body.theme-rl   { --color-primary: #00aaff; --color-bg: #050a1a; ... }
body.theme-halo { --color-primary: #1a6b3c; --color-bg: #0a0f0a; ... }
```

**Why**: Simple, zero-JS theming. Adding a new page means adding one CSS block. No theme toggling logic needed.

**Alternative considered**: Separate CSS files per page — rejected because it creates duplication and makes global style changes harder.

---

### 3. World map — SVG paths + absolutely-positioned HTML nodes + JS animation

The map is an SVG `<svg>` background layer with `<line>` or `<path>` elements as walkable paths. Level nodes are `<div>` elements positioned absolutely on top. The sprite is an `<img>` (the spritesheet PNG) animated with JS using CSS `transform: translate()`.

Movement:
- **Click on node**: JS calculates the path segment from current node to target, animates sprite step-by-step
- **Arrow keys**: Move to the adjacent node in the pressed direction (predefined adjacency map in JS config)

Sprite animation: toggle CSS class to cycle spritesheet frames via `background-position` (classic 2D game technique).

**Why**: SVG for paths is resolution-independent and easy to position. JS handles movement logic cleanly without a game engine. CSS transforms for sprite movement are GPU-accelerated.

**Alternative considered**: `<canvas>` for the entire map — rejected because it makes the nodes harder to style and click. HTML elements + SVG overlay gives better control.

---

### 4. Loading screen — full-screen overlay injected before `window.location` navigation

`loading.js` intercepts all `<a>` clicks pointing to internal pages. It injects a fixed-position `<div class="loading-screen">` over the page, plays the retro animation (~1.5s), then navigates.

Visual: black background, scanlines via CSS pseudo-element, pixelated "NOW LOADING" text, animated progress bar, small idle sprite animation.

**Why**: Pure CSS/JS overlay that works across all pages without a SPA router. Simple and reliable.

**Alternative considered**: CSS `@page-transition` API — too new, poor browser support.

---

### 5. Pixelation effect — Canvas progressive downscale

On the Select Player screen, the user's photo is drawn onto a `<canvas>`. When SELECT is clicked, a JS interval redraws the image at decreasing resolution (full → 64px blocks → 32px → 16px → 8px) using `drawImage` at low resolution then scaling up with `imageSmoothingEnabled: false`. At peak pixelation, the canvas is replaced by the sprite PNG with a CSS fade.

**Why**: Canvas gives full control over the pixelation interpolation. The `imageSmoothingEnabled: false` flag is the key to the blocky pixel look.

**Alternative considered**: CSS `filter: blur()` + `image-rendering: pixelated` — can't achieve the same progressive block-size effect.

## Risks / Trade-offs

- **Sprite PNG must be provided by user** → Placeholder or CSS-drawn fallback should exist so the site renders without it
- **World map path layout is hardcoded in JS** → If pages are added/removed, both HTML and JS config must be updated manually
- **Canvas pixelation requires photo to be same-origin or CORS-enabled** → Since photo is in `/assets/`, same-origin is guaranteed on GitHub Pages
- **Arrow key navigation requires a predefined adjacency graph** → Must be defined carefully to feel natural on the map layout

## Open Questions

- *(resolved)* Which game gets which page? → RL, Halo, R6 Siege, COD Zombies
- *(resolved)* Select Player as global intro or per-page? → Global intro (Opción A)
- *(resolved)* Click only or click + keyboard on map? → Both
