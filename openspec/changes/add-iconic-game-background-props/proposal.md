## Why

The current themed room backgrounds communicate materials and mood, but they do not yet show enough recognizable game-specific objects. The pages should feel immediately tied to Rocket League, Halo, Rainbow Six Siege, and COD Zombies without relying only on generic metal, bunker, tactical, or catacomb ambience.

## What Changes

- Add high-quality recognizable background props to the four game-themed content pages.
- Rocket League background will include iconic arena props such as an Octane-inspired car, ball, and goal.
- Halo background will include a hologram-style Cortana-inspired figure and a Noble 6-inspired helmet.
- Rainbow Six Siege background will include a Twitch drone-inspired device and a Sledge hammer/breached-wall motif.
- COD Zombies background will include a zombie hand emerging from the ground and either a mystery-box-inspired prop or ray-gun-inspired prop.
- Props should sit behind the main content panels and improve theme recognition without hurting readability.
- Prefer the best visual format for each object: SVG/CSS for simple crisp silhouettes and optimized transparent PNG/WebP or generated raster assets for complex objects where CSS would look crude.

## Capabilities

### New Capabilities

_(none)_

### Modified Capabilities

- `page-theming`: Background requirements now include recognizable high-quality game-inspired props, not only abstract textures, floors, and lighting.

## Impact

- `rocket-league.html`, `halo.html`, `rainbow-six.html`, `cod.html`: Add decorative background prop markup or asset references.
- `css/themes.css`: Extend theme backgrounds and prop placement/styling where shared theme rules are appropriate.
- `css/animations.css`: Add subtle prop animations such as hologram flicker, glow pulse, breach dust, or mystery-box/ray-gun glow.
- `assets/`: May add optimized transparent image assets when raster art produces better quality than CSS-only shapes.
- `openspec/specs/page-theming/spec.md`: Updated when this change is archived.
