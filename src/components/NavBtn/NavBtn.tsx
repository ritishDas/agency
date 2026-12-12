import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import "./NavBtn.css";

const aVariants = cva(
  "py-1 text-black cursor-pointer inline-flex items-center justify-center bg-clip-padding text-sm font-medium whitespace-nowrap transition-all",
  {
    variants: {
      active: {
        active: "btnActive",
        notactive: "btnNotActive",
      },
    },
    defaultVariants: {
      active: "active",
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
