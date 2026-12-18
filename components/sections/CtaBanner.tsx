import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

export function CtaBanner({
  title = "Ready to lower your energy bills for good?",
  description = "Book a free, no-obligation survey and get a fixed quote with honest savings figures — no pressure, no hard sell.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-20 text-white">
      <div aria-hidden className="bg-panel-grid absolute inset-0" />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 size-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/25 blur-3xl"
      />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        <p className="mt-4 text-lg leading-relaxed text-white/80">{description}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/contact">
              Get a Free Quote <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/40 text-white hover:border-amber-500 hover:text-white"
          >
            <a href={siteConfig.contact.phoneHref}>
              <Phone aria-hidden /> {siteConfig.contact.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
