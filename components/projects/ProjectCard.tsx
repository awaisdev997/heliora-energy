import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Zap } from "lucide-react";
import type { Project } from "@/content/projects";
import { formatCurrency } from "@/config/siteConfig";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgb(11_31_58/0.35)]">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge className="absolute left-4 top-4 bg-navy-900/80 text-amber-500 backdrop-blur">
          {project.category}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-bold text-navy-900 dark:text-white">
          {project.title}
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-600 dark:text-white/70">
          <MapPin className="size-4 text-orange-500" aria-hidden /> {project.location}
          <span aria-hidden>·</span>
          <Zap className="size-4 text-amber-500" aria-hidden /> {project.systemSizeKw} kW
        </p>
        <p className="mt-3 flex-1 leading-relaxed text-slate-600 dark:text-white/75">
          {project.summary}
        </p>
        <p className="mt-4 text-sm font-semibold text-teal-500">
          Saves {formatCurrency(project.annualSavings)}/year · {project.co2SavedTonnes} t CO₂/yr
        </p>
        <Link
          href={`/projects/${project.slug}`}
          className="mt-3 inline-flex items-center gap-1.5 font-semibold text-orange-500 transition-all hover:gap-2.5"
          aria-label={`Read the ${project.title} case study`}
        >
          Read case study <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </Card>
  );
}
