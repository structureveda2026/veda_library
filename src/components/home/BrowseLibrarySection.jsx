import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Scroll, Sparkles, Compass, Flame, Library, Leaf, Sun } from "lucide-react";
import { OrnamentalSectionHeading } from "../common/VedaOrnaments.jsx";
import { usePhone } from "../common/ResponsiveReading.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";

const VEDIC_LITERATURE_ITEMS = [
  { id: "samhita", hi: "संहिता", en: "Samhita", descHi: "चतुर्वेद मूल मंत्र संग्रह", descEn: "Core Vedic hymn collections", path: "/library/samhita", Icon: BookOpen },
  { id: "brahmana", hi: "ब्राह्मण", en: "Brahmana", descHi: "यज्ञ व कर्मकाण्ड व्याख्या", descEn: "Ritual & prose commentaries", path: "/library/brahmana", Icon: Flame },
  { id: "aranyaka", hi: "आरण्यक", en: "Aranyaka", descHi: "वानप्रस्थ एवं आध्यात्मिक चिंतन", descEn: "Contemplative forest treatises", path: "/library/aranyaka", Icon: Leaf },
  { id: "upanishad", hi: "उपनिषद", en: "Upanishad", descHi: "ब्रह्मविद्या व वेदांत दर्शन", descEn: "Philosophical Vedanta texts", path: "/library/upanishad", Icon: Sparkles },
  { id: "sukta", hi: "सूक्त", en: "Sukta", descHi: "प्रमुख वैदिक सूक्त संकलन", descEn: "Selected Vedic hymns", path: "/library/sukti", Icon: Sun },
  { id: "mantra", hi: "मंत्र", en: "Mantra", descHi: "सस्वर वैदिक मंत्र पाठ", descEn: "Chanted Vedic mantras", path: "/library/mantra", Icon: Compass },
  { id: "shakha", hi: "शाखाएँ", en: "Shakha", descHi: "वैदिक पाठ-परंपरा एवं शाखाएँ", descEn: "Vedic recensions & schools", path: "/library/shakha", Icon: Scroll },
  { id: "other", hi: "अन्य ग्रंथ", en: "Other Texts", descHi: "पुराण, इतिहास व विविध संग्रह", descEn: "Puranas & classical archives", path: "/library/collections", Icon: Library },
];

const GRANTH_ITEMS = [
  { id: "rigveda", hi: "ऋग्वेद संहिता", en: "Rigveda Samhita", descHi: "१० मण्डल, १०२८ सूक्त", descEn: "10 Mandalas, 1,028 Suktas", path: "/library/veda/rigveda", Icon: BookOpen },
  { id: "yajurveda", hi: "यजुर्वेद संहिता", en: "Yajurveda Samhita", descHi: "शुक्ल व कृष्ण यजुर्वेद परंपरा", descEn: "Shukla & Krishna traditions", path: "/library/veda/yajurveda", Icon: Flame },
  { id: "gita", hi: "श्रीमद्भगवद्गीता", en: "Bhagavad Gita", descHi: "१८ अध्याय, ७०० श्लोक", descEn: "18 Chapters, 700 Verses", path: "/texts/bhagavad-gita", Icon: Sparkles },
  { id: "isha", hi: "ईशावास्योपनिषद्", en: "Isha Upanishad", descHi: "शुक्ल यजुर्वेद का ४०वाँ अध्याय", descEn: "40th Chapter of Shukla Yajurveda", path: "/library/upanishad", Icon: Compass },
  { id: "bhagavata", hi: "श्रीमद्भागवत महापुराण", en: "Srimad Bhagavatam", descHi: "१२ स्कन्ध, भक्ति व ज्ञान योग", descEn: "12 Skandhas of Bhakti & Jnana", path: "/library/purana/shrimad-bhagavata/skandha-11", Icon: Scroll },
  { id: "charaka", hi: "चरक संहिता", en: "Charaka Samhita", descHi: "आयुर्वेद का आधारभूत कायचिकित्सा ग्रंथ", descEn: "Foundational Ayurveda treatise", path: "/texts/charaka-samhita", Icon: Leaf },
  { id: "samskara", hi: "षोडश संस्कार", en: "Shodasha Samskara", descHi: "वैदिक जीवन के १६ संस्कार", descEn: "16 sacred life-cycle rites", path: "/library/samskaras", Icon: Sun },
  { id: "kalpa", hi: "शुक्ल कल्प सूत्र", en: "Shukla Kalpa Sutras", descHi: "श्रौत व गृह्य सूत्र परंपरा", descEn: "Shrauta & Grihya sutras", path: "/library/veda/yajurveda/shukla-kalpa-sutras", Icon: Library },
];

