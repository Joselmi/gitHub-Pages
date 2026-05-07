## 1. Rocket League Asset

- [x] 1.1 Find a suitable transparent Octane PNG/WebP source image from the internet
- [x] 1.2 Save the Octane image as a local project asset under `assets/`
- [x] 1.3 Confirm the local Octane asset is high enough resolution to display crisply at desktop size
- [x] 1.4 Replace the SVG Octane placeholder in `rocket-league.html` with the local image asset

## 2. Shared Side-Safe Layout

- [x] 2.1 Define or adjust shared prop layout rules so desktop props can occupy left/right side zones
- [x] 2.2 Ensure the central `.content-panel` remains above props and keeps a clean reading area
- [x] 2.3 Keep decorative props `pointer-events: none`
- [x] 2.4 Keep mobile breakpoints readable by reducing, hiding, or pushing props away from text

## 3. Per-Page Prop Repositioning

- [x] 3.1 Reposition Rocket League goal, ball, and Octane so all are visible around the skills panel
- [x] 3.2 Reposition Halo Cortana hologram and Noble 6 helmet to side zones while preserving scanner/display elements
- [x] 3.3 Reposition Rainbow Six drone and breached-wall/hammer motif to side zones while preserving radar/screens
- [x] 3.4 Reposition COD zombie hand and mystery-box/ray-gun prop to side zones while preserving torches/arches

## 4. Visual Verification

- [x] 4.1 Capture desktop screenshots for Rocket League, Halo, Rainbow Six Siege, and COD Zombies pages
- [x] 4.2 Confirm primary props are visible beside the panel rather than hidden behind text
- [x] 4.3 Confirm existing ambient scanners/radar/displays/torches remain visible
- [x] 4.4 Capture or inspect mobile views and confirm text remains readable
- [x] 4.5 Run `openspec validate refine-game-theme-prop-layout --strict`

## 5. User PNG Asset Replacement

- [x] 5.1 Replace generated Rocket League ball and goal SVGs with `assets/balon.png` and `assets/porteria.png`
- [x] 5.2 Replace generated Halo Cortana and Noble 6 SVGs with `assets/cortana.png` and `assets/noble6.png`
- [x] 5.3 Preserve Cortana hologram/flicker animation on the PNG asset
- [x] 5.4 Replace generated Rainbow Six drone SVG with `assets/twitch.png`
- [x] 5.5 Remove the generated Rainbow Six breach/hammer SVG and add a new animated Sledge hammer prop
- [x] 5.6 Replace generated COD zombie hand and mystery box SVGs with `assets/zombie.png` and `assets/raygun.png`
- [x] 5.7 Ensure user-provided PNG assets are not blocked by `.gitignore`
- [x] 5.8 Capture/inspect desktop and mobile layouts after PNG replacement
- [x] 5.9 Run `openspec validate refine-game-theme-prop-layout --strict`
