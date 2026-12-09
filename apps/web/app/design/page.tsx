import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Design System',
};

// Placeholder for the Stage 2 living style guide. For now it just confirms
// the CSS-variable tokens and dark-mode flip work.
export default function DesignPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-4 py-16">
      <h1 className="text-3xl font-semibold">Design System</h1>
      <p className="mt-2 text-text-secondary">
        The living style guide (all components in all states) is built in Stage 2. This page is a
        placeholder to verify the token system.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ['background', 'var(--background)'],
          ['surface', 'var(--surface)'],
          ['brand', 'var(--brand)'],
          ['positive', 'var(--positive)'],
        ].map(([name, value]) => (
          <div key={name} className="rounded-[16px] border border-border p-4">
            <div
              className="h-16 rounded-[10px] border border-border"
              style={{ background: value }}
            />
            <p className="mt-2 text-sm font-medium">{name}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
