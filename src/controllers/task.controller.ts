import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { taskService } from '../services/task.service';
import {
  createTaskSchema,
  updateTaskSchema,
  updateTaskStatusSchema,
  taskIdSchema,
  taskQuerySchema,
} from '../validators/task.validator';
import { sendSuccess, sendError } from '../utils/response';
import { HTTP_STATUS } from '../constants';
import { CreateTaskInput, UpdateTaskInput, TaskQueryParams, TaskStatus, Task, TaskWithCategory } from '../types';

/**
 * Transform MongoDB _id to id for frontend compatibility
 */
const transformTask = (task: Task | TaskWithCategory | undefined): Task | TaskWithCategory | undefined => {
  if (!task) return undefined;
  return {
    ...task,
    id: (task as TaskWithCategory)._id?.toString() || task.id,
  };
};

/**
 * Transform array of tasks
 */
const transformTasks = (tasks: Task[] | TaskWithCategory[]): Task[] | TaskWithCategory[] => {
  return tasks.map(t => transformTask(t) as TaskWithCategory);
};

/**
 * Task Controller - handles HTTP requests for tasks.
 */
export const taskController = {
  /**
   * GET /tasks - Get all tasks with filtering, sorting, and search
   */
  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const params: TaskQueryParams = taskQuerySchema.parse(req.query);

      const result = await taskService.getAll(params);

      if (!result.success) {
        sendError(res, result.error, result.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      const data = transformTasks(result.data || []);
      sendSuccess(res, 'Tasks fetched successfully', data);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.errors[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },

  /**
   * GET /tasks/:id - Get task by ID
   */
  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = taskIdSchema.parse(req.params);

      const result = await taskService.getById(id);

      if (!result.success) {
        sendError(res, result.error, result.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      const data = transformTask(result.data);
      sendSuccess(res, 'Task fetched successfully', data);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.errors[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },

  /**
   * POST /tasks - Create a new task
   */
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input: CreateTaskInput = createTaskSchema.parse(req.body);

      const result = await taskService.create(input);

      if (!result.success) {
        sendError(res, result.error, result.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      const data = transformTask(result.data);
      sendSuccess(res, 'Task created successfully', data, HTTP_STATUS.CREATED);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.errors[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },

  /**
   * PUT /tasks/:id - Update a task
   */
  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = taskIdSchema.parse(req.params);
      const input: UpdateTaskInput = updateTaskSchema.parse(req.body);

      const result = await taskService.update(id, input);

      if (!result.success) {
        sendError(res, result.error, result.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      const data = transformTask(result.data);
      sendSuccess(res, 'Task updated successfully', data);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.errors[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },

  /**
   * PATCH /tasks/:id/status - Update only task status
   */
  async updateStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = taskIdSchema.parse(req.params);
      const { status } = updateTaskStatusSchema.parse(req.body);

      const result = await taskService.updateStatus(id, status as TaskStatus);

      if (!result.success) {
        sendError(res, result.error, result.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      const data = transformTask(result.data);
      sendSuccess(res, 'Task status updated successfully', data);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.errors[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },

  /**
   * DELETE /tasks/:id - Delete a task
   */
  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = taskIdSchema.parse(req.params);

      const result = await taskService.delete(id);

      if (!result.success) {
        sendError(res, result.error, result.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      sendSuccess(res, 'Task deleted successfully', undefined, HTTP_STATUS.NO_CONTENT);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.errors[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },
};