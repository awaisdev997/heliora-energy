import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/siteConfig";
import { services } from "@/content/services";
import { Logo } from "@/components/layout/Logo";


/** Brand icons (lucide no longer ships them) — simple inline SVGs. */
function brandIcon(path: string) {
  return function BrandIcon({ className }: { className?: string }) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d={path} />
      </svg>
    );
  };
}
const Facebook = brandIcon("M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z");
const Instagram = brandIcon("M12 8.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8Zm0-2.1a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6Zm6.9-.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0ZM12 4.2c2.5 0 2.8 0 3.8.1 2.6.1 3.8 1.3 3.9 3.9 0 1 .1 1.3.1 3.8s0 2.8-.1 3.8c-.1 2.6-1.3 3.8-3.9 3.9-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1c-2.6-.1-3.8-1.3-3.9-3.9-.1-1-.1-1.3-.1-3.8s0-2.8.1-3.8c.1-2.6 1.3-3.8 3.9-3.9 1-.1 1.3-.1 3.8-.1ZM12 2.5c-2.6 0-2.9 0-3.9.1-3.4.2-5.2 2-5.4 5.4 0 1-.1 1.3-.1 4s0 3 .1 4c.2 3.4 2 5.2 5.4 5.4 1 .1 1.3.1 3.9.1s2.9 0 3.9-.1c3.4-.2 5.2-2 5.4-5.4.1-1 .1-1.3.1-4s0-3-.1-4c-.2-3.4-2-5.2-5.4-5.4-1-.1-1.3-.1-3.9-.1Z");
const Linkedin = brandIcon("M6.9 8.6H4V20h2.9V8.6ZM5.4 7.3a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4ZM20 13.4c0-3-1.6-4.9-4.3-4.9-1.5 0-2.4.8-2.9 1.5V8.6H10V20h2.9v-5.9c0-1.4.6-2.3 1.9-2.3 1.2 0 1.8.8 1.8 2.3V20H20v-6.6Z");
const Youtube = brandIcon("M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z");

const socials = [
  { label: "Facebook", href: siteConfig.socials.facebook, Icon: Facebook },
  { label: "Instagram", href: siteConfig.socials.instagram, Icon: Instagram },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, Icon: Linkedin },
  { label: "YouTube", href: siteConfig.socials.youtube, Icon: Youtube },
];

export function Footer() {
  const { contact } = siteConfig;
  return (
    <footer className="bg-navy-900 text-white">
      <div className="bg-panel-grid">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <Logo />
            <p className="mt-4 leading-relaxed text-white/70">
              {siteConfig.tagline} Residential, commercial and industrial solar —
              designed, installed and cared for by one accountable team.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.name} on ${label}`}
                  className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-amber-500 hover:text-navy-900"
                >
                  <Icon className="size-5" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Services">
            <h3 className="font-heading text-base font-bold">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/70 transition-colors hover:text-amber-500"
                  >
                    {service.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="font-heading text-base font-bold">Company</h3>
            <ul className="mt-4 space-y-2.5">
              {footerNav.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/70 transition-colors hover:text-amber-500">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-heading text-base font-bold">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-amber-500" aria-hidden />
                <span>
                  {contact.address.street}
                  <br />
                  {contact.address.city}, {contact.address.region} {contact.address.postalCode}
                </span>
              </li>
              <li>
                <a href={contact.phoneHref} className="flex gap-3 transition-colors hover:text-amber-500">
                  <Phone className="mt-0.5 size-5 shrink-0 text-amber-500" aria-hidden />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="flex gap-3 transition-colors hover:text-amber-500">
                  <Mail className="mt-0.5 size-5 shrink-0 text-amber-500" aria-hidden />
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-white/60 sm:px-6 md:flex-row lg:px-8">
            <p>
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <nav aria-label="Legal" className="flex gap-6">
              {footerNav.legal.map((item) => (
                <Link key={item.href} href={item.href} className="transition-colors hover:text-amber-500">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
