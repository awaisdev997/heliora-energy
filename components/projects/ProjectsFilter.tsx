"use client";
import { useState } from "react";
import { projects, type ProjectCategory } from "@/content/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

const filters: ("All" | ProjectCategory)[] = [
  "All",
  "Residential",
  "Commercial",
  "Industrial",
];

export function ProjectsFilter() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter projects by type">
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className={cn(
              "rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
              filter === option
                ? "bg-signature-gradient text-navy-900 shadow"
                : "border border-navy-900/12 text-slate-600 hover:border-amber-500 dark:border-white/20 dark:text-white/80",
            )}
          >
            {option}
          </button>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-slate-600 dark:text-white/65" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
        {filter !== "All" ? ` · ${filter}` : ""}
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
