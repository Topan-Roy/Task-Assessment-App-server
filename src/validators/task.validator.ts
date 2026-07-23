import { z } from 'zod';

/**
 * Valid task statuses (capitalized to match frontend).
 */
const taskStatusEnum = z.enum(['Open', 'Done']);

/**
 * Task creation validation schema.
 * - title: required
 * - category_id: required (must exist)
 * - status: optional, defaults to "Open"
 * - due_date: required, must be valid ISO date string
 * - description: optional
 */
export const createTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
  description: z.string().max(1000, 'Description must be less than 1000 characters').optional(),
  category_id: z.string().min(1, 'Category ID is required'),
  status: taskStatusEnum.optional().default('Open'),
  due_date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Due date must be a valid date string',
  }),
});

/**
 * Task update validation schema.
 * All fields are optional for partial updates.
 */
export const updateTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters').optional(),
  description: z.string().max(1000, 'Description must be less than 1000 characters').optional(),
  category_id: z.string().min(1, 'Category ID is required').optional(),
  status: taskStatusEnum.optional(),
  due_date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Due date must be a valid date string',
  }).optional(),
});

/**
 * Task status update schema (for PATCH /tasks/:id/status).
 */
export const updateTaskStatusSchema = z.object({
  status: taskStatusEnum,
});

/**
 * Task ID parameter validation.
 */
export const taskIdSchema = z.object({
  id: z.string().min(1, 'Task ID is required'),
});

/**
 * Task query parameters validation.
 */
export const taskQuerySchema = z.object({
  category: z.string().optional(),
  status: taskStatusEnum.optional(),
  search: z.string().optional(),
  sortBy: z.enum(['due_date', 'created_at', 'title']).optional(),
  order: z.enum(['asc', 'desc']).optional(),
});

/**
 * Types inferred from schemas.
 */
export type CreateTaskSchema = z.infer<typeof createTaskSchema>;
export type UpdateTaskSchema = z.infer<typeof updateTaskSchema>;
export type UpdateTaskStatusSchema = z.infer<typeof updateTaskStatusSchema>;
export type TaskIdParams = z.infer<typeof taskIdSchema>;
export type TaskQueryParams = z.infer<typeof taskQuerySchema>;