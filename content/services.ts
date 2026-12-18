import {
  BatteryCharging,
  Building2,
  CarFront,
  Droplets,
  Home,
  LineChart,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  icon: LucideIcon;
  tagline: string;
  summary: string;
  image: string;
  imageAlt: string;
  benefits: string[];
  included: string[];
  process: { title: string; description: string }[];
  priceNote: string;
}

/**
 * Service catalogue. Images are Unsplash placeholders — swap `image` for
 * real project photography before launch (see README).
 */
export const services: Service[] = [
  {
    slug: "residential-solar-installation",
    name: "Residential Solar Installation",
    shortName: "Residential Solar",
    icon: Home,
    tagline: "Cut your home energy bill and take control of rising prices.",
    summary:
      "A complete rooftop solar system designed around your home, your roof and the way your family actually uses energy — surveyed, engineered, installed and switched on by our own team.",
    image:
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Solar panels installed on the pitched roof of a family home",
    benefits: [
      "Slash electricity bills from day one — most homes offset 60–90% of daytime usage",
      "Protect your household from future price rises for 25+ years",
      "Increase your home's appeal and value with a clean, modern array",
      "Monitor every panel from your phone, wherever you are",
    ],
    included: [
      "Free home survey and shade analysis",
      "Tier-1 monocrystalline panels with 25-year performance warranty",
      "Hybrid-ready inverter, mounting kit and all cabling",
      "Grid connection paperwork and net-metering registration handled for you",
      "Monitoring app setup and a full handover walkthrough",
    ],
    process: [
      { title: "Survey", description: "We measure your roof, check shading and review a year of bills." },
      { title: "Design", description: "You get a panel layout, generation forecast and fixed quote." },
      { title: "Install", description: "Most homes are installed in a single day, with minimal disruption." },
      { title: "Switch on", description: "We commission the system, set up monitoring and register your export." },
    ],
    priceNote: "Typical 5 kW home systems from $9,900 before incentives — your fixed quote follows the free survey.",
  },
  {
    slug: "commercial-industrial-solar",
    name: "Commercial & Industrial Solar",
    shortName: "Commercial & Industrial",
    icon: Building2,
    tagline: "Turn your roof into a revenue-generating asset.",
    summary:
      "From warehouses and factories to offices and farms, we engineer commercial arrays that cut operating costs, stabilise energy budgets and strengthen your sustainability reporting.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Large commercial solar array glowing in late-afternoon sunlight",
    benefits: [
      "Reduce operating costs with payback commonly inside 3–5 years",
      "Hedge against energy price volatility for decades",
      "Meet ESG and customer sustainability requirements with real generation data",
      "Use unused roof or land area productively",
    ],
    included: [
      "Load-profile analysis and feasibility study",
      "Structural assessment and engineering sign-off",
      "Phased installation around your operating hours",
      "Export, demand-management and battery options modelled up front",
      "Performance monitoring with quarterly generation reports",
    ],
    process: [
      { title: "Feasibility", description: "We analyse half-hourly usage, roof structure and grid capacity." },
      { title: "Proposal", description: "Board-ready business case with payback, IRR and carbon savings." },
      { title: "Build", description: "Certified crews install with full site safety management." },
      { title: "Operate", description: "Monitoring, maintenance plans and performance guarantees available." },
    ],
    priceNote: "Commercial systems are quoted per project after a feasibility study — book a free site assessment.",
  },
  {
    slug: "solar-battery-storage",
    name: "Solar + Battery Storage",
    shortName: "Battery Storage",
    icon: BatteryCharging,
    tagline: "Use your solar energy at night — and keep the lights on in an outage.",
    summary:
      "Pair your panels with smart battery storage to store surplus daytime generation for the evening peak, charge on cheap off-peak rates, and back up essential circuits when the grid goes down.",
    image:
      "https://images.unsplash.com/photo-1628202926206-c63a34b1618f?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Home battery storage unit mounted on a garage wall",
    benefits: [
      "Raise self-consumption from ~40% to 80% or more",
      "Backup power for lights, fridge, Wi-Fi and medical devices",
      "Charge from the grid off-peak and discharge at peak prices",
      "Retrofit-friendly — add storage to most existing systems",
    ],
    included: [
      "Battery sizing based on your actual evening usage",
      "Hybrid inverter or AC-coupled retrofit options",
      "Backup circuit configuration for essential loads",
      "Smart tariff scheduling set up for you",
      "10-year battery warranty as standard",
    ],
    process: [
      { title: "Usage review", description: "We look at when you use energy, not just how much." },
      { title: "Sizing", description: "Right-sized capacity — no overselling, no shortfall." },
      { title: "Install", description: "Wall-mounted, wired and commissioned in a few hours." },
      { title: "Optimise", description: "We tune charge schedules to your tariff and habits." },
    ],
    priceNote: "Home batteries from $6,500 installed, depending on capacity — confirmed after a usage review.",
  },
  {
    slug: "maintenance-cleaning-plans",
    name: "Solar Maintenance & Cleaning Plans",
    shortName: "Maintenance & Cleaning",
    icon: Sparkles,
    tagline: "Keep every panel performing like the day it was installed.",
    summary:
      "Dirt, dust, pollen and bird fouling can quietly steal 5–20% of your generation. Our care plans combine professional cleaning, electrical health checks and monitoring reviews so small issues never become expensive ones.",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Technician in safety gear inspecting rooftop solar panels",
    benefits: [
      "Recover lost generation from soiling and shading build-up",
      "Catch loose connections, hot spots and inverter faults early",
      "Protect your warranties with documented servicing",
      "Priority call-outs and discounted repairs for plan members",
    ],
    included: [
      "Deionised-water panel cleaning (no harsh chemicals, no scratches)",
      "Visual and thermal inspection of panels, mounts and cabling",
      "Inverter health check and firmware updates",
      "Generation report with year-on-year comparison",
      "Written condition report after every visit",
    ],
    process: [
      { title: "Book", description: "Choose a plan or a one-off visit online in minutes." },
      { title: "Visit", description: "Certified technicians clean, inspect and test your system." },
      { title: "Report", description: "You receive photos, readings and honest recommendations." },
      { title: "Relax", description: "We remind you before the next scheduled visit." },
    ],
    priceNote: "Care plans from $19/month — see Maintenance Plans for Basic, Plus and Premium.",
  },
  {
    slug: "inverter-panel-repair",
    name: "Inverter & Panel Repair / Replacement",
    shortName: "Repair & Replacement",
    icon: Wrench,
    tagline: "Faulty inverter? Cracked panel? We diagnose and fix it fast.",
    summary:
      "If your generation has dropped or your inverter is showing an error, our repair team fault-finds across all major brands — even systems we didn't install — and repairs or replaces components with warranty-backed parts.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Electrician testing wiring inside a solar inverter cabinet",
    benefits: [
      "Same-week diagnostics for most faults",
      "All major inverter and panel brands supported",
      "Honest repair-vs-replace advice with fixed pricing",
      "Warranty claims handled on your behalf where applicable",
    ],
    included: [
      "Remote monitoring review before we visit",
      "On-site electrical testing and fault isolation",
      "Genuine or equivalent-spec replacement parts",
      "Re-commissioning and generation verification",
      "12-month workmanship warranty on repairs",
    ],
    process: [
      { title: "Report", description: "Tell us the symptoms or error codes — photos help." },
      { title: "Diagnose", description: "We test strings, inverter and connections to find the root cause." },
      { title: "Quote", description: "Fixed price for repair or replacement before any work starts." },
      { title: "Fix", description: "Repair, test and confirm generation is back to normal." },
    ],
    priceNote: "Diagnostic visit from $120, credited toward repair work if you proceed with us.",
  },
  {
    slug: "monitoring-performance-audits",
    name: "System Monitoring & Performance Audits",
    shortName: "Monitoring & Audits",
    icon: LineChart,
    tagline: "Know exactly what your system generates — and what it should.",
    summary:
      "We install or take over monitoring for your array and audit its performance against weather-adjusted expectations, so underperformance is spotted in days, not discovered on an annual bill.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Energy monitoring dashboard with generation charts on a screen",
    benefits: [
      "Panel- or string-level visibility of generation",
      "Automatic alerts when output drops unexpectedly",
      "Evidence base for warranty claims and insurance",
      "Clear monthly reports in plain language",
    ],
    included: [
      "Monitoring hardware supply and installation",
      "App and web dashboard configuration",
      "Weather-adjusted performance benchmarking",
      "Annual audit report with improvement recommendations",
      "Optional 24/7 alert handling by our team",
    ],
    process: [
      { title: "Connect", description: "We fit or adopt monitoring on your existing system." },
      { title: "Baseline", description: "Expected generation is modelled for your location and tilt." },
      { title: "Watch", description: "Deviations trigger alerts and investigation." },
      { title: "Report", description: "Monthly summaries and an annual deep-dive audit." },
    ],
    priceNote: "Monitoring from $9/month after setup; one-off performance audits from $250.",
  },
  {
    slug: "solar-water-heating",
    name: "Solar Water Heating",
    shortName: "Solar Water Heating",
    icon: Droplets,
    tagline: "Hot water from the sun, for a fraction of the running cost.",
    summary:
      "Solar thermal collectors pre-heat your water so your boiler or heat pump barely has to work. Ideal for family homes, pools, hotels and anywhere hot water demand is high.",
    image:
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Technician fitting solar water heating pipework",
    benefits: [
      "Cover 50–70% of annual hot-water demand from the sun",
      "Works alongside your existing boiler or heat pump",
      "Excellent for pools, guest houses and large families",
      "Low maintenance with a 10-year collector warranty",
    ],
    included: [
      "Heat-demand assessment and collector sizing",
      "Evacuated-tube or flat-plate collectors",
      "Twin-coil cylinder and controls where needed",
      "Full plumbing integration and commissioning",
      "Servicing plans available",
    ],
    process: [
      { title: "Assess", description: "We measure hot-water demand and available roof space." },
      { title: "Design", description: "Collector area and storage sized to your usage." },
      { title: "Install", description: "Roof collectors, cylinder and controls fitted by our team." },
      { title: "Enjoy", description: "Free hot water through the sunniest months." },
    ],
    priceNote: "Domestic systems from $4,800 installed — final price after assessment.",
  },
  {
    slug: "ev-charger-installation",
    name: "EV Charger Installation",
    shortName: "EV Chargers",
    icon: CarFront,
    tagline: "Charge your car on sunshine, not grid prices.",
    summary:
      "Smart home and workplace EV chargers that prioritise surplus solar generation, schedule around cheap tariffs, and keep your home's supply safely within limits.",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Electric vehicle plugged into a home wall charger",
    benefits: [
      "Solar-aware charging uses free surplus energy first",
      "Up to 7 kW home charging — a full charge overnight",
      "Load balancing protects your main fuse automatically",
      "App control, scheduling and usage reports",
    ],
    included: [
      "Home electrical survey and cable run planning",
      "Smart charger supply and installation",
      "Solar diversion and tariff scheduling setup",
      "Certification and any grant paperwork support",
      "Workplace multi-bay installations available",
    ],
    process: [
      { title: "Survey", description: "Photos of your consumer unit and parking spot are usually enough." },
      { title: "Quote", description: "Fixed price including cable run and protections." },
      { title: "Install", description: "Most home chargers fitted in 2–3 hours." },
      { title: "Charge", description: "App paired, solar mode on, ready to plug in." },
    ],
    priceNote: "Home smart chargers from $1,150 installed, before any available grants.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
