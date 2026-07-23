import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import 'express-async-errors'; // patches Express to forward async errors to next()

import { env } from './config/env';
import { generalLimiter } from './middleware/rateLimiter';
import { globalErrorHandler, notFoundHandler } from './middleware/errorHandler';
import rootRouter from './routes';
import { API_PREFIX } from './constants';

/**
 * createApp builds and returns the configured Express application.
 * Separating this from server.ts makes the app independently testable.
 */
export const createApp = (): Application => {
  const app = express();

  // ── Security ─────────────────────────────────────────────────────────────
  /**
   * helmet sets a collection of protective HTTP headers:
   *   - Content-Security-Policy
   *   - X-DNS-Prefetch-Control
   *   - X-Frame-Options
   *   - X-XSS-Protection
   *   … and more. See https://helmetjs.github.io/
   */
  app.use(helmet());

  // ── CORS ─────────────────────────────────────────────────────────────────
  /**
   * Allow React Native (Expo) dev client and any configured origins.
   * In production, replace the wildcard with explicit allowed origins.
   */
  app.use(
    cors({
      origin: env.NODE_ENV === 'production' ? [] : '*',
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: true,
    }),
  );

  // ── Request logging ───────────────────────────────────────────────────────
  /**
   * morgan 'dev' format: coloured method + URL + status + response time.
   * Switch to 'combined' (Apache format) in production for structured logs.
   */
  app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));

  // ── Rate limiting ─────────────────────────────────────────────────────────
  app.use(generalLimiter);

  // ── Body parsers ──────────────────────────────────────────────────────────
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // ── Routes ────────────────────────────────────────────────────────────────
  app.use(API_PREFIX, rootRouter);

  // ── 404 handler ───────────────────────────────────────────────────────────
  // Must come after all routes so it only catches unmatched requests
  app.use(notFoundHandler);

  // ── Global error handler ──────────────────────────────────────────────────
  // Must be the LAST middleware registered — Express identifies error handlers
  // by their 4-argument signature (err, req, res, next)
  app.use(globalErrorHandler);

  return app;
};
