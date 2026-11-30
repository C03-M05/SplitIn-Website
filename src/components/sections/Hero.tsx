import { AppStoreBadge } from '../apple/AppStoreBadge';
import { Container } from '../ui/Container';
import type { en } from '../../content/locales/en';
import type { Theme } from '../../hooks/usePreferences';

export function Hero({ copy, theme }: { copy: typeof en; theme: Theme }) {
  return (
    <section id="about" className="scroll-mt-8 py-16 sm:py-24 lg:py-28" aria-labelledby="hero-title">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div>
          <p className="mb-6 text-sm font-semibold text-accent-ink">{copy.eyebrow}</p>
          <h1 id="hero-title" className="whitespace-pre-line text-5xl font-bold leading-[1.04] tracking-[-0.055em] sm:text-7xl">{copy.headline}</h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-muted">{copy.description}</p>
          <div className="mt-8"><AppStoreBadge alt={copy.badgeAlt} /></div>
          <p className="mt-4 text-sm text-ink-muted">{copy.currencyNote}</p>
        </div>
        <img src={`/assets/brand/icon-${theme}.jpg`} alt={copy.iconAlt} width="1024" height="1024" fetchPriority="high" className="mx-auto w-full max-w-sm rounded-[22%] shadow-2xl shadow-black/10" />
      </Container>
    </section>
  );
}
