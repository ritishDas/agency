import { useEffect, useState } from "react";
import {
  MapPin,
  Image as ImageIcon,
  Mic,
  MousePointerClick,
  Search,
  Send,
  Sparkles,
} from "lucide-react";
import { cn } from "cn";
import { FeatureCard } from "./FeatureCard";

type DiscoveryMode = "seo" | "geo";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

const SEO_SECTIONS = [
  { label: "All", icon: Search, active: true },
  { label: "Images", icon: ImageIcon, active: false },
  { label: "Maps", icon: MapPin, active: false },
] as const;

function BlinkingTopPointer({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none z-10 flex items-center gap-1 select-none",
        className,
      )}
    >
      <span className="relative flex items-center justify-center">
        <span className="absolute inline-flex h-6 w-6 animate-ping rounded-full bg-accent/45" />
        <span className="relative inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-sm">
          <MousePointerClick className="size-3 animate-pulse" />
        </span>
      </span>
      <span className="animate-pulse rounded-xs border border-accent/50 bg-background/95 px-1.5 py-0.5 text-[9px] font-mono font-semibold uppercase tracking-wider text-accent shadow-xs">
        Top Spot
      </span>
    </div>
  );
}

function GoogleResultSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      {/* Google search bar skeleton */}
      <div className="flex items-center gap-2.5 border border-border bg-card px-3 py-2 rounded-full">
        <GoogleIcon />
        <div className="h-2.5 w-32 sm:w-40 bg-foreground/20 rounded-full" />
        <div className="ml-auto flex items-center gap-2">
          <Mic className="size-3.5 text-muted-foreground/70" />
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-accent/15 text-accent">
            <Search className="size-3" />
          </span>
        </div>
      </div>

      {/* Sections bar: All, Images, Maps + action button */}
      <div className="flex items-center gap-1.5 border-b border-border/80 pb-2 overflow-x-auto">
        {SEO_SECTIONS.map((section) => {
          const Icon = section.icon;
          return (
            <span
              key={section.label}
              className={cn(
                "inline-flex items-center gap-1 px-2 py-1 text-[10px] font-mono rounded-full border shrink-0",
                section.active
                  ? "border-accent/40 bg-accent/10 text-accent font-semibold"
                  : "border-border/70 bg-card/60 text-muted-foreground",
              )}
            >
              <Icon className="size-2.5" />
              {section.label}
            </span>
          );
        })}
        <span className="ml-auto px-2 py-1 text-[10px] font-mono border border-border bg-secondary/70 text-foreground/75 rounded-sm shrink-0">
          Tools
        </span>
      </div>

      {/* #1 Top Google result skeleton */}
      <div className="relative border border-accent/50 bg-card/90 p-3.5 flex flex-col gap-2.5 shadow-xs">
        <BlinkingTopPointer className="absolute -bottom-2.5 right-3" />

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-accent/20 border border-accent/40 shrink-0" />
            <div className="flex flex-col gap-1">
              <div className="h-2 w-24 bg-foreground/25 rounded-sm" />
              <div className="h-1.5 w-32 bg-muted-foreground/30 rounded-sm" />
            </div>
          </div>
          <span className="px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-accent/15 text-accent border border-accent/30">
            #1 TOP
          </span>
        </div>

        <div className="h-3.5 w-4/5 bg-foreground/80 rounded-sm" />
        <div className="flex flex-col gap-1.5">
          <div className="h-2 w-full bg-muted-foreground/35 rounded-sm" />
          <div className="h-2 w-5/6 bg-muted-foreground/25 rounded-sm" />
        </div>

        {/* Sitelinks / CTA button skeleton */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/70">
          <div className="flex items-center gap-2 flex-1">
            <div className="h-2 w-16 bg-foreground/25 rounded-sm" />
            <div className="h-2 w-14 bg-foreground/20 rounded-sm" />
          </div>
          <span className="px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider bg-foreground text-background rounded-xs">
            Visit
          </span>
        </div>
      </div>

      {/* Lower faded organic result skeleton */}
      <div className="border border-border/60 bg-card/35 p-2.5 flex flex-col gap-1.5 opacity-45">
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-muted-foreground/30 shrink-0" />
          <div className="h-1.5 w-28 bg-muted-foreground/30 rounded-sm" />
        </div>
        <div className="h-2.5 w-3/5 bg-foreground/35 rounded-sm" />
      </div>
    </div>
  );
}

