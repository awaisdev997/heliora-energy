import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectsFilter } from "@/components/projects/ProjectsFilter";
import { StatCounters } from "@/components/sections/StatCounters";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = pageMetadata({
  title: "Solar Projects & Case Studies",
  description:
    "Residential, commercial and industrial solar case studies — system sizes, locations, savings and before/after photos.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Proof, not promises"
        description="Browse recent installations by type and open a case study to see the challenge, the solution and the numbers it delivered."
      />
      <section className="bg-sun-rays py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsFilter />
          <div className="mt-20 rounded-3xl bg-navy-900 px-6 py-12 sm:px-12">
            <StatCounters dark />
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
