export interface Faq {
  question: string;
  answer: string;
  category: string;
}

export const faqs: Faq[] = [
  {
    category: "Costs & savings",
    question: "How much does a solar system cost?",
    answer:
      "It depends on system size, roof complexity and whether you add a battery. As a guide, a typical 5 kW home system starts around $9,900 before incentives, and commercial systems are priced per project after a feasibility study. Your quote is fixed after a free survey — no surprises later.",
  },
  {
    category: "Costs & savings",
    question: "How much will I actually save?",
    answer:
      "Most homes offset 60–90% of their daytime electricity, and with a battery that can rise above 80% of total usage. Use our savings calculator for an estimate based on your bill and roof, then we'll model it precisely from a year of your usage data during the survey.",
  },
  {
    category: "Costs & savings",
    question: "What incentives, subsidies or net metering are available?",
    answer:
      "Incentives vary by state and utility and change often — federal tax credits, state rebates and net-metering export rates can cover a substantial share of the cost. We check every scheme you qualify for as part of your quote and handle the paperwork. Because rules change, we confirm current rates in writing before you sign.",
  },
  {
    category: "Costs & savings",
    question: "How long until the system pays for itself?",
    answer:
      "Typical payback is 5–8 years for homes and 3–5 years for commercial systems, after which the electricity is effectively free for the remaining 17+ years of panel life. Your proposal shows the payback calculation with all assumptions stated.",
  },
  {
    category: "Installation",
    question: "How long does installation take?",
    answer:
      "Most residential installs are completed in a single day once permits and grid approval are in place; the whole journey from survey to switch-on is usually 3–6 weeks. Commercial projects are phased around your operations and scheduled in the proposal.",
  },
  {
    category: "Installation",
    question: "Will solar work on my roof?",
    answer:
      "South-facing roofs generate the most, but east/west splits work well too — often better matched to morning and evening usage. We assess orientation, pitch, shading and structure at the free survey and will tell you honestly if your roof isn't suitable. Ground-mount options exist for larger plots.",
  },
  {
    category: "Installation",
    question: "Do I need planning permission or permits?",
    answer:
      "Most rooftop systems fall under permitted development or a straightforward building permit, plus a grid-connection application to your utility. We prepare and submit all of it for you and keep you updated at each step.",
  },
  {
    category: "Performance & lifespan",
    question: "How long do solar panels last?",
    answer:
      "Quality panels are warranted for 25 years of performance (typically at least 80–85% of original output at year 25) and usually keep generating well beyond that. Inverters typically last 10–15 years; batteries carry 10-year warranties.",
  },
  {
    category: "Performance & lifespan",
    question: "Do panels work on cloudy days or in winter?",
    answer:
      "Yes — panels generate from daylight, not just direct sun, though output is lower on heavily overcast days and in winter when days are short. Your generation forecast accounts for local weather patterns across the whole year, not just summer peaks.",
  },
  {
    category: "Maintenance & warranty",
    question: "How often do panels need cleaning and maintenance?",
    answer:
      "In most areas an annual clean and health check keeps generation at its best; dusty, coastal or agricultural locations may benefit from twice a year. Our care plans schedule this automatically and include electrical testing and a condition report.",
  },
  {
    category: "Maintenance & warranty",
    question: "What warranty do I get?",
    answer:
      "Panels: 25-year performance warranty. Inverters: 10–12 years depending on model. Batteries: 10 years. Our workmanship: 10 years on installations and 12 months on repairs. Full details are on our Warranty page and in your contract.",
  },
  {
    category: "Batteries & backup",
    question: "Do I need a battery, and will it power my home in an outage?",
    answer:
      "A battery is optional but valuable if you're out during the day or want backup. With a backup-configured system, essential circuits (lights, fridge, Wi-Fi, heating controls) keep running during an outage. We'll size storage to your evening usage so you don't pay for capacity you won't use.",
  },
  {
    category: "Batteries & backup",
    question: "Can I add a battery or EV charger later?",
    answer:
      "Yes. We install hybrid-ready inverters as standard so storage can be added later, and our EV chargers integrate with existing solar to charge from surplus generation. Retrofitting other installers' systems is usually possible too — ask us for an assessment.",
  },
];
