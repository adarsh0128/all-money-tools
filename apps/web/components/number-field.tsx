import type { InputHTMLAttributes } from 'react';
import { formatINR } from '@allmoneytools/engine';

type NumberFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'type'> & {
  label: string;
  value: number;
  onChange: (value: number) => void;
  error?: string;
  unit?: string;
};

/** A labelled money/number input with Indian digit grouping. */
export function NumberField({ label, value, onChange, error, unit, id, ...props }: NumberFieldProps) {
  const inputId = id ?? label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <div className="grid gap-2">
      <label htmlFor={inputId} className="text-sm font-medium text-text-primary">{label}</label>
      <div className="relative">
        {unit ? <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-text-secondary">{unit}</span> : null}
        <input
          {...props}
          id={inputId}
          type="text"
          inputMode="decimal"
          value={value === 0 ? '0' : formatINR(value).replace(/^₹/, '')}
          onChange={(event) => {
            const raw = event.target.value.replace(/,/g, '').replace(/[^0-9.-]/g, '');
            const parsed = raw === '' || raw === '-' ? 0 : Number(raw);
            onChange(Number.isFinite(parsed) ? parsed : 0);
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`tnum w-full rounded-[10px] border bg-surface px-3 py-3 text-text-primary outline-none transition focus:ring-2 focus:ring-brand ${unit ? 'pl-10' : ''} ${error ? 'border-negative' : 'border-border'}`}
        />
      </div>
      {error ? <p id={`${inputId}-error`} className="text-sm text-negative" role="alert">{error}</p> : null}
    </div>
  );
}
