## Purpose

Define themed visual identity, shared navigation, room-interior backgrounds, perspective floors, panels, and ambient animations for all content pages.

## Requirements

### Requirement: Each page has a unique game-themed visual identity
Every page SHALL have a distinct color palette and CSS-generated background inspired by its associated game or CV role, applied via a theme class on `<body>`.

#### Scenario: Page loads with correct theme
- **WHEN** any page is opened
- **THEN** the `<body>` element carries the correct theme class (`theme-map`, `theme-rl`, `theme-halo`, `theme-r6`, `theme-cod`, or `theme-cv`)

#### Scenario: Theme variables are available to shared components
- **WHEN** shared components render on a themed page
- **THEN** the component can adopt `--color-primary`, `--color-bg`, and `--color-accent` from the active theme

### Requirement: CSS-generated backgrounds reflect each game's visual language
Each content page's background SHALL use CSS-generated textures, perspective room surfaces, themed decorations, and animated lighting to evoke the interior of the building the player entered.

#### Scenario: Rocket League page background
- **WHEN** `rocket-league.html` loads
- **THEN** the background shows a dark metal workshop interior with perspective floor, neon ceiling lighting, and car silhouette decoration

#### Scenario: Halo page background
- **WHEN** `halo.html` loads
- **THEN** the background shows a UNSC bunker interior with metal floor, green holographic displays, and a star-field window

#### Scenario: Rainbow Six Siege page background
- **WHEN** `rainbow-six.html` loads
- **THEN** the background shows a tactical operations room with screen panels, radar sweep, dark concrete floor, and orange accents

#### Scenario: Call of duty zombies page background
- **WHEN** `cod.html` loads
- **THEN** the background shows stone catacombs with torch lighting, arch silhouettes, stone floor, and red/brown atmosphere

#### Scenario: CV page background
- **WHEN** `cv.html` loads
- **THEN** the background shows a warm library/guild hall with candle lighting, parchment panel, checker/stone floor, and warm vignette

### Requirement: Shared navigation is present on all pages
All pages except `index.html` SHALL display a consistent navigation bar linking back to the world map and to other CV section pages.

#### Scenario: Navigation renders on a content page
- **WHEN** any non-home page loads
- **THEN** a navigation bar is visible with links to Home/Map and the other content pages, styled with the active page's theme accent color

### Requirement: Each page interior has a perspective floor element
Every content page SHALL include a `.room-floor` div that visually simulates a floor surface receding into the room.

#### Scenario: Floor perspective is visible below content
- **WHEN** any content page loads
- **THEN** the lower viewport includes a theme-specific perspective floor behind the content panel

### Requirement: Each page interior has animated atmospheric lighting
Every content page SHALL include at least one animated CSS lighting or display element such as candles, neon pulse, holographic scan line, radar sweep, or torch flame.

#### Scenario: Lighting animation is visible and continuous
- **WHEN** any content page loads
- **THEN** a subtle animated lighting/display effect plays continuously without affecting text readability

### Requirement: Content panel floats within the room interior
The CV-section content on each game page SHALL be presented inside a styled panel that looks like an in-world object.

#### Scenario: Content panel aesthetic matches the room
- **WHEN** any content page loads
- **THEN** the main content is inside a panel whose border, background, and typography match the room's material and lighting
