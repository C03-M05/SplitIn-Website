import { en } from '../content/locales/en';
import { id } from '../content/locales/id';
import { usePreferences } from '../hooks/usePreferences';
import { Header } from '../components/layout/Header';
import { Hero } from '../components/sections/Hero';
import { AppPreview } from '../components/sections/AppPreview';
import { Features } from '../components/sections/Features';
import { Faq } from '../components/sections/Faq';
import { Container } from '../components/ui/Container';

export function App() {
  const preferences = usePreferences();
  const copy = preferences.locale === 'en' ? en : id;
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:rounded-xl focus:bg-surface focus:p-4">{copy.skip}</a>
      <Header {...preferences} copy={copy} />
      <main id="main">
        <Hero copy={copy} theme={preferences.theme} />
        <AppPreview copy={copy} />
        <Features copy={copy} />
        <Faq copy={copy} />
      </main>
      <footer className="border-t border-line py-8">
        <Container className="flex flex-wrap justify-between gap-4 text-sm text-ink-muted">
          <p>© {new Date().getFullYear()} SplitIn</p><p>{copy.footer}</p>
        </Container>
      </footer>
    </>
  );
}
