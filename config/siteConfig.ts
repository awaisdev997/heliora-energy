/**
 * Single source of truth for branding, contact details and locale.
 * Edit this file to rebrand the site — components read from here.
 *
 * NOTE: contact details, statistics and certifications below are clearly
 * marked PLACEHOLDER values. Replace them with real, verifiable figures
 * before launch; nothing here should be presented as a real credential
 * until it is.
 */
export const siteConfig = {
  name: "Heliora Energy",
  tagline: "Power from the Sun. Engineered to Last.",
  description:
    "Heliora Energy designs, installs and maintains residential, commercial and industrial solar systems — with battery storage, monitoring and long-term care plans.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.helioraenergy.example.com",
  locale: "en",
  currency: "USD",
  currencySymbol: "$",
  units: "metric" as "metric" | "imperial",

  // PLACEHOLDER contact details — replace before launch.
  contact: {
    phone: "+1 (555) 010-2840",
    phoneHref: "tel:+15550102840",
    email: "hello@helioraenergy.example.com",
    whatsapp: "15550102840", // digits only, for wa.me links
    address: {
      street: "1200 Solar Way, Suite 40", // PLACEHOLDER
      city: "Austin",
      region: "TX",
      postalCode: "78701",
      country: "US",
    },
    hours: [
      { days: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
      { days: "Saturday", time: "9:00 AM – 2:00 PM" },
      { days: "Sunday", time: "Closed (emergency support for plan members)" },
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=Austin%2C%20TX&output=embed", // PLACEHOLDER location
  },

  socials: {
    facebook: "https://facebook.com/", // PLACEHOLDER
    instagram: "https://instagram.com/", // PLACEHOLDER
    linkedin: "https://linkedin.com/", // PLACEHOLDER
    youtube: "https://youtube.com/", // PLACEHOLDER
  },

  /**
   * PLACEHOLDER statistics — replace with real, verifiable numbers.
   * `placeholder: true` is a reminder to the site owner, not shown to users.
   */
  stats: [
    { label: "MW installed", value: 12.5, suffix: " MW", decimals: 1, placeholder: true },
    { label: "Happy customers", value: 2400, suffix: "+", decimals: 0, placeholder: true },
    { label: "Tonnes of CO₂ saved", value: 18400, suffix: " t", decimals: 0, placeholder: true },
    { label: "Years of experience", value: 10, suffix: "+", decimals: 0, placeholder: true },
  ],

  /** PLACEHOLDER trust items — only list certifications you actually hold. */
  trustItems: [
    "Licensed & insured installers", // PLACEHOLDER — verify
    "25-year panel performance warranty",
    "10+ years of experience", // PLACEHOLDER — verify
    "2,400+ installs completed", // PLACEHOLDER — verify
  ],

  /** Brands shown in the partner strip. PLACEHOLDER names — swap for real partners. */
  partners: ["PanelPro", "SunCell", "VoltEdge", "GridMate", "HelioMount", "ChargePoint*"],

  zohoSalesIQ: {
    /** Widget code from the Zoho SalesIQ embed; override via env var. */
    widgetCode:
      process.env.NEXT_PUBLIC_ZOHO_SALESIQ_WIDGET_CODE ??
      "siqe59c46855f4a2c02a1f9e52260712958c38653fd6f637a218f77dc91bed7d504",
  },

  zohoPageSense: {
    /** Zoho PageSense experiment snippet URL; override via env var. */
    snippetUrl:
      process.env.NEXT_PUBLIC_ZOHO_PAGESENSE_SNIPPET_URL ??
      "https://cdn.pagesense.io/js/intefig/e0d7f5fdfdf640cf8b5a4e5eae0f349f.js",
  },
} as const;

export type SiteConfig = typeof siteConfig;

export function formatCurrency(value: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat(siteConfig.locale, {
    style: "currency",
    currency: siteConfig.currency,
    maximumFractionDigits,
  }).format(value);
}
