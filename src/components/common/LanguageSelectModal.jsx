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
      className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-modal-title"
    >
      <div className="relative w-full max-w-lg bg-[#141414] border border-[#D9A441]/50 rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden text-center p-5 sm:p-7 text-[#FFFFFF]">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-24 bg-[#FFD21F]/15 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#FFD21F] to-transparent" />

        {/* Close Button (defaults to Hindi/current if skipped) */}
        <button
          type="button"
          onClick={() => handleConfirm(selected)}
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#222222] hover:bg-[#333333] border border-[#444444] text-[#999999] hover:text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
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
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover ring-2 ring-[#FFD21F] shadow-lg shadow-amber-500/20"
            />
          </div>
        </div>

        {/* Modal Titles */}
        <h2
          id="lang-modal-title"
          className="text-lg sm:text-xl font-bold font-serif text-[#FFFFFF] tracking-wide"
        >
          अपनी भाषा चुनें • Select Your Language
        </h2>
        <p className="text-xs sm:text-[13px] text-[#BBBBBB] mt-1 max-w-sm mx-auto leading-relaxed">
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
                ? "bg-[#201A0E] border-[#FFD21F] shadow-md shadow-amber-500/20 ring-1 ring-[#FFD21F]"
                : "bg-[#1A1A1A] border-[#333333] hover:border-[#D9A441]/70 hover:bg-[#201C14]"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#FFD21F]/20 text-[#FFD21F] font-bold text-sm flex items-center justify-center font-devanagari">
                  अ
                </span>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-[#FFFFFF] font-devanagari group-hover:text-[#FFD21F] transition-colors">
                    हिन्दी (Hindi)
                  </h3>
                  <span className="text-[10px] text-[#D9A441] font-semibold">
                    देवनागरी पाठ व व्याख्या
                  </span>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                  selected === "hi"
                    ? "bg-[#FFD21F] border-[#FFD21F] text-[#111111]"
                    : "border-[#555555] group-hover:border-[#FFD21F]"
                }`}
              >
                {selected === "hi" && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
            </div>

            <p className="text-[11px] text-[#A0A0A0] mt-2.5 leading-relaxed font-devanagari">
              शुद्ध मूल पाठ, स्वर-चिह्न, विस्तृत हिन्दी अनुवाद एवं शास्त्रीय भाष्य।
            </p>

            <div className="mt-3 flex items-center gap-1.5 text-[10px] text-[#FFD21F] font-semibold">
              <span className="px-2 py-0.5 rounded-md bg-[#2A2315] border border-[#FFD21F]/30">
                प्रामाणिक देवनागरी
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#2A2315] border border-[#FFD21F]/30">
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
                ? "bg-[#201A0E] border-[#FFD21F] shadow-md shadow-amber-500/20 ring-1 ring-[#FFD21F]"
                : "bg-[#1A1A1A] border-[#333333] hover:border-[#D9A441]/70 hover:bg-[#201C14]"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#FFD21F]/20 text-[#FFD21F] font-bold text-sm flex items-center justify-center font-serif">
                  En
                </span>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-[#FFFFFF] group-hover:text-[#FFD21F] transition-colors">
                    English
                  </h3>
                  <span className="text-[10px] text-[#D9A441] font-semibold">
                    IAST & Commentary
                  </span>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                  selected === "en"
                    ? "bg-[#FFD21F] border-[#FFD21F] text-[#111111]"
                    : "border-[#555555] group-hover:border-[#FFD21F]"
                }`}
              >
                {selected === "en" && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
            </div>

            <p className="text-[11px] text-[#A0A0A0] mt-2.5 leading-relaxed">
              Original Sanskrit verses with Roman transliteration & scholarly English translations.
            </p>

            <div className="mt-3 flex items-center gap-1.5 text-[10px] text-[#FFD21F] font-semibold">
              <span className="px-2 py-0.5 rounded-md bg-[#2A2315] border border-[#FFD21F]/30">
                IAST Accents
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#2A2315] border border-[#FFD21F]/30">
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
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#FFD21F] to-[#D9A441] text-[#111111] font-bold text-sm hover:brightness-105 active:scale-[0.99] transition-all shadow-md shadow-amber-500/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{selected === "hi" ? "प्रवेश करें (जारी रखें)" : "Continue (Enter Library)"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Footer Helper Note */}
        <p className="text-[11px] text-[#888888] mt-3.5 flex items-center justify-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-[#D9A441] shrink-0" />
          <span>
            आप बाद में भी ऊपर हेडर में (HI / EN) बटन से भाषा बदल सकते हैं।
          </span>
        </p>
      </div>
    </div>
  );
}
