import { Types } from 'mongoose';

/**
 * Task status enum.
 * Matches frontend expectations: "Open" or "Done" (capitalized).
 */
export type TaskStatus = 'Open' | 'Done';

/**
 * Category entity from database.
 */
export interface Category {
  _id?: Types.ObjectId;
  id?: string;
  name: string;
  created_at: string;
}

/**
 * Task entity from database.
 * Note: 'starred' is NOT stored - it's local-only on the frontend.
 */
export interface Task {
  _id?: Types.ObjectId;
  id?: string;
  title: string;
  description: string | null;
  category_id: string;
  status: TaskStatus;
  due_date: string;
  created_at: string;
  updated_at: string;
}

/**
 * Extended task with category name (for API responses).
 */
export interface TaskWithCategory extends Task {
  category_name?: string;
}

/**
 * Query parameters for filtering tasks.
 */
export interface TaskQueryParams {
  category?: string;
  status?: TaskStatus;
  search?: string;
  sortBy?: 'due_date' | 'created_at' | 'title';
  order?: 'asc' | 'desc';
}

/**
 * Create task input (Zod schema produces this).
 */
export interface CreateTaskInput {
  title: string;
  description?: string | null;
  category_id: string;
  status?: TaskStatus;
  due_date: string;
}

/**
 * Update task input.
 */
export interface UpdateTaskInput {
  title?: string;
  description?: string | null;
  category_id?: string;
  status?: TaskStatus;
  due_date?: string;
}

/**
 * Create category input.
 */
export interface CreateCategoryInput {
  name: string;
}

/**
 * Update category input.
 */
export interface UpdateCategoryInput {
  name: string;
}

/**
 * Utility type — makes every property in T optional and nullable.
 */
export type Nullable<T> = T | null;

/**
 * Utility type — makes every property in T optional.
 */
export type Optional<T> = T | undefined;

/**
 * Generic async service result wrapper.
 * Prefer returning this from service/repository layers instead of throwing
 * so callers can pattern-match on success/failure.
 */
export type ServiceResult<T> =
  | { success: true; data: T }
  | { success: false; error: string; statusCode?: number };

/**
 * Environment names.
 */
export type NodeEnv = 'development' | 'production' | 'test';

/**
 * Re-export commonly used Express types for convenience.
 */
export type { Request, Response, NextFunction } from 'express';
