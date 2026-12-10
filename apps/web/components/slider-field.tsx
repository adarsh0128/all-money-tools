'use client';

import type { InputHTMLAttributes } from 'react';
import { NumberField } from './number-field';

type SliderFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'type'> & {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  error?: string;
};

/** Slider and typed field always share the same value. */
export function SliderField({ label, value, onChange, min, max, step = 1, unit, error, id, ...props }: SliderFieldProps) {
  return (
    <div className="grid gap-3">
      <NumberField label={label} value={value} onChange={onChange} unit={unit} error={error} id={id} {...props} />
      <input
        aria-label={`${label} slider`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.min(max, Math.max(min, value))}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-2 w-full cursor-pointer accent-brand"
      />
      <div className="flex justify-between text-xs text-text-secondary">
        <span>{min}{unit}</span><span>{max}{unit}</span>
      </div>
    </div>
  );
}
