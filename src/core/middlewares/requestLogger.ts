// src/core/middlewares/requestLogger.ts
import { logger } from '../../infrastructure/logging/Logger';

// Lightweight request logger middleware compatible with Express
export function requestLogger(req: any, res: any, next: any): void {
  const start = Date.now();
  const { method, originalUrl } = req;

  // on finish, log method path status and duration
  res.on('finish', () => {
    const duration = Date.now() - start;
    const message = `${method} ${originalUrl} ${res.statusCode} ${duration}ms`;
    if (logger && logger.stream && typeof logger.stream.write === 'function') {
      logger.stream.write(message + '\n');
    } else if (logger && typeof logger.info === 'function') {
      logger.info(message);
    }
  });

  next();
}

export default requestLogger;
