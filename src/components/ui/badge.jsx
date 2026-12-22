import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25",
  {
    variants: {
      variant: {
        // Master Maroon Brand Identity
        default:
          "border-transparent bg-[var(--veda-red-800)] text-white shadow-2xs hover:bg-[var(--veda-red-900)]",
        primary:
          "border-transparent bg-[var(--veda-red-800)] text-white shadow-2xs hover:bg-[var(--veda-red-900)]",
        // Secondary Gold & Maroon
        secondary:
          "border-[#E3D3B3] bg-[var(--veda-cream-150)] text-[var(--veda-red-800)] shadow-2xs hover:border-[var(--veda-gold-500)]",
        // Clean Minimal Outline
        outline:
          "text-[var(--veda-red-800)] border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)]",
        // Spiritual Sacred Maroon
        destructive:
          "border-transparent bg-[var(--veda-red-800)] text-white shadow-2xs hover:bg-[var(--veda-red-900)]",
        spiritual:
          "border-transparent bg-[var(--veda-red-800)] text-white shadow-2xs hover:bg-[var(--veda-red-900)]",
        // Canonical status
        verified:
          "border-emerald-200 bg-emerald-50 text-emerald-800",
        approved:
          "border-emerald-200 bg-emerald-50 text-emerald-800",
        review:
          "border-[var(--veda-gold-500)] bg-[var(--veda-cream-150)] text-[#111111]",
        // Premium Sacred Gold
        sacred:
          "border-[var(--veda-gold-500)]/40 bg-[var(--veda-gold-500)]/12 text-[#111111] font-bold",
        premium:
          "border-[var(--veda-gold-500)]/50 bg-[var(--veda-gold-500)]/15 text-[#111111] font-bold",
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
