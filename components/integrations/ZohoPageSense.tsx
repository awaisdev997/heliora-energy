import Script from "next/script";
import { siteConfig } from "@/config/siteConfig";

/**
 * Zoho PageSense experiment snippet.
 *
 * Rendered once in the root layout so it is present on every page, as
 * PageSense requires the snippet at the beginning of <head> on all pages
 * involved in an experiment. `beforeInteractive` places it in the head
 * before hydration; `next/script` de-duplicates by id so client-side
 * navigation never loads it twice. The snippet URL comes from
 * NEXT_PUBLIC_ZOHO_PAGESENSE_SNIPPET_URL / siteConfig so it can be swapped
 * without touching this component. To remove PageSense entirely, delete
 * this component's usage from app/layout.tsx.
 */
export function ZohoPageSense() {
  return (
    // beforeInteractive in the root layout is the App Router way to place a
    // script in <head>; the lint rule targets the pages router.
    // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
    <Script
      id="zoho-pagesense"
      src={siteConfig.zohoPageSense.snippetUrl}
      strategy="beforeInteractive"
    />
  );
}
