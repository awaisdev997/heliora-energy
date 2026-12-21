# Heliora Energy — Solar Installation & Maintenance Website

Production-ready marketing website for **Heliora Energy** ("Power from the Sun.
Engineered to Last."): residential, commercial and industrial solar
installation, battery storage, maintenance plans, projects, an MDX blog,
and multi-step quote / plan-request forms with email
notifications and a Zoho SalesIQ live chat widget on every page.

## Tech stack

- **Next.js 16** (App Router) + **TypeScript** (strict)
- **Tailwind CSS v4** with design tokens as CSS variables (`styles/globals.css`)
- **shadcn/ui-style components** hand-written on Radix primitives
  (`components/ui/`) — the shadcn CLI is interactive, so components were
  authored directly in the same style/API
- **Framer Motion** scroll-reveal (respects `prefers-reduced-motion`)
- **React Hook Form + Zod** (shared schemas in `lib/validators.ts`, validated
  again server-side)
- **Route Handlers** (`app/api/quote`, `app/api/maintenance`) with honeypot +
  in-memory rate limiting; email via **Resend** (`lib/email.ts`)
- **next/image**, **next/font** (Sora headings, Inter body), **lucide-react**
- **MDX blog** via `next-mdx-remote` + frontmatter (`content/posts/*.mdx`)

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values (all optional for local dev)
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`,
`npm run typecheck`, `npm run format`.

## Environment variables

See `.env.example`. Summary:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical/OG/sitemap base URL |
| `NEXT_PUBLIC_ZOHO_SALESIQ_WIDGET_CODE` | SalesIQ widget code (defaults to the code in `config/siteConfig.ts`) |
| `NEXT_PUBLIC_ZOHO_PAGESENSE_SNIPPET_URL` | PageSense snippet URL (defaults to the URL in `config/siteConfig.ts`) |
| `RESEND_API_KEY` | Enables real email sending; without it, form submissions are logged to the server console and still succeed (dev-friendly) |
| `EMAIL_FROM` | Verified Resend sender, e.g. `Heliora Energy <quotes@yourdomain.com>` |
| `EMAIL_TO` | Inbox receiving quote / plan requests |

## Project structure

```
/app            Routes, layouts, route handlers, sitemap/robots, OG image
/components     ui/ layout/ sections/ forms/ projects/ blog/ integrations/
/content        Typed content: services, projects, testimonials, faqs, plans, posts/*.mdx
/lib            utils, validators, email, rate-limit, blog, seo
/config         siteConfig.ts (branding/contact/currency), navigation.ts
/public         logo.svg, logo-dark.svg
/styles         globals.css — design tokens + Tailwind theme
```

## Editing content & branding

- **Name, tagline, contact details, currency, socials, stats, trust items:**
  `config/siteConfig.ts` — one file, used everywhere (including JSON-LD).
  ⚠️ Stats, certifications, partner names, team members, projects and
  testimonials are **clearly marked placeholders** — replace them with real,
  verifiable information before launch.
- **Services:** `content/services.ts` (8 services; add one and its
  `/services/[slug]` page, sitemap entry and footer link appear automatically).
- **Projects:** `content/projects.ts`. **FAQs:** `content/faqs.ts`.
  **Plans/pricing:** `content/plans.ts`. **Testimonials:** `content/testimonials.ts`.
- **Blog:** drop a new `.mdx` file into `content/posts/` with frontmatter
  (`title`, `description`, `date`, `category`, `author`, `image`, `imageAlt`).
- **Colours/fonts:** tokens in `styles/globals.css` (`:root` variables +
  Tailwind `@theme`); fonts in `app/layout.tsx`.
- **Logo:** `components/layout/Logo.tsx` (inline SVG, light/dark via
  `currentColor`), `public/logo.svg` / `public/logo-dark.svg`, favicon
  `app/icon.svg`, OG image generated in `app/opengraph-image.tsx`.

## Images — swapping placeholders for real photos

All photography is currently **Unsplash placeholder imagery**
(`images.unsplash.com`, configured in `next.config.ts` remotePatterns) with
descriptive alt text. To swap in real photos:

1. Put files in `public/images/…` (or keep a CDN and update remotePatterns).
2. Replace the `image` / `beforeImage` / `afterImage` URLs in
   `content/services.ts`, `content/projects.ts`, `app/about/page.tsx`,
   `components/sections/Hero.tsx` and blog frontmatter.
3. Update the matching `imageAlt` text.

Priority swaps: hero, service cards, project before/after pairs, team portraits.

## Zoho SalesIQ live chat

Embedded on **every page** via `components/integrations/ZohoSalesIQ.tsx`,
rendered once in `app/layout.tsx` using `next/script` (`afterInteractive`):

- Initializer: `<Script id="zoho-salesiq-init">` with the exact inline code
  `window.$zoho=window.$zoho || {};$zoho.salesiq=$zoho.salesiq||{ready:function(){}}`
- Widget: `<Script id="zsiqscript" src="https://salesiq.zohopublic.com/widget?wc=…">`
  (id kept exactly `zsiqscript`; initializer declared first so it runs before
  the widget loads; `next/script` de-duplicates by id, so no double-load on
  client navigation; nothing runs during SSR)
- The widget code comes from `NEXT_PUBLIC_ZOHO_SALESIQ_WIDGET_CODE`, falling
  back to `siteConfig.zohoSalesIQ.widgetCode`
  (`siqe59c46855f4a2c02a1f9e52260712958c38653fd6f637a218f77dc91bed7d504`).
- `window.$zoho` is typed in `global.d.ts`.
- There are no floating WhatsApp / "Get a Quote" buttons (removed at the
  owner's request), so the SalesIQ widget needs no offset. The cookie
  banner is offset on mobile.
- The widget is treated as functional: it loads even if optional cookies are
  declined, and the Privacy Policy discloses Zoho SalesIQ.

**To change the widget:** set `NEXT_PUBLIC_ZOHO_SALESIQ_WIDGET_CODE` to the
new code. **To remove it:** delete `<ZohoSalesIQ />` from `app/layout.tsx`
(and optionally the component + env var).

## Zoho PageSense experiments

Embedded on **every page** via `components/integrations/ZohoPageSense.tsx`,
rendered once in `app/layout.tsx` using `next/script`
(`beforeInteractive`, so it lands in the `<head>` as PageSense requires):

- Snippet: `<Script id="zoho-pagesense" src="https://cdn.pagesense.io/js/intefig/e0d7f5fdfdf640cf8b5a4e5eae0f349f.js">`
  (`next/script` de-duplicates by id, so no double-load on client navigation)
- The snippet URL comes from `NEXT_PUBLIC_ZOHO_PAGESENSE_SNIPPET_URL`,
  falling back to `siteConfig.zohoPageSense.snippetUrl`.
- The Privacy Policy discloses Zoho PageSense.

**To change the snippet:** set `NEXT_PUBLIC_ZOHO_PAGESENSE_SNIPPET_URL` to
the new URL. **To remove it:** delete `<ZohoPageSense />` from
`app/layout.tsx` (and optionally the component + env var).

## Forms & email

- Quote form (`/contact`, multi-step, optional bill upload) → `POST /api/quote`
- Plan request (`/maintenance-plans`) → `POST /api/maintenance`
- Both: Zod validation client + server, honeypot field, rate limit
  (5 submissions / 10 min / IP, in-memory — swap for Redis/Upstash at scale),
  business notification email + customer auto-reply via Resend.
- Uploaded bills are noted in the notification email (name/size); wire up
  object storage (e.g. Vercel Blob/S3) if you need the file itself delivered.

## SEO, performance & accessibility

- Per-page Metadata API titles/descriptions, canonicals, Open Graph/Twitter
  cards, generated OG image, `sitemap.xml`, `robots.txt`
- JSON-LD: Organization, LocalBusiness, Service, FAQPage, BlogPosting,
  Review/AggregateRating
- Semantic HTML, skip-to-content link, visible focus states, ARIA labels,
  keyboard-operable menus/accordions/sliders, WCAG AA colour pairs
  (navy text on amber buttons), dark mode keeping the accent colours
- Static generation for almost every route; lazy-loaded below-fold imagery
  via `next/image`

## Deployment (Vercel)

1. Push the repo to GitHub/GitLab/Bitbucket.
2. Import it in Vercel (framework preset: Next.js — no extra config needed).
3. Add the environment variables above in Project Settings → Environment
   Variables (set `NEXT_PUBLIC_SITE_URL` to the production domain).
4. Deploy. Add your custom domain and verify the Resend sending domain so
   form emails deliver reliably.

## Decisions & notes

- **Tailwind v4** (current stable) — tokens live in CSS (`@theme`) rather
  than a JS config file.
- **shadcn/ui components hand-written** on Radix primitives (CLI is
  interactive); same APIs/variants, easy to replace with CLI-generated ones.
- **Blog** uses `next-mdx-remote` so posts live in `content/posts/` as the
  brief specified, instead of route-segment MDX.
- **Currency/locale** default to USD/en in `siteConfig.ts` — tune to
  your market.
- **Map** on `/contact` is a Google Maps embed placeholder (Austin, TX) —
  set `siteConfig.contact.mapEmbedUrl` to the real location.
- Partner strip uses placeholder brand names as text logos.

## Recommended next steps

1. Replace placeholder stats, certifications, team, projects, testimonials
   and partner logos with real, permissioned content.
2. Swap Unsplash placeholders for real photography (hero first).
3. Set production env vars; verify the Resend domain; test both forms end
   to end and confirm the SalesIQ widget answers in your Zoho console.
4. Add analytics (e.g. Vercel Analytics / GA4) behind the cookie-consent choice.
5. Consider a headless CMS (content files are already typed and isolated),
   online plan payments/financing integration, and a CRM webhook for leads.
6. Run Lighthouse on the production domain and tune image sizes if needed.
