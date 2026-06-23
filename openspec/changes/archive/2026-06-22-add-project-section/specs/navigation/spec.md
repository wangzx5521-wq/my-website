## MODIFIED Requirements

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
