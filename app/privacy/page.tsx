import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/siteConfig";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Heliora Energy collects, uses and protects your personal data, including live chat provided by Zoho SalesIQ.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="18 December 2026">
      <p>
        {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy
        explains what personal data we collect through this website, why, and
        the choices you have. It is a template policy — have it reviewed by a
        qualified adviser for your jurisdiction before launch.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Enquiry data:</strong> name, email, phone, postcode, property
          and energy details you submit through our quote and maintenance-plan
          forms, including any electricity bill you choose to upload.
        </li>
        <li>
          <strong>Live chat data:</strong> messages and contact details you
          share in our website live chat, which is provided by{" "}
          <strong>Zoho SalesIQ</strong> (Zoho Corporation). Zoho processes this
          data on our behalf under its own privacy terms.
        </li>
        <li>
          <strong>Technical data:</strong> essential cookies needed for the
          site to function, your cookie-consent choice, and — only with your
          consent — optional analytics cookies.
        </li>
        <li>
          <strong>Experiment data:</strong> we use{" "}
          <strong>Zoho PageSense</strong> (Zoho Corporation) to run A/B tests
          and measure how visitors use our pages, so we can improve the site.
          PageSense may set cookies and collect usage data such as pages
          viewed and interactions, processed by Zoho on our behalf under its
          own privacy terms.
        </li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and prepare quotes, surveys and bookings.</li>
        <li>To send a confirmation and, where relevant, service updates.</li>
        <li>To improve our website and services (aggregated analytics only).</li>
      </ul>
      <p>We never sell your personal data.</p>
      <h2>Cookies</h2>
      <p>
        Essential cookies run the site and remember your preferences. The
        Zoho SalesIQ live chat is a functional tool and loads so you can talk
        to us; if you decline optional cookies in our banner, analytics and
        marketing cookies stay off, but chat remains available. You can clear
        cookies at any time in your browser settings.
      </p>
      <h2>Sharing</h2>
      <p>
        We share data only with processors who help us operate: Zoho SalesIQ
        (live chat), Zoho PageSense (website experiments and analytics), our
        email provider (form notifications), and — where
        needed for your installation — utilities and permitting authorities.
      </p>
      <h2>Retention &amp; your rights</h2>
      <p>
        Enquiry data is kept only as long as needed to handle your request and
        meet legal obligations. You may request access, correction or deletion
        of your data at any time by emailing {siteConfig.contact.email}.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about this policy: {siteConfig.contact.email} ·{" "}
        {siteConfig.contact.phone} · {siteConfig.contact.address.street},{" "}
        {siteConfig.contact.address.city}, {siteConfig.contact.address.region}{" "}
        {siteConfig.contact.address.postalCode}.
      </p>
    </LegalPage>
  );
}
