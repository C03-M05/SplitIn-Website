import { AppStoreBadge } from '../apple/AppStoreBadge';
import { Container } from '../ui/Container';
import type { en } from '../../content/locales/en';

export function Hero({ copy }: { copy: typeof en }) {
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
        <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-line shadow-2xl shadow-black/10">
          <img src="/assets/photography/splitin-cafe-hero.png" alt={copy.heroPhotoAlt} width="1122" height="1402" fetchPriority="high" className="h-auto w-full" />
        </div>
      </Container>
    </section>
  );
}
