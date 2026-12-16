import type { ReactNode } from "react";
import { cn } from "cn";

interface FeatureCardProps {
  index: string;
  label: string;
  title: string;
  description: string;
  className?: string;
  children?: ReactNode;
}

/**
 * Geometric feature card frame matching the agency's corner-bracketed design system.
 */
export function FeatureCard({
  index,
  label,
  title,
  description,
  className,
  children,
}: FeatureCardProps) {
  return (
    <article
      className={cn(
        "group relative border border-border bg-card/85 backdrop-blur-sm p-5 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-300 hover:border-primary/40",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="w-2.5 h-2.5 border-l-2 border-t-2 border-accent absolute top-2 left-2 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="w-2.5 h-2.5 border-r-2 border-b-2 border-accent absolute bottom-2 right-2 pointer-events-none"
      />

      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
          <span className="text-accent font-semibold">{index}</span> // {label}
        </span>
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-border max-w-20 transition-colors group-hover:bg-accent/50"
        />
      </div>

      {children && (
        <div className="flex-1 flex flex-col justify-center">{children}</div>
      )}

      <div>
        <h3 className="text-2xl sm:text-3xl head tracking-tight text-foreground">
          {title}
        </h3>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </article>
  );
}
