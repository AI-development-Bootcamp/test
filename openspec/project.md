# Project Context

## Purpose
A Git workshop exercise monorepo. Participants build features END-TO-END across server routes, client API methods, and Dashboard components - intentionally creating merge conflicts in 3 different files for learning purposes.

## Tech Stack
- **Client**: React 18 with Vite
- **Server**: Node.js with Fastify
- **Styling**: Plain CSS (separate file)
- **Package Manager**: npm
- **Monorepo**: Simple structure with root package.json for scripts

## Project Conventions

### Code Style
- ES Modules (`type: "module"` in package.json)
- Functional React components with hooks
- JSX extension for React components
- kebab-case for file names in config, PascalCase for components
- No TypeScript - plain JavaScript for simplicity

### Architecture Patterns
- Monorepo with `client/` and `server/` directories
- Server: Fastify with route registration, mock data in separate file
- Client: React with custom hooks for API calls, reusable Card component
- Three "conflict zones" where participants add code:
  1. `server/src/routes/index.js` - Server routes
  2. `client/src/services/api.js` - API methods
  3. `client/src/components/Dashboard.jsx` - UI components

### Testing Strategy
No tests required - this is a workshop exercise focused on Git conflicts

### Git Workflow
- Feature branches: `feature/[feature-name]`
- Intentional merge conflicts for learning
- Participants work on same files simultaneously

## Domain Context
This is a team dashboard displaying:
- Current user info
- Team members and online status
- Tasks with status and priority
- Notifications
- Recent activities
- Sprint progress
- Calendar events
- Weather widget
- Performance metrics

## Important Constraints
- **Mock data only** - no real database or authentication
- **Read-only mock data** - `mockData.js` should not be modified by participants
- **Conflict zones must be small** - all participants add code in marked areas
- **Simple setup** - `npm run install:all && npm run dev` should work

## External Dependencies

### Server
- `fastify` ^4.24.0 - Web framework
- `@fastify/cors` ^8.4.0 - CORS support

### Client
- `react` ^18.2.0
- `react-dom` ^18.2.0
- `vite` ^5.0.0
- `@vitejs/plugin-react` ^4.2.0

### Root
- `concurrently` ^8.2.0 - Run client and server together
