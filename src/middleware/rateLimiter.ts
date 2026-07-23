import rateLimit from 'express-rate-limit';
import { HTTP_STATUS, MESSAGES } from '../constants';
import { sendError } from '../utils/response';

/**
 * General API rate limiter.
 *
 * Applied globally to all routes.
 * Allows 100 requests per IP per 15-minute window.
 */
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,  // Return rate-limit info in the `RateLimit-*` headers
  legacyHeaders: false,   // Disable the `X-RateLimit-*` headers
  message: MESSAGES.TOO_MANY_REQUESTS,
  handler: (_req, res) => {
    sendError(res, MESSAGES.TOO_MANY_REQUESTS, HTTP_STATUS.TOO_MANY_REQUESTS);
  },
});

/**
 * Strict rate limiter for sensitive endpoints (e.g. auth, password reset).
 *
 * Allows only 10 requests per IP per 15-minute window.
 * Wire this in when auth routes are created.
 */
export const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: MESSAGES.TOO_MANY_REQUESTS,
  handler: (_req, res) => {
    sendError(res, MESSAGES.TOO_MANY_REQUESTS, HTTP_STATUS.TOO_MANY_REQUESTS);
  },
});
