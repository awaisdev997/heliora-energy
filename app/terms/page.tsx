import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/siteConfig";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: "Terms governing use of the Heliora Energy website, quotes, installations and maintenance plans.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="18 December 2026">
      <p>
        These terms govern your use of the {siteConfig.name} website and, in
        summary form, our services. Your signed proposal and contract govern
        any installation or plan in full; have these terms reviewed for your
        jurisdiction before launch.
      </p>
      <h2>Quotes &amp; estimates</h2>
      <p>
        Website calculator results and indicative prices are estimates only.
        A binding price is provided in a written, fixed quote after a site
        survey, valid for the period stated on it. Generation and savings
        forecasts are modelled estimates, not guarantees, unless a written
        performance guarantee is included in your contract.
      </p>
      <h2>Installations</h2>
      <ul>
        <li>Work is carried out by licensed, insured installers to applicable codes and manufacturer instructions.</li>
        <li>Permits and grid-connection applications are handled by us unless agreed otherwise.</li>
        <li>Payment stages, timelines and cancellation rights are set out in your contract.</li>
      </ul>
      <h2>Maintenance plans</h2>
      <p>
        Annual plans renew automatically unless cancelled before the renewal
        date; you may cancel at any time and unused whole months after the
        current visit cycle are refunded pro-rata. One-off visits are payable
        on completion unless agreed otherwise.
      </p>
      <h2>Website use</h2>
      <p>
        Content on this site is provided for information. You may not copy it
        for commercial use without permission. We work to keep information
        accurate but do not warrant that the site is error-free or always
        available.
      </p>
      <h2>Liability</h2>
      <p>
        Nothing in these terms limits liability that cannot be limited by law,
        including for death or personal injury caused by negligence. Subject
        to that, our liability arising from website use is limited to the
        extent permitted by law.
      </p>
      <h2>Contact</h2>
      <p>
        {siteConfig.name}, {siteConfig.contact.address.street},{" "}
        {siteConfig.contact.address.city}, {siteConfig.contact.address.region}{" "}
        {siteConfig.contact.address.postalCode} · {siteConfig.contact.email} ·{" "}
        {siteConfig.contact.phone}.
      </p>
    </LegalPage>
  );
}
