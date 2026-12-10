'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('system');

  useEffect(() => {
    const stored = window.localStorage.getItem('theme') as Theme | null;
    const next = stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'system';
    setTheme(next);
    applyTheme(next);
  }, []);

  function changeTheme(next: Theme) {
    setTheme(next);
    window.localStorage.setItem('theme', next);
    applyTheme(next);
  }

  return (
    <label className="flex items-center gap-2 text-sm text-text-secondary">
      <span className="sr-only">Colour theme</span>
      <select
        aria-label="Colour theme"
        value={theme}
        onChange={(event) => changeTheme(event.target.value as Theme)}
        className="rounded-[10px] border border-border bg-surface px-3 py-2 text-text-primary outline-none focus:ring-2 focus:ring-brand"
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}

function applyTheme(theme: Theme) {
  const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
}
