import { Router } from 'express';
import { taskController } from '../controllers/task.controller';

const router = Router();

/**
 * Task routes — all mounted at /api/v1/tasks
 *
 * GET    /          → list all tasks (filterable)
 * POST   /          → create a task
 * GET    /:id       → get one task
 * PUT    /:id       → update a task
 * DELETE /:id       → delete a task
 */

// GET /tasks  |  POST /tasks
router.get('/',    taskController.getAll);
router.post('/',   taskController.create);

// GET /tasks/:id  |  PUT /tasks/:id  |  DELETE /tasks/:id
router.get('/:id',    taskController.getById);
router.put('/:id',    taskController.update);
router.delete('/:id', taskController.delete);

export default router;
