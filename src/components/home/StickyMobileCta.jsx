import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function StickyMobileCta({ onOpenSearch }) {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(() =>
    typeof document !== "undefined" && document.body.dataset.searchOpen === "true"
  );

  useEffect(() => {
    const handleSearchToggle = (e) => {
      setIsSearchOpen(Boolean(e?.detail?.open));
    };
    window.addEventListener("veda:search-open", handleSearchToggle);
    return () => window.removeEventListener("veda:search-open", handleSearchToggle);
  }, []);

  useEffect(() => {
    const updateVisibility = () => {
      const vh = window.innerHeight;
      const scrolledPastHero = window.scrollY > 320;
      const footer = document.querySelector("footer");
      let footerVisible = false;
      if (footer) {
        const rect = footer.getBoundingClientRect();
        footerVisible = rect.top < vh - 40;
      }
      const newsletter = document.getElementById("newsletter");
      let newsletterNearBottom = false;
      if (newsletter) {
        const rect = newsletter.getBoundingClientRect();
        newsletterNearBottom = rect.top < vh && rect.bottom > vh * 0.7;
      }
      setVisible(scrolledPastHero && !footerVisible && !newsletterNearBottom);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  if (!visible || isSearchOpen) return null;

  return (
    <div
      className="md:hidden fixed bottom-3 left-4 z-40"
      style={{ bottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <button
        type="button"
        onClick={() => onOpenSearch && onOpenSearch("")}
        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[var(--veda-surface)]/95 backdrop-blur-md border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[13px] font-semibold shadow-lg cursor-pointer"
      >
        <Search className="w-4 h-4 text-[var(--veda-red-800)]" aria-hidden="true" />
        <span>{t("home.searchBtn")}</span>
      </button>
    </div>
  );
}
