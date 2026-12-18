import { ClipboardList, HardHat, LineChart, PenTool } from "lucide-react";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/sections/Reveal";

const steps = [
  {
    icon: ClipboardList,
    title: "Consultation",
    description:
      "A free survey of your roof and energy use. Honest advice on whether solar suits your property — and what it would save.",
  },
  {
    icon: PenTool,
    title: "Design",
    description:
      "A tailored panel layout, generation forecast and fixed quote, with incentives and payback spelled out in plain language.",
  },
  {
    icon: HardHat,
    title: "Installation",
    description:
      "Certified in-house crews install most homes in a day, handle permits and grid paperwork, and leave everything tidy.",
  },
  {
    icon: LineChart,
    title: "Monitoring & Care",
    description:
      "Watch generation from your phone while we monitor performance, clean and service your system for decades.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-sky-50 py-20 dark:bg-navy-700/30 lg:py-24" aria-labelledby="how-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="From first call to free electricity in four steps"
        />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <li className="relative text-center lg:text-left">
                <span className="bg-signature-gradient shadow-amber-glow mx-auto inline-flex size-16 items-center justify-center rounded-3xl text-navy-900 lg:mx-0">
                  <step.icon className="size-8" aria-hidden />
                </span>
                <span
                  aria-hidden
                  className="absolute -top-3 right-1/2 translate-x-14 font-heading text-6xl font-extrabold text-navy-900/8 lg:right-4 lg:translate-x-0 dark:text-white/10"
                >
                  {i + 1}
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-navy-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-slate-600 dark:text-white/75">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
