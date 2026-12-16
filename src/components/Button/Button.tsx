import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Button as BaseUiButton } from "@base-ui/react/button";
import "./Button.css";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center border border-transparent text-sm font-medium whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground rounded-none py-1.5 px-6 sm:px-8 hover:bg-accent hover:text-accent-foreground",
        outline:
          "relative flex items-center bg-card text-foreground rounded-none py-1.5 px-6 sm:px-8 hover:bg-secondary",
      },
      orient: {
        left: "btnDefaultClip",
        right: "btnRightClip",
      },
    },
    defaultVariants: {
      variant: "default",
      orient: "left",
    },
  },
);

type ButtonProps = BaseUiButton.Props &
  VariantProps<typeof buttonVariants> & {
    href?: string;
    target?: string;
    rel?: string;
    wrapperClassName?: string;
  };

export default function Button({
  className,
  wrapperClassName,
  variant = "default",
  orient = "left",
  href,
  target,
  rel,
  ...props
}: ButtonProps) {
  const clipName = orient === "left" ? "btnDefaultClip" : "btnRightClip";
  const resolvedRel =
    target === "_blank" ? (rel ?? "noopener noreferrer") : rel;

  return (
    <div
      className={cn(
        "bg-primary p-[2px] flex justify-center items-center w-fit transition-transform active:translate-y-px has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50",
        clipName,
        wrapperClassName,
      )}
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={resolvedRel}
          className={cn(buttonVariants({ orient, variant, className }))}
          {...(props as React.ComponentProps<"a">)}
        />
      ) : (
        <BaseUiButton
          className={cn(buttonVariants({ orient, variant, className }))}
          {...props}
        />
      )}
    </div>
  );
}
