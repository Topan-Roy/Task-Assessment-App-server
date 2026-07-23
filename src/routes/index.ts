import { Router } from 'express';
import healthRouter from './health.route';
import categoryRouter from './category.route';
import taskRouter from './task.route';

/**
 * Root router — aggregates all feature routers.
 *
 * Mounted at API_PREFIX in app.ts.
 * As new feature routes are added (tasks, users, auth …), import and
 * register them here to keep app.ts clean.
 */
const router = Router();

// Health check — GET /
router.use('/', healthRouter);

// Category routes — /api/v1/categories
router.use('/categories', categoryRouter);

// Task routes — /api/v1/tasks
router.use('/tasks', taskRouter);

export default router;
