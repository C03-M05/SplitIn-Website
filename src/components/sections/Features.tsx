import { Container } from '../ui/Container';
import type { en } from '../../content/locales/en';

export function Features({ copy }: { copy: typeof en }) {
  return (
    <section id="features" aria-labelledby="features-title" className="feature-band scroll-mt-8 py-20">
      <Container>
        <h2 id="features-title" className="max-w-xl text-3xl font-bold tracking-tight text-brand sm:text-4xl">{copy.featuresTitle}</h2>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:gap-x-20">
          {copy.features.map(feature => (
            <article key={feature.title} className="border-t border-line pt-6">
              <h3 className="text-xl font-semibold tracking-tight">{feature.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-ink-muted">{feature.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
