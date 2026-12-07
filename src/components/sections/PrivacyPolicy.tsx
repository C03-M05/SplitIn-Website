import { Container } from '../ui/Container';
import { site } from '../../config/site';
import type { en } from '../../content/locales/en';

export function PrivacyPolicy({ copy }: { copy: typeof en }) {
  return (
    <section id="privacy" aria-labelledby="privacy-title" className="scroll-mt-8 py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h1 id="privacy-title" className="text-3xl font-bold tracking-tight sm:text-4xl">{copy.privacyLabel}</h1>
        <p className="mt-3 text-sm text-ink-muted">{copy.privacy.updated}</p>
        <p className="mt-6 leading-relaxed text-ink-muted">{copy.privacy.intro}</p>
        <div className="mt-8 space-y-7">
          {copy.privacy.sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-semibold">{section.title}</h2>
              <p className="mt-2 leading-relaxed text-ink-muted">{section.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 leading-relaxed">{copy.privacy.contact}{' '}<a href={`mailto:${site.supportEmail}`} className="break-all text-accent-ink underline underline-offset-4">{site.supportEmail}</a></p>
      </Container>
    </section>
  );
}
