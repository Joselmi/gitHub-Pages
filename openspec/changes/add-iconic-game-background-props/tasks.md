## 1. Asset Planning

- [x] 1.1 Decide the final prop format for each object: CSS/SVG, optimized transparent PNG/WebP, or generated raster asset
- [x] 1.2 Create or add local assets for any raster/vector props that should not be CSS-only
- [x] 1.3 Optimize raster assets so they remain crisp without excessive file size
- [x] 1.4 Define shared prop-layer conventions for z-index, pointer-events, opacity, and responsive sizing

## 2. Rocket League Props

- [x] 2.1 Add a Rocket League background prop layer to `rocket-league.html`
- [x] 2.2 Add an Octane-style car prop behind or beside the content panel
- [x] 2.3 Add a ball prop and goal-frame prop that read clearly as arena elements
- [x] 2.4 Add subtle neon pulse or glow styling without reducing text readability

## 3. Halo Props

- [x] 3.1 Add a Halo background prop layer to `halo.html`
- [x] 3.2 Add a Cortana-style hologram prop with intermittent flicker/scan animation
- [x] 3.3 Add a Noble 6-style helmet prop as a background silhouette or foreground-side decoration
- [x] 3.4 Confirm hologram and helmet are visible but do not compete with the mission-log content panel

## 4. Rainbow Six Siege Props

- [x] 4.1 Add a Rainbow Six background prop layer to `rainbow-six.html`
- [x] 4.2 Add a Twitch-drone-style prop with a small LED/glow detail
- [x] 4.3 Add a Sledge-hammer-style breached-wall motif with cracks, impact shape, or dust
- [x] 4.4 Keep the breach composition behind the panel or off to the side so education content remains readable

## 5. COD Zombies Props

- [x] 5.1 Add a COD Zombies background prop layer to `cod.html`
- [x] 5.2 Add a zombie-hand prop emerging from the lower scene or floor
- [x] 5.3 Add either a mystery-box-style prop or a ray-gun-style prop with theme-appropriate glow
- [x] 5.4 Ensure the props strengthen the zombies theme without making the achievements panel hard to read

## 6. Responsive Polish

- [x] 6.1 Tune desktop placement so each page's props are visible in the first viewport
- [x] 6.2 Tune mobile placement so props do not overlap navigation or panel text
- [x] 6.3 Confirm raster props are not scaled above source resolution at supported viewport sizes
- [x] 6.4 Confirm decorative props have `pointer-events: none` and do not block navigation

## 7. Verification

- [x] 7.1 Capture or inspect desktop screenshots for Rocket League, Halo, Rainbow Six Siege, and COD Zombies pages
- [x] 7.2 Capture or inspect mobile screenshots for the same four pages
- [x] 7.3 Confirm each game page includes at least two recognizable game-inspired props
- [x] 7.4 Confirm content panel contrast and font readability remain acceptable on all four pages
- [x] 7.5 Run `openspec validate add-iconic-game-background-props --strict`
