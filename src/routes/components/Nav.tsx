import { useState } from "react";
import { Menu, X } from "lucide-react";
import logoDark from "#/assets/logo2.png";
import logoLight from "#/assets/logo2Inv.png";
import { NavBtn } from "#/components/NavBtn/NavBtn";
import { ThemeToggle } from "./ThemeToggle";
import type { ThemeMode } from "./ThemeToggle";

const NAV_LINKS = [
  { label: "01 HOME", href: "/#", active: "active" as const },
  { label: "02 SERVICES", href: "#services" },
  { label: "03 WORKS", href: "" },
  { label: "04 PORTFOLIO", href: "https://ritishdas.github.io" },
];

export function Nav() {
  const [mode, setMode] = useState<ThemeMode>("auto");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full max-w-[95vw] xl:max-w-[90vw] mx-auto px-3 sm:px-6 lg:px-8 pt-4">
      <nav className="flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center min-w-0 flex-1">
          <div className="relative z-20 min-w-0 flex-1 sm:flex-initial md:w-[390px] xl:w-[440px] md:h-20 md:shrink-0 border border-border md:border-0 bg-card md:bg-foreground rounded-sm md:rounded-none navHead">
            <div className="w-full h-full md:bg-lagoon md:relative md:top-1 md:left-1">
              <div className="w-full h-full bg-card text-card-foreground flex gap-2.5 sm:gap-4 justify-start md:justify-center items-center px-3 py-2 md:pl-12 md:pr-14 md:py-0 relative navHead3">
                <img
                  src={logoLight}
                  className="w-8 h-8 sm:w-11 sm:h-11 md:w-13 md:h-13 shrink-0 dark:hidden"
                  alt="Ritish Das logo"
                />
                <img
                  src={logoDark}
                  className="w-8 h-8 sm:w-11 sm:h-11 md:w-13 md:h-13 shrink-0 hidden dark:block"
                  alt="Ritish Das logo"
                />
                <div className="min-w-0">
                  <h1 className="font-bold text-sm sm:text-lg md:text-xl text-foreground navhead1 ">
                    RITISH DAS
                  </h1>
                  <span className="block text-[9px] sm:text-xs text-muted-foreground navdesc">
                    WEB DEVELOPMENT AGENCY
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Links: shown at xl (1280px+) where horizontal space actually fits */}
          <div className="hidden xl:flex h-16 z-10 bg-border -ml-10 links">
            <div className="h-full bg-card/85 flex items-center links gap-6 2xl:gap-9 pl-14 pr-20 whitespace-nowrap">
              {NAV_LINKS.map((item) => (
                <NavBtn key={item.label} active={item.active} href={item.href}>
                  {item.label}
                </NavBtn>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle mode={mode} setMode={setMode} />
          <button
            type="button"
            className="xl:hidden inline-flex items-center justify-center p-2 border border-border bg-card text-foreground hover:bg-secondary transition-colors cursor-pointer"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Drawer */}
      {menuOpen && (
        <div className="xl:hidden mt-3 border border-border bg-card/95 backdrop-blur-md p-4 flex flex-col gap-3">
          {NAV_LINKS.map((item) => (
            <NavBtn
              key={item.label}
              active={item.active}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavBtn>
          ))}
        </div>
      )}
    </header>
  );
}
