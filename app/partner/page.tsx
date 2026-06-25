import PageHero from "@/components/PageHero";
import { SectionHeading } from "@/components/ui";
import { CardGrid, CtaBanner, ProcessSteps } from "@/components/cards";
import { partnerPillars, partnerSteps } from "@/lib/page-content";

export const metadata = { title: "Partner — Speiron Systems" };

export default function PartnerPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner"
        title="You need strong partners you can rely on"
        subtitle="We staff anything, we build everything — just for you and your clients. Tough times don't last; tough partnerships do."
        crumb="Partner"
      />

      <section className="py-16">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Why partner with Speiron"
            title="Grow your business with our bench behind you"
            intro="Our extensive offerings help you manage clients with ease and execute your vision — backed by technology-specific experts and proprietary tools."
          />
          <div className="mt-12">
            <CardGrid items={partnerPillars} columns={3} />
          </div>
        </div>
      </section>

      <section className="bg-navy py-20">
        <div className="container-x">
          <SectionHeading
            light
            center
            eyebrow="Partnership model"
            title="Comprehensive services, expert solutions, innovative tools"
            intro="Utilize our staffing, engineering, and managed services capability under your brand — with aligned incentives and shared growth."
          />
          <div className="mt-12">
            <div className="grid gap-6 sm:grid-cols-3">
              {partnerSteps.map((step, i) => (
                <div key={step.title} className="rounded-2xl bg-white/5 p-7 ring-1 ring-white/10">
                  <span className="font-[family-name:var(--font-sora)] text-2xl font-extrabold text-accent">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="What you get"
            title="Everything your clients need, without building it alone"
          />
          <div className="mt-12">
            <ProcessSteps
              steps={[
                {
                  title: "Staffing at scale",
                  body: "Contract, temp-to-hire, and direct placement across engineering, IT, and professional roles.",
                },
                {
                  title: "Delivery capability",
                  body: "Software engineering, managed services, and enterprise support your clients can trust.",
                },
                {
                  title: "Co-branded growth",
                  body: "Joint go-to-market with a partner who shows up — not one who disappears after the handshake.",
                },
                {
                  title: "Long-term alignment",
                  body: "A model built on mutual, measurable growth — not one-off referrals.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <CtaBanner
        title="Become a Speiron partner"
        body="Let's talk about how we can help you grow your business and meet evolving customer needs — together."
        label="Become a partner"
      />
    </>
  );
}
