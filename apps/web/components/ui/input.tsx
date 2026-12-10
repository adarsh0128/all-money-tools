import type { InputHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & { error?: string };
export function Input({
  className = '',
  id,
  error,
  'aria-describedby': describedBy,
  ...props
}: InputProps) {
  const errorId = error && id ? `${id}-error` : undefined;
  return (
    <>
      <input
        id={id}
        aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={[describedBy, errorId].filter(Boolean).join(' ') || undefined}
        className={`min-h-11 w-full rounded-[10px] border bg-surface px-3 py-2.5 text-text-primary placeholder:text-text-secondary outline-none transition focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 ${error ? 'border-negative' : 'border-border'} ${className}`}
        {...props}
      />
      {error && errorId ? (
        <p id={errorId} className="mt-1.5 text-sm text-negative" role="alert">
          {error}
        </p>
      ) : null}
    </>
  );
}
