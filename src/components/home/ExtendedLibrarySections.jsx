import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Play,
  Pause,
  BookOpen,
  Scroll,
  FileText,
  ShieldCheck,
  Compass,
  Sparkles,
} from "lucide-react";
import { OrnamentalSectionHeading } from "../common/VedaOrnaments.jsx";
import {
  FEATURED_COLLECTIONS,
  FEATURED_MANTRAS,
  GRANTHA_ARCHIVE,
  TOPIC_CHIPS,
  RESEARCH_MODULES,
  PRINCIPLES,
} from "../../data/libraryHomeData.js";
import KnowledgeConnectionSection from "./KnowledgeConnectionSection.jsx";

import bannerSanctum from "../../assets/images/library/banners/banner-sanctum.png";
import bannerSacredDetails from "../../assets/images/library/banners/banner-sacred-details.png";
import bannerFireRitual from "../../assets/images/library/banners/banner-fire-ritual.png";
import bannerKashiGhat from "../../assets/images/library/banners/banner-kashi-ghat.png";

const COLLECTION_IMAGES = {
  "banner-sanctum.png": bannerSanctum,
  "banner-sacred-details.png": bannerSacredDetails,
  "banner-fire-ritual.png": bannerFireRitual,
  "banner-kashi-ghat.png": bannerKashiGhat,
};

const COLLECTION_ROUTES = {
  "vedic-collection": "/library/collections/vedic-collection",
  "mantra-collection": "/library/mantra-stotra/all",
  "puja-collection": "/library/puja",
  "samskara-collection": "/library/samskaras",
};

/**
 * C1: प्रमुख संग्रह (Merged प्रमुख ज्ञान सामग्री + प्रमुख संग्रह)
 */
