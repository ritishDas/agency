import { SeoGeoCard } from "./SeoGeoCard";
import { SpeedCard } from "./SpeedCard";
import TechStack from "./TechStack";

export function Features() {
  return (
    <section
      id="services"
      className="features relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="block bg-lagoon rounded-lg w-12 h-3" />
            <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-muted-foreground">
              CORE CAPABILITIES
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl head tracking-tight text-foreground leading-[0.98]">
            ENGINEERED FOR <br className="hidden sm:block" /> IMPACT
          </h2>
        </div>

        <p className="max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed">
          Full-stack architecture, search &amp; AI discoverability, and
          sub-second performance built into every launch.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <TechStack />
        <SeoGeoCard />
        <SpeedCard />
      </div>
    </section>
  );
}
