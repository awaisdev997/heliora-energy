"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";

function Counter({
  value,
  suffix,
  decimals,
}: {
  value: number;
  suffix: string;
  decimals: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduceMotion) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(value * eased);
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, reduceMotion]);

  return (
    <span ref={ref}>
      {(reduceMotion ? value : display).toLocaleString(siteConfig.locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

export function StatCounters({ dark = false }: { dark?: boolean }) {
  return (
    <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
      {siteConfig.stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <dd
            className={`font-heading text-4xl font-bold sm:text-5xl ${
              dark ? "text-amber-500" : "text-navy-900 dark:text-amber-500"
            }`}
          >
            <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
          </dd>
          <dt className={`mt-2 text-sm font-medium ${dark ? "text-white/70" : "text-slate-600 dark:text-white/70"}`}>
            {stat.label}
          </dt>
        </div>
      ))}
    </dl>
  );
}
