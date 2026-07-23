import { isValidObjectId } from 'mongoose';
import { taskRepository } from '../repositories/task.repository';
import { Task, CreateTaskInput, UpdateTaskInput, TaskQueryParams, ServiceResult } from '../types';

/**
 * Task Service — business logic layer.
 */

const validateId = (id: string): ServiceResult<null> => {
  if (!isValidObjectId(id)) {
    return { success: false, error: `'${id}' is not a valid Task ID`, statusCode: 400 };
  }
  return { success: true, data: null };
};

export const taskService = {
  /**
   * Get all tasks with optional filters
   */
  async getAll(filters: TaskQueryParams): Promise<ServiceResult<Task[]>> {
    try {
      const tasks = await taskRepository.findAll(filters);
      return { success: true, data: tasks };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch tasks';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Get a single task by ID
   */
  async getById(id: string): Promise<ServiceResult<Task>> {
    const check = validateId(id);
    if (!check.success) return check as ServiceResult<Task>;

    try {
      const task = await taskRepository.findById(id);
      if (!task) return { success: false, error: 'Task not found', statusCode: 404 };
      return { success: true, data: task };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch task';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Create a new task
   */
  async create(input: CreateTaskInput): Promise<ServiceResult<Task>> {
    try {
      const task = await taskRepository.create(input);
      return { success: true, data: task };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create task';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Update an existing task
   */
  async update(id: string, input: UpdateTaskInput): Promise<ServiceResult<Task>> {
    const check = validateId(id);
    if (!check.success) return check as ServiceResult<Task>;

    try {
      const task = await taskRepository.updateById(id, input);
      if (!task) return { success: false, error: 'Task not found', statusCode: 404 };
      return { success: true, data: task };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update task';
      return { success: false, error: message, statusCode: 500 };
    }
  },

  /**
   * Delete a task
   */
  async delete(id: string): Promise<ServiceResult<void>> {
    const check = validateId(id);
    if (!check.success) return check as ServiceResult<void>;

    try {
      const task = await taskRepository.deleteById(id);
      if (!task) return { success: false, error: 'Task not found', statusCode: 404 };
      return { success: true, data: undefined };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete task';
      return { success: false, error: message, statusCode: 500 };
    }
  },
};
