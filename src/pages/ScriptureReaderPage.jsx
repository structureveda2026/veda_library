import React, { useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import SEO from "../components/common/SEO.jsx";
import {
  Home,
  BookOpen,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Flame,
  CheckCircle2,
  Layers,
  Crown,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";
import ScriptureReaderView from "../components/common/ScriptureReaderView.jsx";
import {
  getScriptureReaderData,
  ALL_SCRIPTURE_READER_LIBRARY,
} from "../data/scriptures/index.js";
import UpanishadReaderPage from "./UpanishadReaderPage.jsx";
import { UPANISHADS_SCRIPTURE_DATA } from "../data/scriptures/upanishadsScriptureData.js";
import { ITIHASA_SCRIPTURE_DATA } from "../data/scriptures/itihasaScriptureData.js";
import { PURANAS_SCRIPTURE_DATA } from "../data/scriptures/puranasScriptureData.js";
import { DARSHANA_SCRIPTURE_DATA } from "../data/scriptures/darshanaScriptureData.js";
import { VEDAS_SCRIPTURE_DATA } from "../data/scriptures/vedasScriptureData.js";
import bannerVedaHero from "../assets/images/library/banners/banner-veda-hero-clean.jpg";

const DEVANAGARI_DIGITS = "०१२३४५६७८९";
const UNIT_EN = {
  "अध्याय": "chapters", "श्लोक": "verses", "सूत्र": "sutras", "पाद": "padas", "खण्ड": "khandas",
  "भाग": "parts", "स्कन्ध": "skandhas", "अंश": "amshas", "पर्व": "parvas", "संहिताएँ": "samhitas",
  "मन्त्र": "mantras", "मंत्र": "mantras", "सूक्त": "suktas", "मण्डल": "mandalas", "काण्ड": "kandas",
  "ऋचाएँ": "verses", "आह्निक": "ahnikas", "वल्लियाँ": "vallis", "अनुवाक": "anuvakas", "प्रश्न": "prashnas",
  "मुण्डक": "mundakas", "प्रपाठक": "prapathakas", "ब्राह्मण": "brahmanas", "उपचार": "upacharas",
};
const toLatinDigits = (str = "") => String(str).replace(/[०-९]/g, (d) => DEVANAGARI_DIGITS.indexOf(d));
const hasDevanagari = (str = "") => /[\u0900-\u097F]/.test(str);
function englishTotal(total = "") {
  const parts = String(total)
    .split("•")
    .map((seg) => {
      const m = seg.trim().match(/^([०-९0-9,~]+)\s+(\S+)/);
      if (!m || !UNIT_EN[m[2]]) return null;
      return `${toLatinDigits(m[1])} ${UNIT_EN[m[2]]}`;
    })
    .filter(Boolean);
  return parts.join(" · ");
}

export default function ScriptureReaderPage({ onOpenSearch }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isHindi } = useLanguage();

  const scriptureData = useMemo(() => {
    if (!slug) return ALL_SCRIPTURE_READER_LIBRARY["bhagavad-gita"] || null;
    return getScriptureReaderData(slug);
  }, [slug]);

  const upanishadSlug = Object.keys(UPANISHADS_SCRIPTURE_DATA).find(
    (key) => UPANISHADS_SCRIPTURE_DATA[key] === scriptureData,
  );
  if (upanishadSlug) {
    return <UpanishadReaderPage key={upanishadSlug} slug={upanishadSlug} scripture={scriptureData} />;
  }

  if (!scriptureData) {
    return (
      <div className="min-h-[75vh] bg-[var(--veda-cream-100)] flex items-center justify-center p-6 text-center">
        <div className="max-w-lg bg-[var(--veda-surface)] rounded-2xl border border-[#E3D3B3] p-8 shadow-xs space-y-4">
          <BookOpen className="w-12 h-12 text-[var(--veda-gold-500)] mx-auto opacity-70" />
          <h1 className="font-serif text-2xl font-bold text-[var(--veda-red-800)]">
            {isHindi ? "यह पाठ उपलब्ध नहीं है" : "This text is unavailable"}
          </h1>
          <p className="text-xs sm:text-sm text-[#6B5A4A] font-devanagari">
            {isHindi
              ? "नीचे दी गई सूची से कोई दूसरा ग्रंथ चुनें।"
              : "Choose another text from the list below."}
          </p>

          <div className="flex flex-wrap gap-2 justify-center pt-2">
            {[
              { id: "bhagavad-gita", title: "श्रीमद्भगवद्गीता" },
              { id: "isha-upanishad", title: "ईशावास्योपनिषद्" },
              { id: "rigveda", title: "ऋग्वेद संहिता" },
              { id: "mandukya-upanishad", title: "माण्डूक्योपनिषद्" },
              { id: "yoga-sutra", title: "पातञ्जल योगसूत्र" },
              { id: "shrimad-bhagavata", title: "श्रीमद्भागवतम्" },
            ].map((item) => (
              <Link
                key={item.id}
                to={`/read/${item.id}`}
                className="px-3 py-1.5 rounded-xl bg-[var(--veda-surface)] hover:bg-[var(--veda-cream-150)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] text-xs font-bold text-[var(--veda-ink-900)] transition-[color,background-color,border-color,box-shadow,transform] shadow-2xs"
              >
                {item.title}
              </Link>
            ))}
          </div>

          <div className="pt-3">
            <Link
              to="/library"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white font-bold text-xs shadow-xs transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isHindi ? "पुस्तकालय मुख्य पृष्ठ" : "Back to Library Home"}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const rawLabel = scriptureData.title || scriptureData.label || "";
  const labelMatch = rawLabel.match(/^(.*?)\s*\((.*)\)\s*$/);
  const hiTitle = (labelMatch ? labelMatch[1] : rawLabel).trim() || rawLabel;
  const hiSubtitle = labelMatch ? labelMatch[2].trim() : "";
  const slugKey = (slug || "bhagavad-gita").split("/").pop();
  const enTitle =
    scriptureData.enTitle ||
    slugKey
      .split("-")
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  const sectionInfo = (() => {
    if (ITIHASA_SCRIPTURE_DATA[slugKey]) return { en: "Itihasa", hi: "इतिहास", to: "/puranas" };
    if (PURANAS_SCRIPTURE_DATA[slugKey]) return { en: "Puranas", hi: "पुराण", to: "/puranas" };
    if (DARSHANA_SCRIPTURE_DATA[slugKey]) return { en: "Darshanas", hi: "दर्शन", to: "/darshanas" };
    if (VEDAS_SCRIPTURE_DATA[slugKey]) return { en: "Vedas", hi: "वेद", to: "/library/veda" };
    return { en: "Knowledge", hi: "ज्ञान", to: "/library/knowledge" };
  })();

  const displayTitle = isHindi ? hiTitle : enTitle;
  const chapterCount = scriptureData.chapters?.length || 0;
  const verseCount = (scriptureData.chapters || []).reduce((n, c) => n + (c.items?.length || 0), 0);

  const seoTitle = `${enTitle} (${hiTitle}) — Sanskrit text with meaning | Veda Library`;
  const seoDescription = `Read ${enTitle} (${hiTitle}) in Devanagari Sanskrit with Hindi, English and Hinglish meaning on Veda Library.${englishTotal(scriptureData.sourceTotal) ? " Full text: " + englishTotal(scriptureData.sourceTotal) + "." : ""}`;

  const facts = [
    { en: "Language", hi: "भाषा", value: isHindi ? "संस्कृत (देवनागरी)" : "Sanskrit (Devanagari)" },
    ...(scriptureData.sourceTotal && (isHindi || englishTotal(scriptureData.sourceTotal))
      ? [{ en: "Full text", hi: "पूर्ण ग्रंथ", value: isHindi ? scriptureData.sourceTotal : englishTotal(scriptureData.sourceTotal) }]
      : []),
    {
      en: "On this site",
      hi: "यहाँ उपलब्ध",
      value: isHindi ? `${chapterCount} अध्याय · ${verseCount} श्लोक` : `${chapterCount} chapters · ${verseCount} verses`,
    },
    ...(scriptureData.editionNote && (isHindi || !hasDevanagari(scriptureData.editionNote))
      ? [{ en: "Edition", hi: "संस्करण", value: scriptureData.editionNote }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-[var(--veda-cream-100)] pb-24 text-[var(--veda-ink-900)]">
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonical={`/read/${slug}`}
        keywords={[hiTitle, enTitle, "Veda Library", "Sanskrit text"].filter(Boolean)}
      />

      {/* 1. Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="bg-[var(--veda-surface)] border-b border-[#E3D3B3] py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-[13px] font-medium text-[#6B5A4A] flex-wrap">
          <Link to="/" className="hover:text-[var(--veda-red-800)] transition-colors flex items-center gap-1 min-h-[32px]">
            <Home className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
            <span>{isHindi ? "होम" : "Home"}</span>
          </Link>
          <span className="text-[var(--veda-gold-500)]">›</span>
          <Link to={sectionInfo.to} className="hover:text-[var(--veda-red-800)] transition-colors min-h-[32px] inline-flex items-center">
            {isHindi ? sectionInfo.hi : sectionInfo.en}
          </Link>
          <span className="text-[var(--veda-gold-500)]">›</span>
          <span className="text-[var(--veda-red-800)] font-semibold">{displayTitle}</span>
        </div>
      </nav>

      {/* 2. Hero */}
      <section className="reading-hero relative overflow-hidden text-white py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 z-0">
          <img src={bannerVedaHero} alt="" aria-hidden="true" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4A080C]/95 via-[#3A1A10]/75 to-[var(--veda-ink-900)]/55" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] bg-[var(--veda-gold-500)] text-[#4A080C] px-3.5 py-1 rounded-full">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{isHindi ? sectionInfo.hi : sectionInfo.en}</span>
          </span>

          <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
            {displayTitle}
          </h1>
          <p className="mt-2 font-devanagari text-lg sm:text-xl text-[#F3D58A]">
            {isHindi ? enTitle : hiTitle}
          </p>
          {hiSubtitle && (
            <p className="mt-1 font-devanagari text-sm text-white/80">{hiSubtitle}</p>
          )}
          <p className="mt-4 text-sm sm:text-base text-white/85 max-w-2xl mx-auto leading-relaxed">
            {isHindi
              ? "देवनागरी मूल पाठ, साथ में हिन्दी, English और Hinglish अर्थ। नीचे अध्याय चुनें और पढ़ना शुरू करें।"
              : "The Sanskrit text in Devanagari with Hindi, English and Hinglish meaning. Pick a chapter below to start reading."}
          </p>
        </div>
      </section>

      {/* 3. Key facts */}
      <div className="bg-[var(--veda-cream-100)] border-b border-[#E3D3B3] py-4 px-4 sm:px-6 lg:px-8">
        <dl className={`max-w-7xl mx-auto grid grid-cols-2 ${facts.length > 3 ? "lg:grid-cols-4" : facts.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"} gap-3`}>
          {facts.map((f) => (
            <div key={f.en} className="p-3.5 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3]">
              <dt className="text-[12px] font-semibold uppercase tracking-wider text-[#8A5A00]">
                {isHindi ? f.hi : f.en}
              </dt>
              <dd className="mt-1 font-semibold text-[var(--veda-ink-900)] text-sm leading-snug font-devanagari">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* 4. Main Scripture Reader Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <ScriptureReaderView scripture={scriptureData} />
      </div>
    </div>
  );
}
