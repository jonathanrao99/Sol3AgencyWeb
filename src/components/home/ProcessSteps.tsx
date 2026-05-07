import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { process } from "@/lib/content/home";

export function ProcessSteps() {
  return (
    <section className="py-16 tablet:py-20">
      <Container>
        <Reveal>
          <SectionTitle
            line1={process.titleLine1}
            line2={process.titleLine2}
            pre={process.pre}
          />
        </Reveal>
        <div className="mt-12 grid gap-6 tablet:grid-cols-3">
          {process.steps.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.08}>
              <div className="h-full rounded-[var(--radius-card)] border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Step
                </p>
                <p className="mt-2 text-3xl font-medium text-ink">{s.step}</p>
                <h3 className="font-heading mt-4 text-xl font-semibold text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
