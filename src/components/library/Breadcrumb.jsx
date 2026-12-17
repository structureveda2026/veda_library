import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

/**
 * Shared Breadcrumb component for all inner Veda Library pages.
 * @param {{ items: Array<{ label: string, path?: string }> }} props
 */
export default function Breadcrumb({ items = [] }) {
  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb" className="text-[13px] text-[#6B5A4A] flex flex-wrap items-center gap-1.5">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#B8893A] shrink-0" />}
            {isLast || !item.path ? (
              <span className={isLast ? "font-semibold text-[#7E0F15]" : "text-[#6B5A4A]"}>
                {item.label}
              </span>
            ) : (
              <Link
                to={item.path}
                className="hover:text-[#7E0F15] transition-colors"
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
