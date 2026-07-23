import { Request, Response, NextFunction, RequestHandler } from 'express';

/**
 * asyncHandler wraps an async route handler so you never need to write
 * try/catch blocks in controllers.
 *
 * Any rejected promise or thrown error is forwarded to Express's next()
 * which hands it to the global error handler middleware.
 *
 * Usage:
 *   router.get('/tasks', asyncHandler(taskController.getAll));
 */
export const asyncHandler = (fn: RequestHandler): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
