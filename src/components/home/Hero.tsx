import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { hero } from "@/lib/content/home";
import { assets } from "@/lib/assets";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-10 pt-6 tablet:pb-14 tablet:pt-10 desktop:pb-20 desktop:pt-14">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="relative h-[min(70vh,640px)] w-full tablet:h-[min(75vh,720px)]">
          <Image
            alt=""
            className="object-cover object-center opacity-[0.35]"
            fill
            priority
            sizes="100vw"
            src={assets.heroBg}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-page/40 via-page/70 to-page" />
        </div>
      </div>
      <Container className="relative z-10">
        <Reveal>
          <p className="text-center text-sm font-medium uppercase tracking-[0.2em] text-ink-muted">
            {hero.eyebrow}
          </p>
          <h1 className="mx-auto mt-6 max-w-5xl text-center font-medium tracking-[-0.04em] text-ink">
            <span className="font-display block text-[36px] leading-[1] tablet:text-[60px] desktop:text-[80px]">
              Web design agency
            </span>
            <span className="font-heading mt-1 block text-[36px] leading-[1] tablet:text-[60px] desktop:text-[80px]">
              for digital businesses
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-center text-[17px] leading-relaxed text-ink-muted">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 tablet:flex-row tablet:gap-4">
            <ButtonLink href={hero.primaryCta.href} variant="navLight">
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="navDark">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal className="mt-12">
          <div className="relative mx-auto aspect-video max-w-4xl overflow-hidden rounded-[var(--radius-card)] border border-border bg-black/5 shadow-[var(--shadow-card)]">
            <Image
              alt={hero.videoAlt}
              className="object-cover"
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              src={hero.videoPoster}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <span className="rounded-full bg-white/95 px-5 py-2 text-sm font-medium text-ink shadow-md">
                Play video
              </span>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
