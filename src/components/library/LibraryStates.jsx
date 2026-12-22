import React from "react";
import { BookOpen, AlertTriangle, RotateCcw } from "lucide-react";

export function EmptyState({
  title = "No records found",
  message = "Try adjusting your search or clearing active filters.",
  actionLabel,
  onAction,
}) {
  return (
    <div className="rounded-[12px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-8 text-center max-w-lg mx-auto my-6">
      <div className="w-11 h-11 rounded-full bg-[var(--veda-cream-100)] border border-[#E3D3B3] text-[var(--veda-red-800)] flex items-center justify-center mx-auto mb-3">
        <BookOpen className="w-5 h-5" />
      </div>
      <h3 className="font-serif text-[19px] font-bold text-[var(--veda-red-800)]">{title}</h3>
      <p className="text-[14px] text-[#6B5A4A] mt-1">{message}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 px-5 py-2 rounded-[8px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function ErrorState({
  title = "Unable to load content",
  message = "Something went wrong while fetching this section.",
  onRetry,
}) {
  return (
    <div className="rounded-[12px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-8 text-center max-w-lg mx-auto my-6">
      <div className="w-11 h-11 rounded-full bg-[var(--veda-cream-100)] border border-[#E3D3B3] text-[var(--veda-red-800)] flex items-center justify-center mx-auto mb-3">
        <AlertTriangle className="w-5 h-5" />
      </div>
      <h3 className="font-serif text-[19px] font-bold text-[var(--veda-red-800)]">{title}</h3>
      <p className="text-[14px] text-[#6B5A4A] mt-1">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-1.5 px-5 py-2 rounded-[8px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Retry</span>
        </button>
      )}
    </div>
  );
}

export function LoadingSkeleton({ rows = 4 }) {
  return (
    <div className="space-y-3 my-4" aria-busy="true" aria-label="Loading content">
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-[12px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 flex items-center justify-between gap-4 animate-pulse"
        >
          <div className="flex items-center gap-3 flex-1">
            <div className="w-12 h-12 rounded-[8px] bg-[#F1E6CF] shrink-0" />
            <div className="space-y-2 flex-1">
              <div className="h-4 bg-[#F1E6CF] rounded w-1/3" />
              <div className="h-3 bg-[#F1E6CF] rounded w-2/3" />
            </div>
          </div>
          <div className="w-20 h-8 rounded-full bg-[#F1E6CF] shrink-0" />
        </div>
      ))}
    </div>
  );
}
