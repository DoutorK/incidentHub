/**
 * Value Object enumeration para níveis de log.
 * Garante que apenas valores válidos sejam usados.
 */
export enum LogLevelEnum {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  FATAL = 'FATAL',
}

/**
 * Value Object: LogLevel
 * Representa o nível de severidade de um log.
 * Fornece métodos para validação e comparação de níveis de log.
 */
export class LogLevel {
  constructor(private readonly level: LogLevelEnum) {}

  static create(level: string): LogLevel {
    const normalized = level.toUpperCase();
    if (!Object.values(LogLevelEnum).includes(normalized as LogLevelEnum)) {
      throw new Error(`Invalid log level: ${level}`);
    }
    return new LogLevel(normalized as LogLevelEnum);
  }

  isError(): boolean {
    return [LogLevelEnum.ERROR, LogLevelEnum.FATAL].includes(this.level);
  }

  getValue(): LogLevelEnum {
    return this.level;
  }

  equals(other: LogLevel): boolean {
    return this.level === other.level;
  }

  toString(): string {
    return this.level;
  }
}