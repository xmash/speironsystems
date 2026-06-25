import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { CardItem, Testimonial } from "@/lib/page-content";
import { Button } from "@/components/ui";

export function IconCard({ item, light = false }: { item: CardItem; light?: boolean }) {
  const Icon = item.icon;
  return (
    <div
      className={`flex flex-col rounded-2xl p-7 ${
        light
          ? "bg-white/5 ring-1 ring-white/10"
          : "border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
      }`}
    >
      {Icon && (
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            light ? "bg-accent text-white" : "bg-brand/10 text-brand"
          }`}
        >
          <Icon className="h-6 w-6" />
        </div>
      )}
      <h3 className={`mt-5 text-base font-semibold ${light ? "text-white" : "text-ink"}`}>
        {item.title}
      </h3>
      <p className={`mt-2 flex-1 text-sm leading-relaxed ${light ? "text-white/70" : "text-ink-soft"}`}>
        {item.body}
      </p>
    </div>
  );
}

export function CardGrid({
  items,
  columns = 3,
  light = false,
}: {
  items: CardItem[];
  columns?: 2 | 3 | 4;
  light?: boolean;
}) {
  const cols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[columns];

  return (
    <div className={`grid gap-6 ${cols}`}>
      {items.map((item) => (
        <IconCard key={item.title} item={item} light={light} />
      ))}
    </div>
  );
}

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <blockquote className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
      <p className="flex-1 text-sm leading-relaxed text-ink-soft">&ldquo;{t.quote}&rdquo;</p>
      <footer className="mt-5 border-t border-slate-100 pt-4">
        <cite className="not-italic">
          <span className="block text-sm font-semibold text-ink">{t.name}</span>
          {t.role && <span className="mt-0.5 block text-xs text-ink-soft">{t.role}</span>}
        </cite>
      </footer>
    </blockquote>
  );
}

export function ProcessSteps({ steps }: { steps: CardItem[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <div key={step.title} className="relative rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <span className="font-[family-name:var(--font-sora)] text-3xl font-extrabold text-brand/20">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-2 text-base font-semibold text-ink">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
        </div>
      ))}
    </div>
  );
}

export function CtaBanner({
  title,
  body,
  href = "/contact",
  label = "Book a consultation",
  dark = true,
}: {
  title: string;
  body: string;
  href?: string;
  label?: string;
  dark?: boolean;
}) {
  return (
    <section className={dark ? "bg-navy py-16" : "py-16"}>
      <div className="container-x">
        <div
          className={`rounded-2xl p-8 sm:p-10 ${
            dark ? "bg-white/5 ring-1 ring-white/10" : "border border-slate-100 bg-slate-50"
          }`}
        >
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <h2 className={`text-2xl font-bold ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
              <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/75" : "text-ink-soft"}`}>
                {body}
              </p>
            </div>
            <Button href={href} variant="accent" className="shrink-0">
              {label} <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceLinkCard({
  title,
  excerpt,
  href,
  icon: Icon,
}: {
  title: string;
  excerpt: string;
  href: string;
  icon: LucideIcon;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{excerpt}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
        Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
