## Context

The current Select Player implementation after `improve-select-player-screen-layout` uses a grid, larger image, extra metadata boxes, two-column stats, and internal `overflow-y: auto`. The user prefers the earlier horizontal card because it felt more like a presentation card and wants only two targeted improvements: full name and longer skill bars.

## Goals / Non-Goals

**Goals:**

- Restore a strong horizontal two-column presentation card on desktop.
- Remove the internal scrollbar from `.sp-panel`.
- Keep the full name visible.
- Make skill bars longer and more visually impactful.
- Preserve the existing photo pixelation and button behavior.

**Non-Goals:**

- No vertical card redesign.
- No new stat categories beyond what is already acceptable in the current markup unless needed by the existing page content.
- No changes to `select-player.js`.
- No changes to the map or content pages.

## Decisions

### D1: Prefer horizontal flex/grid with no internal scroll

The panel should fit as a single presentation card on desktop. Use a horizontal layout with fixed media column and flexible info column. The panel should not use `overflow-y: auto` in normal desktop presentation because the scrollbar reduces impact.

Alternative considered: keep the current responsive grid and tune it. Rejected because the user's main objection is the vertical/scrollable feel.

### D2: Keep the full name but simplify supporting metadata

The full name can remain split across two lines, but class/guild/level should return to compact text instead of occupying boxed metadata tiles. This preserves identity without making the card feel busy.

Alternative considered: three boxed metadata cards. Rejected because it contributes to the vertical/card-dashboard feel.

### D3: Lengthen bars in the original stat flow

Skill bars should remain in a straightforward vertical list or compact block, but each `stat-track` should stretch across the available info column. This directly addresses the user's actual request.

Alternative considered: two-column stats. Rejected because it changed the feel more than requested.

## Risks / Trade-offs

**[Full name too wide in pixel font]** -> Mitigation: keep name split across two lines and use a moderate font size.

**[Desktop card too tall after removing scroll]** -> Mitigation: use compact metadata and a single stat column with tight spacing.

**[Mobile still needs stacking]** -> Mitigation: keep a responsive breakpoint for narrow screens only; desktop remains horizontal.
