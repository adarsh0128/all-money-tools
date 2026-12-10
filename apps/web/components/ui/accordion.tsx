'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';

type AccordionProps = {
  children: ReactNode;
  className?: string;
  type?: 'single' | 'multiple';
  defaultValue?: string | string[];
  collapsible?: boolean;
};
type AccordionItemProps = { value: string; children: ReactNode; className?: string };
type AccordionTriggerProps = { children: ReactNode; className?: string };
type AccordionContentProps = { children: ReactNode; className?: string };

export function Accordion({
  children,
  className = '',
  type = 'single',
  defaultValue,
  collapsible = true,
}: AccordionProps) {
  const initial = Array.isArray(defaultValue) ? defaultValue : defaultValue ? [defaultValue] : [];
  const [openValues, setOpenValues] = useState<string[]>(initial);
  const toggle = (value: string) =>
    setOpenValues((current) => {
      const isOpen = current.includes(value);
      if (isOpen)
        return collapsible || type === 'multiple'
          ? current.filter((item) => item !== value)
          : current;
      return type === 'multiple' ? [...current, value] : [value];
    });
  return (
    <AccordionContext.Provider value={{ openValues, toggle }}>
      <div className={className}>{children}</div>
    </AccordionContext.Provider>
  );
}
import { createContext, useContext } from 'react';
const AccordionContext = createContext<{
  openValues: string[];
  toggle: (value: string) => void;
} | null>(null);
const ItemContext = createContext<{ value: string; contentId: string } | null>(null);
export function AccordionItem({ value, children, className = '' }: AccordionItemProps) {
  const context = useContext(AccordionContext);
  if (!context) throw new Error('AccordionItem must be used inside Accordion.');
  const contentId = `accordion-${value.replace(/[^a-zA-Z0-9_-]/g, '-')}`;
  return (
    <ItemContext.Provider value={{ value, contentId }}>
      <div className={`border-b border-border ${className}`}>{children}</div>
    </ItemContext.Provider>
  );
}
export function AccordionTrigger({ children, className = '' }: AccordionTriggerProps) {
  const item = useContext(ItemContext);
  const accordion = useContext(AccordionContext);
  if (!item || !accordion) throw new Error('AccordionTrigger must be inside AccordionItem.');
  const open = accordion.openValues.includes(item.value);
  return (
    <h3>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={item.contentId}
        onClick={() => accordion.toggle(item.value)}
        className={`flex min-h-12 w-full items-center justify-between py-3 text-left font-medium text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-brand ${className}`}
      >
        {children}
        <span aria-hidden="true" className="ml-3 text-text-secondary">
          {open ? '−' : '+'}
        </span>
      </button>
    </h3>
  );
}
export function AccordionContent({ children, className = '' }: AccordionContentProps) {
  const item = useContext(ItemContext);
  const accordion = useContext(AccordionContext);
  if (!item || !accordion) throw new Error('AccordionContent must be inside AccordionItem.');
  if (!accordion.openValues.includes(item.value)) return null;
  return (
    <div
      id={item.contentId}
      role="region"
      className={`pb-4 text-sm text-text-secondary ${className}`}
    >
      {children}
    </div>
  );
}
