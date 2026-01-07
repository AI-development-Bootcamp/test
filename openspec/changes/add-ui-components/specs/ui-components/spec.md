## ADDED Requirements

### Requirement: Header Component
The Header component SHALL display the application title and navigation structure.

#### Scenario: Header renders title
- **WHEN** Header component mounts
- **THEN** "Team Dashboard" title is displayed with emoji

#### Scenario: Header has layout structure
- **WHEN** Header component mounts
- **THEN** header-left and header-right containers exist for content

### Requirement: Card Component
The Card component SHALL be a reusable container for dashboard content.

#### Scenario: Card renders with title
- **WHEN** Card receives title prop
- **THEN** title is displayed in card-title element

#### Scenario: Card renders children
- **WHEN** Card receives children
- **THEN** children are rendered in card-content element

#### Scenario: Card accepts custom className
- **WHEN** Card receives className prop
- **THEN** className is added to card element (for stat-card, feature-card variants)

### Requirement: Dashboard Welcome Section
The Dashboard SHALL display a personalized welcome message using current user data.

#### Scenario: Loading state
- **WHEN** user data is loading
- **THEN** "Loading..." is displayed

#### Scenario: User greeting
- **WHEN** user data is loaded
- **THEN** "Welcome, [user name]!" is displayed with wave emoji

### Requirement: Dashboard Stats Row
The Dashboard SHALL have a stats-row section for small stat cards.

#### Scenario: Stats row exists
- **WHEN** Dashboard mounts
- **THEN** stats-row container is rendered

#### Scenario: Stats conflict zone marked
- **WHEN** Dashboard.jsx is opened
- **THEN** "ADD YOUR STAT CARD HERE" comment block with instructions is visible

### Requirement: Dashboard Main Grid
The Dashboard SHALL have a main-grid section for larger feature cards.

#### Scenario: Main grid exists
- **WHEN** Dashboard mounts
- **THEN** main-grid container is rendered with responsive grid layout

#### Scenario: Main grid conflict zone marked
- **WHEN** Dashboard.jsx is opened
- **THEN** "ADD YOUR FEATURE CARD HERE" comment block with instructions is visible

### Requirement: Dashboard Footer
The Dashboard SHALL display a footer with last updated timestamp.

#### Scenario: Footer shows time
- **WHEN** Dashboard mounts
- **THEN** footer displays "Last updated: [time]" in Hebrew locale
