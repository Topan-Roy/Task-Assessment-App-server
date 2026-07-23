import { Router, Request, Response } from 'express';
import { sendSuccess } from '../utils/response';
import { MESSAGES } from '../constants';

const router = Router();

/**
 * GET /
 * Health check endpoint.
 * Used by load balancers, monitoring tools, and CI pipelines to verify the
 * service is up before routing traffic or running integration tests.
 */
router.get('/', (_req: Request, res: Response) => {
  sendSuccess(res, MESSAGES.SERVER_RUNNING, {
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

export default router;
