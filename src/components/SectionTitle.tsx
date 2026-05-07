import type { ReactNode } from "react";

type Props = {
  pre?: string;
  line1: string;
  line2: string;
  align?: "center" | "left";
  /** FAQ-sized headings on desktop */
  size?: "section" | "faq";
  className?: string;
  /** Extra wrapper inside Reveal */
  children?: ReactNode;
};

export function SectionTitle({
  pre,
  line1,
  line2,
  align = "center",
  size = "section",
  className = "",
}: Props) {
  const alignClass = align === "center" ? "text-center" : "text-left";
  const titleSizes =
    size === "faq"
      ? "text-4xl tablet:text-5xl desktop:text-[60px] desktop:leading-none"
      : "text-3xl font-medium tracking-tight tablet:text-4xl desktop:text-5xl";

  return (
    <div className={`${alignClass} ${className}`}>
      {pre ? (
        <p className="text-sm font-medium uppercase tracking-widest text-ink-muted">
          {pre}
        </p>
      ) : null}
      <h2 className={`font-heading mt-3 ${titleSizes} text-ink`}>
        <span className="block leading-[1.05]">{line1}</span>
        <span className="font-display mt-1 block italic leading-[1.05]">
          {line2}
        </span>
      </h2>
    </div>
  );
}
