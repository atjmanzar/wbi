import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  primary:
    "bg-[#181512] text-white hover:bg-[#2b251f] shadow-[0_18px_40px_rgba(24,21,18,0.2)]",
  gold: "gold-gradient text-white hover:brightness-105 shadow-[0_18px_40px_rgba(138,99,47,0.22)]",
  light:
    "bg-white/90 text-[#181512] hover:bg-white shadow-[0_18px_40px_rgba(24,21,18,0.16)]",
  outline:
    "border border-[#cdbb9e] text-[#181512] hover:border-[#181512] hover:bg-[#181512] hover:text-white",
  ghost:
    "border border-white/30 text-white hover:bg-white hover:text-[#181512]"
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ariaLabel
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  className?: string;
  ariaLabel?: string;
}) {
  const external = href.startsWith("http");
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${styles[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
