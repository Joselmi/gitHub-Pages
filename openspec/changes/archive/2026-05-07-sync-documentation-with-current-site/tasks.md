## 1. Normalize Main Spec Structure

- [x] 1.1 Add `## Purpose` sections to `custom-sprite`, `game-pages`, `loading-screen`, `page-theming`, `photo-overlay-integration`, `select-player-screen`, and `viewport-scaling`
- [x] 1.2 Replace invalid main-spec delta headers (`## ADDED Requirements`) with `## Requirements`
- [x] 1.3 Update `canvas-tile-renderer` Purpose from generated TBD text to a real description
- [x] 1.4 Run `openspec validate --specs --strict` and capture remaining structural failures

## 2. Sync Map Documentation

- [x] 2.1 Update `world-map` main spec to document the current canvas map, signs, doors, fullscreen, and camera-follow behavior
- [x] 2.2 Update `canvas-tile-renderer` main spec to document 40x30 world size, 1120x800 viewport, visible-tile rendering, building sprites, decor sprites, and current sprite palette
- [x] 2.3 Update `viewport-scaling` main spec to document 1120x800 / 7:5 scaling instead of 640x480 / 4:3
- [x] 2.4 Remove or supersede obsolete DOM-map requirements from active `visual-overhaul` world-map deltas and tasks

## 3. Sync Character And Entry Flow Documentation

- [x] 3.1 Update `custom-sprite` main spec to describe the current no-red-cap custom chibi palette and walking frames
- [x] 3.2 Update `select-player-screen` main spec to describe session-gated overlay behavior, keyboard activation, disabled loading state, and stat blocks
- [x] 3.3 Update `photo-overlay-integration` main spec to document the implemented `[1, 4, 8, 16, 24, 32]` pixelation sequence and `assets/photo.png` fallback
- [x] 3.4 Update `loading-screen` main spec to describe internal link interception and door-tile navigation

## 4. Sync Content Page Documentation

- [x] 4.1 Update `game-pages` main spec to describe CV-section content instead of game-trivia content
- [x] 4.2 Update `page-theming` main spec to describe room interiors, `.room-floor`, panels, and animated lighting
- [x] 4.3 Reconcile `visual-overhaul` so still-relevant game-page and page-theming deltas are either archived later or reflected in main specs without conflict

## 5. Validation And Final Review

- [x] 5.1 Run `openspec validate sync-documentation-with-current-site --strict`
- [x] 5.2 Run `openspec validate --specs --strict`
- [x] 5.3 Run `openspec list --json` and confirm only intended active changes remain
- [x] 5.4 Review `git status --short` and summarize documentation-only changes
