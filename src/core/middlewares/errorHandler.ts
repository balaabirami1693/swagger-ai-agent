// src/core/middlewares/errorHandler.ts
import { logger } from '../../infrastructure/logging/Logger';

export function errorHandler(err: any, req: any, res: any, _next: any): void {
  const status = err && err.status ? err.status : 500;
  const message = err && err.message ? err.message : 'Internal Server Error';

  if (logger && typeof logger.error === 'function') {
    logger.error(message, { status, path: req?.originalUrl });
  }

  res.status(status).json({ error: message });
}

export default errorHandler;
