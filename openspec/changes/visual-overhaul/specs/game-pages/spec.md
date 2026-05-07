## MODIFIED Requirements

### Requirement: Each game page has themed content relevant to that game
Each game page SHALL present a section of the user's CV framed by that game's aesthetic vocabulary. Video game trivia (why I play, memorable moments, game stats) is replaced with real professional/educational content. The game connection is preserved through visual theme, section titles, and framing language — not through game content.

#### Scenario: Rocket League page loads
- **WHEN** the user navigates to `rocket-league.html`
- **THEN** the page displays the user's technical skills section framed as "PLAYER LOADOUT": skill bars for SQL, Python, Power BI, Excel, and other tools, labeled with gaming vocabulary (e.g., "EQUIPPED", "PROFICIENCY LEVEL"), inside a workshop interior with metallic panel styling

#### Scenario: Halo page loads
- **WHEN** the user navigates to `halo.html`
- **THEN** the page displays the user's work experience and projects framed as "MISSION LOG": each role or project shown as a completed mission entry with employer/client, date range, and key outcomes, inside a UNSC bunker interior with a holographic display panel

#### Scenario: Rainbow Six Siege page loads
- **WHEN** the user navigates to `rainbow-six.html`
- **THEN** the page displays the user's education and certifications framed as "OPERATOR DOSSIER": degree program, institution (ITAM), graduation timeline, relevant coursework or certifications, inside a tactical ops room with an orange briefing board panel

#### Scenario: Call of duty zombies page loads
- **WHEN** the user navigates to `cod.html`
- **THEN** the page displays the user's achievements, extracurriculars, and notable projects framed as "EASTER EGGS FOUND": each achievement shown as an "unlocked Easter egg" entry with name and brief description, inside stone catacombs with a stone tablet panel

---

### Requirement: CV page presents user data as a Player Profile / Character Sheet
The CV page (`cv.html`) SHALL display a comprehensive overview of the user's profile — serving as the entry point Character Sheet that links conceptually to the detailed sections spread across the four game pages.

#### Scenario: CV page loads after selection
- **WHEN** the loading screen completes and `cv.html` is the destination
- **THEN** the page renders a character sheet layout with: pixel sprite avatar, name (Jose Luis Santiago), class (Actuario & Ciencia de Datos), guild (ITAM · CDMX), level (8° semestre), full skill bars, languages, and a brief summary — inside a library interior with a parchment scroll panel

#### Scenario: CV page references the other pages as stat areas
- **WHEN** the CV character sheet renders
- **THEN** a section of the page indicates which game pages contain detailed CV sections (e.g., "See SKILLS → Rocket League · EXPERIENCE → Halo · EDUCATION → Rainbow Six · ACHIEVEMENTS → COD")
