import { PageHero } from "@/components/sections/PageHero";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={`Last updated: ${updated}`} />
      <section className="py-16 lg:py-20">
        <div className="prose-heliora mx-auto max-w-3xl px-4 text-slate-600 sm:px-6 lg:px-8 dark:text-white/80">
          {children}
        </div>
      </section>
    </>
  );
}
