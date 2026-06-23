## ADDED Requirements

### Requirement: HTML metadata
The site SHALL define basic HTML metadata for search discovery.

#### Scenario: Title is present
- **GIVEN** the homepage HTML is loaded
- **WHEN** a crawler or browser reads the document head
- **THEN** a meaningful `title` is present

#### Scenario: Description is present
- **GIVEN** the homepage HTML is loaded
- **WHEN** a crawler reads the document head
- **THEN** a meaningful `description` meta tag is present

### Requirement: Social identity metadata
The site SHALL provide basic social sharing metadata.

#### Scenario: Open Graph metadata is present
- **GIVEN** the homepage HTML is loaded
- **WHEN** a social platform reads the document head
- **THEN** Open Graph title, description, type, and URL metadata are present

#### Scenario: Twitter Card metadata is present
- **GIVEN** the homepage HTML is loaded
- **WHEN** a platform reads Twitter Card metadata
- **THEN** a basic Twitter Card type, title, and description are present

### Requirement: Semantic HTML structure
The homepage SHALL use semantic HTML for navigation and main content areas.

#### Scenario: Main content is semantic
- **GIVEN** the homepage is rendered
- **WHEN** the DOM structure is reviewed
- **THEN** the page has one primary `main` element
- **AND** major content areas use semantic `section` elements

#### Scenario: Navigation is semantic
- **GIVEN** the navigation bar is rendered
- **WHEN** assistive technology reviews navigation landmarks
- **THEN** the navigation links are contained in a semantic `nav` element with an accessible label

#### Scenario: Heading hierarchy remains valid
- **GIVEN** the homepage is rendered
- **WHEN** headings are reviewed
- **THEN** the page has one primary `h1`
- **AND** subsequent sections use lower-level headings consistently

### Requirement: Robots crawler policy
The site SHALL provide a `robots.txt` file that allows Google indexing.

#### Scenario: Googlebot is allowed
- **GIVEN** a crawler requests `/robots.txt`
- **WHEN** the robots policy is returned
- **THEN** Googlebot is allowed to crawl the site

#### Scenario: General crawlers are allowed
- **GIVEN** a generic crawler requests `/robots.txt`
- **WHEN** the robots policy is returned
- **THEN** general crawlers are allowed to crawl the site
