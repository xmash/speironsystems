import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Clock, BarChart3, Building2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContentBlocks from "@/components/ContentBlocks";
import { Button } from "@/components/ui";
import { jobs, getJob } from "@/lib/content";

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJob(slug);
  return { title: job ? `${job.title} — Speiron Careers` : "Careers" };
}

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  const meta = [
    { icon: MapPin, label: "Location", value: job.location },
    { icon: Clock, label: "Job type", value: job.jobType },
    { icon: BarChart3, label: "Experience", value: job.experience },
    { icon: Building2, label: "Company", value: job.company },
  ].filter((m) => m.value);

  return (
    <>
      <PageHero eyebrow="Open role" title={job.title} crumb="Careers" />

      <section className="py-16">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Link href="/careers" className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
              <ArrowLeft className="h-4 w-4" /> All openings
            </Link>
            <div className="mt-8">
              {job.body.length ? (
                <ContentBlocks blocks={job.body} />
              ) : (
                <p className="text-ink-soft">Full description available on request.</p>
              )}
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">Role details</h3>
              <dl className="mt-4 space-y-4">
                {meta.map((m) => (
                  <div key={m.label} className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                      <m.icon className="h-4 w-4" />
                    </span>
                    <span>
                      <dt className="text-xs uppercase tracking-wide text-ink-soft">{m.label}</dt>
                      <dd className="text-sm font-medium text-ink">{m.value}</dd>
                    </span>
                  </div>
                ))}
              </dl>
              <div className="mt-6">
                <Button href="/contact" variant="accent" className="w-full justify-center">
                  Apply for this role
                </Button>
              </div>
              <p className="mt-3 text-center text-xs text-ink-soft">
                Prototype — applications route to contact.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
