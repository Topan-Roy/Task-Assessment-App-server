import { z } from 'zod';

/**
 * Category creation validation schema.
 */
export const createCategorySchema = z.object({
  name: z
    .string()
    .min(1, 'Category name is required')
    .max(100, 'Category name must be less than 100 characters'),
});

/**
 * Category update validation schema.
 */
export const updateCategorySchema = z.object({
  name: z
    .string()
    .min(1, 'Category name is required')
    .max(100, 'Category name must be less than 100 characters'),
});

/**
 * Category ID parameter validation.
 */
export const categoryIdSchema = z.object({
  id: z.string().min(1, 'Category ID is required'),
});

/**
 * Type inferred from schema.
 */
export type CreateCategorySchema = z.infer<typeof createCategorySchema>;
export type UpdateCategorySchema = z.infer<typeof updateCategorySchema>;
export type CategoryIdParams = z.infer<typeof categoryIdSchema>;