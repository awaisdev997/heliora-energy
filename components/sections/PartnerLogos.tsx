import { siteConfig } from "@/config/siteConfig";

/** Brand strip — placeholder partner names from siteConfig; swap for real logos. */
export function PartnerLogos() {
  return (
    <section aria-label="Brands we install" className="border-y border-navy-900/8 py-12 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-slate-600 dark:text-white/60">
          We install equipment from leading manufacturers
        </p>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {siteConfig.partners.map((partner) => (
            <li
              key={partner}
              className="font-heading text-2xl font-bold text-navy-900/35 transition-colors hover:text-navy-900/70 dark:text-white/35 dark:hover:text-white/70"
            >
              {partner}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
