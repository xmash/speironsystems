import PageHero from "@/components/PageHero";
import ContentBlocks from "@/components/ContentBlocks";
import { SectionHeading, Button } from "@/components/ui";
import { pages } from "@/lib/content";

export const metadata = { title: "Partner — Speiron Systems" };

const benefits = [
  { title: "Grow together", body: "Joint go-to-market and shared opportunities that expand your reach." },
  { title: "Trusted delivery", body: "Back your clients with Speiron's staffing and engineering bench." },
  { title: "Aligned incentives", body: "A partnership model built around mutual, measurable growth." },
];

export default function PartnerPage() {
  const partner = pages["partner"];

  return (
    <>
      <PageHero
        eyebrow="Partner"
        title="Partner with Speiron"
        subtitle="Extend your offering with our talent and delivery capability — and grow together."
      />

      <section className="py-16">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
                <h3 className="text-base font-semibold text-ink">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b.body}</p>
              </div>
            ))}
          </div>

          {partner?.body?.length ? (
            <div className="mx-auto mt-14 max-w-3xl">
              <SectionHeading title="How partnership works" />
              <div className="mt-6">
                <ContentBlocks blocks={partner.body.slice(0, 12)} />
              </div>
            </div>
          ) : null}

          <div className="mt-12 flex justify-center">
            <Button href="/contact" variant="accent">
              Become a partner
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
