import { Router } from 'express';
import { taskController } from '../controllers/task.controller';

const router = Router();

/**
 * Task Routes
 * All routes are prefixed with /tasks
 */

// GET /tasks - Get all tasks with filtering, sorting, and search
// Supports query params: category, status, search, sortBy, order
router.get('/', taskController.getAll);

// GET /tasks/:id - Get task by ID
router.get('/:id', taskController.getById);

// POST /tasks - Create a new task
router.post('/', taskController.create);

// PUT /tasks/:id - Update a task
router.put('/:id', taskController.update);

// PATCH /tasks/:id/status - Update only task status
router.patch('/:id/status', taskController.updateStatus);

// DELETE /tasks/:id - Delete a task
router.delete('/:id', taskController.delete);

export default router;