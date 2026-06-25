import PageHero from "@/components/PageHero";
import { SectionHeading, Button } from "@/components/ui";
import { CardGrid, CtaBanner, TestimonialCard } from "@/components/cards";
import { aboutExpertise, aboutTestimonials } from "@/lib/page-content";
import { jobs } from "@/lib/content";
import { whyPoints } from "@/lib/site";
import { CheckCircle2 } from "lucide-react";

export const metadata = { title: "About Us — Speiron Systems" };

const stats = [
  { n: "20+", l: "Years in digital transformation" },
  { n: `${jobs.length}`, l: "Open roles today" },
  { n: "6", l: "Service lines" },
  { n: "100%", l: "Client-tailored" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Well-baked strategies to reach your staffing goals"
        subtitle="Speiron specializes in technology staffing — temporary and long-term placements, Oracle and Salesforce expertise, and engineering teams built around your growth."
        crumb="About"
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
        <div className="container-x">
          <SectionHeading
            eyebrow="Our story"
            title="Engineering innovative solutions to real problems"
            intro="While Oracle and Salesforce are our primary areas of expertise, we help clients of every size find top talent in application development, data management, UI/UX, project management, middleware, network infrastructure, cyber security, DevOps, mobility, machine learning, and AI."
          />
          <div className="mt-12">
            <CardGrid items={aboutExpertise} columns={3} />
          </div>
        </div>
      </section>

      <section className="bg-navy py-20">
        <div className="container-x">
          <SectionHeading
            light
            center
            eyebrow="Why clients choose us"
            title="A trustworthy partner makes the journey sweeter"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {whyPoints.map((w) => (
              <div key={w.title} className="rounded-2xl bg-white/5 p-7 ring-1 ring-white/10">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-white">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Real-life results"
            title="We generate results for our customers"
            intro="Clients and partners who've worked with Speiron — in staffing, consulting, and delivery."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {aboutTestimonials.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button href="/contact" variant="accent">
              Start a conversation
            </Button>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Are you prepared to act?"
        body="Want to increase the range of your skills or scale your team? You've arrived at the proper place — let's get a move on."
        label="Book a consultation"
      />
    </>
  );
}
