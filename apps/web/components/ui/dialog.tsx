'use client';

import { useEffect, useId } from 'react';
import type { ReactNode } from 'react';

type DialogProps = { open: boolean; onOpenChange: (open: boolean) => void; children: ReactNode };
type DialogContentProps = {
  children: ReactNode;
  className?: string;
  titleId?: string;
  descriptionId?: string;
};
type DialogTitleProps = { children: ReactNode; className?: string; id?: string };
type DialogDescriptionProps = { children: ReactNode; className?: string; id?: string };
import { createContext, useContext } from 'react';
const DialogContext = createContext<{ onOpenChange: (open: boolean) => void } | null>(null);
export function Dialog({ open, onOpenChange, children }: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onOpenChange(false);
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
      previous?.focus();
    };
  }, [open, onOpenChange]);
  if (!open) return null;
  return <DialogContext.Provider value={{ onOpenChange }}>{children}</DialogContext.Provider>;
}
export function DialogContent({
  children,
  className = '',
  titleId,
  descriptionId,
}: DialogContentProps) {
  const dialog = useContext(DialogContext);
  const generatedId = useId();
  if (!dialog) throw new Error('DialogContent must be used inside an open Dialog.');
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) dialog.onOpenChange(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId ?? `${generatedId}-title`}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className={`max-h-[min(90vh,48rem)] w-full max-w-lg overflow-y-auto rounded-[16px] border border-border bg-surface p-6 text-text-primary shadow-xl outline-none ${className}`}
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return;
          const nodes = event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"])',
          );
          const first = nodes[0];
          const last = nodes[nodes.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}
export function DialogTitle({ children, className = '', id }: DialogTitleProps) {
  return (
    <h2 id={id} className={`text-lg font-semibold ${className}`}>
      {children}
    </h2>
  );
}
export function DialogDescription({ children, className = '', id }: DialogDescriptionProps) {
  return (
    <p id={id} className={`mt-2 text-sm text-text-secondary ${className}`}>
      {children}
    </p>
  );
}
export function DialogClose({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const dialog = useContext(DialogContext);
  if (!dialog) throw new Error('DialogClose must be used inside Dialog.');
  return (
    <button
      type="button"
      onClick={() => dialog.onOpenChange(false)}
      className={`rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${className}`}
    >
      {children}
    </button>
  );
}
