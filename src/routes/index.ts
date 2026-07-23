import { Router } from 'express';
import healthRouter from './health.route';
import taskRouter from './task.route';
import categoryRouter from './category.route';

/**
 * Root router — aggregates all feature routers.
 * Mounted at /api/v1 in app.ts.
 */
const router = Router();

// Health check — GET /api/v1/
router.use('/', healthRouter);

// Tasks — /api/v1/tasks
router.use('/tasks', taskRouter);

// Categories — /api/v1/categories
router.use('/categories', categoryRouter);

export default router;
