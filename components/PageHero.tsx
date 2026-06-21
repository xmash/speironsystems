import Link from "next/link";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  crumb,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  crumb?: string;
}) {
  return (
    <section className="hero-grid relative overflow-hidden">
      <div className="container-x relative py-16 sm:py-20">
        {eyebrow && (
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-3 max-w-3xl text-4xl font-bold text-white sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-base text-white/80">{subtitle}</p>}
        <div className="mt-6 flex items-center gap-2 text-xs text-white/60">
          <Link href="/" className="hover:text-accent">
            Home
          </Link>
          <span>/</span>
          <span className="text-white/90">{crumb ?? title}</span>
        </div>
      </div>
    </section>
  );
}
