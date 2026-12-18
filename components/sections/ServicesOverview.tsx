import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/services";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/sections/Reveal";

export function ServiceCard({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon;
  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgb(11_31_58/0.35)]">
      <div className="relative h-44 overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="bg-signature-gradient absolute bottom-4 left-4 inline-flex size-11 items-center justify-center rounded-2xl text-navy-900 shadow-lg">
          <Icon className="size-6" aria-hidden />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-bold text-navy-900 dark:text-white">
          {service.name}
        </h3>
        <p className="mt-2 flex-1 leading-relaxed text-slate-600 dark:text-white/75">
          {service.tagline}
        </p>
        <Link
          href={`/services/${service.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 font-semibold text-orange-500 hover:gap-2.5 transition-all"
          aria-label={`Learn more about ${service.name}`}
        >
          Learn more <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </Card>
  );
}

export function ServicesOverview({ limit }: { limit?: number }) {
  const shown = limit ? services.slice(0, limit) : services;
  return (
    <section className="bg-sun-rays py-20 lg:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          title="Solar, storage and care — under one roof"
          description="From your first panel to decades of maintenance, every service is delivered by our own engineers and backed by clear warranties."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 4) * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
