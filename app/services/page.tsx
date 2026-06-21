import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContentBlocks from "@/components/ContentBlocks";
import { services } from "@/lib/site";
import { pages } from "@/lib/content";

export const metadata = { title: "Services — Speiron Systems" };

export default function ServicesPage() {
  const overview = pages["services"];

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="A trustworthy partner makes the journey sweeter"
        subtitle="Speiron specializes in technology staffing and delivery — from advisory to fully managed engagements."
      />

      <section className="py-16">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{s.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        {overview?.body?.length ? (
          <div className="container-x mt-16 max-w-3xl">
            <ContentBlocks blocks={overview.body.slice(0, 12)} />
          </div>
        ) : null}
      </section>
    </>
  );
}
