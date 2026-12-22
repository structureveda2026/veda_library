import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { OrnamentalSectionHeading } from "../common/VedaOrnaments.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import rigvedaImg from "../../assets/images/library/cards/veda-rigveda-card.jpg";
import yajurvedaImg from "../../assets/images/library/cards/veda-yajurveda-card.jpg";
import samavedaImg from "../../assets/images/library/cards/veda-samaveda-card.jpg";
import atharvavedaImg from "../../assets/images/library/cards/veda-atharvaveda-card.jpg";

const FOUR_VEDAS = [
  {
    id: "rigveda",
    hindi: "ऋग्वेद",
    english: "Rigveda",
    subtitleHi: "ज्ञान व स्तुति के सूक्त",
    subtitleEn: "Hymns of Wisdom",
    image: rigvedaImg,
    path: "/library/veda/rigveda",
  },
  {
    id: "yajurveda",
    hindi: "यजुर्वेद",
    english: "Yajurveda",
    subtitleHi: "यज्ञ एवं कर्मकाण्ड",
    subtitleEn: "Sacred Rituals",
    image: yajurvedaImg,
    path: "/library/veda/yajurveda",
  },
  {
    id: "samaveda",
    hindi: "सामवेद",
    english: "Samaveda",
    subtitleHi: "सस्वर गान परंपरा",
    subtitleEn: "Melodies of Chant",
    image: samavedaImg,
    path: "/library/veda/samaveda",
  },
  {
    id: "atharvaveda",
    hindi: "अथर्ववेद",
    english: "Atharvaveda",
    subtitleHi: "जीवन व आरोग्य ज्ञान",
    subtitleEn: "Knowledge for Life",
    image: atharvavedaImg,
    path: "/library/veda/atharvaveda",
  },
];

export default function FourVedasSection() {
  const { isHindi, t } = useLanguage();

  return (
    <section className="px-4 sm:px-6 max-w-[1200px] mx-auto">
      <OrnamentalSectionHeading title={t("home.fourVedasHeading")} />

      {/* 2x2 grid on mobile, 4 columns on xl desktop */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {FOUR_VEDAS.map((veda) => (
          <Link
            key={veda.id}
            to={veda.path}
            className="group relative rounded-[10px] border border-[var(--veda-cream-300)] bg-[#F9E3C0] overflow-hidden shadow-[0_2px_8px_rgba(120,60,10,0.08)] hover:shadow-[0_6px_16px_rgba(120,60,10,0.14)] hover:-translate-y-0.5 transition-[color,background-color,border-color,box-shadow] duration-200 min-h-[140px] sm:min-h-[145px] flex items-center justify-end p-3 sm:p-3.5"
          >
            <img
              src={veda.image}
              alt={isHindi ? `${veda.hindi} (${veda.english})` : `${veda.english} (${veda.hindi})`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-left transition-transform duration-500 group-hover:scale-105 bg-[var(--veda-cream-200)]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--veda-cream-150)]/55 via-40% to-[#F9E3C0] to-62%" />

            <div className="relative z-10 w-full sm:w-[58%] flex flex-col items-center text-center">
              <h3 className="font-serif text-[15px] min-[360px]:text-[17px] sm:text-[24px] font-bold text-[var(--veda-red-800)] leading-tight max-sm:w-full max-sm:[overflow-wrap:anywhere]">
                {isHindi ? veda.hindi : veda.english}
              </h3>
              <p className="font-serif text-[13px] sm:text-[15px] font-semibold text-[var(--veda-red-600)] mt-0.5 leading-snug">
                {isHindi ? veda.english : veda.hindi}
              </p>
              <p className="text-[12.5px] sm:text-[13px] font-medium text-[#5A4634] mt-0.5 leading-snug line-clamp-2">
                {isHindi ? veda.subtitleHi : veda.subtitleEn}
              </p>
              <span className="mt-2 inline-flex items-center justify-center gap-1 min-h-[36px] px-3.5 py-1 rounded-full bg-[var(--veda-red-800)] group-hover:bg-[var(--veda-red-900)] text-white text-[13px] font-semibold shadow-xs transition-colors">
                <span>{t("home.exploreBtn")}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
