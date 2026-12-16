import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import "./index.css";
import Canvas from "#/components/canvas";
import { Nav } from "#/components/Nav";
import { Hero } from "#/components/Hero";
import { ResponsiveDesign } from "#/components/ResponsiveDesign";
import { Features } from "#/components/Features";
import { Pricing } from "#/components/Pricing";
import { CtaSection } from "#/components/CtaSection";
import Footer from "#/components/Footer";
import { SITE_INFO, type PlanId } from "#/data/site";

function App() {
  const [selectedPlan, setSelectedPlan] = useState<PlanId | "custom">("growth");

  return (
    <div className="min-h-screen flex flex-col">
      <Canvas />
      <div className="relative z-10">
        <Nav />
        <Hero />
      </div>

      <ResponsiveDesign />
      <Features />
      <Pricing
        selectedPlan={selectedPlan === "custom" ? undefined : selectedPlan}
        onSelectPlan={(planId) => setSelectedPlan(planId)}
      />
      <CtaSection
        selectedPlan={selectedPlan}
        onSelectPlan={(planId) => setSelectedPlan(planId)}
      />
      <Footer />
    </div>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: `${SITE_INFO.brandName} — ${SITE_INFO.tagline}`,
      },
      {
        name: "description",
        content: `${SITE_INFO.description} MSME Udyam Registered (${SITE_INFO.udyamNumber}). Static sites, CMS builds, and full-stack custom web apps.`,
      },
    ],
  }),
  component: App,
});
