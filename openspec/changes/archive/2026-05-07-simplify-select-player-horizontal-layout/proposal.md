## Why

The previous Select Player layout update moved too far toward a vertical, scrollable card and reduced the presentation impact. The desired change is narrower: keep the original horizontal card feel, show the full name, and make the skill bars use more horizontal space.

## What Changes

- Restore a primarily horizontal Select Player card on desktop.
- Remove the internal scroll behavior from the presentation card.
- Keep the full name `JOSE LUIS SANTIAGO HEREDIA` visible.
- Lengthen the existing skill bars so they better use the right-side space.
- Avoid adding visual complexity beyond what is needed for the name and longer bars.
- Preserve existing Select Player behavior: photo canvas, pixelation, sprite fade-in, keyboard activation, and sessionStorage skip.

## Capabilities

### New Capabilities

_(none)_

### Modified Capabilities

- `select-player-screen`: Clarify that the overlay should remain a horizontal, non-scroll card on desktop while showing the full name and longer skill bars.

## Impact

- `index.html`: May keep current full-name markup but should simplify any extra structure that made the card feel vertical.
- `css/base.css`: Revert/refine Select Player layout from grid/scrolling presentation back toward a horizontal two-column card; lengthen stat tracks.
- `js/select-player.js`: No behavioral changes expected.
- `openspec/specs/select-player-screen/spec.md`: Requirement should be updated when this change is archived.
