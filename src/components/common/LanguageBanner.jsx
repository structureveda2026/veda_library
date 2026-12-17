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
      className="bg-[#5A0A0F] text-[#FEF7E7] border-b border-[#D9A441]/50 text-[13px]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 min-h-[40px] py-1 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Globe className="w-4 h-4 text-[#D9A441] shrink-0" aria-hidden="true" />
          <span className="font-medium text-[#FBE9D0]">
            {t("home.bannerPrompt")}
          </span>
          <button
            type="button"
            onClick={handleSwitch}
            className="inline-flex items-center px-3 py-1 min-h-[32px] rounded-full bg-[#D9A441] hover:bg-[#E5B85B] text-[#3A160B] font-bold text-[13px] transition-colors cursor-pointer"
          >
            {t("home.bannerSwitch")}
          </button>
        </div>
        <button
          type="button"
          onClick={dismissLanguageBanner}
          aria-label={t("home.bannerDismiss")}
          className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-full text-[#FBE9D0]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
