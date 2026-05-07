import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import type { CaseStudy } from "@/lib/content/projects";

export function CaseStudyView({ study }: { study: CaseStudy }) {
  return (
    <>
      <section className="py-10 tablet:py-14">
        <Container>
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-ink-muted">
              {study.clientLabel}
            </p>
            <h1 className="font-heading mt-4 text-4xl font-medium tracking-tight text-ink tablet:text-5xl desktop:text-6xl">
              {study.title}
            </h1>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-muted">
              {study.description}
            </p>
            <dl className="mt-8 grid gap-4 border-y border-border py-6 text-sm tablet:grid-cols-3">
              <div>
                <dt className="text-ink-muted">Year</dt>
                <dd className="mt-1 font-medium text-ink">{study.year}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">Timeline</dt>
                <dd className="mt-1 font-medium text-ink">{study.timeline}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">Services</dt>
                <dd className="mt-1 font-medium text-ink">{study.services}</dd>
              </div>
            </dl>
          </Reveal>
        </Container>
      </section>
      <section className="pb-6">
        <Container>
          <Reveal>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-card)] border border-border shadow-[var(--shadow-card)]">
              <Image
                alt={study.imageAlt}
                className="object-cover"
                fill
                priority
                sizes="100vw"
                src={study.heroImage}
              />
            </div>
          </Reveal>
        </Container>
      </section>
      <section className="py-12">
        <Container>
          <div className="grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
            {study.gallery.map((src, i) => (
              <Reveal key={src} delay={i * 0.05}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] border border-border bg-page shadow-sm">
                  <Image
                    alt={`${study.title} gallery ${i + 1}`}
                    className="object-cover"
                    fill
                    sizes="(max-width: 810px) 100vw, 33vw"
                    src={src}
                  />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <ButtonLink href="/book-a-call" variant="navDark">
              Book a call
            </ButtonLink>
            {study.ctaSecondary ? (
              <ButtonLink
                external
                href={study.ctaSecondary.href}
                variant="navLight"
              >
                {study.ctaSecondary.label}
              </ButtonLink>
            ) : null}
            <Link
              className="inline-flex items-center rounded-[12px] px-5 py-3 text-[15px] font-medium text-ink underline-offset-4 hover:underline"
              href="/projects"
            >
              All projects
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
