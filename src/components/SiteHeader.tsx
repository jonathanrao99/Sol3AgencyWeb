"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { assets } from "@/lib/assets";

function Hamburger({ open }: { open: boolean }) {
  return (
    <div
      aria-hidden
      className="relative flex h-10 w-10 flex-col items-center justify-center gap-[6px]"
    >
      <span
        className={`h-[2px] w-5 rounded-full bg-ink transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
      />
      <span
        className={`h-[2px] w-5 rounded-full bg-ink transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
      />
    </div>
  );
}

function SiteHeaderMobile() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-page/90 backdrop-blur-md desktop:hidden">
        <Container className="flex h-[64px] items-center justify-between py-2">
          <Link className="relative block h-9 w-[100px] shrink-0" href="/">
            <Image
              alt="designlab"
              className="object-contain object-left"
              fill
              priority
              sizes="100px"
              src={assets.logo}
            />
          </Link>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="rounded-lg p-2 outline-none ring-ink/20 focus-visible:ring-2"
            onClick={() => setMenuOpen((v) => !v)}
            type="button"
          >
            <Hamburger open={menuOpen} />
          </button>
        </Container>
      </header>

      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 bg-ink/20 backdrop-blur-sm transition-opacity desktop:hidden ${menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setMenuOpen(false)}
      />

      <nav
        aria-label="Mobile"
        className={`fixed right-0 top-0 z-50 flex h-full w-[min(100%,360px)] flex-col gap-6 bg-[rgb(249,249,249)] px-6 pb-10 pt-20 shadow-xl transition-transform duration-300 ease-out desktop:hidden ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <Link
          className="text-lg font-medium text-ink"
          href="/"
          onClick={() => setMenuOpen(false)}
        >
          Home
        </Link>
        <Link
          className="text-lg font-medium text-ink"
          href="/projects"
          onClick={() => setMenuOpen(false)}
        >
          Projects
        </Link>
        <Link
          className="text-lg font-medium text-ink"
          href="/book-a-call"
          onClick={() => setMenuOpen(false)}
        >
          Book a call
        </Link>
        <Link
          className="text-lg font-medium text-ink"
          href="/redesign"
          onClick={() => setMenuOpen(false)}
        >
          Get a free re-design
        </Link>
      </nav>
    </>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const navText =
    "text-[15px] font-medium text-ink transition hover:opacity-80";

  return (
    <>
      <header className="sticky top-0 z-50 hidden bg-page/90 backdrop-blur-md desktop:block">
        <Container className="flex h-[72px] items-center gap-4 py-2">
          <Link
            className="relative block h-10 w-[120px] shrink-0 tablet:w-[140px]"
            href="/"
          >
            <Image
              alt="designlab"
              className="object-contain object-left"
              fill
              priority
              sizes="(min-width: 1200px) 140px, 120px"
              src={assets.logo}
            />
          </Link>
          <div
            aria-hidden
            className="hidden h-6 w-px shrink-0 bg-[rgb(221,221,221)] desktop:block"
          />
          <nav
            aria-label="Primary"
            className="hidden min-w-0 flex-1 items-center gap-8 desktop:flex"
          >
            <Link className={navText} href="/">
              Home
            </Link>
            <Link className={navText} href="/projects">
              Projects
            </Link>
          </nav>
          <div className="ml-auto hidden items-center gap-3 desktop:flex">
            <Link
              className="rounded-[12px] border border-[rgba(15,15,15,0.12)] bg-[rgb(249,249,249)] px-4 py-2.5 text-[15px] font-medium text-ink transition hover:opacity-90"
              href="/book-a-call"
            >
              Book a call
            </Link>
            <Link
              className="rounded-[12px] border border-ink bg-gradient-to-b from-ink to-[rgb(41,41,41)] px-4 py-2.5 text-[15px] font-medium text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.36),0px_4px_6px_rgba(0,0,0,0.12)] transition hover:opacity-95"
              href="/redesign"
            >
              Get a free re-design
            </Link>
          </div>
        </Container>
      </header>

      <SiteHeaderMobile key={pathname} />
    </>
  );
}
