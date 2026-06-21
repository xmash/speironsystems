import Link from "next/link";
import type { ReactNode } from "react";

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "white" | "accent";
  className?: string;
}) {
  const styles = {
    primary: "bg-brand text-white hover:bg-brand-dark shadow-lg shadow-brand/30",
    accent: "bg-accent text-white hover:bg-emerald-600 shadow-lg shadow-accent/30",
    ghost: "border border-white/30 text-white hover:bg-white/10",
    white: "bg-white text-navy hover:bg-slate-100",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-colors ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{children}</span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className={`mt-3 text-3xl font-bold sm:text-4xl ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-base leading-relaxed ${light ? "text-white/80" : "text-ink-soft"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
