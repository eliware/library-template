export interface GreetingLogger {
  debug(message: string, metadata?: unknown): unknown;
  info(message: string, metadata?: unknown): unknown;
  warn(message: string, metadata?: unknown): unknown;
  error(message: string, metadata?: unknown): unknown;
}

export interface CreateGreetingOptions {
  logger?: GreetingLogger;
}

export function createGreeting(name?: unknown, options?: CreateGreetingOptions): string;
