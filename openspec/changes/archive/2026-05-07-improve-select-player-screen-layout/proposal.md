## Why

The Select Player overlay currently underuses the available panel space and only shows "JOSE LUIS" instead of the user's full name. This weakens the first impression of the portfolio and makes the character sheet feel sparse despite having enough room for richer identity and stats.

## What Changes

- Show the full name "JOSE LUIS SANTIAGO HEREDIA" on the Select Player screen.
- Redesign the Select Player panel layout to better use the available width and height.
- Increase the visual weight of the player identity area while preserving the pixel-art style.
- Enlarge or rebalance the photo/sprite area so it feels intentional inside the panel.
- Rework stats into a denser, more balanced layout that can include additional CV stats such as Excel and R.
- Keep the existing first-session behavior, photo pixelation, sprite fade-in, and sessionStorage skip behavior unchanged.

## Capabilities

### New Capabilities

_(none)_

### Modified Capabilities

- `select-player-screen`: The character selection overlay must show the full name and use a richer panel layout that takes advantage of available space.

## Impact

- `index.html`: Select Player markup may need minor structure changes for full name, metadata, and stat grouping.
- `css/base.css`: Select Player layout, typography, photo slot, and stat styles will change.
- `js/select-player.js`: Stat filling should continue to work with the revised stat layout; minimal or no behavioral changes expected.
- `openspec/specs/select-player-screen/spec.md`: Requirements will be updated after implementation/archive.
