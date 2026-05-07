import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import type { FaqItem } from "@/lib/content/faq";

export function FaqSection({
  pre,
  titleLine1,
  titleLine2,
  items,
}: {
  pre: string;
  titleLine1: string;
  titleLine2: string;
  items: FaqItem[];
}) {
  return (
    <section className="py-20" id="faq">
      <Container>
        <Reveal>
          <SectionTitle
            line1={titleLine1}
            line2={titleLine2}
            pre={pre}
            size="faq"
          />
        </Reveal>
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {items.map((item, i) => (
            <Reveal key={item.question} delay={i * 0.05}>
              <details className="group rounded-[var(--radius-card)] border border-border bg-surface p-5 shadow-[var(--shadow-card)] open:shadow-md">
                <summary className="cursor-pointer list-none font-medium text-ink [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-4">
                    {item.question}
                    <span
                      aria-hidden
                      className="mt-1 inline-block text-xl leading-none text-ink-muted transition group-open:rotate-45"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
                  {item.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
