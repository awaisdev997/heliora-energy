export interface Testimonial {
  name: string;
  location: string;
  rating: number; // 1–5
  quote: string;
  service: string;
}

/** PLACEHOLDER testimonials — replace with real, permissioned reviews. */
export const testimonials: Testimonial[] = [
  {
    name: "Sarah Mitchell",
    location: "Austin, TX",
    rating: 5,
    quote:
      "From the survey to switch-on took three weeks. Our first full month's bill was $18 — down from over $240. The monitoring app is oddly addictive.",
    service: "Residential Solar + Battery",
  },
  {
    name: "David Okafor",
    location: "Dallas, TX",
    rating: 5,
    quote:
      "Heliora phased the warehouse install over weekends so we never stopped shipping. The business case they modelled is exactly what we're seeing.",
    service: "Commercial Solar",
  },
  {
    name: "Maria Gonzalez",
    location: "Phoenix, AZ",
    rating: 5,
    quote:
      "The maintenance plan caught a failing connector before it cost us a summer of generation. Honest reports, no upsell pressure.",
    service: "Maintenance Plan — Plus",
  },
  {
    name: "James Whitfield",
    location: "Denver, CO",
    rating: 4,
    quote:
      "Tidy install, great communication, and they handled the HOA paperwork for us. Only wish we'd added the battery at the same time.",
    service: "Residential Solar",
  },
  {
    name: "Priya Nair",
    location: "Fresno, CA",
    rating: 5,
    quote:
      "Their audit found our old array was underperforming by 17%. After repairs and cleaning, output is back above the original forecast.",
    service: "Performance Audit & Repair",
  },
];
