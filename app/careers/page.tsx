import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import JobsExplorer from "@/components/JobsExplorer";
import { SectionHeading, Button } from "@/components/ui";
import { CardGrid, CtaBanner } from "@/components/cards";
import { careerPerks } from "@/lib/page-content";
import { jobs, posts } from "@/lib/content";

export const metadata = { title: "Careers — Speiron Systems" };

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build your career with Speiron"
        subtitle={`We're hiring across engineering, verification, firmware and more. Explore ${jobs.length} open roles and find your fit.`}
        crumb="Careers"
      />

      <section className="py-16">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Why Speiron"
            title="Work with teams that ship"
            intro="Dedicated account managers, competitive pay, and projects that stretch your skills — from Silicon Valley hardware to enterprise software."
          />
          <div className="mt-12">
            <CardGrid items={careerPerks} columns={4} />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container-x">
          <SectionHeading eyebrow="Open roles" title="Find your next opportunity" />
          <div className="mt-10">
            <JobsExplorer jobs={jobs} />
          </div>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="py-16">
          <div className="container-x">
            <SectionHeading eyebrow="Insights" title="Latest from Speiron" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="flex flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm"
                >
                  <time className="text-xs font-semibold uppercase tracking-wide text-accent">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                  <h3 className="mt-3 text-lg font-semibold text-ink">{post.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{post.excerpt}…</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-8">
        <div className="container-x">
          <div className="rounded-2xl border border-dashed border-brand/30 bg-brand/5 p-8 text-center sm:p-10">
            <h2 className="text-xl font-semibold text-ink">Don&apos;t see your role?</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-ink-soft">
              Send us your resume anyway — tell us your interests and we&apos;ll reach out when there&apos;s a
              match.
            </p>
            <div className="mt-6 flex justify-center">
              <Button href="/contact" variant="accent">
                Submit your resume <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Speiron is your employer on every assignment"
        body="No matter who your client is, your dedicated Account Manager is your primary point of contact."
        label="Talk to recruiting"
      />
    </>
  );
}
