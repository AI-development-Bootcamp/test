import Fastify from 'fastify';
import cors from '@fastify/cors';
import routes from './routes/index.js';

const fastify = Fastify({ logger: true });

// Enable CORS for client
await fastify.register(cors, {
  origin: 'http://localhost:5173'
});

// Register all routes
await fastify.register(routes, { prefix: '/api' });

// Start server
const start = async () => {
  try {
    await fastify.listen({ port: 3001 });
    console.log('🚀 Server running on http://localhost:3001');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
