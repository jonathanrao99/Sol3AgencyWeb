import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { benefits } from "@/lib/content/home";

export function BenefitsGrid() {
  return (
    <section className="py-16 tablet:py-20">
      <Container>
        <Reveal>
          <SectionTitle
            line1={benefits.titleLine1}
            line2={benefits.titleLine2}
            pre={benefits.pre}
          />
        </Reveal>
        <div className="mt-12 grid gap-5 tablet:grid-cols-2 desktop:grid-cols-4">
          {benefits.items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 0.04}>
              <div className="h-full rounded-[var(--radius-card)] border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
                <h3 className="font-heading text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
