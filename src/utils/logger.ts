/**
 * Structured Logger Utility
 * Provides consistent logging with levels, timestamps, and formatting
 */

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
  SILENT = 4
}

interface LogEntry {
  timestamp: string;
  level: string;
  message: string;
  context?: string;
  data?: Record<string, unknown>;
}

const LOG_ICONS: Record<string, string> = {
  DEBUG: '🔍',
  INFO: 'ℹ️',
  WARN: '⚠️',
  ERROR: '❌',
  STEP: '📌',
  PASS: '✅',
  FAIL: '❌',
  SKIP: '⏭️',
  BROWSER: '🌐',
  NAVIGATE: '📍',
  CLICK: '🖱️',
  TYPE: '⌨️',
  SCREENSHOT: '📸',
  CART: '🛒',
  SEARCH: '🔍',
  SCENARIO: '📝',
  SUITE: '🚀',
  RETRY: '🔄',
  CLEANUP: '🧹'
};

class Logger {
  private level: LogLevel;
  private context: string;
  private logEntries: LogEntry[] = [];

  constructor(context: string = 'TestFramework') {
    this.context = context;
    this.level = this.parseLogLevel(process.env.LOG_LEVEL || 'INFO');
  }

  private parseLogLevel(level: string): LogLevel {
    const normalized = level.toUpperCase();
    return LogLevel[normalized as keyof typeof LogLevel] ?? LogLevel.INFO;
  }

  private formatTimestamp(): string {
    return new Date().toISOString();
  }

  private formatMessage(level: string, icon: string, message: string, data?: Record<string, unknown>): string {
    const timestamp = this.formatTimestamp();
    const prefix = `[${timestamp}] ${icon} [${level}]`;
    const contextStr = this.context ? `[${this.context}]` : '';
    let output = `${prefix} ${contextStr} ${message}`;
    
    if (data && Object.keys(data).length > 0) {
      output += ` | ${JSON.stringify(data)}`;
    }
    
    return output;
  }

  private log(level: LogLevel, levelName: string, icon: string, message: string, data?: Record<string, unknown>): void {
    if (level < this.level) return;

    const entry: LogEntry = {
      timestamp: this.formatTimestamp(),
      level: levelName,
      message,
      context: this.context,
      data
    };
    this.logEntries.push(entry);

    const formatted = this.formatMessage(levelName, icon, message, data);
    
    switch (level) {
      case LogLevel.ERROR:
        console.error(formatted);
        break;
      case LogLevel.WARN:
        console.warn(formatted);
        break;
      default:
        console.log(formatted);
    }
  }

  /**
   * Create a child logger with a specific context
   */
  child(context: string): Logger {
    const child = new Logger(`${this.context}:${context}`);
    child.level = this.level;
    return child;
  }

  debug(message: string, data?: Record<string, unknown>): void {
    this.log(LogLevel.DEBUG, 'DEBUG', LOG_ICONS.DEBUG, message, data);
  }

  info(message: string, data?: Record<string, unknown>): void {
    this.log(LogLevel.INFO, 'INFO', LOG_ICONS.INFO, message, data);
  }

  warn(message: string, data?: Record<string, unknown>): void {
    this.log(LogLevel.WARN, 'WARN', LOG_ICONS.WARN, message, data);
  }

  error(message: string, data?: Record<string, unknown>): void {
    this.log(LogLevel.ERROR, 'ERROR', LOG_ICONS.ERROR, message, data);
  }

  /**
   * Semantic logging methods for test-specific events
   */
  step(message: string, data?: Record<string, unknown>): void {
    this.log(LogLevel.INFO, 'STEP', LOG_ICONS.STEP, `   ${message}`, data);
  }

  pass(message: string): void {
    this.log(LogLevel.INFO, 'PASS', LOG_ICONS.PASS, `   ${message}`);
  }

  fail(message: string, data?: Record<string, unknown>): void {
    this.log(LogLevel.ERROR, 'FAIL', LOG_ICONS.FAIL, `   ${message}`, data);
  }

  scenario(name: string, tags?: string[]): void {
    const tagStr = tags?.length ? ` | Tags: ${tags.join(', ')}` : '';
    this.log(LogLevel.INFO, 'SCENARIO', LOG_ICONS.SCENARIO, `Scenario: ${name}${tagStr}`);
  }

  suite(message: string, data?: Record<string, unknown>): void {
    this.log(LogLevel.INFO, 'SUITE', LOG_ICONS.SUITE, message, data);
  }

  retry(attempt: number, maxRetries: number, message: string): void {
    this.log(LogLevel.WARN, 'RETRY', LOG_ICONS.RETRY, `   Retry ${attempt}/${maxRetries}: ${message}`);
  }

  browser(message: string): void {
    this.log(LogLevel.INFO, 'BROWSER', LOG_ICONS.BROWSER, `   ${message}`);
  }

  navigate(url: string): void {
    this.log(LogLevel.INFO, 'NAVIGATE', LOG_ICONS.NAVIGATE, `   Navigated to: ${url}`);
  }

  click(target: string): void {
    this.log(LogLevel.INFO, 'CLICK', LOG_ICONS.CLICK, `   Clicked: ${target}`);
  }

  /**
   * Get all collected log entries
   */
  getEntries(): LogEntry[] {
    return [...this.logEntries];
  }

  /**
   * Clear collected entries
   */
  clearEntries(): void {
    this.logEntries = [];
  }
}

// Singleton default logger
const logger = new Logger();

export { Logger, logger };
export default logger;