function AiResultSkeleton() {
  return (
    <div className="flex flex-col justify-between gap-3 h-full min-h-[278px]">
      {/* Chat header */}
      <div className="flex items-center justify-between border-b border-border/80 pb-2">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center">
            <Sparkles className="size-3 text-accent" />
          </span>
          <div className="flex flex-col gap-1">
            <div className="h-2 w-20 bg-foreground/60 rounded-sm" />
            <div className="h-1.5 w-12 bg-accent/60 rounded-sm" />
          </div>
        </div>
        <span className="px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-accent/15 text-accent border border-accent/30">
          AI ANSWER
        </span>
      </div>

      {/* WhatsApp-like chat bubbles */}
      <div className="flex flex-col gap-2.5 flex-1 justify-center">
        {/* Outgoing user prompt bubble (right) */}
        <div className="self-end max-w-[78%] rounded-xl rounded-br-xs border border-accent/35 bg-accent/12 px-3 py-2 flex flex-col gap-1.5">
          <div className="h-2 w-36 bg-foreground/55 rounded-sm" />
          <div className="h-2 w-24 bg-foreground/35 rounded-sm self-end" />
        </div>

        {/* Incoming AI reply bubble (left) */}
        <div className="self-start max-w-[88%] rounded-xl rounded-bl-xs border border-border bg-card px-3 py-2.5 flex flex-col gap-2">
          <div className="h-2 w-48 bg-foreground/30 rounded-sm" />
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-40 bg-foreground/25 rounded-sm" />
            <span className="px-1 py-px text-[9px] font-mono font-bold bg-accent text-accent-foreground rounded-xs leading-none">
              1
            </span>
          </div>
          <div className="h-2 w-32 bg-muted-foreground/30 rounded-sm" />

          {/* Embedded cited brand preview inside chat bubble */}
          <div className="relative mt-1 border-l-2 border-accent bg-secondary/75 px-2.5 py-1.5 rounded-r-sm flex flex-col gap-1">
            <BlinkingTopPointer className="absolute -bottom-2.5 -right-2" />

            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-mono font-bold text-accent">
                [1]
              </span>
              <div className="h-2 w-24 bg-foreground/65 rounded-sm" />
            </div>
            <div className="h-1.5 w-36 bg-muted-foreground/35 rounded-sm" />
          </div>
        </div>
      </div>

      {/* Bottom WhatsApp-like chat input bar */}
      <div className="flex items-center gap-2 pt-1">
        <div className="flex-1 flex items-center gap-2 border border-border bg-card rounded-full px-3 py-2">
          <Sparkles className="size-3.5 text-muted-foreground/70 shrink-0" />
          <div className="h-2 w-28 bg-muted-foreground/30 rounded-full" />
        </div>
        <span
          aria-hidden="true"
          className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center shrink-0"
        >
          <Send className="size-3.5" />
        </span>
      </div>
    </div>
  );
}

export function SeoGeoCard() {
  const [mode, setMode] = useState<DiscoveryMode>("seo");
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setMode((prev) => (prev === "seo" ? "geo" : "seo"));
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleSelectMode = (nextMode: DiscoveryMode) => {
    setMode(nextMode);
    setIsPaused(true);
  };

  return (
    <FeatureCard
      index="02"
      label="DISCOVERABILITY"
      title="SEO & GEO"
      description="Stay at the top of the page with search engines and ai search."
      className="lg:col-span-5"
    >
      <div
        className="flex flex-col gap-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Tablist with smooth sliding active background pill */}
        <div
          role="tablist"
          aria-label="Search visibility mode"
          className="relative grid grid-cols-2 border border-border bg-secondary/50 p-1"
        >
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] bg-card border border-border shadow-xs transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              mode === "geo" && "translate-x-full",
            )}
          />
          <button
            type="button"
            role="tab"
            aria-selected={mode === "seo"}
            onClick={() => handleSelectMode("seo")}
            className={cn(
              "relative z-10 flex items-center justify-center gap-2 py-2 px-3 text-xs font-mono tracking-wider uppercase transition-colors duration-300 cursor-pointer",
              mode === "seo"
                ? "text-foreground font-semibold"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Search className="size-3.5 text-accent" />
            SEO // Search
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "geo"}
            onClick={() => handleSelectMode("geo")}
            className={cn(
              "relative z-10 flex items-center justify-center gap-2 py-2 px-3 text-xs font-mono tracking-wider uppercase transition-colors duration-300 cursor-pointer",
              mode === "geo"
                ? "text-foreground font-semibold"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Sparkles className="size-3.5 text-accent" />
            GEO // AI Search
          </button>
        </div>

        {/* Smooth horizontal side-scroll viewport */}
        <div className="overflow-hidden border border-border bg-background/75">
          <div
            className={cn(
              "flex w-[200%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
              mode === "geo" ? "-translate-x-1/2" : "translate-x-0",
            )}
          >
            <div
              role="tabpanel"
              aria-hidden={mode !== "seo"}
              className={cn(
                "w-1/2 shrink-0 p-3.5 sm:p-4 transition-opacity duration-500",
                mode === "seo"
                  ? "opacity-100"
                  : "opacity-40 pointer-events-none",
              )}
            >
              <GoogleResultSkeleton />
            </div>
            <div
              role="tabpanel"
              aria-hidden={mode !== "geo"}
              className={cn(
                "w-1/2 shrink-0 p-3.5 sm:p-4 transition-opacity duration-500",
                mode === "geo"
                  ? "opacity-100"
                  : "opacity-40 pointer-events-none",
              )}
            >
              <AiResultSkeleton />
            </div>
          </div>
        </div>
      </div>
    </FeatureCard>
  );
}
