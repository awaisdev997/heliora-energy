"use client";
import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-sun-rays">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-28 text-center sm:px-6">
        <h1 className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl dark:text-white">
          Something interrupted the sunshine
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate-600 dark:text-white/75">
          An unexpected error occurred. Please try again — if it keeps
          happening, call us and we&rsquo;ll help directly.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button type="button" size="lg" onClick={reset}>
            Try again
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
