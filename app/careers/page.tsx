import PageHero from "@/components/PageHero";
import JobsExplorer from "@/components/JobsExplorer";
import { jobs } from "@/lib/content";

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
          <JobsExplorer jobs={jobs} />
        </div>
      </section>
    </>
  );
}
