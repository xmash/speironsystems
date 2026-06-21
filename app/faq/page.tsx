import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import { Button } from "@/components/ui";

export const metadata = { title: "FAQ — Speiron Systems" };

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        subtitle="Everything clients and candidates ask us about staffing, placements and how we work."
      />

      <section className="py-16">
        <div className="container-x">
          <FaqAccordion />

          <div className="mx-auto mt-12 max-w-3xl rounded-2xl bg-slate-50 p-8 text-center">
            <h2 className="text-xl font-semibold text-ink">Still have questions?</h2>
            <p className="mt-2 text-sm text-ink-soft">Send us a connection and we&apos;ll be glad to help.</p>
            <div className="mt-5 flex justify-center">
              <Button href="/contact" variant="accent">
                Get in touch
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
