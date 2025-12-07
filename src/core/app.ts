// src/core/app.ts
import express from 'express';
import apiRouter from '../api/routes';
import requestLogger from './middlewares/requestLogger';
import errorHandler from './middlewares/errorHandler';

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(requestLogger);

  app.use('/api', apiRouter);

  // health
  app.get('/health', (_req, res) => res.json({ status: 'ok' }));

  // error handler should be last
  app.use(errorHandler);

  return app;
}

export default createApp();
