import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/layout/Logo";

export default function NotFound() {
  return (
    <section className="bg-sun-rays">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-28 text-center sm:px-6">
        <LogoMark className="size-20 text-navy-900 dark:text-white" />
        <p className="mt-8 font-heading text-sm font-bold uppercase tracking-widest text-orange-500">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl dark:text-white">
          This page went behind a cloud
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate-600 dark:text-white/75">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has moved. Let&rsquo;s get you
          back into the sunshine.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">Get a free quote</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
