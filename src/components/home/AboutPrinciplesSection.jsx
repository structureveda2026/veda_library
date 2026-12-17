import React, { useState } from "react";
import { ChevronDown, ShieldCheck, Layers } from "lucide-react";
import { PRINCIPLES, ROADMAP_STAGES } from "../../data/libraryHomeData.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function AboutPrinciplesSection() {
  const { isHindi } = useLanguage();
  const [openPrinciple, setOpenPrinciple] = useState("01");
  const [openStage, setOpenStage] = useState("01");

  return (
    <section
      id="about"
      className="py-10 sm:py-12 bg-[#FAF2DE]/65 border-t border-[#E6D3A3]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
          <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#6D1B18] bg-[#F7E5B7] px-3 py-1 rounded-full border border-[#DFC48C]">
            {isHindi ? "परिचय एवं कार्यप्रणाली" : "ABOUT & PRINCIPLES"}
          </span>
          <h2
            className={`font-serif text-2xl sm:text-3xl font-bold text-[#5C1412] mt-2 leading-relaxed ${
              isHindi ? "font-devanagari" : ""
            }`}
          >
            {isHindi
              ? "ज्ञान प्रस्तुति के सिद्धांत एवं विस्तार"
              : "Our Principles & Library Roadmap"}
          </h2>
        </div>

        {/* 2-Column Info Cards with Collapsible Accordions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Column 1: Principles */}
          <div className="rounded-2xl bg-[#FFFDF7] border border-[#E2C894] p-5 sm:p-6 shadow-[0_3px_12px_-4px_rgba(92,20,18,0.12)]">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#EFE1C0]">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-[#8A221E] to-[#5C1412] text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3
                  className={`font-serif text-lg sm:text-xl font-bold text-[#5C1412] leading-relaxed ${
                    isHindi ? "font-devanagari" : ""
                  }`}
                >
                  {isHindi
                    ? "ज्ञान प्रस्तुति के सिद्धांत"
                    : "Approach to Knowledge"}
                </h3>
                <p className="text-xs text-[#6B543E] font-devanagari leading-relaxed">
                  {isHindi
                    ? "प्रामाणिक शास्त्रीय आधार पर आधारित संग्रह"
                    : "Grounded firmly in canonical authority"}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {PRINCIPLES.map((prin) => {
                const isOpen = openPrinciple === prin.num;
                return (
                  <div
                    key={prin.num}
                    className="rounded-xl bg-[#FAF4E4]/60 border border-[#E2C894] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenPrinciple(isOpen ? null : prin.num)
                      }
                      aria-expanded={isOpen}
                      className="w-full min-h-[44px] px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#FAF0D6] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-serif font-bold text-[#9A6700]">
                          {prin.num}
                        </span>
                        <span
                          className={`font-serif text-sm sm:text-base font-bold text-[#5C1412] leading-relaxed ${
                            isHindi ? "font-devanagari" : ""
                          }`}
                        >
                          {isHindi ? prin.title : prin.enTitle || prin.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#6B543E] shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 pt-2 text-xs sm:text-sm text-[#4A3423] border-t border-[#EFE1C0] font-devanagari leading-relaxed">
                        {isHindi ? prin.desc : prin.enDesc || prin.desc}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 2: Library Growth / Roadmap */}
          <div className="rounded-2xl bg-[#FFFDF7] border border-[#E2C894] p-5 sm:p-6 shadow-[0_3px_12px_-4px_rgba(92,20,18,0.12)]">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#EFE1C0]">
              <div className="w-10 h-10 rounded-xl bg-[#FAF0D6] text-[#6D1B18] border border-[#DFC48C] flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h3
                  className={`font-serif text-lg sm:text-xl font-bold text-[#5C1412] leading-relaxed ${
                    isHindi ? "font-devanagari" : ""
                  }`}
                >
                  {isHindi ? "पुस्तकालय का विस्तार" : "The Library is Growing"}
                </h3>
                <p className="text-xs text-[#6B543E] font-devanagari leading-relaxed">
                  {isHindi
                    ? "संरचित एवं चरणबद्ध डिजिटल विकास योजना"
                    : "Structured, phased digital preservation roadmap"}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {ROADMAP_STAGES.map((stage) => {
                const isOpen = openStage === stage.step;
                const isActive = stage.status === "Active" || stage.statusEn === "Active";
                return (
                  <div
                    key={stage.step}
                    className="rounded-xl bg-[#FAF4E4]/60 border border-[#E2C894] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenStage(isOpen ? null : stage.step)
                      }
                      aria-expanded={isOpen}
                      className="w-full min-h-[44px] px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#FAF0D6] transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                            isActive
                              ? "bg-[#6D1B18] text-white"
                              : "bg-[#F2E4C2] text-[#5C4433]"
                          }`}
                        >
                          {isHindi ? `चरण ${stage.step}` : `Phase ${stage.step}`}
                        </span>
                        <span
                          className={`font-serif text-sm sm:text-base font-bold text-[#5C1412] leading-relaxed ${
                            isHindi ? "font-devanagari" : ""
                          }`}
                        >
                          {isHindi
                            ? stage.titleHi || stage.title
                            : stage.titleEn || stage.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`text-[10px] font-bold uppercase ${
                            isActive ? "text-[#9A6700]" : "text-[#7A634E]"
                          }`}
                        >
                          {isHindi
                            ? stage.statusHi || stage.status
                            : stage.statusEn || stage.status}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#6B543E] transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 pt-2 text-xs sm:text-sm text-[#4A3423] border-t border-[#EFE1C0] font-devanagari leading-relaxed">
                        {isHindi
                          ? stage.descHi || stage.desc
                          : stage.descEn || stage.desc}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
