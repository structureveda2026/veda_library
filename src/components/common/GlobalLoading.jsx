import React from "react";
import { BookOpen } from "lucide-react";

export default function GlobalLoading({ label = "Loading Veda library…", fullScreen = false }) {
  return (
    <div
      className={`${fullScreen ? "fixed inset-0 z-[100]" : "min-h-[60vh]"} grid place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_center,_#fff9e8_0%,_#fff_68%)] px-5 py-12 text-[#28231b]`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative grid h-20 w-20 place-items-center">
          <span className="absolute inset-0 rounded-full border border-amber-200 animate-ping opacity-50" />
          <span className="absolute inset-1 rounded-full border-2 border-amber-100" />
          <span className="absolute inset-1 rounded-full border-2 border-transparent border-t-[#d99a25] animate-spin" />
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--veda-surface)] text-[#a85e13] shadow-[0_4px_18px_rgba(160,103,16,0.14)]">
            <BookOpen className="h-6 w-6" strokeWidth={1.7} />
          </span>
        </div>
        <p className="text-sm font-semibold tracking-wide text-[#6d5839]">{label}</p>
        <span className="h-1 w-20 overflow-hidden rounded-full bg-amber-100">
          <span className="block h-full w-1/2 animate-pulse rounded-full bg-[#d99a25]" />
        </span>
      </div>
    </div>
  );
}
