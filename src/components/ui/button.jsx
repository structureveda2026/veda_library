import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        // Master Brand Identity Primary CTA
        default:
          "bg-[#7E0F15] text-white font-semibold shadow-2xs hover:bg-[#5A0A0F] active:scale-[0.98]",
        primary:
          "bg-[#7E0F15] text-white font-semibold shadow-2xs hover:bg-[#5A0A0F] active:scale-[0.98]",
        // Secondary contrast button
        secondary:
          "bg-[#FFF6E0] text-[#7E0F15] border border-[#E3D3B3] font-medium shadow-2xs hover:border-[#D9A441] hover:bg-[#FFE9B0] active:scale-[0.98]",
        // Spiritual sacred actions
        spiritual:
          "bg-[#7E0F15] text-[#FFFFFF] font-medium shadow-2xs hover:bg-[#5A0A0F] active:scale-[0.98]",
        sacred:
          "bg-[#7E0F15] text-[#FFFFFF] font-medium shadow-2xs hover:bg-[#5A0A0F] active:scale-[0.98]",
        // Sacred & premium highlight
        premium:
          "bg-[#D9A441] text-[#2A1A12] font-semibold shadow-2xs hover:bg-[#C28E2E] active:scale-[0.98]",
        outline:
          "border border-[#E3D3B3] bg-[#FFF9EF] text-[#7E0F15] hover:border-[#D9A441] hover:bg-[#FFF6E0] shadow-2xs active:scale-[0.98]",
        ghost:
          "text-[#2A1A12] hover:bg-[#FFF6E0] hover:text-[#7E0F15] active:scale-[0.98]",
        destructive:
          "bg-[#7E0F15] text-white shadow-2xs hover:bg-[#5A0A0F] active:scale-[0.98]",
        link:
          "text-[#7E0F15] underline-offset-4 hover:underline hover:text-[#5A0A0F]",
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
