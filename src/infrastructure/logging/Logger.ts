// src/infrastructure/logging/Logger.ts
import config from '../../core/config';

type LogFn = (msg: string, meta?: Record<string, unknown>) => void;

interface LoggerLike {
  debug: LogFn;
  info: LogFn;
  warn: LogFn;
  error: LogFn;
  stream?: { write: (msg: string) => void };
}

let logger: LoggerLike;

try {
  // Attempt to use winston if available
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const winston = require('winston');
  const { createLogger, transports, format } = winston;

  const isProd = config.env === 'production';

  const consoleFormat = isProd
    ? format.json()
    : format.combine(
        format.colorize(),
        format.timestamp(),
        format.printf(({ timestamp, level, message, ...meta }) => {
          const metaStr = Object.keys(meta).length ? JSON.stringify(meta) : '';
          return `${timestamp} ${level}: ${message} ${metaStr}`.trim();
        })
      );

  const winLogger = createLogger({
    level: config.logLevel || 'info',
    format: consoleFormat,
    transports: [new transports.Console()],
  });

  logger = {
    debug: (msg: string, meta?: Record<string, unknown>) => winLogger.debug(msg, meta),
    info: (msg: string, meta?: Record<string, unknown>) => winLogger.info(msg, meta),
    warn: (msg: string, meta?: Record<string, unknown>) => winLogger.warn(msg, meta),
    error: (msg: string, meta?: Record<string, unknown>) => winLogger.error(msg, meta),
    stream: { write: (msg: string) => winLogger.info(msg.trim()) },
  };
} catch (e) {
  // Fallback to console-based logger if winston is not installed
  const toMsg = (level: string, msg: string, meta?: Record<string, unknown>) => {
    const ts = new Date().toISOString();
    if (meta && Object.keys(meta).length) {
      // eslint-disable-next-line no-console
      console.log(`${ts} ${level}: ${msg} ${JSON.stringify(meta)}`);
    } else {
      // eslint-disable-next-line no-console
      console.log(`${ts} ${level}: ${msg}`);
    }
  };

  logger = {
    debug: (msg: string, meta?: Record<string, unknown>) => toMsg('DEBUG', msg, meta),
    info: (msg: string, meta?: Record<string, unknown>) => toMsg('INFO', msg, meta),
    warn: (msg: string, meta?: Record<string, unknown>) => toMsg('WARN', msg, meta),
    error: (msg: string, meta?: Record<string, unknown>) => toMsg('ERROR', msg, meta),
    stream: { write: (msg: string) => toMsg('INFO', msg.trim()) },
  };
}

export { logger };

export default logger;
