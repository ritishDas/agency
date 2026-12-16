import Button from "#/components/Button/Button";
import { SITE_INFO } from "#/data/site";
import { Cards } from "./Cards";

export function Hero() {
  return (
    <main className="max-w-[90vw] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 min-h-[calc(100svh-6rem)] flex items-center">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-7 head relative pt-6 sm:pt-8">
          <span className="text-4xl sm:text-5xl font-bold text-accent block mb-2 leading-none">
            +
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl leading-[0.95] tracking-tight text-foreground">
            <span className="block">WE</span>
            <span className="block">DESIGN</span>
            <span className="block">DEVELOP</span>
            <span className="block text-primary">DEPLOY</span>
          </h1>

          <div className="bg-accent h-2 sm:h-3 w-16 sm:w-20 mt-5 ml-0.5 rounded-sm" />

          <p className="text-xs sm:text-sm md:text-base my-6 sm:my-8 max-w-xl font-sans font-semibold tracking-wide leading-relaxed text-muted-foreground">
            A WEB DEVELOPMENT AGENCY BUILDING FAST, RELIABLE AND SCALABLE WEB
            PRODUCTS FOR MODERN BUSINESS
          </p>

          <div className="flex flex-wrap gap-4 items-center font-sans">
            <Button href="#contact" className="text-sm sm:text-base lg:text-lg">
              Start a Project
            </Button>
            <Button
              href={SITE_INFO.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm sm:text-base lg:text-lg"
              variant="outline"
            >
              View Our Work
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Cards />
        </div>
      </div>
    </main>
  );
}
