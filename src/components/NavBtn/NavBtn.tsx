import * as React from "react";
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

function NavBtn({
  className,
  active = "notactive",
  ...props
}: React.ComponentProps<"a"> & VariantProps<typeof aVariants>) {
  return (
    <div className="navBtn w-fit">
      <a
        data-slot="button"
        className={cn(aVariants({ className, active }))}
        {...props}
      />
      <div></div>
    </div>
  );
}

export { NavBtn, aVariants };
