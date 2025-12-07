// src/api/controllers/spec.controller.ts
import { Request, Response } from 'express';
import { logger } from '../../infrastructure/logging/Logger';

export async function importSpec(req: Request, res: Response): Promise<void> {
  // Phase 1: return a 202 with a stubbed response
  const body = req.body || {};
  if (logger && typeof logger.info === 'function') logger.info('spec.import called', { body });

  res.status(202).json({ specId: null, title: null, version: null, operationCount: 0 });
}

export default { importSpec };
