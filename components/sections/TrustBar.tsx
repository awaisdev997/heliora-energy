import { Award, BadgeCheck, CalendarClock, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

const icons = [BadgeCheck, ShieldCheck, CalendarClock, Award];

export function TrustBar() {
  return (
    <section aria-label="Why customers trust Heliora Energy" className="border-b border-navy-900/8 bg-sky-50 dark:border-white/10 dark:bg-navy-700/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
        {siteConfig.trustItems.map((item, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div key={item} className="flex items-center gap-3">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-orange-500">
                <Icon className="size-6" aria-hidden />
              </span>
              <p className="text-sm font-semibold leading-snug text-navy-900 dark:text-white">
                {item}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
