import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { PlansSection } from "@/components/sections/PlansSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = pageMetadata({
  title: "Solar Maintenance Plans",
  description:
    "Basic, Plus and Premium solar maintenance and cleaning plans — or a one-off visit. Professional cleaning, electrical testing, monitoring reviews and priority call-outs.",
  path: "/maintenance-plans",
});

export default function MaintenancePlansPage() {
  return (
    <>
      <PageHero
        eyebrow="Maintenance plans"
        title="Keep every panel earning its keep"
        description="Dirt and small faults quietly steal generation. Our care plans clean, test and monitor your system so it performs like day one — year after year."
      />
      <section className="bg-sun-rays py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PlansSection />
        </div>
      </section>
      <FaqSection limit={4} />
      <CtaBanner
        title="Not sure which plan fits?"
        description="Tell us about your system and we'll recommend the right level of care — honestly, even if that's a one-off clean."
      />
    </>
  );
}
