import * as Accordion from '@radix-ui/react-accordion';
import { Container } from '../ui/Container';
import type { en } from '../../content/locales/en';

export function Faq({ copy }: { copy: typeof en }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-8 py-20">
      <Container className="max-w-3xl">
        <h2 id="faq-title" className="mb-8 text-3xl font-bold tracking-tight text-brand sm:text-4xl">{copy.faqTitle}</h2>
        <Accordion.Root type="single" collapsible>
          {copy.faqs.map((faq, index) => (
            <Accordion.Item key={index} value={`faq-${index}`} className="border-b border-line">
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 py-6 text-left text-base font-semibold">
                  {faq.question}<span aria-hidden="true" className="text-xl text-accent-ink group-data-[state=open]:rotate-45">+</span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="pb-6 leading-relaxed text-ink-muted">{faq.answer}</Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </Container>
    </section>
  );
}
