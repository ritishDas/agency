import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { cn } from "cn";
import Button from "#/components/Button/Button";
import { PRICING_PLANS, SITE_INFO, type PlanId } from "#/data/site";

interface CtaSectionProps {
  selectedPlan: PlanId | "custom";
  onSelectPlan: (planId: PlanId | "custom") => void;
}

const TIMELINE_OPTIONS = [
  "ASAP (1–2 Weeks)",
  "2–4 Weeks",
  "1–2 Months+",
  "Flexible",
] as const;

export function CtaSection({ selectedPlan, onSelectPlan }: CtaSectionProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copiedType, setCopiedType] = useState<"email" | "brief" | null>(null);

  useEffect(() => {
    if (!copiedType) return;
    const timer = window.setTimeout(() => setCopiedType(null), 2200);
    return () => window.clearTimeout(timer);
  }, [copiedType]);

  const activePlanLabel =
    selectedPlan === "custom"
      ? "Custom Scope / Maintenance (AMC)"
      : (() => {
          const found = PRICING_PLANS.find((p) => p.id === selectedPlan);
          return found ? `${found.name} (${found.investment})` : "Growth";
        })();

  const buildBriefText = () => {
    const clientName = name.trim() || "Prospective Client";
    const clientContact = contact.trim() || "Not provided";
    const summary = notes.trim() || "Looking to build a new web product.";

    return [
      `Project Inquiry for ${SITE_INFO.brandName}`,
      `----------------------------------------`,
      `Name: ${clientName}`,
      `Email / Phone: ${clientContact}`,
      `Selected Plan: ${activePlanLabel}`,
      `Target Timeline: ${timeline}`,
      ``,
      `Project Brief:`,
      summary,
    ].join("\n");
  };

  const validate = () => {
    if (!name.trim()) {
      setError("Please enter your name or business name.");
      return false;
    }
    if (!contact.trim()) {
      setError("Please provide an email address or phone number.");
      return false;
    }
    setError(null);
    return true;
  };

  const handleSendEmail = () => {
    if (!validate()) return;
    const subject = encodeURIComponent(
      `Project Inquiry: ${activePlanLabel} — ${name.trim()}`,
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSendWhatsApp = () => {
    if (!validate()) return;
    const text = encodeURIComponent(buildBriefText());
    window.open(
      `https://wa.me/${SITE_INFO.whatsappNumber}?text=${text}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleCopy = async (type: "email" | "brief") => {
    const textToCopy = type === "email" ? SITE_INFO.email : buildBriefText();
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedType(type);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="relative border border-border bg-card/90 backdrop-blur-md p-6 sm:p-10 lg:p-12">
        {/* Corner brackets */}
        <div
          aria-hidden="true"
          className="w-3 h-3 border-l-2 border-t-2 border-accent absolute top-2.5 left-2.5 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="w-3 h-3 border-r-2 border-b-2 border-accent absolute bottom-2.5 right-2.5 pointer-events-none"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Headline & Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="block bg-lagoon rounded-lg w-12 h-3" />
                <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-muted-foreground">
                  START YOUR PROJECT
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl head tracking-tight text-foreground leading-[0.98]">
                READY TO <br />
                <span className="text-accent">SHIP FAST?</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                Share your requirements and get a clear technical roadmap,
                timeline, and formal Statement of Work within 24 hours. Direct
                developer communication — no agency middlemen.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3 border border-border bg-secondary/45 px-4 py-3">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <span className="w-9 h-9 border border-border bg-card flex items-center justify-center shrink-0">
                    <Mail className="size-4 text-accent" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                      Direct Email
                    </span>
                    <span className="block text-sm font-medium text-foreground truncate group-hover:text-accent transition-colors">
                      {SITE_INFO.email}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("email")}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono border border-border bg-card hover:bg-secondary text-foreground transition-colors shrink-0 cursor-pointer"
                >
                  {copiedType === "email" ? (
                    <>
                      <Check className="size-3 text-accent" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 border border-border bg-secondary/45 px-4 py-3">
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <span className="w-9 h-9 border border-border bg-card flex items-center justify-center shrink-0">
                    <Phone className="size-4 text-accent" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                      Phone / WhatsApp
                    </span>
                    <span className="block text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                      {SITE_INFO.phoneDisplay}
                    </span>
                  </div>
                </a>
                <a
                  href={`https://wa.me/${SITE_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono border border-border bg-card hover:bg-secondary text-foreground transition-colors shrink-0"
                >
                  <MessageSquare className="size-3 text-accent" />
                  Chat
                </a>
              </div>
            </div>

            {/* Trust Metadata */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-mono text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 text-accent" />
                MSME: {SITE_INFO.udyamNumber}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-accent" />
                {SITE_INFO.location}
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Project Brief Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendEmail();
            }}
            className="lg:col-span-7 border border-border bg-background/70 p-5 sm:p-7 flex flex-col gap-5"
            noValidate
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-foreground font-semibold">
                PROJECT BRIEF // QUICK QUOTE
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                Valid 15 days
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Your Name *
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="e.g., Aarav Sharma"
                  className="w-full border border-border bg-card px-3 py-2.5 text-sm font-sans normal-case tracking-normal text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-accent"
                  required
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Email or Phone *
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="you@company.com / +91..."
                  className="w-full border border-border bg-card px-3 py-2.5 text-sm font-sans normal-case tracking-normal text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-accent"
                  required
                />
              </label>
            </div>

            {/* Plan Selector */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Selected Plan
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PRICING_PLANS.map((plan) => {
                  const active = selectedPlan === plan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => onSelectPlan(plan.id)}
                      className={cn(
                        "px-3 py-2 text-left border transition-colors cursor-pointer",
                        active
                          ? "border-accent bg-accent/10 text-foreground"
                          : "border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/40",
                      )}
                    >
                      <span className="block text-[10px] font-mono text-accent">
                        PLAN {plan.index}
                      </span>
                      <span className="block text-xs font-semibold truncate">
                        {plan.name.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => onSelectPlan("custom")}
                  className={cn(
                    "px-3 py-2 text-left border transition-colors cursor-pointer",
                    selectedPlan === "custom"
                      ? "border-accent bg-accent/10 text-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/40",
                  )}
                >
                  <span className="block text-[10px] font-mono text-accent">
                    CUSTOM
                  </span>
                  <span className="block text-xs font-semibold truncate">
                    Retainer / AMC
                  </span>
                </button>
              </div>
            </div>

            {/* Timeline Chips */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Target Timeline
              </span>
              <div className="flex flex-wrap gap-2">
                {TIMELINE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setTimeline(opt)}
                    className={cn(
                      "px-3 py-1.5 text-xs font-mono border transition-colors cursor-pointer",
                      timeline === opt
                        ? "border-accent bg-accent text-accent-foreground font-semibold"
                        : "border-border bg-card text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <label className="flex flex-col gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Project Overview
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us what you're building, key pages/features needed, or reference links..."
                className="w-full border border-border bg-card px-3 py-2.5 text-sm font-sans normal-case tracking-normal text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-accent resize-y"
              />
            </label>

            {error && (
              <p
                role="alert"
                className="text-xs font-mono text-destructive border border-destructive/40 bg-destructive/10 px-3 py-2"
              >
                {error}
              </p>
            )}

            {/* Submit Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button type="submit" className="text-sm font-semibold gap-2">
                <Send className="size-4" />
                Send via Email
              </Button>
              <Button
                type="button"
                variant="outline"
                className="text-sm font-semibold gap-2"
                onClick={handleSendWhatsApp}
              >
                <MessageSquare className="size-4 text-accent" />
                Send on WhatsApp
              </Button>
              <button
                type="button"
                onClick={() => handleCopy("brief")}
                className="ml-auto inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono border border-border bg-card hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                {copiedType === "brief" ? (
                  <>
                    <Check className="size-3.5 text-accent" />
                    Brief Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    Copy Brief
                  </>
                )}
              </button>
            </div>

            <p className="text-[11px] text-muted-foreground">
              By submitting an inquiry, you acknowledge our{" "}
              <Link to="/terms" className="text-accent hover:underline">
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
