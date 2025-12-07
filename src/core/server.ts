// src/core/server.ts
import http from 'http';
import createApp from './app';
import config from './config';
import { logger } from '../infrastructure/logging/Logger';

const app = createApp;
const server = http.createServer(app as any);

function start() {
  server.listen(config.port, () => {
    logger.info(`Server listening on port ${config.port}`);
  });

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

function shutdown(signal: string) {
  logger.info(`Received ${signal}, shutting down`);
  server.close((err) => {
    if (err) {
      logger.error('Error closing server', { err });
      process.exit(1);
    }
    process.exit(0);
  });
}

if (require.main === module) {
  start();
}

export { start, shutdown };
