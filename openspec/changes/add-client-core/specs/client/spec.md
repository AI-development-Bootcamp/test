## ADDED Requirements

### Requirement: Vite Development Server
The client SHALL use Vite as the development server and build tool.

#### Scenario: Dev server starts
- **WHEN** `npm run dev` is executed in client directory
- **THEN** Vite dev server starts on port 5173

#### Scenario: Production build
- **WHEN** `npm run build` is executed
- **THEN** optimized production bundle is created in dist/

### Requirement: React Application Entry
The client SHALL have an HTML entry point that loads the React application.

#### Scenario: HTML loads React
- **WHEN** browser navigates to localhost:5173
- **THEN** index.html loads and mounts React app to #root element

### Requirement: App Component Layout
The App component SHALL provide the main application structure with Header and Dashboard.

#### Scenario: App renders layout
- **WHEN** App component mounts
- **THEN** Header component is rendered at top
- **THEN** Dashboard component is rendered in main area

#### Scenario: CSS is loaded
- **WHEN** App component mounts
- **THEN** App.css styles are applied
