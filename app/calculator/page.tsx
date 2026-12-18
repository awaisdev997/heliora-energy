import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SavingsCalculator } from "@/components/calculator/SavingsCalculator";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = pageMetadata({
  title: "Solar Savings Calculator",
  description:
    "Estimate your recommended solar system size, cost, yearly savings, payback period, 25-year savings and CO₂ offset in seconds.",
  path: "/calculator",
});

export default function CalculatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Savings calculator"
        title="See what solar could save you"
        description="Four quick inputs, instant estimates — system size, cost range, yearly savings, payback and a 25-year projection."
      />
      <section className="bg-sun-rays py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SavingsCalculator />
        </div>
      </section>
      <CtaBanner
        title="Want exact numbers for your roof?"
        description="A free survey turns this estimate into a fixed quote — panel layout, generation forecast and payback, all in writing."
      />
    </>
  );
}
