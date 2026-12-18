"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, Phone, X } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/siteConfig";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-all",
        scrolled
          ? "border-navy-900/10 bg-white/90 shadow-sm backdrop-blur dark:border-white/10 dark:bg-navy-900/90"
          : "border-transparent bg-white dark:bg-navy-900",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label={`${siteConfig.name} — home`} className="text-navy-900 dark:text-white">
          <Logo />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "bg-amber-500/15 text-navy-900 dark:text-amber-500"
                  : "text-slate-600 hover:bg-sky-50 hover:text-navy-900 dark:text-white/75 dark:hover:bg-navy-700 dark:hover:text-white",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <a
            href={siteConfig.contact.phoneHref}
            className="mr-1 hidden items-center gap-2 text-sm font-semibold text-navy-900 hover:text-orange-500 lg:inline-flex dark:text-white"
          >
            <Phone className="size-4 text-amber-500" aria-hidden />
            {siteConfig.contact.phone}
          </a>
          <ThemeToggle />
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/contact">Get a Free Quote</Link>
          </Button>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="inline-flex size-10 items-center justify-center rounded-full text-navy-900 hover:bg-sky-50 xl:hidden dark:text-white dark:hover:bg-navy-700"
              >
                <Menu className="size-6" aria-hidden />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-navy-900/60 backdrop-blur-sm" />
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-white p-6 shadow-2xl dark:bg-navy-900"
              >
                <div className="flex items-center justify-between">
                  <Dialog.Title className="sr-only">Site menu</Dialog.Title>
                  <span className="text-navy-900 dark:text-white">
                    <Logo />
                  </span>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close menu"
                      className="inline-flex size-10 items-center justify-center rounded-full text-navy-900 hover:bg-sky-50 dark:text-white dark:hover:bg-navy-700"
                    >
                      <X className="size-6" aria-hidden />
                    </button>
                  </Dialog.Close>
                </div>
                <nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-1">
                  {mainNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "rounded-xl px-4 py-3 font-heading text-lg font-semibold",
                        isActive(item.href)
                          ? "bg-amber-500/15 text-navy-900 dark:text-amber-500"
                          : "text-navy-900 hover:bg-sky-50 dark:text-white dark:hover:bg-navy-700",
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto space-y-3">
                  <Button asChild size="lg" className="w-full">
                    <Link href="/contact" onClick={() => setOpen(false)}>
                      Get a Free Quote
                    </Link>
                  </Button>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="flex items-center justify-center gap-2 text-sm font-semibold text-navy-900 dark:text-white"
                  >
                    <Phone className="size-4 text-amber-500" aria-hidden />
                    {siteConfig.contact.phone}
                  </a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
