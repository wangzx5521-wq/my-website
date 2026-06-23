## MODIFIED Requirements

### Requirement: Theme toggle support
Hero section SHALL support switching between light mode and dark mode while ensuring its primary CTA links to the Project Section.

#### Scenario: Switch to dark mode
- **WHEN** the user enables dark mode
- **THEN** the hero updates its colors to the dark theme variant

#### Scenario: Switch back to light mode
- **WHEN** the user disables dark mode
- **THEN** the hero updates its colors to the light theme variant

#### Scenario: Respect system preference on first load
- **WHEN** the page is opened for the first time and no manual preference is stored
- **THEN** the hero SHALL use the system color scheme as the initial theme

#### Scenario: CTA navigates to projects
- **GIVEN** the Hero Section is displayed
- **WHEN** the user activates the Hero CTA
- **THEN** the page smoothly scrolls to the `projects` section
