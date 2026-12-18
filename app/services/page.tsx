import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = pageMetadata({
  title: "Solar Services",
  description:
    "Residential, commercial and industrial solar installation, battery storage, maintenance plans, repairs, monitoring, solar water heating and EV chargers.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything solar, handled by one team"
        description="Design, installation, storage, maintenance and repairs — for homes, businesses and industry. Pick a service to see what's included and how it works."
      />
      <ServicesOverview />
      <HowItWorks />
      <CtaBanner />
    </>
  );
}
