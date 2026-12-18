import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Faq } from "@/content/faqs";
import { faqs } from "@/content/faqs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { JsonLd } from "@/components/JsonLd";

export function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((faq) => (
        <AccordionItem key={faq.question} value={faq.question}>
          <AccordionTrigger>{faq.question}</AccordionTrigger>
          <AccordionContent>{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function FaqSection({ limit = 6 }: { limit?: number }) {
  const items = faqs.slice(0, limit);
  return (
    <section className="bg-sky-50 py-20 dark:bg-navy-700/30 lg:py-24" aria-labelledby="faq-heading">
      <JsonLd data={faqJsonLd(items)} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Questions"
          title="Everything people ask us about solar"
          description="Straight answers, no jargon. Anything else on your mind, ask us directly."
        />
        <div className="mt-12 rounded-3xl bg-white px-6 py-2 shadow-sm dark:bg-navy-900 sm:px-8">
          <FaqAccordion items={items} />
        </div>
        <p className="mt-8 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 font-semibold text-orange-500 transition-all hover:gap-2.5"
          >
            See all FAQs <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  );
}
