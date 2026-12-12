import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Button as BaseUiButton } from "@base-ui/react/button";
import "./Button.css";

const buttonVariants = cva(
  "base:bg-primary inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent p-1 base:bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 cursor-pointer",

  {
    variants: {
      variant: {
        default:
          "bg-primary text-secondary rounded-none py-1.5 px-8 btnDefaultClip hover:bg-muted-foreground",
        outline:
          "relative flex items-center bg-secondary text-primary rounded-none py-1.5 px-8 btnoutline btnDefaultClip hover:bg-muted",
      },
      orient: {
        left: "left",
        right: "btnRightClip",
      },
      defaultVariants: {
        variant: "default",
        orient: "left",
      },
    },
  },
);

export default function Button({
  className,
  variant = "default",
  orient = "left",
  ...props
}: BaseUiButton.Props & VariantProps<typeof buttonVariants>) {
  const clipName = orient === "left" ? "btnDefaultClip" : "btnRightClip";

  return (
    <div
      className={
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px bg-primary p-[2px] flex justify-center items-center w-fit " +
        clipName
      }
    >
      <BaseUiButton
        className={cn(buttonVariants({ orient, variant, className }))}
        {...props}
      />
    </div>
  );
}
