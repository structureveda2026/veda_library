import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

/**
 * Shared Breadcrumb component for all inner Veda Library pages.
 * Renders into the slim strip directly below the navbar across all screen sizes.
 * @param {{ items: Array<{ label: string, path?: string, onClick?: () => void }> }} props
 */
export default function Breadcrumb({ items = [] }) {
  const [slot, setSlot] = useState(() =>
    typeof document !== "undefined" ? document.getElementById("veda-breadcrumb-slot") : null
  );

  useEffect(() => {
    setSlot(document.getElementById("veda-breadcrumb-slot"));
  }, []);

  if (!items.length) return null;

  const strip = (
    <div className="bg-[var(--veda-surface)] border-b border-[#E3D3B3] print:hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2">
        <nav aria-label="Breadcrumb" className="text-[13px] text-[#6B5A4A] flex flex-wrap items-center gap-1.5">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <React.Fragment key={`${item.label}-${idx}`}>
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#B8893A] shrink-0" />}
                {isLast || (!item.path && !item.onClick) ? (
                  <span className={isLast ? "font-semibold text-[var(--veda-red-800)]" : "text-[#6B5A4A]"}>
                    {item.label}
                  </span>
                ) : item.onClick ? (
                  <button
                    type="button"
                    onClick={item.onClick}
                    className="inline-flex items-center min-h-[44px] min-w-[44px] justify-center md:min-w-0 md:min-h-0 hover:text-[var(--veda-red-800)] hover:underline transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    to={item.path}
                    className="inline-flex items-center min-h-[44px] min-w-[44px] justify-center md:min-w-0 md:min-h-0 hover:text-[var(--veda-red-800)] transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>
    </div>
  );

  return slot ? createPortal(strip, slot) : strip;
}
