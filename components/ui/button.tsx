import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn-style Button: Radix Slot + cva. 44px minimum tap target.
 * Ngao: flat, square, 2px border. The calls to action (accent, onYellow, onGreen) speak in the
 * rally voice: Montserrat Black, uppercase. accent = primary (yellow, ink text, ink border on hover);
 * secondary = white with a green border; onYellow for yellow bands; onGreen / outlineLight for green bands.
 */
export const buttonVariants = cva(
  "press inline-flex min-h-11 items-center justify-center gap-2 border-2 px-6 py-2 text-center text-base leading-tight font-semibold select-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        accent: "rally-btn border-yellow bg-yellow text-ink hover:border-ink active:bg-yellow-deep",
        secondary: "border-green-deep text-green-deep hover:bg-soft bg-white font-bold",
        onYellow: "rally-btn border-ink bg-ink text-white hover:bg-white hover:text-ink",
        outline: "border-ink/40 bg-transparent text-ink hover:border-ink",
        ghost: "border-transparent bg-transparent hover:bg-ink/5",
        onGreen: "rally-btn border-yellow bg-yellow text-ink hover:border-white",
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
