import React from "react";
import { Globe, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function LanguageBanner() {
  const {
    isHindi,
    setLanguage,
    showLanguageBanner,
    dismissLanguageBanner,
    t,
  } = useLanguage();

  if (!showLanguageBanner) return null;

  const targetLang = isHindi ? "en" : "hi";

  const handleSwitch = () => {
    setLanguage(targetLang);
    dismissLanguageBanner();
  };

  return (
    <div
      role="region"
      aria-label="Language preference banner"
      className="bg-[var(--veda-red-900)] text-[var(--veda-cream-100)] border-b border-[var(--veda-gold-500)]/50 text-[12.5px] sm:text-[13px]"
    >
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 min-h-[40px] flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-0.5">
        <div className="flex items-center gap-x-2 gap-y-1 flex-wrap min-w-0">
          <Globe className="w-4 h-4 text-[var(--veda-gold-500)] shrink-0" aria-hidden="true" />
          <span className="font-medium text-[#FBE9D0] leading-snug">
            {t("home.bannerPrompt")}
          </span>
          <button
            type="button"
            onClick={handleSwitch}
            className="inline-flex items-center px-2.5 sm:px-3 py-1 min-h-[44px] rounded-full bg-[var(--veda-gold-500)] hover:bg-[#E5B85B] text-[#3A160B] font-bold text-[12px] sm:text-[13px] transition-colors cursor-pointer shrink-0"
          >
            {t("home.bannerSwitch")}
          </button>
        </div>
        <button
          type="button"
          onClick={dismissLanguageBanner}
          aria-label={t("home.bannerDismiss")}
          className="ml-auto min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-[#FBE9D0]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
