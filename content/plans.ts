export interface MaintenancePlan {
  name: "Basic" | "Plus" | "Premium";
  tagline: string;
  annualPrice: number; // per year
  oneOffPrice: number; // per visit
  popular?: boolean;
  features: string[];
}

export const maintenancePlans: MaintenancePlan[] = [
  {
    name: "Basic",
    tagline: "Essential annual care for healthy systems.",
    annualPrice: 228,
    oneOffPrice: 249,
    features: [
      "1 professional panel clean per year",
      "Visual inspection of panels & mounts",
      "Inverter health check",
      "Generation summary report",
      "Email support",
    ],
  },
  {
    name: "Plus",
    tagline: "Our most popular plan — cleaning, testing and monitoring.",
    annualPrice: 396,
    oneOffPrice: 349,
    popular: true,
    features: [
      "2 professional panel cleans per year",
      "Full electrical testing & thermal scan",
      "Inverter firmware updates",
      "Monitoring review with alerts checked",
      "Priority call-outs (48-hour response)",
      "10% discount on repairs",
    ],
  },
  {
    name: "Premium",
    tagline: "Complete peace of mind, handled end to end.",
    annualPrice: 648,
    oneOffPrice: 449,
    features: [
      "Quarterly cleans & inspections",
      "Everything in Plus",
      "24/7 monitoring with proactive alerts",
      "Same-day emergency response",
      "20% discount on repairs & parts",
      "Annual performance audit included",
    ],
  },
];

/** Comparison rows: [feature, Basic, Plus, Premium] — true/false or text. */
export const planComparison: [string, boolean | string, boolean | string, boolean | string][] = [
  ["Panel cleans per year", "1", "2", "4"],
  ["Electrical & thermal testing", false, true, true],
  ["Inverter firmware updates", false, true, true],
  ["Monitoring review", false, true, true],
  ["24/7 proactive alert handling", false, false, true],
  ["Priority call-out response", "Standard", "48 hours", "Same day"],
  ["Repair discount", "—", "10%", "20%"],
  ["Annual performance audit", false, false, true],
  ["Condition report after every visit", true, true, true],
];
