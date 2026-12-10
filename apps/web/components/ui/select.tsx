import type { SelectHTMLAttributes } from 'react';

type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;
export function Select({ className = '', children, ...props }: SelectProps) {
  return (
    <select
      className={`min-h-11 w-full rounded-[10px] border border-border bg-surface px-3 py-2.5 text-text-primary outline-none transition focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}
