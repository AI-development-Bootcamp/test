## ADDED Requirements

### Requirement: Fastify Server Configuration
The server SHALL run Fastify with CORS enabled for the client origin.

#### Scenario: Server starts successfully
- **WHEN** `npm run dev` is executed in server directory
- **THEN** Fastify server starts on port 3001 with logging enabled

#### Scenario: CORS allows client requests
- **WHEN** client at localhost:5173 makes a request
- **THEN** server responds with appropriate CORS headers

### Requirement: Health Check Endpoint
The server SHALL provide a health check endpoint at /api/health.

#### Scenario: Health check returns status
- **WHEN** GET /api/health is called
- **THEN** response contains status "ok" and timestamp

### Requirement: Current User Endpoint
The server SHALL provide an endpoint to get the current user at /api/me.

#### Scenario: Get current user
- **WHEN** GET /api/me is called
- **THEN** response contains user object with id, name, role, avatar, email

### Requirement: Comprehensive Mock Data
The server SHALL export mock data for all dashboard features from mockData.js.

#### Scenario: Team data available
- **WHEN** team is imported from mockData.js
- **THEN** array of 8 team members with id, name, role, avatar, online status is available

#### Scenario: Tasks data available
- **WHEN** tasks is imported from mockData.js
- **THEN** array of 10 tasks with id, title, status, priority, assignee is available

#### Scenario: Notifications data available
- **WHEN** notifications is imported from mockData.js
- **THEN** array of 6 notifications with id, type, message, time, read status is available

#### Scenario: Activities data available
- **WHEN** activities is imported from mockData.js
- **THEN** array of 8 activities with id, user, action, target, time is available

#### Scenario: Sprint data available
- **WHEN** sprint is imported from mockData.js
- **THEN** object with name, dates, points, daysRemaining is available

#### Scenario: Calendar data available
- **WHEN** calendar is imported from mockData.js
- **THEN** array of 5 events with id, title, date, time is available

#### Scenario: Weather data available
- **WHEN** weather is imported from mockData.js
- **THEN** object with location, temperature, condition, humidity, icon is available

#### Scenario: Performance data available
- **WHEN** performance is imported from mockData.js
- **THEN** object with velocity array, labels, avgCycleTime, deployFrequency is available

### Requirement: Routes Conflict Zone
The routes file SHALL have a clearly marked section for participants to add new routes.

#### Scenario: Conflict zone comment exists
- **WHEN** routes/index.js is opened
- **THEN** a prominent comment block with "ADD YOUR ROUTE HERE" and examples is visible

#### Scenario: Available data documented
- **WHEN** participant reads the comment block
- **THEN** all available mock data exports are listed with descriptions
