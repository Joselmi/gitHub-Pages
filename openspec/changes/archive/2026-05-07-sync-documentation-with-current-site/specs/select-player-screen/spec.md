## MODIFIED Requirements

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
The screen SHALL display player stats alongside the photo, styled as a video game character sheet.

#### Scenario: Character stats are visible
- **WHEN** the Select Player screen renders
- **THEN** the player name, class/guild/level, and skill bars for SQL, Python, Math, Power BI, and English proficiency are visible

#### Scenario: Stats use a game-style visual format
- **WHEN** stats are rendered
- **THEN** each stat shows pixel-style filled blocks, not plain text only
