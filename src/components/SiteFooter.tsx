import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { assets } from "@/lib/assets";

export function SiteFooter() {
  return (
    <footer className="mt-12">
      <div className="relative w-full overflow-hidden">
        <div className="relative aspect-[1400/480] w-full max-h-[min(50vh,420px)] min-h-[160px]">
          <Image
            alt=""
            className="object-cover object-[center_bottom]"
            fill
            sizes="100vw"
            src={assets.footerWave}
          />
        </div>
      </div>
      <div className="border-t border-border bg-page pb-16 pt-12">
        <Container>
          <div className="flex flex-col gap-10 tablet:flex-row tablet:items-start tablet:justify-between">
            <div className="flex flex-col gap-4">
              <p className="text-sm font-medium uppercase tracking-widest text-ink-muted">
                Navigation
              </p>
              <div className="flex flex-col gap-2 text-[15px]">
                <Link className="text-ink hover:opacity-80" href="/">
                  Home
                </Link>
                <Link className="text-ink hover:opacity-80" href="/projects">
                  Projects
                </Link>
                <Link className="text-ink hover:opacity-80" href="/book-a-call">
                  Book a call
                </Link>
                <Link className="text-ink hover:opacity-80" href="/redesign">
                  Free redesign
                </Link>
                <a
                  className="text-ink hover:opacity-80"
                  href="https://wizetemplates.com"
                  rel="noopener"
                  target="_blank"
                >
                  Wize
                </a>
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center gap-6 border-t border-border pt-8 tablet:flex-row tablet:items-start tablet:justify-between">
            <div className="text-center text-sm text-ink-muted tablet:text-left">
              <p>©2025 DesignLab. All rights reserved.</p>
              <p className="mt-3">
                <a
                  className="text-ink underline-offset-4 hover:text-ink hover:underline"
                  href="https://wizetemplates.com"
                  rel="noopener"
                  target="_blank"
                >
                  Site by Wize
                </a>
              </p>
              <p className="mt-2 text-xs text-ink-muted/90">Built At Lightspeed</p>
            </div>
            <div className="relative h-8 w-24 shrink-0 opacity-90">
              <Image
                alt=""
                className="object-contain"
                fill
                sizes="96px"
                src={assets.footerMark}
              />
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
