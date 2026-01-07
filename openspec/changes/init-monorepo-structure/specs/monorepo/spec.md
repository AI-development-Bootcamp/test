## ADDED Requirements

### Requirement: Root Package Configuration
The root package.json SHALL provide scripts to manage the monorepo workflow.

#### Scenario: Run full development environment
- **WHEN** user runs `npm run dev`
- **THEN** both server and client start concurrently

#### Scenario: Run server only
- **WHEN** user runs `npm run server`
- **THEN** only the Fastify server starts on port 3001

#### Scenario: Run client only
- **WHEN** user runs `npm run client`
- **THEN** only the Vite dev server starts on port 5173

#### Scenario: Install all dependencies
- **WHEN** user runs `npm run install:all`
- **THEN** dependencies are installed in root, client, and server directories

### Requirement: Git Ignore Configuration
The project SHALL have a .gitignore file that excludes build artifacts and dependencies.

#### Scenario: Ignore node_modules
- **WHEN** git status is run
- **THEN** node_modules directories are not tracked

#### Scenario: Ignore build output
- **WHEN** client is built
- **THEN** dist directory is not tracked

### Requirement: Workshop Documentation
The README.md SHALL provide complete workshop instructions for participants.

#### Scenario: Quick start guide
- **WHEN** participant reads README
- **THEN** they can set up and run the project with provided commands

#### Scenario: Task instructions
- **WHEN** participant needs to add a feature
- **THEN** README shows the three steps (route, API method, component)

#### Scenario: Available data reference
- **WHEN** participant needs to choose data to display
- **THEN** README lists all available mock data endpoints
