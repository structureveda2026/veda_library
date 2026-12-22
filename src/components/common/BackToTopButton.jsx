import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const { isHindi } = useLanguage();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // Hide once the site footer is on screen: it has its own "Back to Top" button.
      const footerOnScreen = [...document.querySelectorAll("footer")].some((footer) => {
        const rect = footer.getBoundingClientRect();
        return rect.height > 0 && rect.top < window.innerHeight && rect.bottom > 0;
      });
      setVisible(window.scrollY > 400 && !footerOnScreen);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (!visible) return null;

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const label = isHindi ? "शीर्ष पर वापस जाएं" : "Back to top";

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 z-40 min-w-[44px] min-h-[44px] px-3.5 py-2.5 rounded-full bg-white/95 text-[var(--veda-red-800)] hover:bg-[var(--veda-red-800)] hover:text-white border border-[var(--veda-gold-500)] shadow-md backdrop-blur-md transition-[color,background-color,border-color,box-shadow,transform] duration-200 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-gold-500)] focus-visible:ring-offset-2"
    >
      <ArrowUp className="w-4 h-4 shrink-0" />
      <span className="hidden sm:inline text-xs font-bold">
        {isHindi ? "ऊपर" : "Top"}
      </span>
    </button>
  );
}
