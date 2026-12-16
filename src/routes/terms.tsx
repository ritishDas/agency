import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, FileText, Mail, MapPin, Phone, Scale } from "lucide-react";
import Canvas from "#/components/canvas";
import { Nav } from "#/components/Nav";
import Footer from "#/components/Footer";
import { SITE_INFO } from "#/data/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      {
        title: `Terms & Conditions | ${SITE_INFO.brandName}`,
      },
      {
        name: "description",
        content: `Terms and Conditions governing web development, design, and consulting services provided by ${SITE_INFO.brandName} (${SITE_INFO.udyamNumber}).`,
      },
    ],
  }),
  component: TermsPage,
});

interface TermClause {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: Array<{ label: string; text: string }>;
}

const TERM_CLAUSES: TermClause[] = [
  {
    id: "acceptance",
    number: "01",
    title: "Acceptance of Terms",
    paragraphs: [
      `By accessing this website, submitting an inquiry, or engaging ${SITE_INFO.brandName} ("we," "us," or "our") for web development, design, or consulting services, you ("Client" or "User") agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please refrain from using this website or our services.`,
    ],
  },
  {
    id: "scope",
    number: "02",
    title: "Scope of Services & Quotations",
    paragraphs: [
      "All services—including static websites, CMS integrations, analytics setups, and custom full-stack applications—are governed by a written quotation or Statement of Work (SOW) approved by both parties.",
      "Quotations issued through or outside this website are valid for 15 days from the date of issue unless stated otherwise.",
      "Any features, pages, third-party integrations, or structural changes requested outside the signed SOW constitute scope creep and will be billed separately under a formal Change Request.",
    ],
  },
  {
    id: "client-responsibilities",
    number: "03",
    title: "Client Responsibilities & Content",
    paragraphs: [
      "The Client agrees to provide all required text copy, logos, brand assets, product data, and third-party API/hosting credentials prior to the agreed project kickoff date.",
      "Delays in providing content, feedback, or milestone approvals exceeding 7 business days may shift the delivery timeline and incur a project resumption fee.",
      "The Client represents and warrants that all supplied text, images, trademarks, and media do not infringe upon any third-party intellectual property rights or violate Indian law.",
    ],
  },
  {
    id: "payments",
    number: "04",
    title: "Payments, Milestones & Refunds",
    paragraphs: [
      "All fees are quoted in Indian Rupees (INR) and are exclusive of applicable taxes (such as GST, if registered/applicable).",
    ],
    bullets: [
      {
        label: "Static & CMS Projects",
        text: "50% non-refundable advance prior to kickoff; 50% upon staging approval before final production deployment.",
      },
      {
        label: "Full-Stack Applications",
        text: "40% non-refundable advance prior to kickoff; 30% upon core backend/UI milestone demonstration; 30% prior to final deployment and repository handover.",
      },
      {
        label: "Refund & Termination Policy",
        text: "Due to the custom nature of software and design work, advance payments are non-refundable once work has commenced. If a project is terminated mid-way by the Client, payment is due for all work completed up to the termination date.",
      },
    ],
  },
  {
    id: "third-party",
    number: "05",
    title: "Third-Party Costs & Accounts",
    paragraphs: [
      "Domain registration, cloud hosting/VPS, SSL certificates, paid plugins/themes, premium APIs, and payment gateway transaction charges (e.g., Razorpay, Stripe) are excluded from development fees unless explicitly specified in the SOW.",
      "All third-party accounts must be purchased under the Client's own name and billing credentials so the Client retains direct ownership and administrative control.",
    ],
  },
  {
    id: "intellectual-property",
    number: "06",
    title: "Intellectual Property Rights",
    paragraphs: [],
    bullets: [
      {
        label: "Client Ownership",
        text: "Upon receipt of 100% of the final invoice, full intellectual property rights to the custom front-end design, project-specific code, and database schema transfer to the Client.",
      },
      {
        label: "Developer Tools & Pre-Existing Code",
        text: "We retain ownership of pre-existing boilerplates, open-source packages, internal utilities, and reusable libraries incorporated into the project, granting the Client a perpetual, non-exclusive license to use them within the delivered product.",
      },
      {
        label: "Portfolio Rights",
        text: "Unless restricted by a signed Non-Disclosure Agreement (NDA), we reserve the right to display screenshots, live links, and case studies of the completed project in our portfolio and marketing materials.",
      },
    ],
  },
  {
    id: "revisions-warranty",
    number: "07",
    title: "Revisions, Warranty & Maintenance",
    paragraphs: [
      "Each service package includes the specific number of revision rounds stated in the quotation. Additional revisions are billed at our standard hourly rate.",
    ],
    bullets: [
      {
        label: "Post-Launch Bug-Fix Warranty",
        text: "We provide a limited post-launch warranty (15 to 45 days depending on the selected plan) covering code defects and functional bugs strictly within the original SOW. This warranty does not cover issues caused by Client modifications, third-party API/plugin updates, or hosting server failures.",
      },
      {
        label: "Ongoing Maintenance",
        text: "Ongoing updates, backups, security patches, and feature additions after the warranty period require a separate Annual Maintenance Contract (AMC) or hourly retainer.",
      },
    ],
  },
  {
    id: "liability",
    number: "08",
    title: "Website Content & Limitation of Liability",
    paragraphs: [
      "Information, pricing estimates, and blog articles published on this website are for general informational purposes and do not constitute a binding offer until a formal SOW is executed.",
      `To the maximum extent permitted under Indian law, ${SITE_INFO.brandName} shall not be liable for any indirect, incidental, consequential, or business-interruption damages—including loss of revenue, data loss, or third-party service outages—arising from the use of this website or delivered software. Total liability for any claim shall not exceed the total fees paid by the Client for the specific project.`,
    ],
  },
  {
    id: "governing-law",
    number: "09",
    title: "Governing Law & Dispute Resolution",
    paragraphs: [
      "These Terms and Conditions shall be governed by and construed in accordance with the laws of India.",
      "Any disputes arising out of or relating to this website or our services shall first be resolved amicably through good-faith negotiation. Failing resolution within 30 days, disputes shall be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra.",
    ],
  },
  {
    id: "contact-updates",
    number: "10",
    title: "Changes to Terms & Contact Information",
    paragraphs: [
      "We reserve the right to update these Terms and Conditions at any time without prior notice. Continued use of the website constitutes acceptance of the revised terms.",
    ],
  },
];

