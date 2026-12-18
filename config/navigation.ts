export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Calculator", href: "/calculator" },
  { label: "Maintenance Plans", href: "/maintenance-plans" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = {
  company: [
    { label: "About us", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Blog & resources", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Warranty", href: "/warranty" },
  ],
} as const;
