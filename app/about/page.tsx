import PageHero from "@/components/PageHero";
import ContentBlocks from "@/components/ContentBlocks";
import { SectionHeading, Button } from "@/components/ui";
import { pages, jobs } from "@/lib/content";

export const metadata = { title: "About Us — Speiron Systems" };

const stats = [
  { n: `${jobs.length}`, l: "Open roles" },
  { n: "6", l: "Service lines" },
  { n: "100%", l: "Client-tailored" },
  { n: "24/7", l: "Support" },
];

export default function AboutPage() {
  const about = pages["about-us"];

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Well-baked strategies to reach your staffing goals"
        subtitle="Speiron specializes in technology staffing — providing temporary and long-term solutions, and engineering innovative solutions to real problems."
      />

      <section className="py-16">
        <div className="container-x grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm">
              <div className="font-[family-name:var(--font-sora)] text-3xl font-extrabold text-brand">
                {s.n}
              </div>
              <div className="mt-1 text-sm text-ink-soft">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="container-x max-w-3xl">
          <SectionHeading eyebrow="Our story" title="Engineering innovative solutions to real problems" />
          <div className="mt-6">
            {about?.body?.length ? (
              <ContentBlocks blocks={about.body} />
            ) : (
              <p className="text-ink-soft">Content coming soon.</p>
            )}
          </div>
          <div className="mt-10">
            <Button href="/contact" variant="accent">
              Work with us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