function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Canvas />
      <div className="relative z-10 flex-1">
        <Nav />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-accent transition-colors"
            >
              <ArrowLeft className="size-3.5" />
              Back to Home
            </Link>
          </div>

          {/* Header Card */}
          <header className="relative border border-border bg-card/90 backdrop-blur-md p-6 sm:p-10 mb-10">
            <div
              aria-hidden="true"
              className="w-2.5 h-2.5 border-l-2 border-t-2 border-accent absolute top-2 left-2 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="w-2.5 h-2.5 border-r-2 border-b-2 border-accent absolute bottom-2 right-2 pointer-events-none"
            />

            <div className="flex items-center gap-3 mb-4">
              <span className="block bg-lagoon rounded-lg w-12 h-3" />
              <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-muted-foreground">
                LEGAL // ENGAGEMENT TERMS
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl head tracking-tight text-foreground leading-[0.98]">
              TERMS &amp; CONDITIONS
            </h1>

            <div className="mt-6 pt-6 border-t border-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
              <div>
                <span className="block text-muted-foreground uppercase">
                  Effective Date
                </span>
                <span className="text-foreground font-semibold">
                  {SITE_INFO.effectiveDate}
                </span>
              </div>
              <div>
                <span className="block text-muted-foreground uppercase">
                  Business / Studio Name
                </span>
                <span className="text-foreground font-semibold">
                  {SITE_INFO.brandName} ({SITE_INFO.udyamNumber})
                </span>
              </div>
              <div>
                <span className="block text-muted-foreground uppercase">
                  Website
                </span>
                <a
                  href={SITE_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline font-semibold break-all"
                >
                  {SITE_INFO.websiteUrl}
                </a>
              </div>
              <div>
                <span className="block text-muted-foreground uppercase">
                  Location
                </span>
                <span className="text-foreground font-semibold">
                  {SITE_INFO.location}
                </span>
              </div>
            </div>
          </header>

          {/* Content Layout: Sticky TOC + Clauses */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-8 border border-border bg-card/85 backdrop-blur-sm p-5">
              <div className="flex items-center gap-2 pb-3 mb-4 border-b border-border">
                <Scale className="size-4 text-accent" />
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-foreground">
                  Clause Index
                </span>
              </div>
              <nav aria-label="Terms and Conditions sections">
                <ul className="flex flex-col gap-2 text-xs font-mono">
                  {TERM_CLAUSES.map((clause) => (
                    <li key={clause.id}>
                      <a
                        href={`#${clause.id}`}
                        className="flex items-baseline gap-2.5 py-1 text-muted-foreground hover:text-accent transition-colors"
                      >
                        <span className="text-accent font-semibold">
                          {clause.number}
                        </span>
                        <span>{clause.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="lg:col-span-8 flex flex-col gap-6">
              {TERM_CLAUSES.map((clause) => (
                <section
                  key={clause.id}
                  id={clause.id}
                  className="relative border border-border bg-card/85 backdrop-blur-sm p-6 sm:p-7 scroll-mt-8"
                >
                  <div
                    aria-hidden="true"
                    className="w-2 h-2 border-l-2 border-t-2 border-accent absolute top-2 left-2 pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="w-2 h-2 border-r-2 border-b-2 border-accent absolute bottom-2 right-2 pointer-events-none"
                  />

                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="font-mono text-xs font-semibold text-accent">
                      {clause.number} //
                    </span>
                    <h2 className="text-xl sm:text-2xl head tracking-tight text-foreground">
                      {clause.title}
                    </h2>
                  </div>

                  <div className="flex flex-col gap-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {clause.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  {clause.bullets && clause.bullets.length > 0 && (
                    <ul className="mt-4 flex flex-col gap-3 border-t border-border/80 pt-4 text-sm sm:text-base">
                      {clause.bullets.map((b) => (
                        <li
                          key={b.label}
                          className="flex items-start gap-2.5 text-muted-foreground leading-relaxed"
                        >
                          <FileText className="size-4 text-accent shrink-0 mt-1" />
                          <span>
                            <strong className="text-foreground font-semibold">
                              {b.label}:
                            </strong>{" "}
                            {b.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {clause.id === "contact-updates" && (
                    <div className="mt-5 pt-4 border-t border-border/80 flex flex-col gap-2.5 text-sm">
                      <p className="text-foreground font-medium">
                        For legal or project inquiries, contact:
                      </p>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
                        <a
                          href={`mailto:${SITE_INFO.email}`}
                          className="inline-flex items-center gap-2 hover:text-accent transition-colors"
                        >
                          <Mail className="size-4 text-accent" />
                          {SITE_INFO.email}
                        </a>
                        <a
                          href={SITE_INFO.phoneHref}
                          className="inline-flex items-center gap-2 hover:text-accent transition-colors"
                        >
                          <Phone className="size-4 text-accent" />
                          {SITE_INFO.phoneDisplay}
                        </a>
                        <span className="inline-flex items-center gap-2">
                          <MapPin className="size-4 text-accent" />
                          {SITE_INFO.location}
                        </span>
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
