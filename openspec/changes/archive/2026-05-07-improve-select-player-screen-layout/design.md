## Context

The Select Player screen is the first interactive surface on `index.html`. It currently uses a centered `.sp-panel` with a fixed 180px photo slot and a compact right column. The name is hardcoded as `JOSE LUIS`, while the full identity appears elsewhere as `JOSE LUIS SANTIAGO HEREDIA`. The panel has enough horizontal space, but the content scale and structure make it feel sparse.

## Goals / Non-Goals

**Goals:**

- Make the full name visible on the Select Player screen.
- Use the panel space more deliberately with a richer character-card composition.
- Preserve the existing photo pixelation and sprite fade-in behavior.
- Preserve the retro/pixel-art visual language.
- Improve desktop layout while keeping the overlay usable on smaller screens.

**Non-Goals:**

- No map behavior changes.
- No changes to sessionStorage behavior.
- No change to the underlying photo/sprite assets.
- No new libraries or build tooling.

## Decisions

### D1: Use a grid-based panel instead of a simple flex row

The panel should become a compact character-card grid: visual media on the left, identity metadata on the right, and stats/actions spanning enough width to avoid looking cramped. CSS Grid fits this better than the current single flex row because it can explicitly allocate areas for photo, identity, stats, and button.

Alternative considered: keep flex and only enlarge fonts. Rejected because it would still leave the stats visually narrow and the lower panel underused.

### D2: Split the full name into readable pixel-font lines

The full name should render as multiple lines, such as:

```text
JOSE LUIS
SANTIAGO HEREDIA
```

or:

```text
JOSE LUIS
SANTIAGO
HEREDIA
```

This avoids overflow in the pixel font while preserving the full identity.

Alternative considered: one-line full name. Rejected because `Press Start 2P` is wide and would force very small text on medium screens.

### D3: Expand stats into a fuller character sheet

Stats should be displayed in a denser layout, ideally two columns on desktop and one column on narrow screens. Include current stats plus `Excel` and `R` to match the rest of the CV pages.

Alternative considered: only lengthen existing five bars. Rejected because the panel can support richer content and those missing skills already exist elsewhere in the site.

### D4: Keep JavaScript behavior compatible

`select-player.js` already fills any `.stat-track[data-fill]`, so new stat rows can be added without JS changes. If markup changes keep `.stat-track` intact, the behavior remains stable.

## Risks / Trade-offs

**[Pixel font overflow]** -> Mitigation: split the full name into multiple lines and use responsive font sizes with `clamp()`.

**[Mobile crowding]** -> Mitigation: grid collapses to one column on small screens, photo scales down, and stats become single-column.

**[Transition breaks if IDs change]** -> Mitigation: preserve `#sp-canvas`, `#sp-sprite-img`, `#sp-placeholder`, `#sp-select-btn`, and `.stat-track[data-fill]`.
