import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, BookOpen, Layers, Compass, ArrowRight } from "lucide-react";
import { OrnamentalSectionHeading } from "../common/VedaOrnaments.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";

const TRUST_CARDS = [
  {
    id: "authentic-sources",
    titleHi: "प्रामाणिक मूल स्रोत",
    titleEn: "Authentic Sources",
    descHi: "प्रत्येक मंत्र व ग्रंथ सायण भाष्य, संहिता पाठ और शास्त्रीय संदर्भों के साथ सत्यापित है।",
    descEn: "Every mantra and text is verified against Sayana Bhashya and standard Samhita editions.",
    path: "/source-attribution",
    Icon: ShieldCheck,
  },
  {
    id: "pada-patha",
    titleHi: "पद-पाठ एवं स्वर",
    titleEn: "Pada-Patha & Svara",
    descHi: "सस्वर वैदिक पाठ, शब्द-विच्छेद (पद-पाठ) और छंद-संरचना के साथ शुद्ध उच्चारण।",
    descEn: "Preserves traditional Vedic svara accents, word-by-word Pada-patha, and meter structure.",
    path: "/library/veda",
    Icon: BookOpen,
  },
  {
    id: "full-reference",
    titleHi: "एक मंत्र, पूरा संदर्भ",
    titleEn: "Full Mantra Reference",
    descHi: "हर श्लोक के साथ वेद, मण्डल, सूक्त, ऋषि, देवता और छन्द का संपूर्ण विवरण।",
    descEn: "Complete metadata for each verse: Veda, Mandala, Sukta, Rishi, Devata, and Chhanda.",
    path: "/library/mantra",
    Icon: Layers,
  },
  {
    id: "editorial-policy",
    titleHi: "संपादकीय नीति",
    titleEn: "Editorial Policy",
    descHi: "निष्पक्ष, पांडित्यपूर्ण और विज्ञापन-मुक्त डिजिटल वैदिक अध्ययन की स्पष्ट मानक नीति।",
    descEn: "Transparent scholarly standards for accurate, distraction-free Vedic study.",
    path: "/editorial-policy",
    Icon: Compass,
  },
];

export default function WhyTrustUsSection() {
  const { isHindi, t } = useLanguage();

  return (
    <section className="mt-8 sm:mt-10 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <OrnamentalSectionHeading title={t("home.whyTrustHeading")} />

      <div className="phone-rail grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {TRUST_CARDS.map(({ id, titleHi, titleEn, descHi, descEn, path, Icon }) => (
          <Link
            key={id}
            to={path}
            className="group rounded-[10px] border border-[var(--veda-cream-300)] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)] p-4 shadow-[0_2px_8px_rgba(120,60,10,0.08)] transition-[color,background-color,border-color,box-shadow] flex flex-col justify-between gap-2.5"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[var(--veda-cream-150)] border border-[var(--veda-cream-300)] flex items-center justify-center text-[var(--veda-red-800)] mb-2.5">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-[16px] sm:text-[17px] font-bold text-[var(--veda-red-800)] leading-snug">
                {isHindi ? titleHi : titleEn}
              </h3>
              <p className="text-[13.5px] text-[#5A4634] mt-1 leading-relaxed">
                {isHindi ? descHi : descEn}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--veda-red-800)]">
              <span>{t("home.readMoreBtn")}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
