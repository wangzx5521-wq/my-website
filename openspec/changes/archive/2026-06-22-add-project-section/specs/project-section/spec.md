## ADDED Requirements

### Requirement: Project section placement
Project Section SHALL appear below the Hero Section and expose the `projects` section target.

#### Scenario: Project section follows hero
- **GIVEN** the homepage is loaded
- **WHEN** the user scrolls past the Hero Section
- **THEN** the Project Section appears directly below the Hero Section

#### Scenario: Project section can be targeted
- **GIVEN** navigation or CTA links point to `projects`
- **WHEN** the user activates one of those links
- **THEN** the page smoothly scrolls to the Project Section identified as `projects`

### Requirement: Project card grid
Project Section SHALL display at least 4 project cards in a responsive card layout.

#### Scenario: Minimum project count is visible
- **GIVEN** the Project Section is displayed
- **WHEN** the user reviews the project list
- **THEN** at least 4 project cards are shown

#### Scenario: Project cards remain readable on small screens
- **GIVEN** the user opens the homepage on a narrow mobile viewport
- **WHEN** the Project Section is displayed
- **THEN** project cards stack or reflow without horizontal overflow

### Requirement: Project card content
Each project card SHALL include a project screenshot, project name, project insight, and GitHub link.

#### Scenario: Card content is complete
- **GIVEN** a project card is displayed
- **WHEN** the user reviews the card
- **THEN** the card includes a screenshot
- **AND** the card includes the project name
- **AND** the card includes a project insight
- **AND** the card includes a GitHub link

#### Scenario: Project screenshots are lazy loaded
- **GIVEN** a project card includes a screenshot
- **WHEN** the card image is rendered
- **THEN** the image uses lazy loading

### Requirement: Project card hover micro-effect
Project cards SHALL provide a lightweight visual micro-effect on mouse hover.

#### Scenario: Hover feedback appears
- **GIVEN** the user uses a pointer device
- **WHEN** the user hovers over a project card
- **THEN** the card provides a subtle visual feedback effect

#### Scenario: Card remains usable without hover
- **GIVEN** the user is on a touch device or does not hover
- **WHEN** the Project Section is displayed
- **THEN** all project information and GitHub links remain visible and usable
