export const SITE_INFO = {
  brandName: "Ritish Das",
  tagline: "Web Development Agency",
  description:
    "Fast, reliable, and scalable websites & full-stack web applications engineered for modern businesses.",
  udyamNumber: "UDYAM-CG-08-0016625",
  location: "Pune, Maharashtra, India",
  websiteUrl: "https://ritishdas.github.io/",
  email: "ritishdas116@outlook.com",
  phoneDisplay: "+91 78287 67035",
  phoneHref: "tel:+917828767035",
  whatsappNumber: "917828767035",
  githubUrl: "https://github.com/ritishdas",
  portfolioUrl: "https://ritishdas.github.io/",
  linkedinUrl: "https://www.linkedin.com/in/ritish-das-979536277/",
  effectiveDate: "December 16, 2026",
} as const;

export type PlanId = "essential" | "growth" | "fullstack";

export interface PricingPlan {
  id: PlanId;
  index: string;
  badge: string;
  name: string;
  bestFor: string;
  investment: string;
  timeline: string;
  highlighted?: boolean;
  ctaLabel: string;
  specs: {
    pages: string;
    design: string;
    cms: string;
    analytics: string;
    integrations: string;
    seo: string;
    revisions: string;
    support: string;
  };
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "essential",
    index: "01",
    badge: "STARTER",
    name: "Essential Static",
    bestFor: "Local shops, clinics, portfolios, landing pages",
    investment: "₹10,000 – ₹18,000",
    timeline: "5 – 10 Working Days",
    ctaLabel: "Select Essential",
    specs: {
      pages: "Up to 5 static pages",
      design: "Responsive mobile-first custom UI",
      cms: "Code-level updates only",
      analytics: "Basic Google Search Console setup",
      integrations: "Contact form, WhatsApp click-to-chat, Maps",
      seo: "Basic meta tags, SSL, 90+ PageSpeed",
      revisions: "2 rounds of design/copy tweaks",
      support: "15 days bug-fix warranty",
    },
  },
  {
    id: "growth",
    index: "02",
    badge: "MOST POPULAR",
    name: "Growth (CMS + Analytics)",
    bestFor: "Growing SMEs, blogs, real estate, service firms",
    investment: "₹25,000 – ₹45,000",
    timeline: "2 – 3 Weeks",
    highlighted: true,
    ctaLabel: "Choose Growth",
    specs: {
      pages: "Up to 12 pages + dynamic templates",
      design: "Custom UI + interactive components",
      cms: "Headless CMS (Sanity/Strapi) or WordPress",
      analytics: "GA4, Meta Pixel, GTM & conversion events",
      integrations: "Lead capture CRM webhook, blog/media manager",
      seo: "Technical SEO, schema markup, sitemap, caching",
      revisions: "3 rounds of revisions",
      support: "30 days bug-fix & CMS training",
    },
  },
  {
    id: "fullstack",
    index: "03",
    badge: "CUSTOM SCALE",
    name: "Full-Stack Custom App",
    bestFor: "E-commerce, SaaS, booking portals, internal ERPs",
    investment: "₹65,000 – ₹2,50,000+",
    timeline: "4 – 10 Weeks",
    ctaLabel: "Scope Custom App",
    specs: {
      pages: "Custom multi-role screens & dashboards",
      design: "Bespoke UI/UX wireframes + design system",
      cms: "Full Admin Dashboard + Role-Based Access (RBAC)",
      analytics: "Custom event tracking + internal reporting charts",
      integrations: "Auth (JWT/OAuth), Razorpay/Stripe, Database, APIs",
      seo: "SSR/SSG optimization, API caching, security hardening",
      revisions: "Milestone-based UAT & 3 rounds of revisions",
      support: "45 days bug-fix warranty & technical handover",
    },
  },
];

export const SPEC_LABELS: Array<{
  key: keyof PricingPlan["specs"];
  label: string;
}> = [
  { key: "pages", label: "Pages / Screens" },
  { key: "design", label: "Design & UI" },
  { key: "cms", label: "Content Management" },
  { key: "analytics", label: "Analytics & Tracking" },
  { key: "integrations", label: "Core Integrations" },
  { key: "seo", label: "SEO & Performance" },
  { key: "revisions", label: "Revisions Included" },
  { key: "support", label: "Post-Launch Support" },
];

export const QUOTATION_EXCLUSIONS = [
  {
    title: "Third-Party Costs Excluded",
    detail:
      "Domain registration (~₹800–₹1,500/yr), cloud hosting/VPS (~₹3,000–₹15,000/yr), paid APIs, and payment gateway transaction fees (~2% via Razorpay) are billed directly to the client so you retain 100% ownership of all accounts and credentials.",
  },
  {
    title: "Content & Assets",
    detail:
      "Client provides final text copy, logos, and product data prior to development. Copywriting or stock asset sourcing is billed separately at ₹1,500 per page.",
  },
  {
    title: "Payment Schedule",
    detail:
      "Plans 1 & 2: 50% advance to initiate work, 50% upon staging approval before final deployment. Plan 3: 40% advance, 30% on core backend/UI milestone demo, 30% prior to production deployment and source code handover.",
  },
  {
    title: "Scope Creep",
    detail:
      "Any features, pages, or third-party integrations requested outside the agreed scope will be quoted separately as a formal Change Request.",
  },
  {
    title: "Optional Maintenance (AMC)",
    detail:
      "Available after the free warranty period at ₹2,000/month (Plan 1–2) or ₹5,000+/month (Plan 3) for backups, uptime monitoring, dependency updates, and minor content edits.",
  },
] as const;
