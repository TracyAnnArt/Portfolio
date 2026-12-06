import { useEffect, useState } from 'react';

const THEMES = [
  { id: 'dark', label: 'Night', swatch: '#121411' },
  { id: 'paper', label: 'White', swatch: '#f7f7f3' },
  { id: 'sand', label: 'Cream', swatch: '#efe4d0' },
] as const;
type Theme = (typeof THEMES)[number]['id'];

/** Cycles the site palette (Night by default, then White and Cream) and remembers the choice. */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme as Theme) || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', THEMES.find((t) => t.id === theme)!.swatch);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* private mode */
    }
  }, [theme]);

  const index = THEMES.findIndex((t) => t.id === theme);
  const next = THEMES[(index + 1) % THEMES.length];

  return (
    <button
      type="button"
      className={className}
      onClick={() => setTheme(next.id)}
      aria-label={`Color palette: ${THEMES[index].label}. Switch to ${next.label}`}
      title={`Switch to ${next.label}`}
    >
      <span aria-hidden="true" style={{ display: 'inline-flex', gap: '0.2rem' }}>
        {THEMES.map((t) => (
          <span
            key={t.id}
            style={{
              width: '0.7rem',
              height: '0.7rem',
              borderRadius: '50%',
              background: t.swatch,
              border: '1px solid var(--line)',
              outline: t.id === theme ? '1px solid var(--ink)' : 'none',
              outlineOffset: '0.1rem',
            }}
          />
        ))}
      </span>
    </button>
  );
}
