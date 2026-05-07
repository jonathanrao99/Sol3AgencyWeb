import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1400px] px-5 tablet:px-8 desktop:px-10 ${className}`}
    >
      {children}
    </div>
  );
}
