import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { testimonials } from "@/lib/content/home";

export function Testimonials() {
  return (
    <section className="py-16 tablet:py-20">
      <Container>
        <Reveal>
          <SectionTitle
            line1={testimonials.titleLine1}
            line2={testimonials.titleLine2}
            pre={testimonials.pre}
          />
        </Reveal>
        <div className="mt-12 grid gap-6 tablet:grid-cols-3">
          {testimonials.items.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <figure className="flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
                <blockquote className="flex-1 text-[15px] leading-relaxed text-ink-muted">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  {t.initials ? (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
                      {t.initials}
                    </span>
                  ) : null}
                  <div>
                    <p className="font-heading font-semibold text-ink">
                      {t.name}
                    </p>
                    <p className="text-sm text-ink-muted">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
