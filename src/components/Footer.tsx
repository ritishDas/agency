import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import logoDark from "#/assets/logo2.png";
import logoLight from "#/assets/logo2Inv.png";
import { SITE_INFO } from "#/data/site";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

const QUICK_LINKS = [
  { label: "Home", to: "/" as const, hash: "" },
  { label: "Services", to: "/" as const, hash: "services" },
  { label: "Pricing & Quotation", to: "/" as const, hash: "pricing" },
  { label: "Start a Project", to: "/" as const, hash: "contact" },
  { label: "Terms & Conditions", to: "/terms" as const, hash: "" },
];

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "@ritishdas",
    href: SITE_INFO.githubUrl,
    icon: GithubIcon,
  },
  {
    label: "Portfolio",
    handle: "ritishdas.github.io",
    href: SITE_INFO.portfolioUrl,
    icon: Globe,
  },
  {
    label: "LinkedIn",
    handle: "ritish-das",
    href: SITE_INFO.linkedinUrl,
    icon: LinkedinIcon,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-border bg-card/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & MSME Column */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <Link to="/" className="flex items-center gap-3.5 w-fit group">
              <img
                src={logoLight}
                className="w-11 h-11 shrink-0 dark:hidden"
                alt="Ritish Das logo"
              />
              <img
                src={logoDark}
                className="w-11 h-11 shrink-0 hidden dark:block"
                alt="Ritish Das logo"
              />
              <div>
                <span className="block font-bold text-lg tracking-wider text-foreground group-hover:text-accent transition-colors">
                  RITISH DAS
                </span>
                <span className="block text-xs font-mono tracking-widest uppercase text-muted-foreground">
                  {SITE_INFO.tagline}
                </span>
              </div>
            </Link>

            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              {SITE_INFO.description}
            </p>

            {/* MSME Registered Enterprise Badge */}
            <div className="relative border border-border bg-secondary/50 p-3.5 flex items-center gap-4 max-w-sm">
              <div
                aria-hidden="true"
                className="w-2 h-2 border-l-2 border-t-2 border-accent absolute top-1.5 left-1.5 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="w-2 h-2 border-r-2 border-b-2 border-accent absolute bottom-1.5 right-1.5 pointer-events-none"
              />
              <img
                src="/msme-logo.png"
                className="w-16 sm:w-20 h-auto shrink-0 object-contain bg-white rounded-xs p-1"
                alt="MSME Udyam Registered Micro Enterprise"
              />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-foreground">
                  {SITE_INFO.brandName}
                </h3>
                <span className="block text-[11px] font-mono text-muted-foreground">
                  MSME Udyam Registered
                </span>
                <span className="block text-xs font-mono font-semibold text-accent mt-0.5 break-all">
                  {SITE_INFO.udyamNumber}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-widest text-foreground">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    hash={item.hash || undefined}
                    className="text-muted-foreground hover:text-accent transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 bg-accent/60 inline-block" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials Column */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-widest text-foreground">
              Contact &amp; Profiles
            </h4>

            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex items-center gap-2.5 text-muted-foreground hover:text-accent transition-colors break-all"
              >
                <Mail className="size-4 text-accent shrink-0" />
                <span>{SITE_INFO.email}</span>
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 text-muted-foreground hover:text-accent transition-colors"
              >
                <Phone className="size-4 text-accent shrink-0" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
              <div className="inline-flex items-center gap-2.5 text-muted-foreground">
                <MapPin className="size-4 text-accent shrink-0" />
                <span>{SITE_INFO.location}</span>
              </div>
            </div>

            {/* Social / Profile Links */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-2 pt-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group border border-border bg-secondary/45 hover:border-accent/60 hover:bg-secondary px-3 py-2 flex items-center justify-between gap-2 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 text-xs font-mono font-medium text-foreground">
                      <Icon className="size-3.5 text-accent shrink-0" />
                      {social.label}
                    </span>
                    <ArrowUpRight className="size-3.5 text-muted-foreground group-hover:text-accent transition-colors shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
          <p>
            © {year} {SITE_INFO.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/terms" className="hover:text-accent transition-colors">
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true">·</span>
            <span>Udyam: {SITE_INFO.udyamNumber}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
