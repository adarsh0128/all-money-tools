import type { HTMLAttributes } from 'react';

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: 'default' | 'secondary' | 'outline' | 'positive' | 'negative' | 'warning';
};
const variants = {
  default: 'border-transparent bg-brand text-white',
  secondary: 'border-transparent bg-background text-text-secondary',
  outline: 'border-border bg-transparent text-text-primary',
  positive: 'border-transparent bg-positive/10 text-positive',
  negative: 'border-transparent bg-negative/10 text-negative',
  warning: 'border-transparent bg-warning/10 text-warning',
};
export function Badge({ variant = 'default', className = '', ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
