import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { portfolioPreview } from "@/lib/content/home";
import { projectSummaries } from "@/lib/content/projects";

export function PortfolioPreview() {
  return (
    <section className="py-16 tablet:py-20">
      <Container>
        <Reveal>
          <SectionTitle
            line1={portfolioPreview.titleOurWorkLine1}
            line2={portfolioPreview.titleOurWorkLine2}
            pre={portfolioPreview.preOurWork}
          />
        </Reveal>
        <Reveal className="mt-10">
          <p className="text-center text-sm font-medium uppercase tracking-widest text-ink-muted">
            {portfolioPreview.prePortfolio}
          </p>
          <h2 className="font-heading mt-3 text-center text-3xl font-medium tracking-tight text-ink tablet:text-4xl desktop:text-5xl">
            {portfolioPreview.titlePortfolio}
          </h2>
          <div className="mt-8 flex justify-center">
            <ButtonLink href={portfolioPreview.viewAll.href} variant="secondary">
              {portfolioPreview.viewAll.label}
            </ButtonLink>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-6 tablet:grid-cols-2">
          {projectSummaries.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link
                className="group block overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:shadow-lg"
                href={p.href}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-page">
                  <Image
                    alt={p.imageAlt}
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                    fill
                    sizes="(max-width: 810px) 100vw, 50vw"
                    src={p.image}
                  />
                </div>
                <div className="p-5">
                  <p className="font-heading text-lg font-semibold text-ink group-hover:underline">
                    {p.title}
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">{p.subtitle}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
