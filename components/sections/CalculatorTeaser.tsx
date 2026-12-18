import Link from "next/link";
import { ArrowRight, Leaf, PiggyBank, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/sections/Reveal";

const points = [
  { icon: PiggyBank, text: "Estimated yearly and 25-year savings" },
  { icon: Timer, text: "Payback period based on your actual bill" },
  { icon: Leaf, text: "CO₂ offset your roof could deliver" },
];

export function CalculatorTeaser() {
  return (
    <section className="py-20 lg:py-24" aria-labelledby="calculator-teaser-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-14 text-white sm:px-12">
            <div aria-hidden className="bg-panel-grid absolute inset-0" />
            <div
              aria-hidden
              className="absolute -right-24 -top-24 size-80 rounded-full bg-amber-500/25 blur-3xl"
            />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 id="calculator-teaser-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
                  What could your roof earn you?
                </h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
                  Answer four quick questions — your bill, roof size, location
                  and system type — and see recommended system size, costs,
                  savings and payback in seconds. No email required.
                </p>
                <Button asChild size="lg" className="mt-8">
                  <Link href="/calculator">
                    Try the savings calculator <ArrowRight aria-hidden />
                  </Link>
                </Button>
              </div>
              <ul className="space-y-4">
                {points.map((point) => (
                  <li
                    key={point.text}
                    className="flex items-center gap-4 rounded-2xl bg-white/8 p-4 backdrop-blur"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/20 text-teal-500">
                      <point.icon className="size-6" aria-hidden />
                    </span>
                    <span className="font-medium">{point.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
