## Purpose

Define the CV content model for each themed page and the shared navigation expected across the portfolio.

## Requirements

### Requirement: Each game page has themed content relevant to that game
Each game page SHALL present a section of the user's CV framed by that game's aesthetic vocabulary. Video game trivia is replaced with real professional and educational content, while the game connection remains through visual theme, labels, and section titles.

#### Scenario: Rocket League page loads
- **WHEN** the user navigates to `rocket-league.html`
- **THEN** the page displays technical skills framed as "PLAYER LOADOUT" with skill bars inside a metallic workshop panel

#### Scenario: Halo page loads
- **WHEN** the user navigates to `halo.html`
- **THEN** the page displays work experience and projects framed as "MISSION LOG" entries inside a UNSC display panel

#### Scenario: Rainbow Six Siege page loads
- **WHEN** the user navigates to `rainbow-six.html`
- **THEN** the page displays education and training framed as "OPERATOR DOSSIER" inside a tactical briefing panel

#### Scenario: Call of duty zombies page loads
- **WHEN** the user navigates to `cod.html`
- **THEN** the page displays achievements, extracurriculars, and notable work framed as "EASTER EGGS FOUND" inside a stone panel

### Requirement: CV page presents user data as a Player Profile / Character Sheet
The CV page (`cv.html`) SHALL display a comprehensive overview of the user's profile as the entry point Character Sheet that links conceptually to detailed sections spread across the four game pages.

#### Scenario: CV page loads after selection
- **WHEN** the loading screen completes and `cv.html` is the destination
- **THEN** the page renders a character sheet layout with sprite avatar, name, class, guild, level, skill bars, languages, summary, and achievements inside a parchment/library panel

#### Scenario: CV page references the other pages as stat areas
- **WHEN** the CV character sheet renders
- **THEN** a "NAVIGATE YOUR STATS" section links to Skills, Experience, Education, and Achievements pages

### Requirement: All game pages include the shared navigation bar
Every game page and the CV page SHALL include the shared navigation defined by the page-theming capability.

#### Scenario: Navigation is accessible on any content page
- **WHEN** the user is on any page other than `index.html`
- **THEN** the navigation bar is visible and links to MAP, PLAYER PROFILE, SKILLS, EXPERIENCE, EDUCATION, and ACHIEVEMENTS
