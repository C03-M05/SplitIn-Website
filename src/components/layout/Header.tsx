import { Container } from '../ui/Container';
import { SegmentedControl } from '../ui/SegmentedControl';
import type { Locale, Theme } from '../../hooks/usePreferences';
import type { en } from '../../content/locales/en';

export function Header({ locale, setLocale, theme, setTheme, copy }: {
  locale: Locale; setLocale: (locale: Locale) => void; theme: Theme; setTheme: (theme: Theme) => void; copy: typeof en;
}) {
  return (
    <header className="border-b border-line bg-surface/60 backdrop-blur-xl">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-5">
        <a href="/" aria-label="SplitIn" className="flex items-center gap-3 text-2xl font-bold tracking-tight">
          <img src={`/assets/brand/icon-${theme}.jpg`} alt="" width="44" height="44" className="rounded-xl" />SplitIn
        </a>
        <nav className="flex flex-wrap items-center gap-3 sm:gap-6" aria-label={locale === 'en' ? 'Main navigation' : 'Navigasi utama'}>
          <a href="/#about" className="hidden py-2 text-sm font-medium sm:block">{copy.aboutLabel}</a>
          <a href="/#features" className="hidden py-2 text-sm font-medium sm:block">{copy.featuresLabel}</a>
          <a href="/support/" className="py-2 text-sm font-medium">{copy.supportLabel}</a>
          <SegmentedControl value={locale} onChange={setLocale} label={locale === 'en' ? 'Language' : 'Bahasa'} options={[{ value: 'en', label: 'EN' }, { value: 'id', label: 'ID' }]} />
          <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={copy.themeLabel} aria-pressed={theme === 'dark'} className="flex size-11 items-center justify-center rounded-full border border-line text-xl">
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>
        </nav>
      </Container>
    </header>
  );
}
