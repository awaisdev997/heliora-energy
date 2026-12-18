import { Badge } from "@/components/ui/badge";

/** Compact hero for inner pages. */
export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div aria-hidden className="bg-panel-grid absolute inset-0" />
      <div
        aria-hidden
        className="absolute -right-32 -top-32 size-96 rounded-full bg-amber-500/20 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {eyebrow && (
          <Badge className="bg-white/10 text-amber-500 dark:bg-white/10">{eyebrow}</Badge>
        )}
        <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{description}</p>
        )}
      </div>
    </section>
  );
}