const TOPIC_ITEMS = [
  { id: "dharma", hi: "धर्म व नीति", en: "Dharma & Ethics", descHi: "सदाचार, कर्तव्य व धर्मशास्त्र", descEn: "Virtue, duty & dharmashastra", path: "/library/knowledge", Icon: Compass },
  { id: "dhyana", hi: "ध्यान व योग", en: "Meditation & Yoga", descHi: "प्राणायाम, समाधि व उपनिषद् योग", descEn: "Pranayama, dhyana & inner inquiry", path: "/library/upanishad", Icon: Sparkles },
  { id: "yajna", hi: "यज्ञ व अग्नि", en: "Yajna & Agni", descHi: "वैदिक यज्ञ विज्ञान व विधि", descEn: "Vedic fire ritual & symbolism", path: "/library/veda/yajurveda", Icon: Flame },
  { id: "jyotisha", hi: "वैदिक ज्योतिष", en: "Vedic Jyotisha", descHi: "नक्षत्र, कालगणना व पञ्चाङ्ग", descEn: "Nakshatras, timekeeping & astronomy", path: "/library/jyotisha", Icon: Sun },
  { id: "ayurveda", hi: "आयुर्वेद व स्वास्थ्य", en: "Ayurveda & Health", descHi: "त्रिदोष, दिनचर्या व चरक परंपरा", descEn: "Tridosha balance & classical medicine", path: "/texts/charaka-samhita", Icon: Leaf },
  { id: "mantra-vidya", hi: "मंत्र व स्तोत्र", en: "Mantra & Stotra", descHi: "नित्य पाठ, कवच व सूक्त", descEn: "Daily chants, kavach & stotras", path: "/library/mantra-stotra/all", Icon: BookOpen },
  { id: "purana", hi: "पुराण व इतिहास", en: "Purana & Itihasa", descHi: "रामायण, महाभारत व महापुराण", descEn: "Epics & classical narratives", path: "/library/purana-itihasa", Icon: Scroll },
  { id: "vastu", hi: "वास्तु शास्त्र", en: "Vastu Shastra", descHi: "दिशा, मण्डल व स्थापत्य ज्ञान", descEn: "Sacred architecture & directions", path: "/library/vastu", Icon: Library },
];

export default function BrowseLibrarySection() {
  const { isHindi, t } = useLanguage();
  const phone = usePhone();
  const [activeTab, setActiveTab] = useState("literature");

  const tabs = [
    { id: "literature", label: t("home.tabVedicLit"), items: VEDIC_LITERATURE_ITEMS, viewAllPath: "/library/knowledge" },
    { id: "granth", label: t("home.tabGranth"), items: GRANTH_ITEMS, viewAllPath: "/library/collections" },
    { id: "topics", label: t("home.tabTopics"), items: TOPIC_ITEMS, viewAllPath: "/library/knowledge" },
  ];

  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <section className="mt-8 sm:mt-10 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <OrnamentalSectionHeading title={t("home.browseLibraryHeading")} />

      {/* Accessible Tab Bar */}
      <div
        role="tablist"
        aria-label={t("home.browseLibraryHeading")}
        className="flex flex-wrap items-center justify-center gap-2 mb-5"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[44px] px-5 py-2 rounded-full text-[14px] font-semibold transition-colors cursor-pointer ${
                isActive
                  ? "bg-[var(--veda-red-800)] text-white border border-[var(--veda-red-800)] shadow-xs"
                  : "bg-[var(--veda-surface)] text-[var(--veda-ink-700)] border border-[var(--veda-gold-500)]/70 hover:bg-[var(--veda-cream-150)] hover:text-[var(--veda-red-800)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Max 8 items per tab (4 on phone + View All) */}
      <div role="tabpanel" className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {currentTab.items.slice(0, phone ? 4 : 8).map(({ id, hi, en, descHi, descEn, path, Icon }) => (
          <Link
            key={id}
            to={path}
            className="group rounded-[10px] border border-[var(--veda-cream-300)] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)] p-4 shadow-[0_2px_8px_rgba(120,60,10,0.08)] hover:shadow-[0_6px_14px_rgba(120,60,10,0.13)] hover:-translate-y-0.5 transition-[color,background-color,border-color,box-shadow] flex flex-col justify-between gap-2 min-h-[120px]"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-[var(--veda-cream-150)] border border-[var(--veda-cream-300)] flex items-center justify-center text-[var(--veda-red-800)] group-hover:bg-[var(--veda-red-800)] group-hover:text-white transition-colors mb-2.5">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-[16px] sm:text-[17px] font-bold text-[var(--veda-red-800)] leading-snug">
                {isHindi ? hi : en}
              </h3>
              <p className="text-[13px] text-[#5A4634] mt-1 leading-snug line-clamp-2">
                {isHindi ? descHi : descEn}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--veda-red-800)] mt-1">
              <span>{t("home.exploreBtn")}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-4 text-center">
        <Link
          to={currentTab.viewAllPath}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 text-[14px] font-bold text-[var(--veda-red-800)] hover:underline"
        >
          <span>{t("home.viewAllBtn")}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
