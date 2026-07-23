import { z } from 'zod';

/**
 * Status enum — matches frontend expectation
 */
const taskStatusEnum = z.enum(['Open', 'Done']);

/**
 * POST /tasks — create task
 */
export const createTaskSchema = z.object({
  body: z.object({
    title: z
      .string({ required_error: 'Title is required' })
      .min(1, 'Title is required')
      .max(200, 'Title cannot exceed 200 characters')
      .trim(),
    description: z
      .string()
      .max(2000, 'Description cannot exceed 2000 characters')
      .trim()
      .nullable()
      .optional()
      .default(null),
    category_id: z
      .string({ required_error: 'category_id is required' })
      .min(1, 'category_id is required')
      .trim(),
    status: taskStatusEnum.optional().default('Open'),
    due_date: z
      .string({ required_error: 'due_date is required' })
      .min(1, 'due_date is required'),
  }),
});

/**
 * PUT /tasks/:id — update task
 */
export const updateTaskSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Task ID is required'),
  }),
  body: z
    .object({
      title: z.string().min(1).max(200).trim().optional(),
      description: z.string().max(2000).trim().nullable().optional(),
      category_id: z.string().min(1).trim().optional(),
      status: taskStatusEnum.optional(),
      due_date: z.string().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field must be provided for update',
    }),
});

/**
 * GET /tasks/:id  |  DELETE /tasks/:id
 */
export const taskIdParamSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Task ID is required'),
  }),
});

/**
 * GET /tasks — query string filters
 */
export const getTasksQuerySchema = z.object({
  query: z.object({
    status: taskStatusEnum.optional(),
    category: z.string().optional(),
    search: z.string().trim().optional(),
    sortBy: z.enum(['due_date', 'created_at', 'title']).optional().default('created_at'),
    order: z.enum(['asc', 'desc']).optional().default('desc'),
  }),
});

// ── Inferred types ────────────────────────────────────────────────────────
export type CreateTaskInput = z.infer<typeof createTaskSchema>['body'];
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>['body'];
export type GetTasksQuery   = z.infer<typeof getTasksQuerySchema>['query'];
