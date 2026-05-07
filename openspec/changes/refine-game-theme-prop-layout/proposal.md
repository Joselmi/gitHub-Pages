## Why

The new game props improve recognizability, but several of them sit behind the text panel and are hard to see. The themed pages need a cleaner composition where props live in visible side zones, ambient scanners/displays remain visible, and the central CV content stays readable.

## What Changes

- Reposition game-inspired props to the left and right sides of the main content panel instead of centered behind text.
- Preserve existing ambient elements such as Halo scanners, R6 radar/screens, Rocket League neon lighting, and COD torches/arches.
- Replace the Rocket League Octane-style SVG placeholder with a high-quality local transparent raster asset sourced from the internet and optimized for display.
- Keep the ball and goal visible as side/background elements without hiding them behind the skills panel.
- Tune desktop layout first so props are visible in the first viewport.
- Keep mobile layout readable by allowing props to become subtle side/background accents rather than overlapping text.

## Capabilities

### New Capabilities

_(none)_

### Modified Capabilities

- `page-theming`: Game background props must be composed around the content panel, not hidden behind it, and Rocket League should use a high-quality local Octane image asset when available.

## Impact

- `rocket-league.html`: Reposition Rocket League props and use a local Octane raster asset.
- `halo.html`: Move Cortana/helmet props to visible side zones while keeping scanner panels.
- `rainbow-six.html`: Move drone and breach motif to side zones while keeping radar/screens.
- `cod.html`: Move zombie hand and mystery box/ray-gun prop to side zones while keeping torches/arches.
- `css/base.css`: May refine shared prop layout rules for side-safe placement.
- `css/animations.css`: No major new animation expected, but existing prop animations may be tuned.
- `assets/`: Add an optimized local Octane image file.
- `openspec/specs/page-theming/spec.md`: Updated when this change is archived.
