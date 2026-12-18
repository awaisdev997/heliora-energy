import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/siteConfig";
import { PageHero } from "@/components/sections/PageHero";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Get a Free Quote",
  description:
    "Request a free solar survey and fixed quote, or contact Heliora Energy by phone, email or WhatsApp. Response within one business day.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const { contact } = siteConfig;

  const contactCards = [
    {
      icon: Phone,
      title: "Call us",
      lines: [contact.phone],
      href: contact.phoneHref,
      action: "Call now",
    },
    {
      icon: Mail,
      title: "Email",
      lines: [contact.email],
      href: `mailto:${contact.email}`,
      action: "Send email",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      lines: ["Fastest for quick questions", "and photos of your roof or bill"],
      href: `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hi Heliora Energy, I'd like to talk about solar.")}`,
      action: "Chat on WhatsApp",
    },
    {
      icon: MapPin,
      title: "Visit",
      lines: [
        contact.address.street,
        `${contact.address.city}, ${contact.address.region} ${contact.address.postalCode}`,
      ],
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get your free, fixed quote"
        description="Three short steps, no obligation. A specialist replies within one business day — or reach us directly below."
      />
      <section className="bg-sun-rays py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <Card className="relative p-7 sm:p-10">
            <QuoteForm defaultService={service} />
          </Card>

          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {contactCards.map((card) => (
                <Card key={card.title} className="p-6">
                  <span className="bg-signature-gradient inline-flex size-11 items-center justify-center rounded-2xl text-navy-900">
                    <card.icon className="size-6" aria-hidden />
                  </span>
                  <h2 className="mt-4 font-heading text-lg font-bold text-navy-900 dark:text-white">
                    {card.title}
                  </h2>
                  {card.lines.map((line) => (
                    <p key={line} className="text-sm leading-relaxed text-slate-600 dark:text-white/75">
                      {line}
                    </p>
                  ))}
                  {card.href && (
                    <a
                      href={card.href}
                      {...(card.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="mt-3 inline-block text-sm font-semibold text-orange-500 underline"
                    >
                      {card.action}
                    </a>
                  )}
                </Card>
              ))}
            </div>

            <Card className="p-6">
              <h2 className="flex items-center gap-2.5 font-heading text-lg font-bold text-navy-900 dark:text-white">
                <Clock className="size-5 text-amber-500" aria-hidden /> Business hours
              </h2>
              <dl className="mt-4 space-y-2.5">
                {contact.hours.map((row) => (
                  <div key={row.days} className="flex flex-wrap justify-between gap-2 text-sm">
                    <dt className="font-medium text-slate-600 dark:text-white/70">{row.days}</dt>
                    <dd className="font-semibold text-navy-900 dark:text-white">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </Card>

            <div className="overflow-hidden rounded-3xl shadow-sm">
              <iframe
                title={`Map showing ${siteConfig.name} location in ${contact.address.city}`}
                src={contact.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
