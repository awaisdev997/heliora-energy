import { z } from "zod";

/** Shared Zod schemas — used by the client forms AND the API route handlers. */

export const serviceTypes = [
  "Residential Solar Installation",
  "Commercial & Industrial Solar",
  "Solar + Battery Storage",
  "Maintenance & Cleaning",
  "Inverter & Panel Repair",
  "Monitoring & Performance Audit",
  "Solar Water Heating",
  "EV Charger Installation",
  "Not sure yet",
] as const;

export const quoteSchema = z.object({
  // Step 1 — service
  serviceType: z.enum(serviceTypes, { message: "Please choose a service" }),
  // Step 2 — property
  propertyType: z.enum(["House", "Apartment / Condo", "Commercial building", "Industrial site", "Farm / Land"], {
    message: "Please choose a property type",
  }),
  roofType: z.enum(["Tile", "Shingle", "Metal", "Flat roof", "Ground mount", "Not sure"], {
    message: "Please choose a roof type",
  }),
  monthlyBill: z.coerce
    .number({ message: "Enter your average monthly bill" })
    .min(0, "Bill can't be negative")
    .max(100000, "That bill looks too high — please check"),
  timeline: z.enum(["As soon as possible", "Within 1–3 months", "Within 3–6 months", "Just researching"], {
    message: "Please choose a timeline",
  }),
  // Step 3 — contact
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  postcode: z.string().min(3, "Please enter your postcode / ZIP"),
  message: z.string().max(2000).optional().or(z.literal("")),
  consent: z.literal(true, { message: "Please agree so we can contact you" }),
  // Honeypot — real users never fill this in.
  companyWebsite: z.string().max(0).optional().or(z.literal("")),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;
export type QuoteFormInput = z.input<typeof quoteSchema>;

export const planRequestSchema = z.object({
  plan: z.enum(["Basic", "Plus", "Premium", "One-off visit", "Not sure"], {
    message: "Please choose a plan",
  }),
  billing: z.enum(["annual", "one-off"]),
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  systemSizeKw: z.coerce.number().min(0).max(10000).optional(),
  installedBy: z.enum(["Heliora Energy", "Another installer", "Not sure"]).optional(),
  preferredDate: z.string().optional().or(z.literal("")),
  message: z.string().max(2000).optional().or(z.literal("")),
  consent: z.literal(true, { message: "Please agree so we can contact you" }),
  companyWebsite: z.string().max(0).optional().or(z.literal("")),
});

export type PlanRequestValues = z.infer<typeof planRequestSchema>;
export type PlanRequestInput = z.input<typeof planRequestSchema>;
