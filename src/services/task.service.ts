import mongoose from 'mongoose';
import {
  Task,
  TaskWithCategory,
  CreateTaskInput,
  UpdateTaskInput,
  TaskQueryParams,
  TaskStatus,
  ServiceResult,
} from '../types';
import { categoryService } from './category.service';

// Mongoose schema
const taskSchema = new mongoose.Schema<Task>(
  {
    title: { type: String, required: true, maxlength: 200 },
    description: { type: String, maxlength: 1000 },
    category_id: { type: String, required: true },
    status: { type: String, enum: ['Open', 'Done'], default: 'Open' },
    due_date: { type: String, required: true },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } },
);

taskSchema.index({ category_id: 1 });
taskSchema.index({ status: 1 });
taskSchema.index({ due_date: 1 });
taskSchema.index({ title: 'text', description: 'text' });

const TaskModel = mongoose.model<Task>('Task', taskSchema);

/**
 * Task Service - handles all task business logic.
 */
export const taskService = {
  /**
   * Get all tasks with optional filtering, sorting, and search.
   */
  async getAll(params: TaskQueryParams = {}): Promise<ServiceResult<TaskWithCategory[]>> {
    try {
      const filter: Record<string, unknown> = {};

      // Apply filters
      if (params.category) {
        filter.category_id = params.category;
      }

      if (params.status) {
        filter.status = params.status;
      }

      if (params.search) {
        filter.$or = [
          { title: { $regex: params.search, $options: 'i' } },
          { description: { $regex: params.search, $options: 'i' } },
        ];
      }

      // Build query
      let query = TaskModel.find(filter);

      // Apply sorting
      const sortField = params.sortBy || 'due_date';
      const sortOrder = params.order === 'desc' ? -1 : 1;
      query = query.sort({ [sortField]: sortOrder });

      const tasks = await query.lean();

      // Get category names for each task
      const categoriesResult = await categoryService.getAll();

      let categoryMap: Record<string, string> = {};
      if (categoriesResult.success && categoriesResult.data) {
        categoryMap = categoriesResult.data.reduce((acc, cat) => {
          const catId = cat._id?.toString() || cat.id;
          if (catId) {
            acc[catId] = cat.name;
          }
          return acc;
        }, {} as Record<string, string>);
      }

      const tasksWithCategory: TaskWithCategory[] = tasks.map((task) => ({
        ...task,
        id: task._id?.toString() || task.id,
        category_name: categoryMap[task.category_id],
      }));

      return { success: true, data: tasksWithCategory };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch tasks';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Get task by ID.
   */
  async getById(id: string): Promise<ServiceResult<TaskWithCategory>> {
    try {
      const task = await TaskModel.findById(id).lean();
      if (!task) {
        return { success: false, error: 'Task not found', statusCode: 404 };
      }

      // Get category name
      const categoryResult = await categoryService.getById(task.category_id);
      const categoryName = categoryResult.success ? categoryResult.data?.name : undefined;

      const taskWithCategory: TaskWithCategory = {
        ...task,
        id: task._id?.toString() || task.id,
        category_name: categoryName,
      };

      return { success: true, data: taskWithCategory };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch task';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Create a new task.
   */
  async create(input: CreateTaskInput): Promise<ServiceResult<Task>> {
    try {
      // Validate category exists
      const categoryExists = await categoryService.exists(input.category_id);
      if (!categoryExists) {
        return { success: false, error: 'Category not found', statusCode: 404 };
      }

      const task = await TaskModel.create({
        title: input.title,
        description: input.description || undefined,
        category_id: input.category_id,
        status: input.status || 'Open',
        due_date: input.due_date,
      });

      return { success: true, data: task.toObject() };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create task';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Update an existing task.
   */
  async update(id: string, input: UpdateTaskInput): Promise<ServiceResult<Task>> {
    try {
      // Check if task exists
      const existingTask = await TaskModel.findById(id);
      if (!existingTask) {
        return { success: false, error: 'Task not found', statusCode: 404 };
      }

      // Validate category if provided
      if (input.category_id) {
        const categoryExists = await categoryService.exists(input.category_id);
        if (!categoryExists) {
          return { success: false, error: 'Category not found', statusCode: 404 };
        }
      }

      // Build update object
      const updateData: Record<string, unknown> = {};
      if (input.title !== undefined) updateData.title = input.title;
      if (input.description !== undefined) updateData.description = input.description;
      if (input.category_id !== undefined) updateData.category_id = input.category_id;
      if (input.status !== undefined) updateData.status = input.status;
      if (input.due_date !== undefined) updateData.due_date = input.due_date;

      const task = await TaskModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
      if (!task) {
        return { success: false, error: 'Task not found', statusCode: 404 };
      }

      return { success: true, data: { ...task, id: task._id?.toString() || task.id } };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update task';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Update only the task status.
   */
  async updateStatus(id: string, status: TaskStatus): Promise<ServiceResult<Task>> {
    try {
      const task = await TaskModel.findByIdAndUpdate(
        id,
        { status },
        { new: true },
      ).lean();

      if (!task) {
        return { success: false, error: 'Task not found', statusCode: 404 };
      }

      return { success: true, data: { ...task, id: task._id?.toString() || task.id } };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update task status';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Delete a task.
   */
  async delete(id: string): Promise<ServiceResult<void>> {
    try {
      const task = await TaskModel.findById(id);
      if (!task) {
        return { success: false, error: 'Task not found', statusCode: 404 };
      }

      await task.deleteOne();
      return { success: true, data: undefined };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete task';
      return { success: false, error: message, statusCode: 500 };
    }
  },
};