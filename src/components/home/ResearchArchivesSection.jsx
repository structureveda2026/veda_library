import React from "react";
import { useNavigate } from "react-router-dom";
import { Scroll, FileText, Compass, ArrowRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

const SCHOLARLY_RESOURCES = [
  {
    id: "manuscripts",
    icon: Scroll,
    badgeHi: "मूल पाण्डुलिपि एवं संहिता",
    badgeEn: "MANUSCRIPTS & EDITIONS",
    titleHi: "पाण्डुलिपियाँ एवं प्राचीन पाठ",
    titleEn: "Manuscripts & Critical Editions",
    descHi:
      "शाकल, माध्यन्दिना, कौथुम एवं शौनक शाखाओं के प्रमाणित पाठ, पद-पाठ तथा प्राचीन टीका संस्करणों का डिजिटल संग्रह।",
    descEn:
      "Digitized recensions of Shakala, Madhyandina, Kauthuma, and Shaunaka traditions with authentic Pada-Patha.",
    ctaHi: "पाण्डुलिपि संग्रह देखें",
    ctaEn: "Browse Manuscripts",
    route: "/library/collections",
  },
  {
    id: "research-papers",
    icon: FileText,
    badgeHi: "शास्त्रीय आलेख एवं भाष्य",
    badgeEn: "RESEARCH & COMMENTARIES",
    titleHi: "शोध पत्र एवं भाष्य",
    titleEn: "Research Papers & Bhashyas",
    descHi:
      "सायणाचार्य, शंकराचार्य एवं आधुनिक वैदिक विद्वानों के तुलनात्मक शोध आलेख, छंद-मीमांसा और शास्त्रीय संदर्भ।",
    descEn:
      "Comparative scholarly articles, classical Bhashya commentaries, metre analysis, and textual citations.",
    ctaHi: "शोध आलेख पढ़ें",
    ctaEn: "Read Research",
    route: "/library/articles",
  },
  {
    id: "study-guides",
    icon: Compass,
    badgeHi: "स्वाध्याय मार्गदर्शिका",
    badgeEn: "CURATED STUDY PATHS",
    titleHi: "अध्ययन मार्गदर्शिकाएँ",
    titleEn: "Structured Study Guides",
    descHi:
      "जिज्ञासुओं, विद्यार्थियों और शोधार्थियों के लिए क्रमबद्ध स्वाध्याय पथ, विषय-सूची एवं ग्रंथ अनुक्रमणिका।",
    descEn:
      "Guided reading paths, topic taxonomies, and structured curriculum maps for seekers and researchers.",
    ctaHi: "अध्ययन पथ देखें",
    ctaEn: "Explore Study Guides",
    route: "/library/knowledge",
  },
];

export default function ResearchArchivesSection() {
  const navigate = useNavigate();
  const { isHindi } = useLanguage();

  return (
    <section
      id="research"
      className="py-10 sm:py-12 bg-[#FBF6EB] border-t border-[#E6D3A3]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#6D1B18] bg-[#F7E5B7] px-3 py-1 rounded-full border border-[#DFC48C]">
            {isHindi ? "शोध एवं अभिलेखागार" : "RESEARCH & SCHOLARLY ARCHIVES"}
          </span>
          <h2
            className={`font-serif text-2xl sm:text-3xl font-bold text-[#5C1412] mt-2 leading-relaxed ${
              isHindi ? "font-devanagari" : ""
            }`}
          >
            {isHindi
              ? "अनुसंधान एवं शास्त्रीय संदर्भ"
              : "Research & Scholarly Resources"}
          </h2>
          <p
            className={`text-xs sm:text-sm text-[#4A3423] mt-1.5 leading-relaxed ${
              isHindi ? "font-devanagari" : ""
            }`}
          >
            {isHindi
              ? "पाण्डुलिपि संस्करणों, भाष्यों और व्यवस्थित अध्ययन मार्गदर्शिकाओं के माध्यम से गहन स्वाध्याय करें।"
              : "Dive deeper with verified manuscript editions, scholarly commentaries, and structured study guides."}
          </p>
        </div>

        {/* 3-Column Resources Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {SCHOLARLY_RESOURCES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#FFFDF7] border border-[#E2C894] hover:border-[#C89B3C] shadow-[0_3px_12px_-4px_rgba(92,20,18,0.12)] hover:shadow-[0_10px_24px_-8px_rgba(92,20,18,0.22)] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#FAF0D6] text-[#6D1B18] border border-[#DFC48C] group-hover:bg-[#6D1B18] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#9A6700] bg-[#FAF0D6] px-2.5 py-1 rounded-full border border-[#E2C894]">
                      {isHindi ? item.badgeHi : item.badgeEn}
                    </span>
                  </div>

                  <h3
                    className={`font-serif text-lg sm:text-xl font-bold text-[#5C1412] group-hover:text-[#7A1F1B] transition-colors leading-relaxed ${
                      isHindi ? "font-devanagari" : ""
                    }`}
                  >
                    {isHindi ? item.titleHi : item.titleEn}
                  </h3>

                  <p
                    className={`text-xs sm:text-sm text-[#4A3423] mt-2 leading-relaxed ${
                      isHindi ? "font-devanagari" : ""
                    }`}
                  >
                    {isHindi ? item.descHi : item.descEn}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EFE1C0]">
                  <button
                    type="button"
                    onClick={() => navigate(item.route)}
                    className="w-full min-h-[42px] px-4 py-2 rounded-full bg-[#FAF0D6] hover:bg-gradient-to-b hover:from-[#8A221E] hover:to-[#5C1412] text-[#5C1412] hover:text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer border border-[#DFC48C]"
                  >
                    <span>{isHindi ? item.ctaHi : item.ctaEn}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
