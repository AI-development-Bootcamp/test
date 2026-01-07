## 1. Server Package Configuration

- [ ] 1.1 Create `server/package.json` with name, version, type: module
- [ ] 1.2 Add fastify ^4.24.0 dependency
- [ ] 1.3 Add @fastify/cors ^8.4.0 dependency
- [ ] 1.4 Add dev script using node --watch
- [ ] 1.5 Add start script for production

## 2. Fastify Server Setup

- [ ] 2.1 Create `server/src/server.js`
- [ ] 2.2 Import and configure Fastify with logger
- [ ] 2.3 Register CORS plugin for localhost:5173
- [ ] 2.4 Register routes with /api prefix
- [ ] 2.5 Add server start on port 3001

## 3. Mock Data

- [ ] 3.1 Create `server/src/data/mockData.js`
- [ ] 3.2 Add currentUser object (Oz Cohen)
- [ ] 3.3 Add team array (8 members with online status)
- [ ] 3.4 Add tasks array (10 tasks with status/priority)
- [ ] 3.5 Add notifications array (6 items)
- [ ] 3.6 Add activities array (8 recent activities)
- [ ] 3.7 Add sprint object (progress data)
- [ ] 3.8 Add calendar array (5 events)
- [ ] 3.9 Add weather object
- [ ] 3.10 Add performance object (metrics)

## 4. Routes (Conflict Zone #1)

- [ ] 4.1 Create `server/src/routes/index.js`
- [ ] 4.2 Add health check endpoint /health
- [ ] 4.3 Add example endpoint /me returning currentUser
- [ ] 4.4 Add clear "ADD YOUR ROUTE HERE" comment block with instructions
