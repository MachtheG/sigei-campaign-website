import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn-style Button: Radix Slot + cva. 44px minimum tap target.
 * Reli: flat, square, 2px border. accent = primary (yellow, iron text, iron border on hover);
 * secondary = white with a yellow border; onYellow for yellow bands; onIron / outlineLight for the iron band.
 */
export const buttonVariants = cva(
  "press inline-flex min-h-11 items-center justify-center gap-2 border-2 px-6 text-base font-semibold whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        accent: "border-yellow bg-yellow text-iron hover:border-iron active:bg-yellow-deep",
        secondary: "border-yellow bg-white text-iron hover:border-iron",
        onYellow: "border-iron bg-iron text-white hover:bg-white hover:text-iron",
        outline: "border-iron/40 bg-transparent text-iron hover:border-iron",
        ghost: "border-transparent bg-transparent hover:bg-iron/5",
        onIron: "border-yellow bg-yellow text-iron hover:border-white",
        outlineLight: "border-white/60 bg-transparent text-white hover:border-yellow",
      },
      size: { default: "", lg: "min-h-14 px-8 text-lg", sm: "min-h-11 px-4 text-sm" },
    },
    defaultVariants: { variant: "accent", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
    );
  },
);
Button.displayName = "Button";
