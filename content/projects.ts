export type ProjectCategory = "Residential" | "Commercial" | "Industrial";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  systemSizeKw: number;
  panels: number;
  batteryKwh?: number;
  annualSavings: number;
  co2SavedTonnes: number;
  completed: string;
  image: string;
  imageAlt: string;
  beforeImage: string;
  afterImage: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  featured?: boolean;
}

/**
 * Case studies. PLACEHOLDER projects with stock photography — replace with
 * real installations, real figures and customer permission before launch.
 */
export const projects: Project[] = [
  {
    slug: "maple-street-family-home",
    title: "Maple Street Family Home",
    category: "Residential",
    location: "Austin, TX",
    systemSizeKw: 7.6,
    panels: 19,
    batteryKwh: 10,
    annualSavings: 2140,
    co2SavedTonnes: 8.1,
    completed: "March 2026",
    image: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Rooftop solar array on a two-storey family home",
    beforeImage: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=1600&auto=format&fit=crop",
    summary: "A 7.6 kW array plus 10 kWh battery cut this family's grid imports by 82%.",
    challenge: "High summer cooling bills and a west-facing roof that shaded the obvious panel area by mid-afternoon.",
    solution: "Split array across south and west roof planes with panel-level optimisers, plus a battery sized to cover the evening peak.",
    outcome: "Grid imports fell 82% in the first year; the battery covered two short outages without the family noticing.",
    featured: true,
  },
  {
    slug: "riverside-logistics-warehouse",
    title: "Riverside Logistics Warehouse",
    category: "Commercial",
    location: "Dallas, TX",
    systemSizeKw: 248,
    panels: 620,
    annualSavings: 41200,
    co2SavedTonnes: 264,
    completed: "November 2025",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Large flat-roof commercial solar installation at sunset",
    beforeImage: "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1600&auto=format&fit=crop",
    summary: "248 kW across a logistics roof, installed in phases without stopping operations.",
    challenge: "A working warehouse that could not close, with a roof warranty that had to stay intact.",
    solution: "Ballasted mounting approved by the roof manufacturer, phased over four weekends with full site safety management.",
    outcome: "Energy costs down 41% with a 3.8-year payback; generation data now feeds the client's ESG reporting.",
    featured: true,
  },
  {
    slug: "sunvalley-foods-processing",
    title: "SunValley Foods Processing Plant",
    category: "Industrial",
    location: "Fresno, CA",
    systemSizeKw: 890,
    panels: 2225,
    batteryKwh: 500,
    annualSavings: 168000,
    co2SavedTonnes: 950,
    completed: "August 2025",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Industrial-scale solar field beside a processing facility",
    beforeImage: "https://images.unsplash.com/photo-1565043666747-69f6646db940?q=80&w=1600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1600&auto=format&fit=crop",
    summary: "Ground-mount array plus 500 kWh storage shaving expensive demand peaks.",
    challenge: "Demand charges made up a third of the plant's electricity bill, driven by short production peaks.",
    solution: "890 kW ground-mount array with battery peak-shaving tuned to the production schedule.",
    outcome: "Demand charges cut by more than half; total energy spend down 38% year on year.",
    featured: true,
  },
  {
    slug: "hillcrest-townhouse-retrofit",
    title: "Hillcrest Townhouse Retrofit",
    category: "Residential",
    location: "Denver, CO",
    systemSizeKw: 4.8,
    panels: 12,
    annualSavings: 1290,
    co2SavedTonnes: 5.2,
    completed: "January 2026",
    image: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Compact solar array on a townhouse roof under a blue sky",
    beforeImage: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?q=80&w=1600&auto=format&fit=crop",
    summary: "A compact 4.8 kW system that fits a small, steep townhouse roof.",
    challenge: "Limited roof area, HOA appearance rules and a steep pitch.",
    solution: "All-black panels in a single clean rectangle, black mounting hardware, HOA pack prepared by our team.",
    outcome: "Approved first time by the HOA; covers 74% of annual usage.",
  },
  {
    slug: "greenfield-dental-clinic",
    title: "Greenfield Dental Clinic",
    category: "Commercial",
    location: "Phoenix, AZ",
    systemSizeKw: 36,
    panels: 90,
    batteryKwh: 40,
    annualSavings: 9800,
    co2SavedTonnes: 38,
    completed: "May 2025",
    image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Solar panels on a commercial building roof in bright sun",
    beforeImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?q=80&w=1600&auto=format&fit=crop",
    summary: "Solar plus backup storage keeps the clinic running through grid outages.",
    challenge: "Outages meant cancelled appointments and risk to refrigerated supplies.",
    solution: "36 kW array with 40 kWh battery and a dedicated backup board for critical circuits.",
    outcome: "Zero appointments lost to outages since install; energy bills down 57%.",
  },
  {
    slug: "oakridge-farm",
    title: "Oakridge Farm",
    category: "Industrial",
    location: "Salinas, CA",
    systemSizeKw: 320,
    panels: 800,
    annualSavings: 54700,
    co2SavedTonnes: 341,
    completed: "October 2025",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Rows of solar panels in a field at golden hour",
    beforeImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1600&auto=format&fit=crop",
    summary: "Agrivoltaic rows that power irrigation while shading crops.",
    challenge: "Irrigation pumping costs were rising, but productive land couldn't be sacrificed.",
    solution: "Elevated panel rows over grazing strips, powering pumps and cold storage.",
    outcome: "Irrigation energy costs down 63%; livestock use the panel shade through summer.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
