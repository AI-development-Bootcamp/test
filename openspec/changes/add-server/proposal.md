# Change: Add Fastify Server with Mock Data

## Why
Create the backend server with Fastify, comprehensive mock data for the dashboard, and a routes file with clear "add here" markers for workshop participants.

## What Changes
- Create `server/package.json` with Fastify dependencies
- Create `server/src/server.js` with Fastify setup and CORS
- Create `server/src/data/mockData.js` with all dashboard data (READ ONLY for participants)
- Create `server/src/routes/index.js` with example route and conflict zone marker (CONFLICT ZONE #1)

## Impact
- Affected specs: server (new capability)
- Affected code: `server/` directory
