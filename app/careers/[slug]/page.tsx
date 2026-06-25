import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Clock, BarChart3, Building2, Send } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContentBlocks from "@/components/ContentBlocks";
import { Button } from "@/components/ui";
import { CardGrid } from "@/components/cards";
import { jobs, getJob } from "@/lib/content";

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJob(slug);
  return { title: job ? `${job.title} — Speiron Careers` : "Careers" };
}

const applySteps = [
  {
    title: "Apply via contact",
    body: "Send your resume and mention this role — we'll route it to the right recruiter.",
  },
  {
    title: "Screen & match",
    body: "We review your background against client requirements and schedule a conversation.",
  },
  {
    title: "Client interview",
    body: "We coordinate interviews and advocate for you throughout the process.",
  },
  {
    title: "Onboarding",
    body: "Your Account Manager stays with you from day one through the full assignment.",
  },
];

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

  const related = jobs.filter((j) => j.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Open role"
        title={job.title}
        subtitle={job.excerpt || "Join a team that values technical depth and client delivery."}
        crumb="Careers"
      />

      <section className="py-16">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Link href="/careers" className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
              <ArrowLeft className="h-4 w-4" /> All openings
            </Link>

            {meta.length > 0 && (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {meta.map((m) => (
                  <div
                    key={m.label}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                      <m.icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-wide text-ink-soft">{m.label}</span>
                      <span className="block text-sm font-semibold text-ink">{m.value}</span>
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-10 rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
              <h2 className="text-lg font-semibold text-ink">About this role</h2>
              <div className="mt-4">
                {job.body.length ? (
                  <ContentBlocks blocks={job.body} />
                ) : (
                  <p className="text-ink-soft">Full description available on request — apply to learn more.</p>
                )}
              </div>
            </div>

            <div className="mt-12">
              <h2 className="text-lg font-semibold text-ink">How to apply</h2>
              <div className="mt-6">
                <CardGrid items={applySteps} columns={2} />
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">Ready to apply?</h3>
              <p className="mt-2 text-sm text-ink-soft">
                Include this role title in your message and attach your latest resume.
              </p>
              <div className="mt-5">
                <Button href="/contact" variant="accent" className="w-full justify-center">
                  Apply for this role <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="mt-3 text-center text-xs text-ink-soft">
                Prototype — applications route to contact.
              </p>
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">Similar roles</h3>
                <ul className="mt-4 space-y-3">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={`/careers/${r.slug}`}
                        className="block rounded-lg px-2 py-2 text-sm font-medium text-ink transition-colors hover:bg-slate-50 hover:text-brand"
                      >
                        {r.title}
                        {r.location && (
                          <span className="mt-0.5 block text-xs font-normal text-ink-soft">{r.location}</span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
