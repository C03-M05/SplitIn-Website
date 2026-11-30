import { Container } from '../ui/Container';
import type { en } from '../../content/locales/en';

const screenshots = ['create-group.jpg', 'split-by-item.jpg', 'repayment-summary.jpg'];

export function AppPreview({ copy }: { copy: typeof en }) {
  return (
    <section id="preview" aria-labelledby="preview-title" className="pb-20 pt-4 sm:pb-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="preview-title" className="text-3xl font-bold tracking-tight sm:text-4xl">{copy.previewTitle}</h2>
          <p className="mt-4 leading-relaxed text-ink-muted">{copy.previewDescription}</p>
        </div>
        <img src="/assets/screenshots/splitin-overview.jpg" alt={copy.overviewAlt} width="1600" height="900" loading="lazy" decoding="async" className="mt-10 h-auto w-full rounded-3xl sm:mt-12" />
        <p id="preview-hint" className="mt-10 text-sm text-ink-muted md:hidden">{copy.previewHint}</p>
        <div role="region" aria-labelledby="preview-title" aria-describedby="preview-hint" tabIndex={0}
          className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto rounded-3xl pb-5 md:mt-14 md:grid md:grid-cols-3 md:overflow-visible">
          {copy.previewScreens.map((screen, index) => (
            <figure key={screenshots[index]} className="flex w-[85%] max-w-sm shrink-0 snap-center flex-col rounded-3xl bg-surface-secondary p-5 sm:w-[65%] md:w-auto md:max-w-none lg:p-7">
              <figcaption className="mb-7">
                <h3 className="text-xl font-semibold tracking-tight">{screen.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">{screen.description}</p>
              </figcaption>
              <img src={`/assets/screenshots/${screenshots[index]}`} alt={screen.alt} width="589" height="1280" loading="lazy" decoding="async" className="mt-auto h-auto w-full rounded-2xl" />
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
