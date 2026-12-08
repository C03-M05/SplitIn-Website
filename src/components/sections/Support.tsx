import { Container } from '../ui/Container';
import { site } from '../../config/site';
import type { en } from '../../content/locales/en';

export function Support({ copy }: { copy: typeof en }) {
  return (
    <section id="support" aria-labelledby="support-title" className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        <p className="mb-3 text-sm font-semibold text-accent-ink">{copy.supportLabel}</p>
        <h1 id="support-title" className="text-3xl font-bold tracking-tight sm:text-4xl">{copy.support.title}</h1>
        <p className="mt-5 leading-relaxed text-ink-muted">{copy.support.description}</p>
        <a href={`mailto:${site.supportEmail}`} className="mt-7 inline-flex min-h-11 items-center rounded-full bg-brand px-6 py-3 font-semibold text-black">{copy.support.action}</a>
        <p className="mt-4"><a href={`mailto:${site.supportEmail}`} className="break-all text-accent-ink underline underline-offset-4">{site.supportEmail}</a></p>
        <p className="mt-6 text-sm leading-relaxed text-ink-muted">{copy.support.hint}</p>
        <div className="mt-12 border-t border-line pt-8">
          <h2 className="text-2xl font-semibold tracking-tight">{copy.support.guideTitle}</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">{copy.support.guideIntro}</p>
          <ol className="mt-6 list-decimal space-y-4 pl-6 leading-relaxed text-ink-muted">
            {copy.support.steps.map(step => <li key={step} className="pl-2">{step}</li>)}
          </ol>
        </div>
      </Container>
    </section>
  );
}
