## ADDED Requirements

### Requirement: Full-screen hero layout
Hero section SHALL occupy the full viewport height and center the name, profession, and one-line introduction both vertically and horizontally.

#### Scenario: Content centered on desktop
- **WHEN** a user opens the homepage on a desktop viewport
- **THEN** the hero content is displayed centered within the full screen height

#### Scenario: Content remains readable on small screens
- **WHEN** a user opens the homepage on a narrow mobile viewport
- **THEN** the hero content remains visible, centered, and does not overflow the viewport

### Requirement: CSS gradient and Canvas particle background
Hero section SHALL render a CSS gradient background and overlay a Canvas particle layer as a visual backdrop.

#### Scenario: Background layers render together
- **WHEN** the hero section loads
- **THEN** the gradient background and Canvas particle overlay are both present

#### Scenario: Background remains usable without particle enhancement
- **WHEN** the Canvas layer cannot render due to browser limitations
- **THEN** the gradient background alone still provides a complete and usable visual foundation

### Requirement: Theme toggle support
Hero section SHALL support switching between light mode and dark mode.

#### Scenario: Switch to dark mode
- **WHEN** the user enables dark mode
- **THEN** the hero updates its colors to the dark theme variant

#### Scenario: Switch back to light mode
- **WHEN** the user disables dark mode
- **THEN** the hero updates its colors to the light theme variant

#### Scenario: Respect system preference on first load
- **WHEN** the page is opened for the first time and no manual preference is stored
- **THEN** the hero SHALL use the system color scheme as the initial theme
