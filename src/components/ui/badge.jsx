import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7E0F15]/25",
  {
    variants: {
      variant: {
        // Master Maroon Brand Identity
        default:
          "border-transparent bg-[#7E0F15] text-white shadow-2xs hover:bg-[#5A0A0F]",
        primary:
          "border-transparent bg-[#7E0F15] text-white shadow-2xs hover:bg-[#5A0A0F]",
        // Secondary Gold & Maroon
        secondary:
          "border-[#E3D3B3] bg-[#FFF6E0] text-[#7E0F15] shadow-2xs hover:border-[#D9A441]",
        // Clean Minimal Outline
        outline:
          "text-[#7E0F15] border-[#E3D3B3] bg-[#FFF9EF] hover:border-[#D9A441]",
        // Spiritual Sacred Maroon
        destructive:
          "border-transparent bg-[#7E0F15] text-white shadow-2xs hover:bg-[#5A0A0F]",
        spiritual:
          "border-transparent bg-[#7E0F15] text-white shadow-2xs hover:bg-[#5A0A0F]",
        // Canonical status
        verified:
          "border-emerald-200 bg-emerald-50 text-emerald-800",
        approved:
          "border-emerald-200 bg-emerald-50 text-emerald-800",
        review:
          "border-[#D9A441] bg-[#FFF6E0] text-[#111111]",
        // Premium Sacred Gold
        sacred:
          "border-[#D9A441]/40 bg-[#D9A441]/12 text-[#111111] font-bold",
        premium:
          "border-[#D9A441]/50 bg-[#D9A441]/15 text-[#111111] font-bold",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({ className, variant, ...props }) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
