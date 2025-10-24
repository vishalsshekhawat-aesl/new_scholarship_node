import winston from 'winston';

// Define log levels and colors (optional)
const customLevels = {
  levels: {
    error: 0,
    warn: 1,
    info: 2,
    debug: 3,
  },
  colors: {
    error: 'red',
    warn: 'yellow',
    info: 'green',
    debug: 'blue',
  },
};

const { combine, timestamp, printf, colorize, align } = winston.format;

const logFormat = printf(({ level, message, timestamp, module, ...meta }) => {
  const metaString =
    meta && Object.keys(meta).length ? `\n${JSON.stringify(meta, null, 2)}` : "";
  //Log format :[2025-10-17 04:44:28] [info] [app]: Database connected successfully.
  return `[${timestamp}] [${level}] [${module || "app"}]: ${message}${metaString}`;
});

// Create a logger instance with custom configuration
const logger = winston.createLogger({
  level: 'info', // Default log level
  levels: customLevels.levels,
  format: combine(colorize({ level: true }), timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), logFormat),
  transports: [new winston.transports.Console()],
});

// Export module-based logger
export const getLogger = (moduleName: string) => logger.child({ module: moduleName });

// Logger class with static methods for logging
export class Log {
  static info(message: string, meta?: any, module?: string) {
    getLogger(module || "app").info(message, meta);
  }
  static warn(message: string, meta?: any, module?: string) {
    getLogger(module || "app").warn(message, meta);
  }
  static error(message: string, meta?: any, module?: string) {
    getLogger(module || "app").error(message, meta);
  }
  static debug(message: string, meta?: any, module?: string) {
    getLogger(module || "app").debug(message, meta);
  }
}