import { createLogger, format, transports, addColors } from 'winston';
import * as fs from 'fs';
import * as path from 'path';

import 'winston';

declare module 'winston' {
  interface Logger {
    pass(message: string): Logger;
  }
}
// Ensure the logs directory exists
const logDir = 'logs';
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

// Define custom levels
const customLevels = {
  levels: {
    error: 0,
    warn: 1,   // ⚠️ Added warn level
    pass: 2,   // ✅ Custom level for test success
    info: 3,
  },
  colors: {
    error: 'red',
    warn: 'yellow',
    pass: 'green',
    info: 'blue',
  }
};

// Add colors so they show up in console output
addColors(customLevels.colors);

// Create the logger
const logger = createLogger({
  levels: customLevels.levels,
  level: 'info',
  format: format.combine(
    format.colorize({ all: true }), // 👈 enable colors
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format.printf(({ timestamp, level, message }) => `${timestamp} [${level}]: ${message}`)
  ),
  transports: [
    new transports.Console(),
    new transports.File({
      filename: path.join(logDir, 'app.log'),
      level: 'info',
      format: format.combine(
        format.uncolorize(), // log file should not contain ANSI color codes
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.printf(({ timestamp, level, message }) => `${timestamp} [${level}]: ${message}`)
      )
    })
  ],
});

export default logger;
