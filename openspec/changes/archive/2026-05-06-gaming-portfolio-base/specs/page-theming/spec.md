## ADDED Requirements

### Requirement: Each page has a unique game-themed visual identity
Every page SHALL have a distinct color palette and CSS-generated background inspired by its associated game, applied via a theme class on `<body>`.

#### Scenario: Page loads with correct theme
- **WHEN** any page is opened
- **THEN** the `<body>` element carries a theme class (e.g. `theme-rl`, `theme-halo`, `theme-r6`, `theme-cod`, `theme-cv`) and all CSS variables resolve to that theme's values

#### Scenario: Theme variables are used by all components
- **WHEN** any shared component (nav, headings, buttons) renders on a themed page
- **THEN** the component adopts `--color-primary`, `--color-bg`, and `--color-accent` from the active theme without hardcoded colors

---

### Requirement: CSS-generated backgrounds reflect each game's visual language
Each page's background SHALL be generated entirely in CSS (no raster image files required), visually evoking the associated game.

#### Scenario: Rocket League page background
- **WHEN** `rocket-league.html` loads
- **THEN** the background shows a dark arena with neon blue/orange grid lines and gradient stadium lighting effect

#### Scenario: Halo page background
- **WHEN** `halo.html` loads
- **THEN** the background shows a deep space scene with a subtle Halo ring silhouette and UNSC green accent lighting

#### Scenario: Rainbow Six Siege page background
- **WHEN** `rainbow-six.html` loads
- **THEN** the background shows a dark tactical overlay with blueprint-style lines and orange UI accent colors

#### Scenario: Call of duty zombies page background
- **WHEN** `cod.html` loads
- **THEN** the background shows the colisseum of the zombies map IX

#### Scenario: CV page background
- **WHEN** `cv.html` loads
- **THEN** the background shows a dark RPG-style character screen backdrop distinct from the game pages

---

### Requirement: Shared navigation is present on all pages
All pages except `index.html` SHALL display a consistent navigation bar linking back to the world map and to other pages.

#### Scenario: Navigation renders on a content page
- **WHEN** any non-home page loads
- **THEN** a navigation bar is visible with links to Home (world map) and all other pages, styled with the active page's theme accent color