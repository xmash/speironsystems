import Link from "next/link";
import { ArrowRight, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { Button, Eyebrow, SectionHeading } from "@/components/ui";
import FaqAccordion from "@/components/FaqAccordion";
import { services, whyPoints } from "@/lib/site";
import { jobs, faqs } from "@/lib/content";

export default function Home() {
  const featuredJobs = jobs.filter((j) => j.location).slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="hero-grid relative overflow-hidden">
        <div className="container-x grid items-center gap-10 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <Eyebrow>Services you can trust</Eyebrow>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] text-white sm:text-5xl">
              Speiron is not about services — it&apos;s about{" "}
              <span className="text-accent">you</span> and your growth
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80">
              Technology staffing, managed services, consulting and software engineering — engineered
              around your goals. It all starts with a consultation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" variant="accent">
                Book a consultation <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/careers" variant="ghost">
                View open roles
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
              {["Top-notch technology", "We understand our clients", "Save time and money"].map((t) => (
                <span key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> {t}
                </span>
              ))}
            </div>
          </div>

          {/* featured roles card */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <h2 className="font-[family-name:var(--font-sora)] text-lg font-semibold text-white">
                Featured openings
              </h2>
              <Link href="/careers" className="text-sm font-semibold text-accent hover:underline">
                All {jobs.length} roles
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {featuredJobs.map((job) => (
                <Link
                  key={job.slug}
                  href={`/careers/${job.slug}`}
                  className="block rounded-xl bg-white/95 p-4 transition-transform hover:-translate-y-0.5"
                >
                  <div className="font-semibold text-ink">{job.title}</div>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-soft">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-brand" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-brand" /> {job.jobType}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="What we do"
            title="Achieve your goals with the right strategy and team"
            intro="From staffing to full delivery, we plug into your business and drive measurable outcomes."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-navy py-20">
        <div className="container-x">
          <SectionHeading
            light
            center
            eyebrow="Why we are successful"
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

      {/* FAQ */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Frequently asked questions"
            title="Are you prepared to act?"
            intro="Want to increase the range of your skills, or scale your team? Here's what clients and candidates ask us most."
          />
          <div className="mt-12">
            <FaqAccordion items={faqs.slice(0, 5)} />
            <div className="mt-8 text-center">
              <Link href="/faq" className="text-sm font-semibold text-brand hover:text-brand-dark">
                View all FAQs →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
