import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/siteConfig";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Warranty",
  description: "Heliora Energy warranty cover: 25-year panel performance, inverter and battery warranties, and our workmanship guarantee.",
  path: "/warranty",
});

export default function WarrantyPage() {
  return (
    <LegalPage title="Warranty" updated="18 December 2026">
      <p>
        Every {siteConfig.name} system is backed by layered warranties, so
        you&rsquo;re covered whether an issue is with a component or our work.
        Exact terms for your equipment are confirmed in your proposal.
      </p>
      <h2>What&rsquo;s covered</h2>
      <ul>
        <li>
          <strong>Solar panels:</strong> 25-year performance warranty (at least
          80–85% of original output at year 25, per manufacturer) plus a
          product warranty against defects.
        </li>
        <li>
          <strong>Inverters:</strong> 10–12-year manufacturer warranty
          depending on model, extendable on selected ranges.
        </li>
        <li>
          <strong>Batteries:</strong> 10-year manufacturer warranty covering
          capacity retention as specified.
        </li>
        <li>
          <strong>Mounting &amp; workmanship:</strong> 10-year {siteConfig.name}{" "}
          workmanship warranty on installations; 12 months on repair work.
        </li>
        <li>
          <strong>EV chargers &amp; solar water heating:</strong> manufacturer
          warranties of 3–10 years depending on product.
        </li>
      </ul>
      <h2>Keeping your warranty valid</h2>
      <p>
        Warranties assume the system is maintained and not modified by
        unauthorised parties. Our{" "}
        <Link href="/maintenance-plans">maintenance plans</Link> document
        servicing and inspections, which protects warranty claims — and our
        monitoring spots underperformance early, while it&rsquo;s still a warranty
        matter rather than a bill.
      </p>
      <h2>Making a claim</h2>
      <p>
        Contact us first — even for manufacturer warranties. We diagnose the
        fault, handle the claim paperwork and arrange repair or replacement.
        Email {siteConfig.contact.email} or call {siteConfig.contact.phone}{" "}
        with your installation reference.
      </p>
      <h2>Exclusions</h2>
      <p>
        Warranties don&rsquo;t cover accidental damage, misuse, unauthorised
        modification, or events outside our control (such as storm or fire
        damage — check your home insurance covers your array; most policies
        do once notified).
      </p>
    </LegalPage>
  );
}