function FeaturedCollectionsMerged() {
  return (
    <section className="mt-12 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <OrnamentalSectionHeading title="प्रमुख संग्रह" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FEATURED_COLLECTIONS.slice(0, 4).map((col) => (
          <Link
            key={col.id}
            to={COLLECTION_ROUTES[col.id] || "/library/collections"}
            className="group rounded-[10px] border border-[#F1DDBB] bg-[#FFF9EF] overflow-hidden shadow-[0_2px_8px_rgba(120,60,10,0.08)] hover:shadow-[0_6px_16px_rgba(120,60,10,0.14)] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="h-32 overflow-hidden bg-[#3A2A1E]">
                <img
                  src={COLLECTION_IMAGES[col.imageKey] || bannerSanctum}
                  alt={col.hindiTitle}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3.5">
                <h3 className="font-serif text-[17px] font-bold text-[#7E0F15] leading-snug">
                  {col.hindiTitle}
                </h3>
                <p className="text-[12.5px] text-[#6B5A48] mt-1 line-clamp-1">
                  {col.description}
                </p>
              </div>
            </div>
            <div className="px-3.5 pb-3.5">
              <span className="inline-flex items-center gap-1 px-4 py-1 rounded-full bg-[#7E0F15] group-hover:bg-[#5A0A0F] text-white text-xs font-semibold transition-colors">
                <span>देखें →</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/**
 * C2: मंत्र, सूक्त एवं स्तोत्र (4-6 compact cards in Featured Mantra style)
 */
function MantraStotraCompactSection() {
  const [playingIdx, setPlayingIdx] = useState(null);

  const togglePlay = (idx, text) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (playingIdx === idx) {
      window.speechSynthesis.cancel();
      setPlayingIdx(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "hi-IN";
    utterance.rate = 0.85;
    utterance.onend = () => setPlayingIdx(null);
    utterance.onerror = () => setPlayingIdx(null);
    setPlayingIdx(idx);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section className="mt-12 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <OrnamentalSectionHeading title="मंत्र, सूक्त एवं स्तोत्र" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {FEATURED_MANTRAS.slice(0, 6).map((m, idx) => {
          const isPlaying = playingIdx === idx;
          return (
            <div
              key={m.title}
              className="rounded-[10px] border border-[#F1DDBB] bg-[#FFF9EF] p-4 shadow-[0_2px_8px_rgba(120,60,10,0.08)] flex flex-col justify-between gap-2.5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <Link
                    to="/library/mantra-stotra/all"
                    className="font-serif text-[15px] font-bold text-[#7E0F15] hover:underline"
                  >
                    {m.title}
                  </Link>
                  <button
                    type="button"
                    onClick={() => togglePlay(idx, m.sanskrit)}
                    aria-label={isPlaying ? "Pause mantra" : "Play mantra"}
                    className="w-7 h-7 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                  </button>
                </div>

                <p className="font-serif text-[14.5px] font-semibold text-[#7E0F15] mt-1.5 line-clamp-2 leading-relaxed">
                  {m.sanskrit}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11.5px] text-[#6B5A48] pt-1.5 border-t border-[#F1DDBB]">
                <span className="truncate">
                  {m.source} · {m.rishi} · {m.devata}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center mt-4">
        <Link
          to="/library/mantra-stotra/all"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7E0F15] hover:underline"
        >
          <span>सभी देखें →</span>
        </Link>
      </div>
    </section>
  );
}

/**
 * C3: ग्रंथ एवं विषय अन्वेषण (Merged Grantha + Topics with two pill tabs: ग्रंथ | विषय)
 */
function GranthaTopicMergedSection() {
  const [activeTab, setActiveTab] = useState("grantha");

  return (
    <section className="mt-12 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <OrnamentalSectionHeading title="ग्रंथ एवं विषय अन्वेषण" />

      <div className="flex items-center justify-center gap-2 mb-4">
        <button
          type="button"
          onClick={() => setActiveTab("grantha")}
          className={`px-5 py-1.5 rounded-full text-xs sm:text-[13px] font-bold transition-colors cursor-pointer ${
            activeTab === "grantha"
              ? "bg-[#7E0F15] text-white"
              : "bg-[#FFF9EF] text-[#3A2A1E] border border-[#F1DDBB] hover:border-[#D9A441]"
          }`}
        >
          ग्रंथ
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("topics")}
          className={`px-5 py-1.5 rounded-full text-xs sm:text-[13px] font-bold transition-colors cursor-pointer ${
            activeTab === "topics"
              ? "bg-[#7E0F15] text-white"
              : "bg-[#FFF9EF] text-[#3A2A1E] border border-[#F1DDBB] hover:border-[#D9A441]"
          }`}
        >
          विषय
        </button>
      </div>

      {activeTab === "grantha" ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {GRANTHA_ARCHIVE.slice(0, 8).map((g) => (
            <Link
              key={g.name}
              to={g.route || "/library/collections"}
              className="group rounded-[10px] border border-[#F1DDBB] bg-gradient-to-b from-[#FFF6E0] to-[#F9E3C0] px-2.5 py-3 min-h-[100px] flex flex-col items-center justify-center text-center shadow-[0_2px_8px_rgba(120,60,10,0.08)] hover:-translate-y-0.5 transition-all"
            >
              <Scroll className="w-7 h-7 text-[#7E0F15] mb-1.5 stroke-[1.75]" />
              <span className="font-serif text-[13.5px] font-bold text-[#7E0F15] leading-snug line-clamp-1">
                {g.name}
              </span>
              <span className="text-[11.5px] font-medium text-[#3A2A1E] mt-0.5 line-clamp-1">
                {g.enName}
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {TOPIC_CHIPS.slice(0, 8).map((t) => (
            <Link
              key={t.name}
              to={t.route || "/library/knowledge"}
              className="group rounded-[10px] border border-[#F1DDBB] bg-gradient-to-b from-[#FFF6E0] to-[#F9E3C0] px-2.5 py-3 min-h-[100px] flex flex-col items-center justify-center text-center shadow-[0_2px_8px_rgba(120,60,10,0.08)] hover:-translate-y-0.5 transition-all"
            >
              <BookOpen className="w-7 h-7 text-[#7E0F15] mb-1.5 stroke-[1.75]" />
              <span className="font-serif text-[14px] font-bold text-[#7E0F15] leading-snug">
                {t.name}
              </span>
              <span className="text-[12px] font-medium text-[#3A2A1E] mt-0.5">
                {t.enName}
              </span>
            </Link>
          ))}
        </div>
      )}

      <div className="text-center mt-4">
        <Link
          to={activeTab === "grantha" ? "/library/collections" : "/library/knowledge"}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7E0F15] hover:underline"
        >
          <span>सभी देखें →</span>
        </Link>
      </div>
    </section>
  );
}

/**
 * C5: अनुसंधान एवं सिद्धांत (Merged Research & Principles — 4 compact cards)
 */
function ResearchPrinciplesMergedSection() {
  const cards = [
    {
      title: RESEARCH_MODULES[0].titleHi,
      desc: RESEARCH_MODULES[0].descHi,
      route: "/library/articles",
      Icon: FileText,
    },
    {
      title: RESEARCH_MODULES[1].titleHi,
      desc: RESEARCH_MODULES[1].descHi,
      route: "/library/collections",
      Icon: Scroll,
    },
    {
      title: PRINCIPLES[0].title,
      desc: PRINCIPLES[0].desc,
      route: "/source-attribution",
      Icon: ShieldCheck,
    },
    {
      title: PRINCIPLES[1].title,
      desc: PRINCIPLES[1].desc,
      route: "/editorial-policy",
      Icon: Compass,
    },
  ];

  return (
    <section className="mt-12 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <OrnamentalSectionHeading title="अनुसंधान एवं सिद्धांत" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(({ title, desc, route, Icon }) => (
          <Link
            key={title}
            to={route}
            className="rounded-[10px] border border-[#F1DDBB] bg-[#FFF9EF] p-4 shadow-[0_2px_8px_rgba(120,60,10,0.08)] hover:border-[#D9A441] transition-all flex flex-col gap-2"
          >
            <Icon className="w-6 h-6 text-[#7E0F15] stroke-[1.75]" />
            <h3 className="font-serif text-[16px] font-bold text-[#7E0F15] leading-snug">
              {title}
            </h3>
            <p className="text-[12.5px] text-[#6B5A48] line-clamp-2 leading-relaxed">
              {desc}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

/**
 * C6: अपनी रुचि से शुरुआत करें (Pill chips row, max 8 items)
 */
function InterestChipsSection() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(TOPIC_CHIPS[0]?.name || "धर्म");

  return (
    <section className="mt-12 px-4 sm:px-6 max-w-[1200px] mx-auto text-center">
      <OrnamentalSectionHeading title="अपनी रुचि से शुरुआत करें" />

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {TOPIC_CHIPS.slice(0, 8).map((chip) => {
          const isSelected = selected === chip.name;
          return (
            <button
              key={chip.name}
              type="button"
              onClick={() => {
                setSelected(chip.name);
                navigate(chip.route || "/library/knowledge");
              }}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#7E0F15] text-white border border-[#7E0F15]"
                  : "bg-[#FFF9EF] text-[#7E0F15] border border-[#D9A441] hover:bg-[#FFF6E0]"
              }`}
            >
              {chip.name} ({chip.enName})
            </button>
          );
        })}
      </div>

      <div className="mt-3.5">
        <Link
          to="/library/knowledge"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#7E0F15] hover:underline"
        >
          <span>सभी देखें →</span>
        </Link>
      </div>
    </section>
  );
}

/**
 * C7: पुस्तकालय का विस्तार एवं ज्ञान यात्रा (Closing band in Join Veda Library style)
 */
function ClosingKnowledgeBand() {
  return (
    <section className="mt-12 pb-10 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <div className="relative rounded-[10px] border border-[#D9A441]/70 bg-gradient-to-b from-[#FFF6E0] to-[#F9E3C0] px-6 py-7 shadow-[0_2px_8px_rgba(120,60,10,0.08)] overflow-hidden text-center">
        {/* Decorative Lotus Corner Accents */}
        <svg
          viewBox="0 0 100 70"
          className="pointer-events-none select-none absolute -left-3 -bottom-2 w-24 h-auto text-[#D9A441] opacity-25"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M50 10c-8 14-12 26-10 38 6-6 10-16 10-38zm-18 14c-10 8-16 20-16 32 10-4 18-14 16-32zm36 0c10 8 16 20 16 32-10-4-18-14-16-32zM8 46c10 4 22 10 30 18-14 0-26-8-30-18zm84 0c-10 4-22 10-30 18 14 0 26-8 30-18z" />
        </svg>
        <svg
          viewBox="0 0 100 70"
          className="pointer-events-none select-none absolute -right-3 -bottom-2 w-24 h-auto text-[#D9A441] opacity-25"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M50 10c-8 14-12 26-10 38 6-6 10-16 10-38zm-18 14c-10 8-16 20-16 32 10-4 18-14 16-32zm36 0c10 8 16 20 16 32-10-4-18-14-16-32zM8 46c10 4 22 10 30 18-14 0-26-8-30-18zm84 0c-10 4-22 10-30 18 14 0 26-8 30-18z" />
        </svg>

        <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
          <Sparkles className="w-7 h-7 text-[#7E0F15]" />
          <h2 className="font-serif text-[22px] font-bold text-[#7E0F15] mt-2 leading-snug">
            अपनी ज्ञान यात्रा का आरंभ करें
          </h2>
          <p className="text-[13.5px] text-[#3A2A1E] mt-1.5 leading-relaxed line-clamp-2">
            वैदिक संहिताओं, उपनिषदों, मंत्र-स्तोत्रों और प्राचीन भारतीय ज्ञान परंपरा के प्रामाणिक संग्रह का क्रमबद्ध स्वाध्याय करें।
          </p>
          <Link
            to="/library/knowledge"
            className="mt-4 inline-flex items-center gap-1.5 px-6 py-2 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[13px] font-semibold shadow-xs transition-colors"
          >
            <span>अन्वेषण प्रारंभ करें</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ExtendedLibrarySections() {
  return (
    <>
      <FeaturedCollectionsMerged />
      <MantraStotraCompactSection />
      <GranthaTopicMergedSection />
      <KnowledgeConnectionSection />
      <ResearchPrinciplesMergedSection />
      <InterestChipsSection />
      <ClosingKnowledgeBand />
    </>
  );
}
