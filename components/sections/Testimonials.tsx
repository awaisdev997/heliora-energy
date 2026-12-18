"use client";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/content/testimonials";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { cn } from "@/lib/utils";

export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span
      className={cn("inline-flex gap-0.5", className)}
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden
          className={cn(
            "size-5",
            i < rating ? "fill-amber-500 text-amber-500" : "text-navy-900/20 dark:text-white/25",
          )}
        />
      ))}
    </span>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + count) % count),
    [count],
  );

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => go(1), 6000);
    return () => clearInterval(id);
  }, [paused, go]);

  const current = testimonials[index];

  return (
    <section
      className="py-20 lg:py-24"
      aria-labelledby="testimonials-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Customer stories" title="Loved by the people under our panels" />
        <figure className="relative mt-12 rounded-3xl bg-sky-50 px-6 py-12 text-center dark:bg-navy-700/40 sm:px-14">
          <Quote className="mx-auto size-10 text-amber-500" aria-hidden />
          <div aria-live="polite">
            <blockquote className="mt-5 text-xl font-medium leading-relaxed text-navy-900 dark:text-white sm:text-2xl">
              “{current.quote}”
            </blockquote>
            <Stars rating={current.rating} className="mt-6 justify-center" />
            <figcaption className="mt-4">
              <span className="font-heading font-bold text-navy-900 dark:text-white">
                {current.name}
              </span>
              <span className="block text-sm text-slate-600 dark:text-white/70">
                {current.location} · {current.service}
              </span>
            </figcaption>
          </div>
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="inline-flex size-11 items-center justify-center rounded-full border border-navy-900/15 text-navy-900 transition-colors hover:border-amber-500 dark:border-white/25 dark:text-white"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <div className="flex gap-2" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial from ${t.name}`}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "size-2.5 rounded-full transition-all",
                    i === index ? "w-7 bg-amber-500" : "bg-navy-900/20 hover:bg-navy-900/40 dark:bg-white/25",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="inline-flex size-11 items-center justify-center rounded-full border border-navy-900/15 text-navy-900 transition-colors hover:border-amber-500 dark:border-white/25 dark:text-white"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
        </figure>
      </div>
    </section>
  );
}
