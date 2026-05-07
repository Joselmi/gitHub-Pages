## Purpose

Define the first-session player selection overlay, photo display, keyboard activation, transition behavior, and CV stat presentation before the world map is shown.
## Requirements
### Requirement: Select Player screen is the global entry point to the site
When the user first visits the site (`index.html`) in a browser session, a "Select Your Player" screen SHALL appear before the world map is shown.

#### Scenario: First visit to the site
- **WHEN** the user opens `index.html` for the first time in their session
- **THEN** the Select Player screen covers the full viewport before the world map is visible

#### Scenario: Returning to home after navigating
- **WHEN** the user navigates back to `index.html` from another page in the same session
- **THEN** the Select Player screen is skipped and the world map is shown directly using `sessionStorage`

### Requirement: Select Player screen displays the user's real photo
The Select Player screen SHALL display the user's actual photo in the character selection slot when `assets/photo.png` is available.

#### Scenario: Photo asset is present
- **WHEN** `assets/photo.png` exists
- **THEN** the real photo is drawn into the character slot canvas on the Select Player screen

#### Scenario: Photo asset is missing
- **WHEN** `assets/photo.png` does not exist
- **THEN** a placeholder silhouette is shown in the character slot and the screen functions normally

### Requirement: Selecting the player triggers a photo-to-pixel-art transition
When the user selects the player, the real photo SHALL progressively pixelate via Canvas and then transition to the pixel sprite PNG.

#### Scenario: User activates SELECT
- **WHEN** the user clicks the SELECT button or presses Enter/Space on the Select Player screen
- **THEN** a Canvas pixelation animation begins and the select button is disabled while loading

#### Scenario: Pixelation reaches maximum
- **WHEN** the pixelation animation completes
- **THEN** the canvas fades out, `assets/sprite.png` fades in briefly, and the overlay dismisses

### Requirement: Select Player screen shows character stats from CV data
The screen SHALL display the user's full name and CV-derived stats alongside the photo, styled as a horizontal video game character sheet on desktop.

#### Scenario: Character identity is visible
- **WHEN** the Select Player screen renders
- **THEN** the full name "JOSE LUIS SANTIAGO HEREDIA" is visible without clipping or truncation

#### Scenario: Core metadata is visible
- **WHEN** the Select Player screen renders
- **THEN** class, guild/location, and level/semester metadata are visible near the full name in a compact format

#### Scenario: Character stats are visible
- **WHEN** the Select Player screen renders
- **THEN** skill bars for the displayed CV skills are visible and use the available horizontal space in the info column

#### Scenario: Stats use a game-style visual format
- **WHEN** stats are rendered
- **THEN** each stat shows pixel-style filled blocks, not plain text only

### Requirement: Select Player panel uses available space efficiently
The Select Player panel SHALL arrange photo/sprite, identity, stats, and action controls so the panel feels intentionally filled on desktop while remaining responsive on small screens.

#### Scenario: Desktop panel layout
- **WHEN** the viewport has enough width for a desktop overlay
- **THEN** the photo/sprite area, full-name identity area, stats area, and PRESS START button are visually balanced with no large unused empty region inside the panel

#### Scenario: Small viewport layout
- **WHEN** the viewport is narrow or short
- **THEN** the panel remains readable by stacking or compressing sections without clipping the full name, stats, or PRESS START button

### Requirement: Select Player panel keeps horizontal presentation-card impact
The Select Player panel SHALL remain primarily horizontal on desktop and SHALL NOT show an internal scrollbar in the normal desktop layout.

#### Scenario: Desktop horizontal card
- **WHEN** the viewport has desktop dimensions
- **THEN** the photo/sprite appears on the left, identity and stat bars appear on the right, and the card reads as one horizontal presentation panel

#### Scenario: No internal scroll on desktop
- **WHEN** the Select Player card renders on desktop
- **THEN** the panel does not display an internal scrollbar

#### Scenario: Narrow viewport fallback
- **WHEN** the viewport is too narrow for the horizontal layout
- **THEN** the panel may stack sections responsively while keeping the name, stat bars, and PRESS START button visible

