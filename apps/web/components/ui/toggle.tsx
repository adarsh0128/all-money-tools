'use client';

import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';

type ToggleProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role'> & { label: string };
export function Toggle({ label, className = '', id, ...props }: ToggleProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <label
      htmlFor={inputId}
      className={`inline-flex min-h-11 cursor-pointer items-center gap-3 ${props.disabled ? 'cursor-not-allowed opacity-50' : ''} ${className}`}
    >
      <input {...props} id={inputId} type="checkbox" role="switch" className="peer sr-only" />
      <span
        aria-hidden="true"
        className="relative h-6 w-11 rounded-full border border-border bg-background transition after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-text-secondary after:transition peer-checked:bg-brand peer-checked:after:translate-x-5 peer-checked:after:bg-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand peer-focus-visible:ring-offset-2"
      />
      <span className="text-sm font-medium text-text-primary">{label}</span>
    </label>
  );
}
