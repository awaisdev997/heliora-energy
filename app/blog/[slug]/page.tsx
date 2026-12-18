import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, CalendarDays, Clock, User } from "lucide-react";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { formatPostDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/siteConfig";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/JsonLd";
import { BlogFilter } from "@/components/blog/BlogFilter";
import { CtaBanner } from "@/components/sections/CtaBanner";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.image,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.svg` },
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <>
      <JsonLd data={blogPostingJsonLd} />
      <article>
        <header className="relative overflow-hidden bg-navy-900 text-white">
          <div aria-hidden className="bg-panel-grid absolute inset-0" />
          <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-500 transition-all hover:gap-2.5"
            >
              <ArrowLeft className="size-4" aria-hidden /> All articles
            </Link>
            <Badge className="mt-6 bg-white/10 text-amber-500 dark:bg-white/10">
              {post.category}
            </Badge>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-white/85">{post.description}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <User className="size-4 text-amber-500" aria-hidden /> {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-4 text-amber-500" aria-hidden />
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4 text-amber-500" aria-hidden />
                {post.readingMinutes} min read
              </span>
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative -mt-0 aspect-[16/8] overflow-hidden rounded-b-3xl shadow-lg">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
            />
          </div>
          <div className="prose-heliora py-14 text-lg text-slate-600 dark:text-white/85 [&_h2]:text-navy-900 [&_h3]:text-navy-900 dark:[&_h2]:text-white dark:[&_h3]:text-white">
            <MDXRemote source={post.content} />
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-sky-50 py-16 dark:bg-navy-700/30" aria-labelledby="related-posts">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="related-posts" className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white">
              Keep reading
            </h2>
            <div className="mt-10">
              <BlogFilter posts={related} categories={[]} hideFilter />
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  );
}
