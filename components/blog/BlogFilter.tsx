"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import type { PostMeta } from "@/lib/blog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn, formatPostDate } from "@/lib/utils";


export function BlogFilter({
  posts,
  categories,
  hideFilter = false,
}: {
  posts: PostMeta[];
  categories: string[];
  hideFilter?: boolean;
}) {
  const [category, setCategory] = useState("All");
  const shown = category === "All" ? posts : posts.filter((p) => p.category === category);

  return (
    <>
      {!hideFilter && (
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter articles by category">
        {["All", ...categories].map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={category === option}
            onClick={() => setCategory(option)}
            className={cn(
              "rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
              category === option
                ? "bg-signature-gradient text-navy-900 shadow"
                : "border border-navy-900/12 text-slate-600 hover:border-amber-500 dark:border-white/20 dark:text-white/80",
            )}
          >
            {option}
          </button>
        ))}
      </div>
      )}

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((post) => (
          <Card key={post.slug} className="group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgb(11_31_58/0.35)]">
            <div className="relative h-48 overflow-hidden">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <Badge className="absolute left-4 top-4 bg-navy-900/80 text-amber-500 backdrop-blur">
                {post.category}
              </Badge>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="flex items-center gap-4 text-sm text-slate-600 dark:text-white/65">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-4 text-orange-500" aria-hidden />
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-4 text-orange-500" aria-hidden />
                  {post.readingMinutes} min read
                </span>
              </p>
              <h2 className="mt-3 font-heading text-xl font-bold leading-snug text-navy-900 dark:text-white">
                <Link href={`/blog/${post.slug}`} className="hover:text-orange-500">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 flex-1 leading-relaxed text-slate-600 dark:text-white/75">
                {post.description}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 font-semibold text-orange-500 transition-all hover:gap-2.5"
                aria-label={`Read: ${post.title}`}
              >
                Read article <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Card>
        ))}
      </div>
      {shown.length === 0 && (
        <p className="mt-12 text-center text-slate-600 dark:text-white/70">
          No articles in this category yet.
        </p>
      )}
    </>
  );
}
