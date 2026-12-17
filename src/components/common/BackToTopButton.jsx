import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const { isHindi } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label={isHindi ? "शीर्ष पर वापस जाएं" : "Back to top"}
      title={isHindi ? "शीर्ष पर वापस जाएं" : "Back to top"}
      className="fixed bottom-5 right-5 z-40 min-w-[44px] min-h-[44px] px-3.5 py-2.5 rounded-full bg-white/95 hover:bg-[#7E0F15] text-white text-[#111111] border border-[#D9A441] shadow-md backdrop-blur-md transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
    >
      <ArrowUp className="w-4 h-4 shrink-0" />
      <span className="hidden sm:inline text-xs font-bold">
        {isHindi ? "ऊपर" : "Top"}
      </span>
    </button>
  );
}
