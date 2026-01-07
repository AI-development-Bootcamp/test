## 1. Server Package Configuration

- [x] 1.1 Create `server/package.json` with name, version, type: module
- [x] 1.2 Add fastify ^4.24.0 dependency
- [x] 1.3 Add @fastify/cors ^8.4.0 dependency
- [x] 1.4 Add dev script using node --watch
- [x] 1.5 Add start script for production

## 2. Fastify Server Setup

- [x] 2.1 Create `server/src/server.js`
- [x] 2.2 Import and configure Fastify with logger
- [x] 2.3 Register CORS plugin for localhost:5173
- [x] 2.4 Register routes with /api prefix
- [x] 2.5 Add server start on port 3001

## 3. Mock Data

- [x] 3.1 Create `server/src/data/mockData.js`
- [x] 3.2 Add currentUser object (Oz Cohen)
- [x] 3.3 Add team array (8 members with online status)
- [x] 3.4 Add tasks array (10 tasks with status/priority)
- [x] 3.5 Add notifications array (6 items)
- [x] 3.6 Add activities array (8 recent activities)
- [x] 3.7 Add sprint object (progress data)
- [x] 3.8 Add calendar array (5 events)
- [x] 3.9 Add weather object
- [x] 3.10 Add performance object (metrics)

## 4. Routes (Conflict Zone #1)

- [x] 4.1 Create `server/src/routes/index.js`
- [x] 4.2 Add health check endpoint /health
- [x] 4.3 Add example endpoint /me returning currentUser
- [x] 4.4 Add clear "ADD YOUR ROUTE HERE" comment block with instructions
