'use client';

import { useState } from 'react';
import { AmountInWords } from '@/components/amount-in-words';
import { NumberField } from '@/components/number-field';
import { SliderField } from '@/components/slider-field';
import { ThemeToggle } from '@/components/theme-toggle';

// Metadata cannot be exported from a client component; the route title is set by the root template for now.
export default function DesignPage() {
  const [amount, setAmount] = useState(1250000);
  const [rate, setRate] = useState(12);

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-10 sm:py-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-brand">AllMoneyTools · Stage 2</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Design system</h1>
          <p className="mt-2 max-w-2xl text-text-secondary">One place to review the visual building blocks used across every calculator.</p>
        </div>
        <ThemeToggle />
      </div>

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[16px] border border-border bg-surface p-5 shadow-sm">
          <h2 className="text-xl font-semibold">Inputs</h2>
          <div className="mt-5 grid gap-6">
            <NumberField label="Investment amount" value={amount} onChange={setAmount} unit="₹" min={0} />
            <SliderField label="Expected return" value={rate} onChange={setRate} min={1} max={30} unit="%" />
          </div>
        </div>

        <div className="rounded-[16px] border border-border bg-surface p-5 shadow-sm">
          <h2 className="text-xl font-semibold">Result card</h2>
          <p className="mt-1 text-sm text-text-secondary">Numbers use tabular figures and Indian formatting.</p>
          <div className="mt-6 rounded-[10px] bg-background p-5">
            <p className="text-sm text-text-secondary">Example amount</p>
            <p className="tnum mt-1 text-4xl font-semibold text-brand">₹{amount.toLocaleString('en-IN')}</p>
            <AmountInWords value={amount} />
            <div className="mt-5 flex flex-wrap gap-3">
              <button className="rounded-[10px] bg-brand px-4 py-2.5 font-medium text-white transition hover:opacity-90">Primary action</button>
              <button className="rounded-[10px] border border-border px-4 py-2.5 font-medium transition hover:bg-background">Secondary</button>
              <button disabled className="rounded-[10px] border border-border px-4 py-2.5 font-medium opacity-50">Disabled</button>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-[16px] border border-border bg-surface p-5 shadow-sm">
        <h2 className="text-xl font-semibold">Colour tokens</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {[
            ['background', 'var(--background)'], ['surface', 'var(--surface)'], ['border', 'var(--border)'],
            ['brand', 'var(--brand)'], ['positive', 'var(--positive)'], ['negative', 'var(--negative)'], ['warning', 'var(--warning)'],
          ].map(([name, color]) => (
            <div key={name} className="rounded-[10px] border border-border p-2">
              <div className="h-14 rounded-md border border-border" style={{ background: color }} />
              <p className="mt-2 text-xs font-medium">{name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-[16px] border border-border bg-surface p-5 shadow-sm">
        <h2 className="text-xl font-semibold">States to review</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {['Default', 'Hover', 'Focus', 'Error'].map((state) => (
            <div key={state} className="rounded-[10px] border border-border p-4">
              <p className="text-sm font-medium">{state}</p>
              <p className="mt-2 text-sm text-text-secondary">Every interactive control must have a visible, keyboard-friendly state.</p>
            </div>
          ))}
        </div>
      </section>

      <p className="mt-8 text-sm text-text-secondary">Check this page at 360px width, with keyboard navigation, and in Light, Dark, and System themes.</p>
    </main>
  );
}
