## Requirements

### Requirement: Fixed top navigation bar
Navigation bar SHALL remain fixed at the top of the page and provide stable access to primary page sections.

#### Scenario: Navigation remains visible while scrolling
- **GIVEN** the user is viewing the homepage
- **WHEN** the user scrolls down the page
- **THEN** the navigation bar remains visible at the top of the viewport

#### Scenario: Navigation does not overflow on small screens
- **GIVEN** the user opens the homepage on a narrow mobile viewport
- **WHEN** the navigation bar is rendered
- **THEN** the logo/name and navigation links remain visible without horizontal page overflow

### Requirement: Logo/name and primary links
Navigation bar SHALL display a personal logo or name on the left and the links “首页”, “项目”, and “联系我” on the right.

#### Scenario: Primary navigation content is visible
- **GIVEN** the homepage is loaded
- **WHEN** the navigation bar is displayed
- **THEN** the left side shows a personal logo or name
- **AND** the right side shows “首页”, “项目”, and “联系我” links

#### Scenario: No out-of-scope navigation features are shown
- **GIVEN** the navigation bar is displayed
- **WHEN** the user reviews the navigation options
- **THEN** search, multi-level dropdown menus, login, and registration controls are not present

### Requirement: Smooth section navigation
Navigation links SHALL smoothly scroll to their corresponding page sections, with the “项目” link targeting the real Project Section.

#### Scenario: Navigate to home section
- **GIVEN** the user is on the homepage
- **WHEN** the user clicks “首页”
- **THEN** the page smoothly scrolls to the `home` section

#### Scenario: Navigate to projects section
- **GIVEN** the user is on the homepage
- **WHEN** the user clicks “项目”
- **THEN** the page smoothly scrolls to the Project Section identified as `projects`

#### Scenario: Navigate to contact section
- **GIVEN** the user is on the homepage
- **WHEN** the user clicks “联系我”
- **THEN** the page smoothly scrolls to the `contact` section

#### Scenario: Fixed navigation does not hide section headings
- **GIVEN** the navigation bar is fixed at the top
- **WHEN** the user navigates to any section using a navigation link
- **THEN** the target section content remains visible and is not hidden behind the navigation bar

### Requirement: Blurred navigation background
Navigation bar SHALL use a blurred translucent background that remains readable in light and dark modes.

#### Scenario: Blur effect supports readability
- **GIVEN** the navigation bar overlays page content
- **WHEN** the user scrolls or switches sections
- **THEN** the navigation background provides blur and contrast so links remain readable

#### Scenario: Blur fallback remains readable
- **GIVEN** a browser does not fully support backdrop blur
- **WHEN** the navigation bar is rendered
- **THEN** its translucent background and text colors still provide sufficient contrast
