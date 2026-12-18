import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { CalculatorTeaser } from "@/components/sections/CalculatorTeaser";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Testimonials, Stars } from "@/components/sections/Testimonials";
import { PartnerLogos } from "@/components/sections/PartnerLogos";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { StatCounters } from "@/components/sections/StatCounters";
import { JsonLd } from "@/components/JsonLd";
import { testimonials } from "@/content/testimonials";
import { siteConfig } from "@/config/siteConfig";

const reviewJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  url: siteConfig.url,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: (
      testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length
    ).toFixed(1),
    reviewCount: testimonials.length,
  },
  review: testimonials.map((t) => ({
    "@type": "Review",
    author: { "@type": "Person", name: t.name },
    reviewRating: { "@type": "Rating", ratingValue: t.rating },
    reviewBody: t.quote,
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={reviewJsonLd} />
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <HowItWorks />
      <section className="py-16 lg:py-20" aria-label="Heliora Energy in numbers">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StatCounters />
          <p className="mt-10 flex items-center justify-center gap-3 text-sm font-medium text-slate-600 dark:text-white/70">
            <Stars rating={5} /> Rated by homeowners and businesses alike
          </p>
        </div>
      </section>
      <CalculatorTeaser />
      <FeaturedProjects />
      <Testimonials />
      <PartnerLogos />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
