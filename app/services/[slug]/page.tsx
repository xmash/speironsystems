import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { SectionHeading } from "@/components/ui";
import { CardGrid, CtaBanner } from "@/components/cards";
import { services } from "@/lib/site";
import { serviceDetails } from "@/lib/page-content";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = services.find((s) => s.slug === slug);
  return { title: svc ? `${svc.title} — Speiron Systems` : "Services" };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = services.find((s) => s.slug === slug);
  if (!svc) notFound();

  const detail = serviceDetails[slug];
  const others = services.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero eyebrow="Services" title={svc.title} subtitle={svc.excerpt} crumb={svc.title} />

      <section className="py-16">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-8 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <svc.icon className="h-5 w-5" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                {svc.title}
              </span>
            </div>

            {detail ? (
              <>
                <p className="text-lg leading-relaxed text-ink-soft">{detail.intro}</p>

                <div className="mt-14">
                  <SectionHeading eyebrow="Key capabilities" title="What sets this service apart" />
                  <div className="mt-8">
                    <CardGrid items={detail.highlights} columns={3} />
                  </div>
                </div>

                <div className="mt-14">
                  <SectionHeading eyebrow="In depth" title={`${svc.title} at Speiron`} />
                  <div className="mt-8">
                    <CardGrid items={detail.capabilities} columns={2} />
                  </div>
                </div>
              </>
            ) : (
              <p className="text-lg leading-relaxed text-ink-soft">{svc.excerpt}</p>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">Other services</h3>
              <ul className="mt-4 space-y-1">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={`/services/${o.slug}`}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink transition-colors hover:bg-slate-50 hover:text-brand"
                    >
                      <o.icon className="h-4 w-4 text-brand" />
                      {o.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl bg-brand/5 p-4">
                <p className="text-sm font-medium text-ink">Looking to join us?</p>
                <Link href="/careers" className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  See open roles <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {detail && (
        <CtaBanner title={detail.ctaTitle} body={detail.ctaBody} label="Book a consultation" />
      )}
    </>
  );
}
