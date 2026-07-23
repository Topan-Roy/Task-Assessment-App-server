import mongoose from 'mongoose';
import { env } from './env';

/**
 * MongoDB connection via Mongoose.
 *
 * - Connects once and reuses the single connection pool throughout the app.
 * - Logs connection events so issues are visible immediately.
 * - Call connectDB() in server.ts BEFORE app.listen().
 */

// ── Connection event listeners ────────────────────────────────────────────

mongoose.connection.on('connected', () => {
  console.log('✅  MongoDB connected');
});

mongoose.connection.on('error', (err: Error) => {
  console.error('❌  MongoDB connection error:', err.message);
});

mongoose.connection.on('disconnected', () => {
  console.warn('⚠️   MongoDB disconnected');
});

// ── Connect function ──────────────────────────────────────────────────────

export const connectDB = async (): Promise<void> => {
  await mongoose.connect(env.MONGODB_URI, {
    // Mongoose 6+ uses these defaults; kept explicit for clarity
    serverSelectionTimeoutMS: 5000, // fail fast if DB unreachable
    socketTimeoutMS: 45000,
  });
};

// ── Graceful disconnect (used in server shutdown) ─────────────────────────

export const disconnectDB = async (): Promise<void> => {
  await mongoose.connection.close();
  console.log('✅  MongoDB connection closed');
};
