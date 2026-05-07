import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "ghost"
    | "navLight"
    | "navDark";
  className?: string;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external,
}: Props) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-[15px] font-medium transition hover:opacity-90";
  const styles = {
    primary: "bg-ink text-white",
    secondary: "border border-ink/20 bg-surface text-ink shadow-sm",
    ghost: "text-ink underline-offset-4 hover:underline",
    navLight:
      "rounded-[12px] border border-[rgba(15,15,15,0.12)] bg-[rgb(249,249,249)] px-5 py-3 text-[15px] font-medium text-ink shadow-none",
    navDark:
      "rounded-[12px] border border-ink bg-gradient-to-b from-ink to-[rgb(41,41,41)] px-5 py-3 text-[15px] font-medium text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.36),0px_4px_6px_rgba(0,0,0,0.12)]",
  }[variant];

  const combined = `${base} ${styles} ${className}`;

  if (external || href.startsWith("http")) {
    return (
      <a className={combined} href={href} rel="noopener noreferrer" target="_blank">
        {children}
      </a>
    );
  }

  return (
    <Link className={combined} href={href}>
      {children}
    </Link>
  );
}
