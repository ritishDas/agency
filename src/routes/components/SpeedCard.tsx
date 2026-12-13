import { useEffect, useRef, useState } from "react";
import { FeatureCard } from "./FeatureCard";

const RADIUS = 96;
const CX = 130;
const CY = 128;
const ARC_LENGTH = Math.PI * RADIUS;
const TARGET_PROGRESS = 0.97;
const TICKS = Array.from({ length: 13 }, (_, i) => i / 12);

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

export function SpeedCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [runId, setRunId] = useState(0);
  const hasEnteredRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      setProgress(TARGET_PROGRESS);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasEnteredRef.current) {
          hasEnteredRef.current = true;
          setRunId((id) => id + 1);
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (runId === 0) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      setProgress(TARGET_PROGRESS);
      return;
    }

    let raf = 0;
    let start: number | null = null;
    const duration = 1400;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = Math.min(1, (ts - start) / duration);
      setProgress(easeOutCubic(elapsed) * TARGET_PROGRESS);
      if (elapsed < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    setProgress(0);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [runId]);

  const angleDeg = -90 + progress * 180;
  const dashOffset = ARC_LENGTH * (1 - progress);
  const score = Math.round(progress * 100);

  return (
    <FeatureCard
      index="03"
      label="SPEED"
      title="Sub-Second Speed"
      description="Edge-ready SSR, smart code splitting, and zero-bloat bundles engineered for instant first paint."
      className="lg:col-span-12"
    >
      <div
        ref={containerRef}
        onMouseEnter={() => setRunId((id) => id + 1)}
        className="w-full py-2 flex flex-col items-center justify-center"
      >
        <svg
          viewBox="0 0 260 152"
          className="w-full max-w-[320px] h-auto overflow-visible select-none"
          role="img"
          aria-label={`Speedometer gauge at ${score} out of 100`}
        >
          {/* Tick marks */}
          {TICKS.map((t, idx) => {
            const rad = Math.PI * (1 - t);
            const isMajor = idx % 3 === 0;
            const innerR = RADIUS - (isMajor ? 20 : 14);
            const outerR = RADIUS - 9;
            const x1 = CX + Math.cos(rad) * innerR;
            const y1 = CY - Math.sin(rad) * innerR;
            const x2 = CX + Math.cos(rad) * outerR;
            const y2 = CY - Math.sin(rad) * outerR;
            const lit = t <= progress;

            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={lit ? "var(--lagoon)" : "var(--border)"}
                strokeWidth={isMajor ? 2.5 : 1.5}
                strokeLinecap="round"
              />
            );
          })}

          {/* Track arc */}
          <path
            d={`M ${CX - RADIUS} ${CY} A ${RADIUS} ${RADIUS} 0 0 1 ${CX + RADIUS} ${CY}`}
            fill="none"
            stroke="var(--border)"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Growing active speed arc */}
          <path
            d={`M ${CX - RADIUS} ${CY} A ${RADIUS} ${RADIUS} 0 0 1 ${CX + RADIUS} ${CY}`}
            fill="none"
            stroke="var(--lagoon)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={ARC_LENGTH}
            strokeDashoffset={dashOffset}
          />

          {/* Needle */}
          <g transform={`translate(${CX}, ${CY}) rotate(${angleDeg})`}>
            <polygon points="-3,8 0,-74 3,8" fill="var(--foreground)" />
            <circle cx="0" cy="0" r="7" fill="var(--lagoon)" />
            <circle cx="0" cy="0" r="3" fill="var(--background)" />
          </g>

          {/* Numeric score */}
          <text
            x={CX}
            y={CY + 22}
            textAnchor="middle"
            className="fill-foreground font-mono text-lg font-bold tracking-wider"
          >
            {score}
          </text>
        </svg>
      </div>
    </FeatureCard>
  );
}
