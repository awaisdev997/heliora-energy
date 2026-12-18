import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getAllPosts, getCategories } from "@/lib/blog";
import { PageHero } from "@/components/sections/PageHero";
import { BlogFilter } from "@/components/blog/BlogFilter";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = pageMetadata({
  title: "Blog & Solar Resources",
  description:
    "Plain-language solar guides: how panels work, maintenance tips, net metering and financing explained by the Heliora Energy team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog & resources"
        title="Solar, explained simply"
        description="Guides from our engineers on costs, maintenance, batteries and getting the most from your roof."
      />
      <section className="bg-sun-rays py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogFilter posts={getAllPosts()} categories={getCategories()} />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
