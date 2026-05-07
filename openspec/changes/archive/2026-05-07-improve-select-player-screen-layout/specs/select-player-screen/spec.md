## MODIFIED Requirements

### Requirement: Select Player screen shows character stats from CV data
The screen SHALL display a full player identity and CV-derived stats alongside the photo, styled as a video game character sheet that uses the available panel space intentionally.

#### Scenario: Character identity is visible
- **WHEN** the Select Player screen renders
- **THEN** the full name "JOSE LUIS SANTIAGO HEREDIA" is visible without clipping or truncation

#### Scenario: Core metadata is visible
- **WHEN** the Select Player screen renders
- **THEN** class, guild/location, and level/semester metadata are visible near the full name

#### Scenario: Character stats are visible
- **WHEN** the Select Player screen renders
- **THEN** skill bars for SQL, Python, Math/Stats, Power BI, Excel, R, and English proficiency are visible

#### Scenario: Stats use a game-style visual format
- **WHEN** stats are rendered
- **THEN** each stat shows pixel-style filled blocks, not plain text only

## ADDED Requirements

### Requirement: Select Player panel uses available space efficiently
The Select Player panel SHALL arrange photo/sprite, identity, stats, and action controls so the panel feels intentionally filled on desktop while remaining responsive on small screens.

#### Scenario: Desktop panel layout
- **WHEN** the viewport has enough width for a desktop overlay
- **THEN** the photo/sprite area, full-name identity area, stats area, and PRESS START button are visually balanced with no large unused empty region inside the panel

#### Scenario: Small viewport layout
- **WHEN** the viewport is narrow or short
- **THEN** the panel remains readable by stacking or compressing sections without clipping the full name, stats, or PRESS START button
