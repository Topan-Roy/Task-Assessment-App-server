import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { categoryService } from '../services/category.service';
import { createCategorySchema, updateCategorySchema, categoryIdSchema } from '../validators/category.validator';
import { sendSuccess, sendError } from '../utils/response';
import { HTTP_STATUS } from '../constants';
import { CreateCategoryInput, UpdateCategoryInput } from '../types';

/**
 * Category Controller - handles HTTP requests for categories.
 */
export const categoryController = {
  /**
   * GET /categories - Get all categories
   */
  async getAll(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await categoryService.getAll();

      if (!result.success) {
        sendError(res, result.error, result.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      sendSuccess(res, 'Categories fetched successfully', result.data);
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /categories/:id - Get category by ID
   */
  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = categoryIdSchema.parse(req.params);

      const result = await categoryService.getById(id);

      if (!result.success) {
        sendError(res, result.error, result.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      // Transform _id to id for frontend compatibility
      const data = {
        ...result.data,
        id: result.data?._id?.toString() || result.data?.id,
      };

      sendSuccess(res, 'Category fetched successfully', data);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.errors[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },

  /**
   * POST /categories - Create a new category
   */
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input: CreateCategoryInput = createCategorySchema.parse(req.body);

      const result = await categoryService.create(input);

      if (!result.success) {
        sendError(res, result.error, result.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      // Transform _id to id for frontend compatibility
      const data = {
        ...result.data,
        id: result.data?._id?.toString() || result.data?.id,
      };

      sendSuccess(res, 'Category created successfully', data, HTTP_STATUS.CREATED);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.errors[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },

  /**
   * PUT /categories/:id - Update a category
   */
  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = categoryIdSchema.parse(req.params);
      const input: UpdateCategoryInput = updateCategorySchema.parse(req.body);

      const result = await categoryService.update(id, input);

      if (!result.success) {
        sendError(res, result.error, result.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      // Transform _id to id for frontend compatibility
      const data = {
        ...result.data,
        id: result.data?._id?.toString() || result.data?.id,
      };

      sendSuccess(res, 'Category updated successfully', data);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.errors[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },

  /**
   * DELETE /categories/:id - Delete a category
   */
  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = categoryIdSchema.parse(req.params);

      const result = await categoryService.delete(id);

      if (!result.success) {
        sendError(res, result.error, result.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
        return;
      }

      sendSuccess(res, 'Category deleted successfully', undefined, HTTP_STATUS.NO_CONTENT);
    } catch (error) {
      if (error instanceof ZodError) {
        sendError(res, error.errors[0].message, HTTP_STATUS.BAD_REQUEST);
        return;
      }
      next(error);
    }
  },
};