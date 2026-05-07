import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { projectSummaries, projectsListing } from "@/lib/content/projects";

export function ProjectsListing() {
  return (
    <section className="py-14 tablet:py-20">
      <Container>
        <Reveal className="text-left desktop:text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-ink-muted">
            {projectsListing.pre}
          </p>
          <h1 className="font-heading mt-4 text-[48px] font-medium leading-none tracking-[-0.04em] text-ink tablet:text-[60px] desktop:text-[80px]">
            <span className="font-heading">{projectsListing.titleBefore} </span>
            <span className="font-display italic">{projectsListing.titleAccent} </span>
            <span className="font-heading">{projectsListing.titleAfter}</span>
          </h1>
        </Reveal>
        <div className="mt-14 grid gap-6 tablet:grid-cols-2">
          {projectSummaries.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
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
