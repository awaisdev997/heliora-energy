import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calculator, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <Image
        src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2400&auto=format&fit=crop"
        alt="Rows of solar panels glowing under a golden sunset"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-45"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/80 to-navy-700/40"
      />
      <div aria-hidden className="bg-panel-grid absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-amber-500">
            <Star className="size-4 fill-amber-500" aria-hidden />
            Trusted for homes, businesses &amp; industry
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Power from the Sun.
            <span className="text-signature-gradient block">Engineered to Last.</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/80 sm:text-xl">
            Heliora Energy designs, installs and maintains solar systems that cut
            your bills, protect you from rising prices and keep working for
            decades — with one accountable team from survey to switch-on and beyond.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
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
              <Link href="/calculator">
                <Calculator aria-hidden /> Calculate Savings
              </Link>
            </Button>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-white/70">
            <ShieldCheck className="size-5 text-teal-500" aria-hidden />
            Free survey · Fixed quote · {siteConfig.trustItems[1]}
          </p>
        </div>
      </div>
    </section>
  );
}
