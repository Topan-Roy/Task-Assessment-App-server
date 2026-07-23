import mongoose from 'mongoose';
import { Category, CreateCategoryInput, UpdateCategoryInput, ServiceResult } from '../types';

// Mongoose schemas
const categorySchema = new mongoose.Schema<Category>(
  {
    name: { type: String, required: true, unique: true, maxlength: 100 },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: false } },
);

const CategoryModel = mongoose.model<Category>('Category', categorySchema);

/**
 * Check if error is a duplicate key error
 */
const isDuplicateKeyError = (error: unknown): boolean => {
  const err = error as { code?: number };
  return err.code === 11000;
};

/**
 * Category Service - handles all category business logic.
 */
export const categoryService = {
  /**
   * Get all categories.
   */
  async getAll(): Promise<ServiceResult<Category[]>> {
    try {
      const categories = await CategoryModel.find().sort({ name: 1 }).lean();
      return { success: true, data: categories };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch categories';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Get category by ID.
   */
  async getById(id: string): Promise<ServiceResult<Category>> {
    try {
      const category = await CategoryModel.findById(id).lean();
      if (!category) {
        return { success: false, error: 'Category not found', statusCode: 404 };
      }
      return { success: true, data: category };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch category';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Create a new category.
   */
  async create(input: CreateCategoryInput): Promise<ServiceResult<Category>> {
    try {
      const category = await CategoryModel.create({ name: input.name });
      return { success: true, data: category.toObject() };
    } catch (error) {
      if (isDuplicateKeyError(error)) {
        return { success: false, error: 'Category name already exists', statusCode: 409 };
      }
      const message = error instanceof Error ? error.message : 'Failed to create category';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Update an existing category.
   */
  async update(id: string, input: UpdateCategoryInput): Promise<ServiceResult<Category>> {
    try {
      const category = await CategoryModel.findByIdAndUpdate(
        id,
        { name: input.name },
        { new: true },
      ).lean();
      if (!category) {
        return { success: false, error: 'Category not found', statusCode: 404 };
      }
      return { success: true, data: category };
    } catch (error) {
      if (isDuplicateKeyError(error)) {
        return { success: false, error: 'Category name already exists', statusCode: 409 };
      }
      const message = error instanceof Error ? error.message : 'Failed to update category';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Delete a category.
   */
  async delete(id: string): Promise<ServiceResult<void>> {
    try {
      const category = await CategoryModel.findById(id);
      if (!category) {
        return { success: false, error: 'Category not found', statusCode: 404 };
      }
      await category.deleteOne();
      return { success: true, data: undefined };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete category';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Check if a category exists by ID.
   */
  async exists(id: string): Promise<boolean> {
    const category = await CategoryModel.findById(id).select('_id').lean();
    return !!category;
  },
};