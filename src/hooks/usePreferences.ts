import { useEffect, useState } from 'react';

export type Locale = 'en' | 'id';
export type Theme = 'light' | 'dark';

function readPreference(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

export function usePreferences(page: 'home' | 'support' | 'privacy' = 'home') {
  const [locale, setLocale] = useState<Locale>(() => readPreference('splitin-language') === 'id' ? 'id' : 'en');
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = readPreference('splitin-theme');
    return saved === 'light' || saved === 'dark' ? saved : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.lang = locale;
    const pageTitle = page === 'support' ? (locale === 'en' ? 'Support' : 'Bantuan') : page === 'privacy' ? (locale === 'en' ? 'Privacy Policy' : 'Kebijakan Privasi') : null;
    document.title = pageTitle ? `${pageTitle} — SplitIn` : locale === 'en' ? 'SplitIn — Shared bills. Made simple.' : 'SplitIn — Tagihan bersama. Jadi lebih mudah.';
    try { localStorage.setItem('splitin-language', locale); } catch { /* Storage may be disabled. */ }
  }, [locale, page]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('splitin-theme', theme); } catch { /* Storage may be disabled. */ }
  }, [theme]);

  return { locale, setLocale, theme, setTheme };
}
