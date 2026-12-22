import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { OrnamentalSectionHeading } from "../common/VedaOrnaments.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";

import rishiVishwamitra from "../../assets/images/library/rishis/rishi-vishwamitra.jpg";
import rishiVashishtha from "../../assets/images/library/rishis/rishi-vashishtha.jpg";
import rishiAtri from "../../assets/images/library/rishis/rishi-atri.jpg";
import rishiBharadwaja from "../../assets/images/library/rishis/rishi-bharadwaja.jpg";
import rishiGautama from "../../assets/images/library/rishis/rishi-gautama.jpg";
import rishiKashyapa from "../../assets/images/library/rishis/rishi-kashyapa.jpg";
import devataAgni from "../../assets/images/library/rishis/devata-agni.jpg";
import devataIndra from "../../assets/images/library/rishis/devata-indra.jpg";
import devataVaruna from "../../assets/images/library/rishis/devata-varuna.jpg";
import devataSurya from "../../assets/images/library/rishis/devata-surya.jpg";

const RISHI_DEVATA_LIST = [
  {
    id: "vishwamitra",
    name: "विश्वामित्र",
    enName: "Vishwamitra",
    roleHi: "मण्डल ३ · गायत्री",
    roleEn: "Mandala 3 · Gayatri",
    badge: "ॐ",
    ringClass: "from-[#E8C56E] to-[#9A5B13]",
    image: rishiVishwamitra,
    path: "/scholars/vishwamitra",
  },
  {
    id: "vasishtha",
    name: "वसिष्ठ",
    enName: "Vasishtha",
    roleHi: "मण्डल ७ · वरुण",
    roleEn: "Mandala 7 · Varuna",
    badge: "७",
    ringClass: "from-[var(--veda-gold-500)] to-[var(--veda-red-800)]",
    image: rishiVashishtha,
    path: "/scholars/vasishtha",
  },
  {
    id: "atri",
    name: "अत्रि",
    enName: "Atri",
    roleHi: "मण्डल ५ · अग्नि",
    roleEn: "Mandala 5 · Agni",
    badge: "५",
    ringClass: "from-[#E5B85B] to-[#6B3F1D]",
    image: rishiAtri,
    path: "/scholars/atri",
  },
  {
    id: "bharadwaja",
    name: "भारद्वाज",
    enName: "Bharadwaja",
    roleHi: "मण्डल ६ · इन्द्र",
    roleEn: "Mandala 6 · Indra",
    badge: "६",
    ringClass: "from-[#D49B35] to-[var(--veda-red-900)]",
    image: rishiBharadwaja,
    path: "/scholars/bharadwaja",
  },
  {
    id: "gautama",
    name: "गौतम",
    enName: "Gautama",
    roleHi: "मण्डल ४ · वामदेव",
    roleEn: "Mandala 4 · Hymns",
    badge: "४",
    ringClass: "from-[#E8C56E] to-[#7A4E00]",
    image: rishiGautama,
    path: "/scholars/gautama",
  },
  {
    id: "kashyapa",
    name: "कश्यप",
    enName: "Kashyapa",
    roleHi: "मण्डल ९ · सोम",
    roleEn: "Mandala 9 · Soma",
    badge: "९",
    ringClass: "from-[#C98A12] to-[#4A2511]",
    image: rishiKashyapa,
    path: "/scholars/kashyapa",
  },
  {
    id: "agni",
    name: "अग्नि",
    enName: "Agni",
    roleHi: "देवता · यज्ञ",
    roleEn: "Devata · Fire",
    badge: "🔥",
    ringClass: "from-[#F2994A] to-[var(--veda-red-800)]",
    image: devataAgni,
    path: "/library/devata/agni",
  },
  {
    id: "indra",
    name: "इन्द्र",
    enName: "Indra",
    roleHi: "देवता · वज्र",
    roleEn: "Devata · Thunder",
    badge: "⚡",
    ringClass: "from-[#E8C56E] to-[#8A5A00]",
    image: devataIndra,
    path: "/library/devata/indra",
  },
  {
    id: "varuna",
    name: "वरुण",
    enName: "Varuna",
    roleHi: "देवता · ऋत",
    roleEn: "Devata · Cosmic Order",
    badge: "〰",
    ringClass: "from-[#7FA8B8] to-[#2C4A5E]",
    image: devataVaruna,
    path: "/library/devata/varuna",
  },
  {
    id: "surya",
    name: "सूर्य",
    enName: "Surya",
    roleHi: "देवता · सविता",
    roleEn: "Devata · Solar",
    badge: "☀",
    ringClass: "from-[#F6C851] to-[#B05C0B]",
    image: devataSurya,
    path: "/library/devata/surya",
  },
];

export default function RishiDevataSection() {
  const { isHindi, t } = useLanguage();
  const scrollRef = useRef(null);

  const scrollByAmount = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir * 280,
      behavior: "smooth",
    });
  };

  return (
    <section className="mt-8 sm:mt-10 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <OrnamentalSectionHeading title={t("home.rishiDevataHeading")} />

      <div className="relative">
        {/* Desktop Left Scroll Arrow */}
        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label={isHindi ? "पीछे स्क्रॉल करें" : "Scroll left"}
          className="hidden md:inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-[var(--veda-surface)] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] hover:bg-[var(--veda-red-800)] hover:text-white shadow-md absolute -left-3 top-1/2 -translate-y-1/2 z-20 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Horizontal Scroll Carousel with Mobile Peek */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-3.5 sm:gap-5 pb-2 pr-8 md:px-10 snap-x snap-mandatory scrollbar-none"
        >
          {RISHI_DEVATA_LIST.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className="group shrink-0 snap-start flex flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25 w-[96px] sm:w-[106px] min-h-[44px]"
            >
              <div className="relative">
                <div
                  className={`w-[78px] h-[78px] rounded-full p-[3px] bg-gradient-to-b ${item.ringClass} shadow-[0_2px_8px_rgba(120,60,10,0.16)] group-hover:scale-105 transition-transform duration-200`}
                >
                  <div className="w-full h-full rounded-full overflow-hidden border-2 border-[var(--veda-surface)] bg-[var(--veda-cream-200)]">
                    <img
                      src={item.image}
                      alt={isHindi ? item.name : item.enName}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                {/* Distinct Emblem Badge per Rishi / Devata */}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[var(--veda-red-800)] border-2 border-[var(--veda-surface)] text-[#FFE4A0] text-[12px] font-bold flex items-center justify-center shadow-xs"
                >
                  {item.badge}
                </span>
              </div>

              <span className="mt-2 font-serif text-[14px] font-bold text-[var(--veda-ink-700)] group-hover:text-[var(--veda-red-800)] transition-colors leading-tight">
                {isHindi ? item.name : item.enName}
              </span>
              <span className="mt-0.5 text-[13px] text-[#6B5A48] leading-tight line-clamp-1">
                {isHindi ? item.roleHi : item.roleEn}
              </span>
            </Link>
          ))}
        </div>

        {/* Mobile Right Peek Gradient Hint */}
        <div
          aria-hidden="true"
          className="md:hidden pointer-events-none absolute right-0 top-0 bottom-2 w-8 bg-gradient-to-l from-[var(--veda-cream-100)] to-transparent"
        />

        {/* Desktop Right Scroll Arrow */}
        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label={isHindi ? "आगे स्क्रॉल करें" : "Scroll right"}
          className="hidden md:inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-[var(--veda-surface)] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] hover:bg-[var(--veda-red-800)] hover:text-white shadow-md absolute -right-3 top-1/2 -translate-y-1/2 z-20 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
