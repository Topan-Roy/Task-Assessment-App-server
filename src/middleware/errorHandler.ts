import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { ApiError } from '../utils/ApiError';
import { sendError } from '../utils/response';
import { HTTP_STATUS } from '../constants';
import { env } from '../config/env';

/**
 * Global error handling middleware.
 *
 * Must be registered LAST in app.ts (after all routes) and must have the
 * 4-argument signature so Express recognises it as an error handler.
 *
 * Handles three categories:
 *   1. ApiError  — operational errors we threw intentionally (4xx)
 *   2. ZodError  — validation failures from zod schemas
 *   3. Everything else — unexpected errors mapped to 500
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const globalErrorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  // ── 1. Our own ApiError ───────────────────────────────────────────────────
  if (err instanceof ApiError) {
    sendError(res, err.message, err.statusCode, err.errors);
    return;
  }

  // ── 2. Zod validation error ───────────────────────────────────────────────
  if (err instanceof ZodError) {
    const formattedErrors = err.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
    sendError(res, 'Validation failed', HTTP_STATUS.UNPROCESSABLE_ENTITY, formattedErrors);
    return;
  }

  // ── 3. Unknown / programming error ───────────────────────────────────────
  // Log the full error in non-production environments
  if (env.NODE_ENV !== 'production') {
    console.error('💥 Unhandled error:', err);
  }

  sendError(
    res,
    env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
    HTTP_STATUS.INTERNAL_SERVER_ERROR,
  );
};

/**
 * 404 handler — catches any request that didn't match a route.
 * Register this BEFORE the globalErrorHandler but AFTER all routes.
 */
export const notFoundHandler = (req: Request, _res: Response, next: NextFunction): void => {
  next(ApiError.notFound(`Route '${req.originalUrl}' not found`));
};
