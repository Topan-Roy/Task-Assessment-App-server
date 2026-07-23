import { createApp } from './app';
import { env } from './config/env';
import { connectDB, disconnectDB } from './config/database';

/**
 * Entry point.
 *
 * Responsibilities:
 *   1. Connect to MongoDB first — fail fast if DB is unreachable
 *   2. Create the Express application
 *   3. Start listening on the configured port
 *   4. Handle graceful shutdown and safety nets
 */
const startServer = async (): Promise<void> => {
  // ── 1. Database connection ────────────────────────────────────────────────
  await connectDB();

  // ── 2. Express app ────────────────────────────────────────────────────────
  const app = createApp();

  // ── 3. Start HTTP server ──────────────────────────────────────────────────
  const server = app.listen(env.PORT, () => {
    console.log(`
  ┌──────────────────────────────────────────────┐
  │   🚀  Task Manager Backend                   │
  │   Environment : ${env.NODE_ENV.padEnd(27)}│
  │   Port        : ${String(env.PORT).padEnd(27)}│
  │   API Prefix  : /api/v1                       │
  └──────────────────────────────────────────────┘
    `);
  });

  // ── 4. Graceful shutdown ──────────────────────────────────────────────────
  const shutdown = async (signal: string): Promise<void> => {
    console.log(`\n⚠️  ${signal} received. Shutting down gracefully…`);
    server.close(async () => {
      await disconnectDB();
      console.log('✅  HTTP server closed.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => { void shutdown('SIGTERM'); });
  process.on('SIGINT',  () => { void shutdown('SIGINT'); });

  // ── 5. Safety nets ────────────────────────────────────────────────────────
  process.on('unhandledRejection', (reason: unknown) => {
    console.error('💥 Unhandled Rejection:', reason);
    server.close(() => process.exit(1));
  });

  process.on('uncaughtException', (err: Error) => {
    console.error('💥 Uncaught Exception:', err);
    process.exit(1);
  });
};

// Boot
startServer().catch((err: Error) => {
  console.error('💥 Failed to start server:', err.message);
  process.exit(1);
});
