import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError } from 'zod';
import { sendError } from '../utils/response';
import { HTTP_STATUS } from '../constants';

/**
 * Generic Zod validation middleware.
 *
 * Validates req.body, req.params, and req.query against the provided schema.
 * On failure, responds with 422 and formatted field-level errors.
 *
 * Usage:
 *   router.post('/', validate(createTaskSchema), taskController.create);
 */
export const validate =
  (schema: AnyZodObject) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = await schema.parseAsync({
        body: req.body,
        params: req.params,
        query: req.query,
      });

      // Overwrite with coerced/transformed values from Zod
      req.body = (parsed as { body: unknown }).body ?? req.body;
      req.params = (parsed as { params: Record<string, string> }).params ?? req.params;

      next();
    } catch (err) {
      if (err instanceof ZodError) {
        const errors = err.issues.map((issue) => ({
          field: issue.path.filter((p) => p !== 'body' && p !== 'params' && p !== 'query').join('.'),
          message: issue.message,
        }));
        sendError(res, 'Validation failed', HTTP_STATUS.UNPROCESSABLE_ENTITY, errors);
        return;
      }
      next(err);
    }
  };
