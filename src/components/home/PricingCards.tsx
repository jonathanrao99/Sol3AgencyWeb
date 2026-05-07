import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { pricing } from "@/lib/content/home";

export function PricingCards() {
  return (
    <section className="py-16 tablet:py-20">
      <Container>
        <Reveal>
          <SectionTitle
            line1={pricing.titleLine1}
            line2={pricing.titleLine2}
            pre={pricing.pre}
          />
        </Reveal>
        <div className="mt-12 grid gap-6 tablet:grid-cols-2">
          {pricing.packs.map((pack, i) => (
            <Reveal key={pack.name} delay={i * 0.06}>
              <div
                className={`flex h-full flex-col rounded-[var(--radius-card)] border bg-surface p-6 shadow-[var(--shadow-card)] tablet:p-8 ${
                  pack.featured
                    ? "border-ink ring-2 ring-ink/10"
                    : "border-border"
                }`}
              >
                <h3 className="font-heading text-2xl font-semibold text-ink">
                  {pack.name}
                </h3>
                <p className="mt-2 text-[15px] text-ink-muted">
                  {pack.description}
                </p>
                <ul className="mt-6 flex flex-1 flex-col gap-3 text-[15px] text-ink">
                  {pack.features.map((f) => (
                    <li className="flex gap-2" key={f}>
                      <span aria-hidden className="text-ink/40">
                        ✓
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ButtonLink href={pack.cta.href}>{pack.cta.label}</ButtonLink>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 grid gap-4 tablet:grid-cols-2">
          {pricing.addons.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.05}>
              <div className="rounded-[var(--radius-card)] border border-dashed border-border bg-surface/60 p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    {a.name}
                  </h3>
                  <span className="text-sm font-medium text-ink-muted">
                    {a.price}
                  </span>
                </div>
                <p className="mt-2 text-[15px] text-ink-muted">
                  {a.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
