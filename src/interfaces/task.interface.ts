import { Document, Types } from 'mongoose';

/**
 * Task priority levels
 */
export type TaskPriority = 'low' | 'medium' | 'high';

/**
 * Task status options
 */
export type TaskStatus = 'todo' | 'in_progress' | 'completed';

/**
 * Plain task data shape (used in service/controller layer)
 */
export interface ITask {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: Date;
  tags?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Mongoose Document interface — extends ITask with _id, timestamps, etc.
 */
export interface ITaskDocument extends ITask, Document {
  _id: Types.ObjectId;
}

/**
 * DTO for creating a task (only required + optional creation fields)
 */
export interface CreateTaskDto {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: Date;
  tags?: string[];
}

/**
 * DTO for updating a task (all fields optional)
 */
export interface UpdateTaskDto {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: Date;
  tags?: string[];
}

/**
 * Query filters for listing tasks
 */
export interface TaskQueryFilters {
  status?: TaskStatus;
  priority?: TaskPriority;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
