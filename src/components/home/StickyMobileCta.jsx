import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function StickyMobileCta({ onOpenSearch }) {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const scrolledPastHero = window.scrollY > 320;
      const footer = document.querySelector("footer");
      let footerVisible = false;
      if (footer) {
        const rect = footer.getBoundingClientRect();
        footerVisible = rect.top < window.innerHeight - 40;
      }
      setVisible(scrolledPastHero && !footerVisible);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="md:hidden fixed bottom-3 left-4 z-40">
      <button
        type="button"
        onClick={() => onOpenSearch && onOpenSearch("")}
        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#FFF9EF]/95 backdrop-blur-md border border-[#D9A441] text-[#7E0F15] text-[13px] font-semibold shadow-lg cursor-pointer"
      >
        <Search className="w-4 h-4 text-[#7E0F15]" aria-hidden="true" />
        <span>{t("home.searchBtn")}</span>
      </button>
    </div>
  );
}
