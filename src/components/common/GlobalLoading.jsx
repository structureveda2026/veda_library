import React from "react";

const SPINNER_SIZES = {
  xs: { box: "h-4 w-4", stroke: 2.4, emblem: null },
  sm: { box: "h-6 w-6", stroke: 2.2, emblem: null },
  md: { box: "h-12 w-12", stroke: 2, emblem: "text-[16px]" },
  lg: { box: "h-20 w-20", stroke: 1.8, emblem: "text-[26px]" },
};

/**
 * Reusable Vedic dual-ring spinner in burgundy (#7E0F15) and sacred gold (#D9A441).
 * Use `size="xs"|"sm"` for inline/search contexts and `size="md"|"lg"` for section/page loaders.
 */
export function VedaSpinner({ size = "md", className = "", showEmblem }) {
  const cfg = SPINNER_SIZES[size] || SPINNER_SIZES.md;
  const displayEmblem = showEmblem ?? Boolean(cfg.emblem);

  return (
    <span
      className={`relative inline-grid place-items-center shrink-0 ${cfg.box} ${className}`}
      aria-hidden="true"
    >
      {/* Outer sacred dotted mandala ring (slow counter-rotation on larger sizes) */}
      {(size === "md" || size === "lg") && (
        <svg
          viewBox="0 0 80 80"
          className="absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite_reverse]"
          fill="none"
        >
          <circle
            cx="40"
            cy="40"
            r="37"
            stroke="var(--veda-gold-500, #D9A441)"
            strokeWidth="1.25"
            strokeDasharray="2 5"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      )}

      {/* Primary spinning arc */}
      <svg
        viewBox="0 0 48 48"
        className={`h-full w-full animate-spin ${size === "md" || size === "lg" ? "p-1.5" : ""}`}
        fill="none"
      >
        <circle
          cx="24"
          cy="24"
          r="19"
          stroke="var(--veda-cream-300, #F1DDBB)"
          strokeWidth={cfg.stroke}
        />
        <path
          d="M24 5a19 19 0 0 1 19 19"
          stroke="var(--veda-red-800, #7E0F15)"
          strokeWidth={cfg.stroke}
          strokeLinecap="round"
        />
        <path
          d="M43 24a19 19 0 0 1-5.56 13.44"
          stroke="var(--veda-gold-500, #D9A441)"
          strokeWidth={cfg.stroke}
          strokeLinecap="round"
        />
      </svg>

      {/* Center sacred Om medallion */}
      {displayEmblem && (
        <span
          className={`absolute grid place-items-center rounded-full bg-[var(--veda-cream-50,#FFFDF7)] border border-[var(--veda-cream-300,#F1DDBB)] shadow-[0_2px_10px_rgba(126,15,21,0.08)] ${
            size === "lg" ? "h-11 w-11" : "h-7 w-7"
          }`}
        >
          <span
            className={`font-shloka leading-none font-bold text-[var(--veda-red-800,#7E0F15)] select-none ${
              cfg.emblem || "text-sm"
            }`}
          >
            ॐ
          </span>
        </span>
      )}
    </span>
  );
}

/**
 * Unified Veda Library page & section loader.
 * - Default: full-area centered loader (`min-h-[60vh]`).
 * - `fullScreen`: fixed overlay (`fixed inset-0 z-[100]`).
 * - `compact`: inline section loader for lists/grids (`py-12`).
 */
export default function GlobalLoading({
  label = "Loading Veda library…",
  fullScreen = false,
  compact = false,
}) {
  const wrapperClass = fullScreen
    ? "fixed inset-0 z-[100] grid place-items-center bg-[radial-gradient(ellipse_at_center,_#FFFDF7_0%,_#FEF7E7_60%,_#FAF0D6_100%)] px-5 py-12"
    : compact
      ? "grid place-items-center rounded-[16px] border border-[var(--veda-cream-300,#F1DDBB)] bg-[var(--veda-surface,#FFF9EF)]/80 px-5 py-14"
      : "min-h-[60vh] grid place-items-center bg-[radial-gradient(ellipse_at_center,_#FFFDF7_0%,_#FEF7E7_65%,_#FAF0D6_100%)] px-5 py-12";

  return (
    <div
      className={`${wrapperClass} overflow-hidden text-[var(--veda-ink-900,#2A1A12)]`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="flex flex-col items-center gap-3.5 text-center">
        <VedaSpinner size={compact ? "md" : "lg"} />

        <p className="font-serif text-[15px] sm:text-[16px] font-semibold tracking-wide text-[var(--veda-red-800,#7E0F15)]">
          {label}
        </p>

        {/* Smooth Vedic gold-to-maroon shimmer progress bar */}
        <span
          className="relative h-1 w-28 overflow-hidden rounded-full bg-[var(--veda-cream-300,#F1DDBB)]"
          aria-hidden="true"
        >
          <span className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-[var(--veda-gold-500,#D9A441)] via-[var(--veda-red-800,#7E0F15)] to-[var(--veda-gold-500,#D9A441)] animate-veda-progress" />
        </span>
      </div>
    </div>
  );
}
