## Context

`add-iconic-game-background-props` added recognizable props to the game pages, but the first implementation placed several props behind the content panel. That technically preserves readability, but it also hides the new artwork and weakens the visual payoff. The existing ambient room elements, such as scanners, radar, torches, and neon lighting, should remain visible and work together with the props.

Rocket League has an additional quality issue: the SVG Octane-style placeholder reads as an approximation. A transparent PNG/WebP Octane asset from the internet, stored locally and displayed below its source size, should look more recognizable and less crude.

## Goals / Non-Goals

**Goals:**

- Move primary props into visible side zones outside the main content panel.
- Keep the central content panel visually clean and readable.
- Preserve existing ambient effects and scanners/displays.
- Replace the Octane SVG with a high-quality local transparent raster asset.
- Verify desktop composition with screenshots before completing the change.

**Non-Goals:**

- No new CV content.
- No new pages or navigation model.
- No hotlinked remote images at runtime.
- No full redesign of the page panels.
- No removal of existing ambient room effects unless they directly conflict with prop visibility.

## Decisions

### D1: Use side-safe composition zones

Desktop pages should reserve the center for `.content-panel` and place props in left/right zones.

```text
┌──────────────────────────────────────────────┐
│ left prop zone │     content panel     │ right prop zone │
│ visible art    │       clean text      │ visible art     │
└──────────────────────────────────────────────┘
```

Rationale: The props are decorative but should still be visible. A side-zone model makes them readable as background art without covering text.

### D2: Keep ambient elements as part of the scene

Existing scanners, radar, torches, windows, and neon bars should stay unless they block the new prop layout. Props should be repositioned around these elements rather than replacing them.

Rationale: The ambient elements provide motion and room identity; the props provide game recognizability. Both are needed.

### D3: Use a local Octane raster asset

Rocket League should use a local `assets/...` transparent PNG/WebP for the Octane. The implementation may source the image from the internet during development, but runtime must load from the repository.

Rationale: A real image asset will look better than hand-drawn CSS/SVG for a recognizable car. Local storage keeps GitHub Pages portable.

### D4: Mobile can de-emphasize props

On mobile, readability comes first. Props may be pushed partly offscreen, reduced in opacity, hidden, or moved below/behind non-text areas as long as the desktop composition satisfies the main visual requirement.

Rationale: The mobile viewport cannot reliably fit side props and dense pixel-font content at the same time.

## Risks / Trade-offs

**[Octane image rights/source quality]** -> Use an internet-sourced image only as a local decorative asset, prefer transparent/high-resolution art, and avoid hotlinking.

**[Props still hidden on smaller desktop screens]** -> Use viewport-based sizing and inspect at 1366x768 as the baseline.

**[Panel readability regresses]** -> Keep props outside the panel's central bounds and verify screenshots.

**[Mobile becomes crowded]** -> Lower opacity or move props off the text area in mobile breakpoints.
