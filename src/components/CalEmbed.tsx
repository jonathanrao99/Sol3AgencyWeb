"use client";

import { useEffect, useId } from "react";

declare global {
  interface Window {
    Cal?: (...args: unknown[]) => void;
  }
}

function loadCalScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector('script[src="https://app.cal.com/embed/embed.js"]')) {
      resolve();
      return;
    }
    const s = document.createElement("script");
    s.src = "https://app.cal.com/embed/embed.js";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Cal embed failed to load"));
    document.head.appendChild(s);
  });
}

export function CalEmbed({
  calLink,
  className = "",
}: {
  calLink: string;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        await loadCalScript();
        if (cancelled || !window.Cal) return;

        window.Cal("init", { origin: "https://app.cal.com" });
        window.Cal("inline", {
          elementOrSelector: `#cal-inline-${id}`,
          calLink,
          config: { theme: "light" },
        });
      } catch {
        /* embed optional at dev time */
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [calLink, id]);

  return (
    <div
      className={`min-h-[620px] w-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface shadow-[var(--shadow-card)] ${className}`}
    >
      <div className="h-full min-h-[620px] w-full" id={`cal-inline-${id}`} />
    </div>
  );
}
