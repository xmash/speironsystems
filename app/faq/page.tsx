import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import { SectionHeading } from "@/components/ui";
import { CardGrid, CtaBanner } from "@/components/cards";
import { faqCategories } from "@/lib/page-content";
import { faqs } from "@/lib/content";

export const metadata = { title: "FAQ — Speiron Systems" };

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Are you prepared to act?"
        subtitle="Everything clients and candidates ask us about staffing, placements, digital assessment, and how we work."
        crumb="FAQ"
      />

      <section className="py-16">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Topics"
            title="Find answers by category"
            intro="Want to increase the range of your skills or scale your team? Start here — then reach out if you need more."
          />
          <div className="mt-12">
            <CardGrid items={faqCategories} columns={2} />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container-x">
          <SectionHeading
            eyebrow={`${faqs.length} questions`}
            title="Frequently asked questions"
          />
          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-ink">Free digital assessment</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                We offer a free, online digital maturity evaluation — designed to provide great insights into
                where you stand and where to invest next. No obligation, just clarity.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark"
              >
                Request an assessment <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-2xl bg-navy p-8 text-white">
              <h2 className="text-xl font-semibold">On-site recruiter programs</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                For companies with high-volume hiring spikes, we embed an experienced on-site recruiter and
                program manager — cutting placement costs and boosting productivity with full access to our
                talent database.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
              >
                Learn about on-site services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Still have questions?"
        body="Send us a connection and we'll be glad to help — staffing, consulting, or your next career move."
        label="Get in touch"
        dark={false}
      />
    </>
  );
}
