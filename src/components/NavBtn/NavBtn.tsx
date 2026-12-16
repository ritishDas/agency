import * as React from "react";
import { Link } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import "./NavBtn.css";

const aVariants = cva(
  "py-1 text-foreground hover:text-primary cursor-pointer inline-flex items-center justify-center bg-clip-padding text-xs xl:text-sm font-medium tracking-wide whitespace-nowrap transition-colors",
  {
    variants: {
      active: {
        active: "btnActive text-primary font-semibold",
        notactive: "btnNotActive",
      },
    },
    defaultVariants: {
      active: "notactive",
    },
  },
);

type NavBtnProps = React.ComponentProps<"a"> &
  VariantProps<typeof aVariants> & {
    to?: "/" | "/terms";
    hash?: string;
    external?: boolean;
  };

function NavBtn({
  className,
  active = "notactive",
  to,
  hash,
  external,
  href,
  ...props
}: NavBtnProps) {
  const classes = cn(aVariants({ className, active }));

  return (
    <div className="navBtn w-fit">
      {to ? (
        <Link
          to={to}
          hash={hash || undefined}
          data-slot="button"
          className={classes}
          onClick={props.onClick as React.MouseEventHandler<HTMLAnchorElement>}
        >
          {props.children}
        </Link>
      ) : (
        <a
          data-slot="button"
          href={href}
          target={external ? "_blank" : props.target}
          rel={external ? "noopener noreferrer" : props.rel}
          className={classes}
          {...props}
        />
      )}
      <div />
    </div>
  );
}

export { NavBtn, aVariants };
