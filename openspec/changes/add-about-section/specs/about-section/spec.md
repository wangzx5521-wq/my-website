## ADDED Requirements

### Requirement: About section layout
About Section SHALL display a personal photo on the left and a personal introduction on the right on desktop layouts.

#### Scenario: Desktop layout displays photo and introduction side by side
- **GIVEN** the homepage is opened on a desktop viewport
- **WHEN** the About Section is displayed
- **THEN** the personal photo appears on the left
- **AND** the personal introduction appears on the right

#### Scenario: Mobile layout remains readable
- **GIVEN** the homepage is opened on a narrow mobile viewport
- **WHEN** the About Section is displayed
- **THEN** the photo and introduction stack vertically without horizontal overflow

### Requirement: Personal photo
About Section SHALL display one personal photo using lazy loading.

#### Scenario: Photo is visible
- **GIVEN** the About Section is displayed
- **WHEN** the user reviews the left side of the section
- **THEN** one personal photo is visible

#### Scenario: Photo uses lazy loading
- **GIVEN** the personal photo is rendered
- **WHEN** the browser loads the page
- **THEN** the photo image uses lazy loading

### Requirement: Three-paragraph introduction
About Section SHALL display exactly 3 paragraphs of personal introduction text.

#### Scenario: Introduction contains three paragraphs
- **GIVEN** the About Section is displayed
- **WHEN** the user reviews the introduction content
- **THEN** exactly 3 personal introduction paragraphs are shown

#### Scenario: Introduction remains readable in light and dark modes
- **GIVEN** the user switches between light and dark modes
- **WHEN** the About Section is displayed
- **THEN** all introduction text remains readable

### Requirement: Brand tag
About Section SHALL display the brand tag “赋范空间” below the main photo-and-introduction content.

#### Scenario: Brand tag is displayed below content
- **GIVEN** the About Section is displayed
- **WHEN** the user scrolls to the lower part of the section
- **THEN** the brand tag “赋范空间” is shown below the main content

#### Scenario: No contact form is shown
- **GIVEN** the About Section is displayed
- **WHEN** the user reviews the section
- **THEN** no contact form fields or submit button are present
