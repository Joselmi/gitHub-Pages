## Context

The repository is a vanilla HTML/CSS/JS GitHub Pages portfolio. The implementation now has three major documentation mismatches:

- Main specs are partly invalid OpenSpec documents because several still use delta headers (`## ADDED Requirements`) or lack `## Purpose`.
- The current map is a larger canvas world (`40x30` tiles, `1120x800` camera viewport) while archived/current specs still describe `20x15`, `640x480`, no camera, or older DOM buildings.
- The current content pages present CV sections inside themed room interiors, while older specs still describe game-trivia pages.

This change is documentation-only. It should not alter runtime behavior in `index.html`, `js/`, `css/`, or page HTML except if a future implementation explicitly chooses to fix app bugs discovered while validating docs.

## Goals / Non-Goals

**Goals:**

- Make all main specs valid OpenSpec documents with `## Purpose` and `## Requirements`.
- Update requirements to match the current repository behavior.
- Preserve accurate deltas from `visual-overhaul` for content pages while replacing obsolete world-map deltas.
- Document current map dimensions, camera behavior, signs, doors, fullscreen, custom sprite, and scaling.
- Document the implemented select-player and loading flows.
- Leave a clean path to archive or close `visual-overhaul` once its still-relevant content-page pieces are reflected in main specs.

**Non-Goals:**

- No application code changes.
- No visual redesign.
- No test automation or browser verification changes.
- No deployment changes.
- No attempt to restore the older DOM-building map.

## Decisions

### D1: Treat the current repository as source of truth

The docs SHALL describe what currently exists: canvas map, camera viewport, signs, doors, fullscreen, select-player overlay, and CV pages. Archived proposal text remains useful historical context, but it should not override the live implementation.

Alternative considered: revert docs to the archived `pokemon-firered-map` design. Rejected because the user explicitly made later map/personaje changes and wants documentation aligned with them.

### D2: Keep `visual-overhaul` only for still-relevant content-page documentation

The `visual-overhaul` change contains accurate requirements for page interiors and CV-section game pages, but its world-map requirements are obsolete. The implementation should either remove the obsolete world-map deltas from that change or supersede them with this change's current map specs.

Alternative considered: archive `visual-overhaul` as-is. Rejected because it would reintroduce DOM map requirements that conflict with the current canvas map.

### D3: Normalize all main specs before archiving

Specs that currently fail strict validation need structural cleanup. The implementation should add concise `## Purpose` sections and replace delta headers in main specs with `## Requirements`.

Alternative considered: only add new delta specs and leave invalid main specs alone. Rejected because future archives and validation would continue to fail.

### D4: Use separate capability specs for map behavior and canvas rendering

`world-map` should describe user-facing interaction: map presence, movement, signs, doors, fullscreen. `canvas-tile-renderer` should describe rendering details: dimensions, tile drawing, camera, decor, pixel crispness.

Alternative considered: merge everything into `world-map`. Rejected because rendering details are already split into `canvas-tile-renderer` and the separation is useful.

## Risks / Trade-offs

**[Archive conflicts from stale deltas]** -> Mitigation: update or remove obsolete `visual-overhaul` world-map deltas before archiving it.

**[Specs overfit current implementation details]** -> Mitigation: document stable behavioral contracts and only include dimensions where the current implementation depends on them.

**[Strict validation still fails after partial cleanup]** -> Mitigation: run `openspec validate --specs --strict` after all doc updates and fix any remaining structural issues.

**[Historical archives contradict current specs]** -> Mitigation: leave archives untouched as historical records; main specs represent current truth.
