import React, { useState, useEffect } from "react";
import { Check, Globe, Sparkles, X, ArrowRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function LanguageSelectModal() {
  const { isLanguageModalOpen, selectLanguage, setIsLanguageModalOpen, language } = useLanguage();
  const [selected, setSelected] = useState(language || "hi");

  useEffect(() => {
    if (language) setSelected(language);
  }, [language]);

  if (!isLanguageModalOpen) return null;

  const handleConfirm = (lang) => {
    const chosen = lang || selected;
    selectLanguage(chosen);
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-4 bg-[#2A1A10]/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-modal-title"
    >
      <div className="relative w-full max-w-lg bg-[#FEF7E7] border border-[#D9A441]/70 rounded-2xl shadow-[0_20px_50px_-15px_rgba(60,20,10,0.45)] overflow-hidden text-center p-5 sm:p-7 text-[#3A2A1E]">
        {/* Subtle decorative glow */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#D9A441] to-transparent" />

        {/* Close Button (defaults to Hindi/current if skipped) */}
        <button
          type="button"
          onClick={() => handleConfirm(selected)}
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#FFF9EF] hover:bg-[#FFF6E0] border border-[#F1DDBB] text-[#6B5A48] hover:text-[#7E0F15] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close language selector"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Emblem */}
        <div className="flex justify-center mb-3">
          <div className="relative">
            <img
              src="/veda-structure-icon.jpeg"
              alt="Veda Structure"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover ring-2 ring-[#D9A441] shadow-md"
            />
          </div>
        </div>

        {/* Modal Titles */}
        <h2
          id="lang-modal-title"
          className="text-lg sm:text-xl font-bold font-serif text-[#7E0F15] tracking-wide"
        >
          अपनी भाषा चुनें • Select Your Language
        </h2>
        <p className="text-[13px] text-[#6B5A48] mt-1 max-w-sm mx-auto leading-relaxed">
          वेदों एवं सनातन ज्ञान परंपरा के अध्ययन हेतु अपनी पसंदीदा भाषा का चयन करें।
        </p>

        {/* Language Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5 mt-5 text-left">
          {/* 1. Hindi Card */}
          <button
            type="button"
            onClick={() => {
              setSelected("hi");
              handleConfirm("hi");
            }}
            className={`group relative p-4 rounded-xl border text-left transition-all cursor-pointer ${
              selected === "hi"
                ? "bg-[#FFF6E0] border-[#7E0F15] shadow-[0_4px_12px_rgba(126,15,21,0.12)] ring-1 ring-[#7E0F15]"
                : "bg-[#FFF9EF] border-[#F1DDBB] hover:border-[#D9A441] hover:bg-[#FFF6E0]"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#7E0F15]/10 text-[#7E0F15] font-bold text-sm flex items-center justify-center font-devanagari">
                  अ
                </span>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-[#3A2A1E] font-devanagari group-hover:text-[#7E0F15] transition-colors">
                    हिन्दी (Hindi)
                  </h3>
                  <span className="text-[12px] text-[#9A6B1F] font-semibold">
                    देवनागरी पाठ व व्याख्या
                  </span>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                  selected === "hi"
                    ? "bg-[#7E0F15] border-[#7E0F15] text-white"
                    : "border-[#D9C3A0] group-hover:border-[#7E0F15]"
                }`}
              >
                {selected === "hi" && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
            </div>

            <p className="text-[13px] text-[#6B5A48] mt-2.5 leading-relaxed font-devanagari">
              शुद्ध मूल पाठ, स्वर-चिह्न, विस्तृत हिन्दी अनुवाद एवं शास्त्रीय भाष्य।
            </p>

            <div className="mt-3 flex items-center gap-1.5 text-[12px] text-[#7E0F15] font-semibold">
              <span className="px-2 py-0.5 rounded-md bg-[#FFF6E0] border border-[#F1DDBB]">
                प्रामाणिक देवनागरी
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#FFF6E0] border border-[#F1DDBB]">
                वैदिक स्वर
              </span>
            </div>
          </button>

          {/* 2. English Card */}
          <button
            type="button"
            onClick={() => {
              setSelected("en");
              handleConfirm("en");
            }}
            className={`group relative p-4 rounded-xl border text-left transition-all cursor-pointer ${
              selected === "en"
                ? "bg-[#FFF6E0] border-[#7E0F15] shadow-[0_4px_12px_rgba(126,15,21,0.12)] ring-1 ring-[#7E0F15]"
                : "bg-[#FFF9EF] border-[#F1DDBB] hover:border-[#D9A441] hover:bg-[#FFF6E0]"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#7E0F15]/10 text-[#7E0F15] font-bold text-sm flex items-center justify-center font-serif">
                  En
                </span>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-[#3A2A1E] group-hover:text-[#7E0F15] transition-colors">
                    English
                  </h3>
                  <span className="text-[12px] text-[#9A6B1F] font-semibold">
                    IAST & Commentary
                  </span>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                  selected === "en"
                    ? "bg-[#7E0F15] border-[#7E0F15] text-white"
                    : "border-[#D9C3A0] group-hover:border-[#7E0F15]"
                }`}
              >
                {selected === "en" && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
            </div>

            <p className="text-[13px] text-[#6B5A48] mt-2.5 leading-relaxed">
              Original Sanskrit verses with Roman transliteration & scholarly English translations.
            </p>

            <div className="mt-3 flex items-center gap-1.5 text-[12px] text-[#7E0F15] font-semibold">
              <span className="px-2 py-0.5 rounded-md bg-[#FFF6E0] border border-[#F1DDBB]">
                IAST Accents
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#FFF6E0] border border-[#F1DDBB]">
                Scholarly Notes
              </span>
            </div>
          </button>
        </div>

        {/* Primary Action Button */}
        <div className="mt-5">
          <button
            type="button"
            onClick={() => handleConfirm(selected)}
            className="w-full py-2.5 px-4 rounded-xl bg-[#7E0F15] hover:bg-[#5A0A0F] text-white font-bold text-sm active:scale-[0.99] transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{selected === "hi" ? "प्रवेश करें (जारी रखें)" : "Continue (Enter Library)"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Footer Helper Note */}
        <p className="text-[12px] text-[#6B5A48] mt-3.5 flex items-center justify-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-[#9A6B1F] shrink-0" />
          <span>
            आप बाद में भी ऊपर हेडर में (HI / EN) बटन से भाषा बदल सकते हैं।
          </span>
        </p>
      </div>
    </div>
  );
}
