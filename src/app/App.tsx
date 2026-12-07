import { en } from '../content/locales/en';
import { id } from '../content/locales/id';
import { usePreferences } from '../hooks/usePreferences';
import { Header } from '../components/layout/Header';
import { Hero } from '../components/sections/Hero';
import { AppPreview } from '../components/sections/AppPreview';
import { Features } from '../components/sections/Features';
import { Support } from '../components/sections/Support';
import { PrivacyPolicy } from '../components/sections/PrivacyPolicy';
import { Faq } from '../components/sections/Faq';
import { Container } from '../components/ui/Container';

export function App() {
  const path = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '');
  const page = path === '/support' ? 'support' : path === '/privacy' ? 'privacy' : 'home';
  const preferences = usePreferences(page);
  const copy = preferences.locale === 'en' ? en : id;
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:rounded-xl focus:bg-surface focus:p-4">{copy.skip}</a>
      <Header {...preferences} copy={copy} />
      <main id="main" className="flex-1">
        {page !== 'home' && (
          <Container className="max-w-3xl pt-8">
            <a href="/" className="inline-flex min-h-11 items-center text-sm font-medium text-accent-ink underline underline-offset-4">{copy.backHome}</a>
          </Container>
        )}
        {page === 'home' && (
          <>
            <Hero copy={copy} />
            <AppPreview copy={copy} />
            <Features copy={copy} />
            <Faq copy={copy} />
          </>
        )}
        {page === 'support' && <Support copy={copy} />}
        {page === 'privacy' && <PrivacyPolicy copy={copy} />}
      </main>
      <footer className="border-t border-line py-8">
        <Container className="flex flex-wrap justify-between gap-4 text-sm text-ink-muted">
          <p>© {new Date().getFullYear()} SplitIn</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <a href="/support/" className="underline underline-offset-4">{copy.supportLabel}</a>
            <a href="/privacy/" className="underline underline-offset-4">{copy.privacyLabel}</a>
          </div>
          <p>{copy.footer}</p>
        </Container>
      </footer>
    </div>
  );
}
