## MODIFIED Requirements

### Requirement: Full-screen hero layout
Hero section SHALL occupy the full viewport height and center the name, profession, and one-line introduction both vertically and horizontally, while exposing a stable `home` section target for top navigation.

#### Scenario: Content centered on desktop
- **GIVEN** the user opens the homepage on a desktop viewport
- **WHEN** the hero section is displayed
- **THEN** the hero content is displayed centered within the full screen height

#### Scenario: Content remains readable on small screens
- **GIVEN** the user opens the homepage on a narrow mobile viewport
- **WHEN** the hero section is displayed
- **THEN** the hero content remains visible, centered, and does not overflow the viewport

#### Scenario: Hero can be targeted by navigation
- **GIVEN** the fixed navigation bar is available
- **WHEN** the user clicks 首页
- **THEN** the browser scrolls to the Hero Section identified as `home`
- **AND** the hero content remains visible below the fixed navigation bar
