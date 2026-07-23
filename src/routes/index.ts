import { Router } from 'express';
import healthRouter from './health.route';

/**
 * Root router — aggregates all feature routers.
 *
 * Mounted at API_PREFIX in app.ts.
 * As new feature routes are added (tasks, users, auth …), import and
 * register them here to keep app.ts clean.
 *
 * Example (when tasks are added):
 *   import taskRouter from './task.route';
 *   router.use('/tasks', taskRouter);
 */
const router = Router();

// Health check — GET /
router.use('/', healthRouter);

export default router;
