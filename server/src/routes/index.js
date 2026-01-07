import { currentUser } from '../data/mockData.js';

export default async function routes(fastify, options) {

  // Health check
  fastify.get('/health', async (request, reply) => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  // Get current user - EXAMPLE ROUTE
  fastify.get('/me', async (request, reply) => {
    return currentUser;
  });

  // ═══════════════════════════════════════════════════════════════════
  //
  //   🚀 ADD YOUR ROUTE HERE
  //
  //   Available data (import from '../data/mockData.js'):
  //   - team          → Array of team members
  //   - tasks         → Array of tasks
  //   - notifications → Array of notifications
  //   - activities    → Array of recent activities
  //   - sprint        → Sprint progress object
  //   - calendar      → Array of calendar events
  //   - weather       → Weather object
  //   - performance   → Performance metrics object
  //
  //   Example:
  //   fastify.get('/tasks', async (request, reply) => {
  //     return tasks;
  //   });
  //
  // ═══════════════════════════════════════════════════════════════════

}
