import { useEffect, useRef } from "react";

const STATES = {
  desktop: {
    x: 11.84,
    y: 6.67,
    w: 76.32,
    h: 63.33,
    r: 4,
    padX: 6,
    padY: 6,
  },
  tablet: {
    x: 15.79,
    y: 11.67,
    w: 68.42,
    h: 71.67,
    r: 12,
    padX: 8,
    padY: 10,
  },
  phone: {
    x: 38.16,
    y: 5.0,
    w: 33.68,
    h: 83.33,
    r: 14,
    padX: 4,
    padY: 6,
  },
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function Device({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const standRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const container = containerRef.current;
      const frame = frameRef.current;
      if (!container || !frame) return;

      const rect = container.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      if (distance <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / distance));
      const firstHalf = progress <= 0.5;
      const t = firstHalf ? progress * 2 : (progress - 0.5) * 2;

      const from = firstHalf ? STATES.desktop : STATES.tablet;
      const to = firstHalf ? STATES.tablet : STATES.phone;

      frame.style.left = `${lerp(from.x, to.x, t)}%`;
      frame.style.top = `${lerp(from.y, to.y, t)}%`;
      frame.style.width = `${lerp(from.w, to.w, t)}%`;
      frame.style.height = `${lerp(from.h, to.h, t)}%`;
      frame.style.borderRadius = `${lerp(from.r, to.r, t)}px`;
      frame.style.padding = `${lerp(from.padY, to.padY, t)}px ${lerp(from.padX, to.padX, t)}px`;
      if (standRef.current) {
        standRef.current.style.opacity = String(Math.max(0, 1 - progress * 3));
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        update();
        raf = 0;
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [containerRef]);

  return (
    <div className="relative w-full aspect-[76/60] select-none">
      <div
        ref={frameRef}
        style={{
          left: `${STATES.desktop.x}%`,
          top: `${STATES.desktop.y}%`,
          width: `${STATES.desktop.w}%`,
          height: `${STATES.desktop.h}%`,
          borderRadius: `${STATES.desktop.r}px`,
          padding: `${STATES.desktop.padY}px ${STATES.desktop.padX}px`,
        }}
        className="absolute border border-current bg-background box-border overflow-hidden"
      >
        <div className="@container rounded-sm w-full h-full border border-current/50 overflow-hidden  dark:bg-zinc-950">
          <div className="p-3 h-full flex flex-col gap-2 text-xs">
            <header className="flex items-center justify-between border-b pb-2">
              <span className="font-bold">Brand</span>
              <nav className="hidden @xs:flex gap-2 text-[10px]">
                <span>Work</span>
                <span>About</span>
              </nav>
              <span className="@xs:hidden text-[10px]">☰</span>
            </header>

            <div className="grid grid-cols-1 @xs:grid-cols-2 gap-2 flex-1">
              <div className="bg-zinc-100 dark:bg-zinc-900 rounded p-2">
                Card 1
              </div>
              <div className="bg-zinc-100 dark:bg-zinc-900 rounded p-2">
                Card 2
              </div>
            </div>
          </div>
        </div>
      </div>

      <div ref={standRef} className="pointer-events-none">
        <div
          style={{ left: "50%", top: "70%", height: "11.67%" }}
          className="absolute w-px bg-current -translate-x-1/2"
        />
        <div
          style={{ left: "34.21%", top: "82%", width: "31.58%" }}
          className="absolute h-px bg-current"
        />
      </div>
    </div>
  );
}

export function ResponsiveDesign() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} className="h-[200vh] my-12 sm:my-16">
      <div className="sticky top-20 h-[90vh] flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12 lg:gap-20">
          <div className="h-[300px] md:h-[450px] flex items-center justify-center">
            <div className="w-full max-w-3xl">
              <Device containerRef={containerRef} />
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center gap-3 my-5">
              <span className="block bg-lagoon rounded-lg w-12 h-3" />
              <span>RESPONSIVE BY DESIGN</span>
            </div>

            <h2 className="text-5xl md:text-6xl head">
              BUILD FOR <br /> EVERY SCREEN
            </h2>

            <p className="my-5">
              Fluid adaptive interfaces that work seamlessly across desktops,
              tablets, and mobile devices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
