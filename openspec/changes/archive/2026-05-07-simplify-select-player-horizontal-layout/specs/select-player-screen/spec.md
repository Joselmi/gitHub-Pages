## MODIFIED Requirements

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

## ADDED Requirements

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
