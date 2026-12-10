'use client';

import { useId, useState } from 'react';
import type { ReactNode } from 'react';

type TabsProps = { defaultValue: string; children: ReactNode; className?: string; label?: string };
type TabsListProps = { children: ReactNode; className?: string };
type TabsTriggerProps = {
  value: string;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
};
type TabsContentProps = { value: string; children: ReactNode; className?: string };
type TabsContextValue = { value: string; setValue: (value: string) => void; id: string };
import { createContext, useContext } from 'react';
const TabsContext = createContext<TabsContextValue | null>(null);
function useTabs() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('Tabs components must be used inside Tabs.');
  return ctx;
}

export function Tabs({ defaultValue, children, className = '', label = 'Tabs' }: TabsProps) {
  const [value, setValue] = useState(defaultValue);
  const id = useId();
  return (
    <TabsContext.Provider value={{ value, setValue, id }}>
      <div className={className} aria-label={label}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}
export function TabsList({ children, className = '' }: TabsListProps) {
  return (
    <div
      role="tablist"
      className={`inline-flex items-center rounded-[10px] border border-border bg-background p-1 ${className}`}
    >
      {children}
    </div>
  );
}
export function TabsTrigger({ value, children, disabled, className = '' }: TabsTriggerProps) {
  const tabs = useTabs();
  const selected = tabs.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${tabs.id}-tab-${value}`}
      aria-selected={selected}
      aria-controls={`${tabs.id}-panel-${value}`}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      onClick={() => tabs.setValue(value)}
      onKeyDown={(event) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        const list = event.currentTarget.closest('[role="tablist"]');
        const items = Array.from(
          list?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)') ?? [],
        );
        const index = items.indexOf(event.currentTarget);
        const next =
          event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? items.length - 1
              : (index + (event.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
        event.preventDefault();
        items[next]?.focus();
        items[next]?.click();
      }}
      className={`rounded-[8px] px-3 py-2 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50 ${selected ? 'bg-surface text-text-primary shadow-sm' : 'text-text-secondary hover:text-text-primary'} ${className}`}
    >
      {children}
    </button>
  );
}
export function TabsContent({ value, children, className = '' }: TabsContentProps) {
  const tabs = useTabs();
  if (tabs.value !== value) return null;
  return (
    <div
      role="tabpanel"
      id={`${tabs.id}-panel-${value}`}
      aria-labelledby={`${tabs.id}-tab-${value}`}
      tabIndex={0}
      className={`mt-3 outline-none focus-visible:ring-2 focus-visible:ring-brand ${className}`}
    >
      {children}
    </div>
  );
}
