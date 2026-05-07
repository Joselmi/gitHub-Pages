## MODIFIED Requirements

### Requirement: CSS-generated backgrounds reflect each game's visual language
Each content page's background SHALL use CSS-generated textures, perspective room surfaces, themed decorations, animated lighting, and high-quality recognizable game-inspired props to evoke the interior of the building the player entered.

#### Scenario: Rocket League page background
- **WHEN** `rocket-league.html` loads
- **THEN** the background shows a dark metal workshop or arena interior with perspective floor, neon lighting, and recognizable Rocket League-inspired props such as an Octane-style car, ball, and goal

#### Scenario: Halo page background
- **WHEN** `halo.html` loads
- **THEN** the background shows a UNSC bunker interior with metal floor, green holographic displays, a star-field window, a Cortana-style intermittent hologram, and a Noble 6-style helmet prop

#### Scenario: Rainbow Six Siege page background
- **WHEN** `rainbow-six.html` loads
- **THEN** the background shows a tactical operations room with screen panels, radar sweep, dark concrete floor, orange accents, a Twitch-drone-style prop, and a Sledge-hammer-style breached-wall motif

#### Scenario: Call of duty zombies page background
- **WHEN** `cod.html` loads
- **THEN** the background shows stone catacombs with torch lighting, arch silhouettes, stone floor, red/brown atmosphere, a zombie-hand prop emerging from the ground, and either a mystery-box-style prop or a ray-gun-style prop

#### Scenario: CV page background
- **WHEN** `cv.html` loads
- **THEN** the background shows a warm library/guild hall with candle lighting, parchment panel, checker/stone floor, and warm vignette

## ADDED Requirements

### Requirement: Game-inspired props preserve content readability
The themed game page background props SHALL remain decorative and SHALL NOT obscure or reduce readability of the main CV content panel.

#### Scenario: Props stay behind content
- **WHEN** a game-themed content page renders
- **THEN** the recognizable props appear behind or around the main content panel rather than covering readable text

#### Scenario: Prop contrast is controlled
- **WHEN** background props overlap the same viewport area as the content panel
- **THEN** opacity, shadows, overlays, blur, or positioning keep the panel text readable

### Requirement: Prop assets prioritize visual fidelity
The implementation SHALL use the asset format that produces the cleanest recognizable result for each prop, including CSS, inline SVG, optimized transparent PNG/WebP, or generated raster art.

#### Scenario: Complex props use high-quality assets
- **WHEN** an object is too complex to draw cleanly with CSS shapes
- **THEN** the implementation uses an optimized local raster or vector asset rather than a crude CSS-only approximation

#### Scenario: Raster props avoid pixelation
- **WHEN** a raster prop is displayed
- **THEN** it is not scaled above its source resolution and remains visually crisp at the target desktop and mobile sizes

#### Scenario: Props are local and portable
- **WHEN** a prop asset is required
- **THEN** the asset is stored locally in the project or generated from project code, without relying on hotlinked third-party URLs
