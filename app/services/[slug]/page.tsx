import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getServiceBySlug, services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/siteConfig";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Reveal } from "@/components/sections/Reveal";
import { ServiceCard } from "@/components/sections/ServicesOverview";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.name,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.summary,
    serviceType: service.name,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
    },
    areaServed: siteConfig.contact.address.region,
    url: `${siteConfig.url}/services/${service.slug}`,
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/85 to-navy-700/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <span className="bg-signature-gradient shadow-amber-glow inline-flex size-14 items-center justify-center rounded-3xl text-navy-900">
            <Icon className="size-8" aria-hidden />
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            {service.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
            {service.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link href={`/contact?service=${encodeURIComponent(service.name)}`}>
                Get a free quote <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 text-white hover:border-amber-500 hover:text-white"
            >
              <Link href="/calculator">Estimate my savings</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white">
              Why it matters
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-white/80">
              {service.summary}
            </p>
            <ul className="mt-8 space-y-4">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3 text-slate-600 dark:text-white/80">
                  <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-teal-500" aria-hidden />
                  <span className="leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-14 text-3xl font-bold tracking-tight text-navy-900 dark:text-white">
              How it works
            </h2>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2">
              {service.process.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.08}>
                  <li className="h-full rounded-2xl bg-sky-50 p-6 dark:bg-navy-700/40">
                    <span className="font-heading text-sm font-bold uppercase tracking-widest text-orange-500">
                      Step {i + 1}
                    </span>
                    <h3 className="mt-2 font-heading text-lg font-bold text-navy-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 leading-relaxed text-slate-600 dark:text-white/75">
                      {step.description}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Card className="p-7">
              <h2 className="font-heading text-xl font-bold text-navy-900 dark:text-white">
                What&rsquo;s included
              </h2>
              <ul className="mt-4 space-y-3">
                {service.included.map((item) => (
                  <li key={item} className="flex gap-2.5 text-slate-600 dark:text-white/80">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-amber-500" aria-hidden />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-sky-50 p-4 text-sm leading-relaxed text-slate-600 dark:bg-navy-900 dark:text-white/75">
                {service.priceNote}
              </p>
              <Button asChild size="lg" className="mt-6 w-full">
                <Link href={`/contact?service=${encodeURIComponent(service.name)}`}>
                  Book my free survey
                </Link>
              </Button>
            </Card>
          </aside>
        </div>
      </section>

      <section className="bg-sky-50 py-16 dark:bg-navy-700/30 lg:py-20" aria-labelledby="related-services">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="related-services" className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white">
            You may also need
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((rel) => (
              <ServiceCard key={rel.slug} service={rel} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
