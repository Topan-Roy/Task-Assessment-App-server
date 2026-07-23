import { TaskModel } from '../models/task.model';
import { Task, CreateTaskInput, UpdateTaskInput, TaskQueryParams } from '../types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type MongoQuery = Record<string, any>;
type SortOrder  = 1 | -1;

/**
 * Task Repository — all direct MongoDB operations live here.
 */
export const taskRepository = {
  /**
   * Create a new task
   */
  async create(data: CreateTaskInput): Promise<Task> {
    const task = new TaskModel(data);
    const saved = await task.save();
    return saved.toJSON() as unknown as Task;
  },

  /**
   * Find all tasks with optional filters and sorting
   */
  async findAll(filters: TaskQueryParams): Promise<Task[]> {
    const { status, category, search, sortBy = 'created_at', order = 'desc' } = filters;

    const query: MongoQuery = {};

    if (status)   query['status']      = status;
    if (category) query['category_id'] = category;
    if (search)   query['$text']       = { $search: search };

    const sort: Record<string, SortOrder> = { [sortBy]: order === 'asc' ? 1 : -1 };

    const tasks = await TaskModel.find(query).sort(sort).lean();
    return tasks as unknown as Task[];
  },

  /**
   * Find a single task by ID
   */
  async findById(id: string): Promise<Task | null> {
    const task = await TaskModel.findById(id).lean();
    return task as unknown as Task | null;
  },

  /**
   * Update task by ID — returns updated document
   */
  async updateById(id: string, data: UpdateTaskInput): Promise<Task | null> {
    const task = await TaskModel.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true, runValidators: true },
    ).lean();
    return task as unknown as Task | null;
  },

  /**
   * Delete task by ID — returns deleted document
   */
  async deleteById(id: string): Promise<Task | null> {
    const task = await TaskModel.findByIdAndDelete(id).lean();
    return task as unknown as Task | null;
  },
};
