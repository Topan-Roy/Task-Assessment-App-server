import { Schema, model, Types } from 'mongoose';
import { Task } from '../types';

/**
 * Mongoose schema for Task.
 *
 * Fields match the shared Task type in src/types/index.ts:
 *   title       — required string
 *   description — nullable string
 *   category_id — ref to Category (stored as string ObjectId)
 *   status      — 'Open' | 'Done'  (default: 'Open')
 *   due_date    — required ISO date string
 *
 * timestamps option adds created_at / updated_at via custom field names.
 */

interface TaskDocument extends Omit<Task, '_id' | 'id'> {
  _id: Types.ObjectId;
}

const taskSchema = new Schema<TaskDocument>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [1, 'Title must be at least 1 character'],
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      default: null,
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    category_id: {
      type: String,
      required: [true, 'category_id is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: ['Open', 'Done'],
        message: 'Status must be Open or Done',
      },
      default: 'Open',
    },
    due_date: {
      type: String,
      required: [true, 'due_date is required'],
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
    versionKey: false,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret: Record<string, unknown>) => {
        ret['id'] = (ret['_id'] as Types.ObjectId).toString();
        return ret;
      },
    },
  },
);

// ── Indexes ───────────────────────────────────────────────────────────────
taskSchema.index({ status: 1 });
taskSchema.index({ category_id: 1 });
taskSchema.index({ due_date: 1 });
taskSchema.index({ created_at: -1 });
taskSchema.index({ title: 'text', description: 'text' });

export const TaskModel = model<TaskDocument>('Task', taskSchema);
