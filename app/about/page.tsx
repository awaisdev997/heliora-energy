import type { Metadata } from "next";
import Image from "next/image";
import { Award, HeartHandshake, Leaf, ShieldCheck } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/siteConfig";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { StatCounters } from "@/components/sections/StatCounters";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/sections/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "About Heliora Energy",
  description:
    "Our story, mission, team, certifications and values — the people behind Heliora Energy's solar installations and maintenance plans.",
  path: "/about",
});

/** PLACEHOLDER team — replace with real people and photos before launch. */
const team = [
  {
    name: "Elena Hart",
    role: "Founder & Managing Director",
    bio: "Founded Heliora after a decade in renewable engineering, with one rule: quote honestly and stand behind every install.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Portrait of Elena Hart",
  },
  {
    name: "Marcus Lee",
    role: "Head of Engineering",
    bio: "Designs every commercial system and signs off structural and electrical safety before a single panel is lifted.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Portrait of Marcus Lee",
  },
  {
    name: "Sofia Ramirez",
    role: "Installations Manager",
    bio: "Runs our in-house crews and keeps projects on schedule — most homes are generating power within a day of install.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Portrait of Sofia Ramirez",
  },
  {
    name: "Tom Becker",
    role: "Maintenance & Support Lead",
    bio: "Owns our care plans and monitoring alerts, so small faults are fixed before they cost you generation.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Portrait of Tom Becker",
  },
];

const values = [
  {
    icon: HeartHandshake,
    title: "Honest numbers",
    description:
      "Every quote shows its assumptions. If solar doesn't make sense for your roof, we'll tell you — and why.",
  },
  {
    icon: ShieldCheck,
    title: "Built to last",
    description:
      "Tier-1 components, certified crews and warranties we actually honour. Engineered for decades, not seasons.",
  },
  {
    icon: Leaf,
    title: "Real impact",
    description:
      "We report the carbon your system saves with the same rigour as the money — measured, not marketed.",
  },
  {
    icon: Award,
    title: "One accountable team",
    description:
      "Survey, design, install, monitoring and maintenance under one roof. No subcontractor runaround.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Solar experts who answer the phone"
        description={siteConfig.tagline}
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title="Started by engineers, grown by word of mouth"
            />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600 dark:text-white/80">
              <p>
                Heliora Energy began with a simple frustration: homeowners and
                businesses were being sold solar with inflated savings claims
                and no one to call when something went wrong. We set out to do
                the opposite — engineer each system properly, quote it
                honestly, and stay responsible for it for its whole life.
              </p>
              <p>
                Today we design, install and maintain residential, commercial
                and industrial systems, plus battery storage, EV charging and
                long-term care plans. Most of our work still arrives the old
                way: a neighbour, a colleague or a facilities manager who was
                happy enough to pass our name on.
              </p>
              <p>
                <strong className="text-navy-900 dark:text-white">Our mission</strong> is
                to make clean, affordable energy the default for every roof we
                touch — and to prove it with monitored generation data, not
                marketing.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1600&auto=format&fit=crop"
              alt="Heliora engineer inspecting a rooftop solar array"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-navy-900 px-6 py-12 sm:px-12">
            <StatCounters dark />
          </div>
        </div>
      </section>

      <section className="bg-sky-50 py-16 dark:bg-navy-700/30 lg:py-20" aria-labelledby="values-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our values" title="How we work" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08}>
                <Card className="h-full p-7">
                  <span className="bg-signature-gradient inline-flex size-12 items-center justify-center rounded-2xl text-navy-900">
                    <value.icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold text-navy-900 dark:text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-600 dark:text-white/75">
                    {value.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20" aria-labelledby="team-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The team"
            title="Meet the people behind the panels"
            description="A small, senior team — you'll know exactly who is designing, installing and looking after your system."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.08}>
                <Card className="h-full overflow-hidden">
                  <div className="relative aspect-square">
                    <Image
                      src={member.image}
                      alt={member.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-lg font-bold text-navy-900 dark:text-white">
                      {member.name}
                    </h3>
                    <p className="text-sm font-semibold text-orange-500">{member.role}</p>
                    <p className="mt-2.5 leading-relaxed text-slate-600 dark:text-white/75">
                      {member.bio}
                    </p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-sky-50 p-8 dark:bg-navy-700/40 sm:p-10">
            <h2 className="font-heading text-2xl font-bold text-navy-900 dark:text-white">
              Certifications &amp; standards
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-600 dark:text-white/80">
              Our installers are licensed and insured, our electricians are
              certified for grid-connected generation, and every system is
              commissioned to manufacturer and utility standards with full
              documentation. {/* PLACEHOLDER: list real licence numbers and accreditations here before launch. */}
              Specific licence and accreditation details are available on
              request and included in every proposal.
            </p>
            <ul className="mt-5 flex flex-wrap gap-3">
              {siteConfig.trustItems.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-900 shadow-sm dark:bg-navy-900 dark:text-white"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Testimonials />
      <CtaBanner />
    </>
  );
}
