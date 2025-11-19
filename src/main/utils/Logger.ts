import * as winston from 'winston';
import * as path from 'path';
import { app } from 'electron';

const logDir = app.getPath('logs');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp({
      format: 'YYYY-MM-DD HH:mm:ss',
    }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    winston.format.json()
  ),
  defaultMeta: { service: 'ai-resume-analyzer' },
  transports: [
    new winston.transports.File({
      filename: path.join(logDir, 'error.log'),
      level: 'error',
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
    new winston.transports.File({
      filename: path.join(logDir, 'combined.log'),
      maxsize: 5242880,
      maxFiles: 5,
    }),
  ],
});

// If we're not in production, log to the console
if (process.env.NODE_ENV !== 'production') {
  logger.add(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    })
  );
}

export class Logger {
  private context: string;

  constructor(context: string) {
    this.context = context;
  }

  info(message: string, ...meta: any[]) {
    logger.info(`[${this.context}] ${message}`, ...meta);
  }

  error(message: string, error?: any) {
    if (error instanceof Error) {
      logger.error(`[${this.context}] ${message}`, {
        error: error.message,
        stack: error.stack,
      });
    } else {
      logger.error(`[${this.context}] ${message}`, { error });
    }
  }

  warn(message: string, ...meta: any[]) {
    logger.warn(`[${this.context}] ${message}`, ...meta);
  }

  debug(message: string, ...meta: any[]) {
    logger.debug(`[${this.context}] ${message}`, ...meta);
  }
}
