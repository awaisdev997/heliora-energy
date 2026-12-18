"use client";
import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "heliora-cookie-consent";

/**
 * Simple GDPR-friendly consent banner. The Zoho SalesIQ live chat is a
 * functional tool and loads regardless of this choice (see Privacy Policy);
 * consent here governs optional analytics/marketing cookies only.
 */
function subscribe() {
  return () => {};
}
function hasStoredChoice() {
  try {
    return Boolean(localStorage.getItem(STORAGE_KEY));
  } catch {
    return false;
  }
}

export function CookieConsent() {
  const stored = useSyncExternalStore(subscribe, hasStoredChoice, () => true);
  const [dismissed, setDismissed] = useState(false);
  const visible = !stored && !dismissed;

  const choose = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
    setDismissed(true);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-24 z-40 mx-auto max-w-2xl rounded-2xl border border-navy-900/10 bg-white p-5 shadow-2xl sm:bottom-6 dark:border-white/15 dark:bg-navy-700"
    >
      <p className="text-sm leading-relaxed text-slate-600 dark:text-white/80">
        We use essential cookies to run this site and, with your permission,
        optional cookies to understand how it&rsquo;s used. Live chat is provided by
        Zoho SalesIQ. See our{" "}
        <Link href="/privacy" className="font-semibold text-orange-500 underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button type="button" onClick={() => choose("accepted")}>
          Accept optional cookies
        </Button>
        <Button type="button" variant="outline" onClick={() => choose("declined")}>
          Essential only
        </Button>
      </div>
    </div>
  );
}
