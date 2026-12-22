import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-[color,background-color,border-color,box-shadow,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-gold-500)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        // Master Brand Identity Primary CTA
        default:
          "bg-[var(--veda-red-800)] text-white font-semibold shadow-2xs hover:bg-[var(--veda-red-900)] active:scale-[0.98]",
        primary:
          "bg-[var(--veda-red-800)] text-white font-semibold shadow-2xs hover:bg-[var(--veda-red-900)] active:scale-[0.98]",
        // Secondary contrast button
        secondary:
          "bg-[var(--veda-cream-150)] text-[var(--veda-red-800)] border border-[#E3D3B3] font-medium shadow-2xs hover:border-[var(--veda-gold-500)] hover:bg-[#FFE9B0] active:scale-[0.98]",
        // Spiritual sacred actions
        spiritual:
          "bg-[var(--veda-red-800)] text-[#FFFFFF] font-medium shadow-2xs hover:bg-[var(--veda-red-900)] active:scale-[0.98]",
        sacred:
          "bg-[var(--veda-red-800)] text-[#FFFFFF] font-medium shadow-2xs hover:bg-[var(--veda-red-900)] active:scale-[0.98]",
        // Sacred & premium highlight
        premium:
          "bg-[var(--veda-gold-500)] text-[var(--veda-ink-900)] font-semibold shadow-2xs hover:bg-[#C28E2E] active:scale-[0.98]",
        outline:
          "border border-[#E3D3B3] bg-[var(--veda-surface)] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)] shadow-2xs active:scale-[0.98]",
        ghost:
          "text-[var(--veda-ink-900)] hover:bg-[var(--veda-cream-150)] hover:text-[var(--veda-red-800)] active:scale-[0.98]",
        destructive:
          "bg-[var(--veda-red-800)] text-white shadow-2xs hover:bg-[var(--veda-red-900)] active:scale-[0.98]",
        link:
          "text-[var(--veda-red-800)] underline-offset-4 hover:underline hover:text-[var(--veda-red-900)]",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-xl px-6 text-base font-semibold",
        pill: "h-10 rounded-full px-5 text-sm",
        icon: "h-9 w-9 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
