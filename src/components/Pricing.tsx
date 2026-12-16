import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, ChevronDown, ChevronUp, Clock, ShieldCheck } from "lucide-react";
import { cn } from "cn";
import Button from "#/components/Button/Button";
import {
  PRICING_PLANS,
  QUOTATION_EXCLUSIONS,
  SPEC_LABELS,
  type PlanId,
} from "#/data/site";

interface PricingProps {
  selectedPlan?: PlanId;
  onSelectPlan?: (planId: PlanId) => void;
}

export function Pricing({ selectedPlan, onSelectPlan }: PricingProps) {
  const [showMatrix, setShowMatrix] = useState(false);

  const handleChoosePlan = (planId: PlanId) => {
    onSelectPlan?.(planId);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="pricing"
      className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="block bg-lagoon rounded-lg w-12 h-3" />
            <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-muted-foreground">
              WEB DEVELOPMENT QUOTATION
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl head tracking-tight text-foreground leading-[0.98]">
            TRANSPARENT <br className="hidden sm:block" /> INVESTMENT PLANS
          </h2>
        </div>

        <p className="max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed">
          Clear scope, milestone-based billing in INR, and 100% client ownership
          of domains, hosting accounts, and source code.
        </p>
      </div>

      {/* 3 Tier Pricing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PRICING_PLANS.map((plan) => {
          const isSelected = selectedPlan === plan.id;

          return (
            <article
              key={plan.id}
              className={cn(
                "group relative border bg-card/85 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300",
                plan.highlighted
                  ? "border-lagoon/70 shadow-lg shadow-lagoon/5"
                  : "border-border hover:border-primary/40",
                isSelected && "ring-2 ring-lagoon/60",
              )}
            >
              {/* Corner brackets */}
              <div
                aria-hidden="true"
                className="w-2.5 h-2.5 border-l-2 border-t-2 border-accent absolute top-2 left-2 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="w-2.5 h-2.5 border-r-2 border-b-2 border-accent absolute bottom-2 right-2 pointer-events-none"
              />

              <div className="flex flex-col gap-5">
                {/* Top Index & Badge */}
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
                    <span className="text-accent font-semibold">
                      PLAN {plan.index}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "px-2 py-0.5 text-[10px] font-mono font-semibold tracking-wider uppercase border",
                      plan.highlighted
                        ? "bg-lagoon text-accent-foreground border-lagoon"
                        : "bg-secondary/70 text-foreground/85 border-border",
                    )}
                  >
                    {plan.badge}
                  </span>
                </div>

                {/* Title & Best For */}
                <div>
                  <h3 className="text-2xl sm:text-3xl head tracking-tight text-foreground">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground/85">
                      Best for:
                    </span>{" "}
                    {plan.bestFor}
                  </p>
                </div>

                {/* Price & Timeline Block */}
                <div className="border-y border-border/80 py-4 flex flex-col gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
                    Estimated Investment
                  </span>
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-mono">
                    {plan.investment}
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground mt-0.5">
                    <Clock className="size-3.5 text-accent shrink-0" />
                    <span>Timeline: {plan.timeline}</span>
                  </div>
                </div>

                {/* Specs List */}
                <ul className="flex flex-col gap-2.5 text-xs sm:text-sm">
                  {SPEC_LABELS.map(({ key, label }) => (
                    <li key={key} className="flex items-start gap-2.5">
                      <Check className="size-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-muted-foreground leading-snug">
                        <strong className="font-medium text-foreground">
                          {label}:
                        </strong>{" "}
                        {plan.specs[key]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action CTA */}
              <div className="pt-2">
                <Button
                  type="button"
                  variant={plan.highlighted ? "default" : "outline"}
                  wrapperClassName="w-full"
                  className="w-full justify-center py-2.5 text-sm font-semibold"
                  onClick={() => handleChoosePlan(plan.id)}
                >
                  {plan.ctaLabel}
                </Button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Side-by-side Full Comparison Toggle */}
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => setShowMatrix((prev) => !prev)}
          aria-expanded={showMatrix}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider border border-border bg-card/85 text-foreground hover:border-primary/50 hover:bg-secondary/70 transition-colors cursor-pointer"
        >
          {showMatrix
            ? "Hide Side-by-Side Comparison"
            : "View Full Side-by-Side Comparison"}
          {showMatrix ? (
            <ChevronUp className="size-3.5 text-accent" />
          ) : (
            <ChevronDown className="size-3.5 text-accent" />
          )}
        </button>
      </div>

      {showMatrix && (
        <div className="mt-6 border border-border bg-card/90 backdrop-blur-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="p-4 text-xs font-mono uppercase tracking-wider text-muted-foreground w-[22%]">
                  Feature
                </th>
                {PRICING_PLANS.map((plan) => (
                  <th
                    key={plan.id}
                    className="p-4 text-sm font-semibold text-foreground w-[26%]"
                  >
                    <span className="block font-mono text-[10px] text-accent">
                      PLAN {plan.index}
                    </span>
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-xs sm:text-sm">
              <tr>
                <td className="p-4 font-medium text-foreground">Best For</td>
                {PRICING_PLANS.map((plan) => (
                  <td key={plan.id} className="p-4 text-muted-foreground">
                    {plan.bestFor}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-foreground">
                  Estimated Investment
                </td>
                {PRICING_PLANS.map((plan) => (
                  <td
                    key={plan.id}
                    className="p-4 font-mono font-semibold text-foreground"
                  >
                    {plan.investment}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-foreground">Timeline</td>
                {PRICING_PLANS.map((plan) => (
                  <td key={plan.id} className="p-4 text-muted-foreground">
                    {plan.timeline}
                  </td>
                ))}
              </tr>
              {SPEC_LABELS.map(({ key, label }) => (
                <tr key={key}>
                  <td className="p-4 font-medium text-foreground">{label}</td>
                  {PRICING_PLANS.map((plan) => (
                    <td key={plan.id} className="p-4 text-muted-foreground">
                      {plan.specs[key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Terms & Exclusions Panel */}
      <div className="mt-12 relative border border-border bg-card/85 backdrop-blur-sm p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="w-2.5 h-2.5 border-l-2 border-t-2 border-accent absolute top-2 left-2 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="w-2.5 h-2.5 border-r-2 border-b-2 border-accent absolute bottom-2 right-2 pointer-events-none"
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="size-5 text-accent shrink-0" />
            <div>
              <h3 className="text-lg sm:text-xl head tracking-tight text-foreground">
                TERMS &amp; EXCLUSIONS (CLIENT CLARITY)
              </h3>
              <p className="text-xs text-muted-foreground">
                Zero hidden charges — everything scoped upfront before kickoff.
              </p>
            </div>
          </div>
          <Link
            to="/terms"
            className="text-xs font-mono uppercase tracking-wider text-accent hover:underline shrink-0"
          >
            Read Full Terms &amp; Conditions →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
          {QUOTATION_EXCLUSIONS.map((item) => (
            <div key={item.title} className="flex flex-col gap-1.5">
              <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
