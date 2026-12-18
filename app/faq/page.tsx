import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { faqs } from "@/content/faqs";
import { PageHero } from "@/components/sections/PageHero";
import { FaqAccordion, faqJsonLd } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = pageMetadata({
  title: "Solar FAQs",
  description:
    "Answers on solar costs, incentives and net metering, panel lifespan, maintenance frequency, battery backup, warranties and installation time.",
  path: "/faq",
});

export default function FaqPage() {
  const categories = [...new Set(faqs.map((f) => f.category))];
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered straight"
        description="Costs, incentives, lifespan, maintenance, batteries and warranties — the things everyone asks before going solar."
      />
      <section className="bg-sun-rays py-16 lg:py-20">
        <div className="mx-auto max-w-3xl space-y-12 px-4 sm:px-6 lg:px-8">
          {categories.map((category) => (
            <div key={category}>
              <h2 className="font-heading text-2xl font-bold text-navy-900 dark:text-white">
                {category}
              </h2>
              <div className="mt-4 rounded-3xl bg-white px-6 py-2 shadow-sm dark:bg-navy-900 sm:px-8">
                <FaqAccordion items={faqs.filter((f) => f.category === category)} />
              </div>
            </div>
          ))}
          <p className="text-center text-slate-600 dark:text-white/75">
            Still curious?{" "}
            <Link href="/contact" className="font-semibold text-orange-500 underline">
              Ask us anything
            </Link>{" "}
            — or try the{" "}
            <Link href="/calculator" className="font-semibold text-orange-500 underline">
              savings calculator
            </Link>
            .
          </p>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
