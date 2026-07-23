import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { taskService } from '../services/task.service';
import { createTaskSchema, updateTaskSchema, taskIdParamSchema, getTasksQuerySchema } from '../validators/task.validator';
import { sendSuccess, sendError } from '../utils/response';
import { HTTP_STATUS } from '../constants';
import { CreateTaskInput, UpdateTaskInput, TaskQueryParams } from '../types';

/**
 * Task Controller — handles HTTP layer only.
 * Mirrors category.controller.ts pattern for consistency.
 */
export const taskController = {
  /**
   * GET /api/v1/tasks
   */
  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { query } = getTasksQuerySchema.parse({ query: req.query });
      const filters: TaskQueryParams = query;

      const result = await taskService.getAll(filters);
      if (!result.success) {
        sendError(res, result.error, result.statusCode ?? HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }
      const data = result.data.map((task: any) => ({
        ...task,
        id: task._id?.toString() || task.id,
      }));
      sendSuccess(res, 'Tasks fetched successfully', data);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.issues[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },

  /**
   * GET /api/v1/tasks/:id
   */
  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { params } = taskIdParamSchema.parse({ params: req.params });

      const result = await taskService.getById(params.id);
      if (!result.success) {
        sendError(res, result.error, result.statusCode ?? HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      const data = { ...result.data, id: result.data?._id?.toString() || result.data?.id };
      sendSuccess(res, 'Task fetched successfully', data);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.issues[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },

  /**
   * POST /api/v1/tasks
   */
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { body } = createTaskSchema.parse({ body: req.body });
      const input: CreateTaskInput = body;

      const result = await taskService.create(input);
      if (!result.success) {
        sendError(res, result.error, result.statusCode ?? HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      const data = { ...result.data, id: result.data?._id?.toString() || result.data?.id };
      sendSuccess(res, 'Task created successfully', data, HTTP_STATUS.CREATED);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.issues[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },

  /**
   * PUT /api/v1/tasks/:id
   */
  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { params, body } = updateTaskSchema.parse({ params: req.params, body: req.body });
      const input: UpdateTaskInput = body;

      const result = await taskService.update(params.id, input);
      if (!result.success) {
        sendError(res, result.error, result.statusCode ?? HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      const data = { ...result.data, id: result.data?._id?.toString() || result.data?.id };
      sendSuccess(res, 'Task updated successfully', data);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.issues[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },

  /**
   * DELETE /api/v1/tasks/:id
   */
  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { params } = taskIdParamSchema.parse({ params: req.params });

      const result = await taskService.delete(params.id);
      if (!result.success) {
        sendError(res, result.error, result.statusCode ?? HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      sendSuccess(res, 'Task deleted successfully', undefined, HTTP_STATUS.NO_CONTENT);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.issues[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },
};
