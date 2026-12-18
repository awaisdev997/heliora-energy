import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Leaf, MapPin, PiggyBank, Sun, BatteryCharging } from "lucide-react";
import { getProjectBySlug, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { formatCurrency } from "@/config/siteConfig";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BeforeAfterSlider } from "@/components/projects/BeforeAfterSlider";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CtaBanner } from "@/components/sections/CtaBanner";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} — ${project.category} Solar Case Study`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    image: project.image,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const facts = [
    { icon: Sun, label: "System size", value: `${project.systemSizeKw} kW · ${project.panels} panels` },
    ...(project.batteryKwh
      ? [{ icon: BatteryCharging, label: "Battery storage", value: `${project.batteryKwh} kWh` }]
      : []),
    { icon: PiggyBank, label: "Annual savings", value: formatCurrency(project.annualSavings) },
    { icon: Leaf, label: "CO₂ saved", value: `${project.co2SavedTonnes} tonnes/year` },
    { icon: MapPin, label: "Location", value: project.location },
    { icon: CalendarDays, label: "Completed", value: project.completed },
  ];

  const related = projects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .concat(projects.filter((p) => p.slug !== project.slug && p.category !== project.category))
    .slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div aria-hidden className="bg-panel-grid absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-500 hover:gap-2.5 transition-all"
          >
            <ArrowLeft className="size-4" aria-hidden /> All projects
          </Link>
          <Badge className="mt-6 bg-white/10 text-amber-500 dark:bg-white/10">
            {project.category}
          </Badge>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
            {project.summary}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <BeforeAfterSlider
                beforeImage={project.beforeImage}
                afterImage={project.afterImage}
                beforeAlt={`${project.title} before solar installation`}
                afterAlt={`${project.title} after solar installation`}
              />
              <div className="mt-12 space-y-10">
                {[
                  { title: "The challenge", body: project.challenge },
                  { title: "Our solution", body: project.solution },
                  { title: "The outcome", body: project.outcome },
                ].map((section) => (
                  <div key={section.title}>
                    <h2 className="text-2xl font-bold tracking-tight text-navy-900 dark:text-white">
                      {section.title}
                    </h2>
                    <p className="mt-3 text-lg leading-relaxed text-slate-600 dark:text-white/80">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <Card className="p-7">
                <h2 className="font-heading text-xl font-bold text-navy-900 dark:text-white">
                  Project facts
                </h2>
                <dl className="mt-5 space-y-4">
                  {facts.map((fact) => (
                    <div key={fact.label} className="flex items-center gap-3.5">
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-orange-500">
                        <fact.icon className="size-5" aria-hidden />
                      </span>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-white/60">
                          {fact.label}
                        </dt>
                        <dd className="font-semibold text-navy-900 dark:text-white">{fact.value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
                <Button asChild size="lg" className="mt-7 w-full">
                  <Link href="/contact">
                    Start my project <ArrowRight aria-hidden />
                  </Link>
                </Button>
              </Card>
            </aside>
          </div>

          <h2 className="mt-20 text-3xl font-bold tracking-tight text-navy-900 dark:text-white">
            More case studies
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((rel) => (
              <ProjectCard key={rel.slug} project={rel} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
