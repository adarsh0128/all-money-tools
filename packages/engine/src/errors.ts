/**
 * Structured, human-readable error type used across the engine.
 * Every engine function must return a clear error (never a wrong number)
 * for invalid input — see PRD §12 task 5.
 */
export interface EngineError {
  code: string;
  message: string;
  field?: string;
}

export function invalidValue(field: string, message: string, code = 'invalid_value'): EngineError {
  return { code, message, field };
}

/** Wrap a raw value into an error result, or pass through the success value. */
export function err(code: string, message: string, field?: string): EngineError {
  return field ? invalidValue(field, message, code) : { code, message };
}
