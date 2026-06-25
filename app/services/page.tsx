import PageHero from "@/components/PageHero";
import { SectionHeading } from "@/components/ui";
import { CardGrid, CtaBanner, ProcessSteps, ServiceLinkCard } from "@/components/cards";
import { processSteps } from "@/lib/page-content";
import { services } from "@/lib/site";

export const metadata = { title: "Services — Speiron Systems" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Achieve your goals with the right strategy and team"
        subtitle="From digital transformation to enterprise support — we love technology and help customers fill resource gaps with measurable outcomes."
        crumb="Services"
      />

      <section className="py-16">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="What we do"
            title="Six service lines, one growth-focused partner"
            intro="Staffing, delivery, consulting, and managed operations — sized to your organization and engineered around your goals."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceLinkCard
                key={s.slug}
                title={s.title}
                excerpt={s.excerpt}
                href={`/services/${s.slug}`}
                icon={s.icon}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="How we work"
            title="It all starts with a consultation"
            intro="We embrace technology for our business and yours — every engagement begins with understanding, not assumptions."
          />
          <div className="mt-12">
            <ProcessSteps steps={processSteps} />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why Speiron"
            title="A trustworthy partner makes the journey sweeter"
            intro="Speiron specializes in technology staffing and delivery. We provide temporary, hybrid, and permanent options — and back every placement with deep domain expertise."
          />
          <div className="mt-12">
            <CardGrid
              items={[
                {
                  title: "Digital transformation",
                  body: "Walk to digital maturity with confidence — modernizing processes, platforms, and data with a phased roadmap.",
                },
                {
                  title: "Managed services",
                  body: "Agile, cost-effective support that optimizes your technology environment while you focus on the business.",
                },
                {
                  title: "Software engineering",
                  body: "Full lifecycle management — analysis through maintenance — with senior engineers who ship.",
                },
              ]}
              columns={3}
            />
          </div>
        </div>
      </section>

      <CtaBanner
        title="Speak to our experts"
        body="Request a quote or book a consultation — we'll tailor an approach to your goals and timeline."
        label="Get in touch"
      />
    </>
  );
}
