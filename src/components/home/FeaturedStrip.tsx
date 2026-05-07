import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { featuredStrip } from "@/lib/content/home";

/** “featured in · Built At Lightspeed” — matches live Framer template. */
export function FeaturedStrip() {
  return (
    <section className="py-10">
      <Container>
        <Reveal>
          <p className="text-center text-sm font-medium uppercase tracking-widest text-ink-muted">
            {featuredStrip.pre}
          </p>
          <ul className="mt-6 flex list-none flex-col items-center justify-center gap-2 text-center text-[17px] font-medium text-ink tablet:flex-row tablet:gap-3">
            <li className="flex items-center gap-2">
              <span aria-hidden className="text-ink/50">
                •
              </span>
              {featuredStrip.credit}
            </li>
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
