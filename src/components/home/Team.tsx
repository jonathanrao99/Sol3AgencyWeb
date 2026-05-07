import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { team } from "@/lib/content/home";

export function Team() {
  return (
    <section className="py-16 tablet:py-20">
      <Container>
        <Reveal>
          <SectionTitle line1={team.titleLine1} line2={team.titleLine2} />
        </Reveal>
        <div className="mx-auto mt-10 flex max-w-xl flex-col gap-4 tablet:max-w-2xl tablet:flex-row tablet:justify-center tablet:gap-8">
          {team.members.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.06}>
              <a
                className="flex flex-1 flex-col rounded-[var(--radius-card)] border border-border bg-surface p-6 text-center shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:shadow-md"
                href={m.href}
                rel="noopener"
                target="_blank"
              >
                <span className="font-heading text-lg font-semibold text-ink">
                  {m.name}
                </span>
                <span className="mt-1 text-sm text-ink-muted">{m.role}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
