import { EngineError, invalidValue } from './errors.js';

/** A validated number: either a finite value or a structured error. */
export type ValidatedNumber = { ok: true; value: number } | { ok: false; error: EngineError };

/**
 * Validate that a value is a finite number within [min, max].
 * Negative inputs and NaN must produce a clear error, not a wrong result
 * (PRD §12 task 5).
 */
export function validateNumber(
  value: number,
  opts: { field: string; label: string; min: number; max: number },
): ValidatedNumber {
  const { field, label, min, max } = opts;
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return { ok: false, error: invalidValue(field, `${label} must be a valid number.`) };
  }
  if (value < min) {
    return {
      ok: false,
      error: invalidValue(field, `${label} must be at least ${min}.`),
    };
  }
  if (value > max) {
    return {
      ok: false,
      error: invalidValue(field, `${label} must be at most ${max}.`),
    };
  }
  return { ok: true, value };
}

export function validateInt(
  value: number,
  opts: { field: string; label: string; min: number; max: number },
): ValidatedNumber {
  const base = validateNumber(value, opts);
  if (base.ok && !Number.isInteger(base.value)) {
    return {
      ok: false,
      error: invalidValue(opts.field, `${opts.label} must be a whole number.`),
    };
  }
  return base;
}
