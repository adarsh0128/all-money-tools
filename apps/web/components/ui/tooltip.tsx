'use client';

import type { HTMLAttributes, ReactNode } from 'react';

type TooltipProps = {
  content: ReactNode;
  children: ReactNode;
  className?: string;
  side?: 'top' | 'bottom';
};
export function Tooltip({ content, children, className = '', side = 'top' }: TooltipProps) {
  return (
    <span className={`group relative inline-flex ${className}`}>
      {children}
      <span
        role="tooltip"
        className={`pointer-events-none absolute left-1/2 z-20 w-max max-w-56 -translate-x-1/2 rounded-md bg-text-primary px-2.5 py-1.5 text-xs text-background opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 ${side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'}`}
      >
        {content}
      </span>
    </span>
  );
}
export function TooltipTrigger(props: HTMLAttributes<HTMLSpanElement>) {
  return <span tabIndex={0} {...props} />;
}
