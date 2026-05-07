## ADDED Requirements

### Requirement: Each game page has themed content relevant to that game
Each game page SHALL contain at minimum a title, a brief description of why the user likes that game, and the game-themed CSS background. Content is secondary to visual presentation.

#### Scenario: Rocket League page loads
- **WHEN** the user navigates to `rocket-league.html`
- **THEN** the page displays with a neon arena background, the Rocket League theme applied, and a section about the user's experience with the game

#### Scenario: Halo page loads
- **WHEN** the user navigates to `halo.html`
- **THEN** the page displays with a space/ring background, UNSC green theme, and content about Halo

#### Scenario: Rainbow Six Siege page loads
- **WHEN** the user navigates to `rainbow-six.html`
- **THEN** the page displays with a tactical blueprint background, orange UI theme, and content about R6

#### Scenario: Call of duty zombies page loads
- **WHEN** the user navigates to `cod.html`
- **THEN** the page displays with a gothic arena background inspired by the IX zombies map, dark red/orange theme, and content about COD Zombies

---

### Requirement: CV page presents user data as a Player Profile / Character Sheet
The CV page (`cv.html`) SHALL display the user's CV information in the format of a video game character profile after the Select Player intro resolves.

#### Scenario: CV page loads after selection
- **WHEN** the loading screen completes and `cv.html` is the destination
- **THEN** the page renders a character sheet layout with: pixel sprite avatar, name, class, guild (ITAM), level (semester), skill bars, achievements list, and languages

#### Scenario: Achievements are styled as unlocked trophies
- **WHEN** the CV page renders the awards/certifications section
- **THEN** each achievement is displayed with a trophy or badge icon and title, not as a plain list

---

### Requirement: All game pages include the shared navigation bar
Every game page and the CV page SHALL include the shared navigation defined by the page-theming capability.

#### Scenario: Navigation is accessible on any content page
- **WHEN** the user is on any page other than `index.html`
- **THEN** the navigation bar is visible and all links are functional