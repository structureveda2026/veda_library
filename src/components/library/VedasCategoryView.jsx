import { ReadingIntro } from "../common/ResponsiveReading.jsx";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Flower2, Play, Pause, Plus, Minus, Search } from "lucide-react";
import Breadcrumb from "./Breadcrumb.jsx";
import { playTempleChime } from "../../lib/playTempleChime.js";

import bannerVedasHeritage from "../../assets/images/library/banners/banner-vedas-heritage.jpg";
import cardRigveda from "../../assets/images/library/cards/card-rigveda.jpg";
import cardYajurveda from "../../assets/images/library/cards/card-yajurveda.jpg";
import cardSamaveda from "../../assets/images/library/cards/card-samaveda.jpg";
import cardAtharvaveda from "../../assets/images/library/cards/card-atharvaveda.jpg";
import cardYagyaFire from "../../assets/images/library/cards/card-yagya-fire.jpg";
import cardAranyaka from "../../assets/images/library/cards/card-aranyaka.jpg";
import cardUpanishad from "../../assets/images/library/cards/card-upanishad.jpg";
import cardPuja from "../../assets/images/library/cards/card-puja.jpg";

import devataAgni from "../../assets/images/library/rishis/devata-agni.jpg";
import devataSurya from "../../assets/images/library/rishis/devata-surya.jpg";
import devataIndra from "../../assets/images/library/rishis/devata-indra.jpg";
import devataVaruna from "../../assets/images/library/rishis/devata-varuna.jpg";
import deityVishnu from "../../assets/images/library/deities/deity-vishnu.jpg";
import deityShiva from "../../assets/images/library/deities/deity-shiva.jpg";
import rishiVishwamitra from "../../assets/images/library/rishis/rishi-vishwamitra.jpg";
import rishiVashishtha from "../../assets/images/library/rishis/rishi-vashishtha.jpg";

const VEDA_CARD_IMAGES = {
  rigveda: cardRigveda,
  yajurveda: cardYajurveda,
  samaveda: cardSamaveda,
  atharvaveda: cardAtharvaveda,
};

const VEDA_REAL_META = {
  rigveda: { meta: "10 Mandalas · 1,028 Suktas", desc: "Hymns of praise to the cosmic forces and the search for truth." },
  yajurveda: { meta: "40 Kandas · 1,975 Mantras", desc: "Mantras and methods for righteous action and sacred rituals." },
  samaveda: { meta: "1,875 Mantras · 2 Parts", desc: "Melodic chants that transform sound into spiritual experience." },
  atharvaveda: { meta: "20 Kandas · 730 Suktas", desc: "Hymns for well-being, protection and harmony in daily life." },
};

const STRUCTURE_STEPS = [
  { num: 1, title: "Veda", sub: "The eternal knowledge" },
  { num: 2, title: "Shakha", sub: "Branches of recitation" },
  { num: 3, title: "Samhita", sub: "Collection of mantras" },
  { num: 4, title: "Mandala / Kanda", sub: "Division of texts" },
  { num: 5, title: "Anuvaka", sub: "Smaller sections" },
  { num: 6, title: "Sukta", sub: "Hymns" },
  { num: 7, title: "Mantra", sub: "Sacred verses" },
  { num: 8, title: "Rishi · Devata · Chhanda", sub: "Seer, deity and meter" },
];

const TOPIC_TILES = [
  { name: "Agni", image: devataAgni, path: "/library/mantra" },
  { name: "Surya", image: devataSurya, path: "/library/mantra" },
  { name: "Indra", image: devataIndra, path: "/library/mantra" },
  { name: "Soma", image: devataVaruna, path: "/library/sukti" },
  { name: "Usha", image: rishiVashishtha, path: "/library/sukti" },
  { name: "Rudra", image: deityShiva, path: "/library/mantra" },
  { name: "Vishnu", image: deityVishnu, path: "/library/mantra" },
  { name: "Prayer", image: cardPuja, path: "/library/mantra-stotra/all" },
  { name: "Peace", image: cardUpanishad, path: "/library/sukti" },
  { name: "Yagya", image: cardYagyaFire, path: "/library/samskaras" },
  { name: "Nature", image: cardAranyaka, path: "/library/knowledge" },
  { name: "Wisdom", image: rishiVishwamitra, path: "/library/upanishad" },
];

export default function VedasCategoryView({
  catData,
  cards = [],
  isHindi = false,
  onSelectCard,
}) {
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [isPlayingGayatri, setIsPlayingGayatri] = useState(false);
  const [activeVedaIdx, setActiveVedaIdx] = useState(0);

  const speechSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  const toggleGayatriAudio = () => {
    if (!speechSupported) return;
    if (isPlayingGayatri) {
      window.speechSynthesis.cancel();
      setIsPlayingGayatri(false);
      return;
    }
    try {
      playTempleChime();
    } catch {
      // ignore audio context block
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      "ॐ भूर्भुवः स्वः । तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि । धियो यो नः प्रचोदयात् ॥"
    );
    utterance.lang = "hi-IN";
    utterance.rate = 0.82;
    utterance.onend = () => setIsPlayingGayatri(false);
    utterance.onerror = () => setIsPlayingGayatri(false);
    setIsPlayingGayatri(true);
    window.speechSynthesis.speak(utterance);
  };

  const branchTotal = cards.reduce(
    (sum, c) => sum + (Array.isArray(c.children) ? c.children.length : 0),
    0
  );

  const faqsList =
    (catData?.faqs && catData.faqs.length > 0
      ? catData.faqs
      : [
          {
            q: "What are the Vedas?",
            a: "The Vedas are the oldest spiritual and philosophical texts of humanity, composed in ancient India. They contain hymns, mantras, rituals and profound knowledge about life, nature and the universe.",
          },
          {
            q: "How many Vedas are there?",
            a: "There are four primary Vedas: Rigveda, Yajurveda, Samaveda, and Atharvaveda, each preserving a distinct stream of hymns, liturgy, sacred melodies, and applied wisdom.",
          },
          {
            q: "What is a Shakha?",
            a: "A Shakha is a traditional recensional school or branch through which a Veda is memorized, chanted, and transmitted across generations of Vedic scholars.",
          },
          {
            q: "What is the difference between Samhita, Brahmana, Aranyaka and Upanishad?",
            a: "Samhitas are the core mantra collections, Brahmanas explain ritual application, Aranyakas explore contemplative symbolism, and Upanishads reveal philosophical truth.",
          },
        ]
    ).slice(0, 4);

  const fourVedas = cards.slice(0, 4);
  const activeCard = fourVedas[activeVedaIdx] || fourVedas[0] || {
    id: "rigveda",
    slug: "rigveda",
    name: "ऋग्वेद",
    enName: "Rigveda",
    enDesc: "The oldest of the Vedas, a treasure of hymns, wisdom and spiritual insight.",
    children: [],
  };
  const activeSlug = String(activeCard.slug || activeCard.id || "rigveda").toLowerCase();
  const activeKey = Object.keys(VEDA_CARD_IMAGES).find((k) => activeSlug.includes(k)) || "rigveda";
  const activeImg = VEDA_CARD_IMAGES[activeKey];
  const activeMeta = VEDA_REAL_META[activeKey] || {};
  const activeChildren = Array.isArray(activeCard.children) && activeCard.children.length > 0
    ? activeCard.children
    : [
        { id: "m1", name: "मण्डल १", enName: "Mandala 1", desc: "191 Sukta · 2,006 Mantra" },
        { id: "m2", name: "मण्डल २", enName: "Mandala 2", desc: "43 Sukta · 429 Mantra" },
        { id: "m3", name: "मण्डल ३", enName: "Mandala 3", desc: "62 Sukta · 617 Mantra" },
      ];

  return (
    <div className="bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)] min-h-screen">
      {/* 1. HERO (matching Mockup 3 Top-Right: Four Vedas) */}
      <section className="reading-hero relative overflow-hidden bg-[#FBEFD5] border-b border-[#E3D3B3]">
        <div className="absolute inset-y-0 right-0 w-full md:w-[58%]" aria-hidden="true">
          <img
            src={bannerVedasHeritage}
            alt="Vedic palm-leaf manuscripts and glowing diya"
            className="w-full h-full object-cover object-center"
          />
          <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,#FBEFD5_0%,rgba(251,239,213,0.85)_18%,rgba(251,239,213,0)_42%)]" />
          <div className="md:hidden absolute inset-0 bg-gradient-to-b from-black/52 via-black/42 to-black/58" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-3 pb-5 md:pt-5 md:pb-20 min-h-[195px] md:min-h-0 flex flex-col justify-center">
          <Breadcrumb
            onDarkMobile
            items={[
              { label: isHindi ? "होम" : "Home", path: "/" },
              { label: isHindi ? "वेद पुस्तकालय" : "Veda Library", path: "/library" },
              { label: isHindi ? "चतुर्वेद" : "Four Vedas" },
            ]}
          />
          <div className="mt-2.5 md:mt-6 max-w-[580px]">
            <h1 className="font-serif text-[26px] sm:text-[42px] font-bold text-[var(--veda-cream-50)] md:text-[var(--veda-red-800)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] md:drop-shadow-none leading-[1.2] md:leading-[1.08] tracking-[-0.01em]">
              {isHindi ? "चतुर्वेदाः" : "Four Vedas"}
            </h1>
            <p className="mt-1 md:mt-2 font-serif text-[15.5px] sm:text-[22px] font-semibold text-[#FCE8B8] md:text-[#8E1B1B] drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)] md:drop-shadow-none">
              {isHindi ? "शाश्वत ज्ञान के मूल स्रोत" : "The Fountain of Eternal Knowledge"}
            </p>
            <p className="hidden md:block mt-2.5 font-shloka text-[18px] text-[#A0522D]" lang="sa">
              <span className="text-[#C8902E] mr-1.5">॥</span>चतुर्वेदाः<span className="text-[#C8902E] ml-1.5">॥</span>
            </p>
            <ReadingIntro className="mt-1.5 md:mt-2.5 text-[13.5px] md:text-[15px] text-white/95 md:text-[var(--veda-ink-700)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] md:drop-shadow-none leading-snug md:leading-relaxed max-w-lg">
              {isHindi
                ? catData?.description || "ऋग्वेद, यजुर्वेद, सामवेद और अथर्ववेद के शाश्वत ज्ञान में प्रवेश करें।"
                : catData?.enDescription ||
                  "Dive into the wisdom of Rigveda, Yajurveda, Samaveda and Atharvaveda."}
            </ReadingIntro>
          </div>
        </div>
      </section>

      {/* 2. FOUR VEDA TABS */}
      <div className="max-w-[1060px] mx-auto px-4 sm:px-6 mt-4 md:-mt-7 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {fourVedas.map((card, idx) => {
            const active = idx === activeVedaIdx;
            const label = isHindi ? card.name || card.enName : card.enName || card.name;
            return (
              <button
                key={card.id || idx}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveVedaIdx(idx)}
                className={`min-h-[48px] px-4 py-3 rounded-[10px] border font-serif text-[16px] sm:text-[18px] font-bold transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer ${
                  active
                    ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white shadow-[0_8px_20px_rgba(126,15,21,0.25)]"
                    : "bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)] shadow-[0_2px_8px_rgba(120,60,10,0.06)]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. 2-COLUMN EXPLORER (Left Sections Sidebar + Right Intro & Mandalas) */}
      <section id="four-vedas" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-hidden shadow-[0_2px_8px_rgba(120,60,10,0.06)]">
            <div className="bg-[var(--veda-cream-150)] border-b border-[#E3D3B3] px-4 py-3 font-serif text-[17px] font-bold text-[var(--veda-red-800)]">
              {isHindi ? `${activeCard.name} विभाग` : `${activeCard.enName || activeCard.name} Sections`}
            </div>
            <ul className="divide-y divide-[#F0DDB4]">
              {activeChildren.slice(0, 8).map((child, idx) => (
                <li key={child.id || idx}>
                  <button
                    type="button"
                    onClick={() => onSelectCard && onSelectCard(activeCard)}
                    className="w-full flex items-center justify-between gap-2 px-4 py-3 text-left text-[14px] font-semibold text-[var(--veda-ink-700)] hover:bg-[var(--veda-cream-150)] hover:text-[var(--veda-red-800)] transition-colors cursor-pointer"
                  >
                    <span className="truncate">{isHindi ? child.name || child.enName : child.enName || child.name}</span>
                    <ChevronRight className="w-4 h-4 text-[#B8893A] shrink-0" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Right Main Area */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-4 min-w-0">
            {/* Active Veda Intro Card */}
            <div className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-[0_2px_8px_rgba(120,60,10,0.06)]">
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-[26px] font-bold text-[var(--veda-red-800)]">
                  {isHindi ? activeCard.name : activeCard.enName || activeCard.name}
                </h2>
                <p className="mt-1.5 text-[14.5px] text-[var(--veda-ink-700)] leading-relaxed">
                  {isHindi
                    ? activeCard.desc || activeMeta.desc
                    : activeCard.enDesc || activeMeta.desc}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectCard && onSelectCard(activeCard)}
                    className="inline-flex items-center gap-2 min-h-[40px] px-5 rounded-[8px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
                  >
                    {isHindi ? `${activeCard.name} खोलें` : `Explore ${activeCard.enName || activeCard.name}`}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="text-[13px] font-medium text-[#8A5A00]">{activeMeta.meta}</span>
                </div>
              </div>
              <div className="w-full sm:w-44 aspect-[16/10] rounded-[10px] overflow-hidden border border-[var(--veda-gold-500)]/60 bg-[#F1E6CF] shrink-0">
                <img src={activeImg} alt="" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Divisions / Mandalas List */}
            <div className="space-y-3">
              {activeChildren.slice(0, 6).map((child, idx) => (
                <button
                  key={child.id || idx}
                  type="button"
                  onClick={() => onSelectCard && onSelectCard(activeCard)}
                  className="w-full group flex items-center gap-4 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 text-left hover:border-[var(--veda-gold-500)] hover:bg-[#FFFDF8] hover:shadow-[0_4px_14px_rgba(120,60,10,0.08)] transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer"
                >
                  <span className="w-11 h-11 rounded-full bg-[#FFE9B0] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] inline-flex items-center justify-center shrink-0">
                    <Flower2 className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-[18px] font-bold text-[var(--veda-red-800)] leading-snug group-hover:underline underline-offset-4">
                      {isHindi ? child.name || child.enName : child.enName || child.name}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[#6B5A4A] line-clamp-1">
                      {child.enDesc || child.desc || activeMeta.meta}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#B8893A] group-hover:text-[var(--veda-red-800)] shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compact Gayatri + Structure + FAQ preserved below */}

      {/* 4. Structure of the Vedas — Single Horizontal Timeline (Vertical on Mobile) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-serif text-[24px] sm:text-[30px] font-bold text-[var(--veda-ink-900)]">
            Structure of the Vedas
          </h2>
          <Link
            to="/library/knowledge"
            className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[var(--veda-red-800)] hover:underline whitespace-nowrap"
          >
            <span>Learn More</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative">
          {/* Connecting gold line on desktop */}
          <div className="hidden md:block absolute top-5 left-[6%] right-[6%] h-[1.5px] bg-[var(--veda-gold-500)]/60 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-8 gap-4 md:gap-2 relative z-10">
            {STRUCTURE_STEPS.map((step) => (
              <div
                key={step.num}
                className="flex md:flex-col items-start md:items-center gap-3 md:gap-0 text-left md:text-center"
              >
                <span className="w-10 h-10 rounded-full bg-[#B8893A] text-white font-bold text-sm flex items-center justify-center shrink-0 ring-4 ring-[var(--veda-cream-100)]">
                  {step.num}
                </span>
                <div className="md:mt-3">
                  <p className="font-serif text-[14px] font-bold text-[var(--veda-ink-900)] leading-snug">
                    {step.title}
                  </p>
                  <p className="text-[12px] text-[#6B5A4A] mt-0.5 leading-snug">
                    {step.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Explore by Topic — 2 Rows of 6 Tiles (Horizontal scroll on mobile) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-serif text-[24px] sm:text-[30px] font-bold text-[var(--veda-ink-900)]">
            Explore by Topic
          </h2>
          <Link
            to="/library/knowledge"
            className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[var(--veda-red-800)] hover:underline whitespace-nowrap"
          >
            <span>View All Topics</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex overflow-x-auto gap-3 pb-2 sm:grid sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 sm:overflow-visible sm:pb-0 scrollbar-none">
          {TOPIC_TILES.map((topic) => (
            <Link
              key={topic.name}
              to={topic.path}
              className="group shrink-0 min-w-[140px] sm:min-w-0 rounded-[12px] border border-[#E3D3B3] hover:border-[#B8893A] bg-[var(--veda-surface)] px-3 py-2.5 flex items-center gap-3 shadow-[0_1px_2px_rgba(60,30,10,0.06)] transition-colors"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border border-[var(--veda-gold-500)] shrink-0 bg-[#F1E6CF]">
                <img
                  src={topic.image}
                  alt={`Illustration for ${topic.name}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span className="font-serif text-[14px] font-semibold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] truncate">
                {topic.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Featured Suktas — Maroon VerseBlock + 2 Parchment Cards */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-10 sm:pb-14">
        <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
          <h2 className="font-serif text-[22px] sm:text-[28px] font-bold text-[var(--veda-ink-900)]">
            Featured Suktas
          </h2>
          <Link
            to="/library/sukti"
            className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[var(--veda-red-800)] hover:underline whitespace-nowrap"
          >
            <span>View All Suktas</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left Maroon VerseBlock Card */}
          <div className="lg:col-span-6 rounded-[12px] border border-[var(--veda-gold-500)]/50 bg-gradient-to-br from-[#6A0E14] to-[#570104] text-[#FFF9EF] p-4 sm:p-5 shadow-[0_1px_2px_rgba(60,30,10,0.06)] flex flex-col justify-between gap-3.5 text-center sm:text-left">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-widest text-[#FCE8B8] block">
                FEATURED MANTRA
              </span>
              <h3 className="font-serif text-[20px] sm:text-[22px] font-bold text-white mt-0.5">
                Gayatri Mantra
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-3 items-start">
                <p className="font-serif text-[18px] sm:text-[19px] font-semibold text-[#F6D365] leading-[1.6] sm:leading-[1.65]">
                  ॐ भूर्भुवः स्वः ।
                  <br />
                  तत्सवितुर्वरेण्यं
                  <br />
                  भर्गो देवस्य धीमहि ।
                  <br />
                  धियो यो नः प्रचोदयात् ॥
                </p>
                <p className="text-[13px] sm:text-[13.5px] text-white/95 italic leading-relaxed sm:pt-0.5">
                  Oṁ bhūr bhuvaḥ svaḥ
                  <br />
                  tat savitur vareṇyaṁ
                  <br />
                  bhargo devasya dhīmahi
                  <br />
                  dhiyo yo naḥ pracodayāt ॥
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-[var(--veda-gold-500)]/30">
              <button
                type="button"
                onClick={toggleGayatriAudio}
                disabled={!speechSupported}
                title={!speechSupported
                  ? (isHindi ? "इस ब्राउज़र में ऑडियो उपलब्ध नहीं है" : "Audio is unavailable in this browser")
                  : isPlayingGayatri
                    ? (isHindi ? "ऑडियो रोकें" : "Pause audio")
                    : (isHindi ? "ऑडियो सुनें" : "Play audio")}
                className={`inline-flex items-center gap-2.5 text-[13px] font-semibold transition-opacity ${
                  speechSupported
                    ? "text-white hover:text-[#F6D365] cursor-pointer"
                    : "text-white/70 cursor-not-allowed"
                }`}
              >
                <span className="w-8 h-8 rounded-full bg-[#FCE8B8] text-[#6A0E14] flex items-center justify-center shrink-0">
                  {isPlayingGayatri ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </span>
                <span>{isPlayingGayatri ? "Pause Audio" : "Play Audio"}</span>
              </button>

              <span className="text-[13px] text-[#FCE8B8] font-medium">
                Rigveda 3.62.10
              </span>
            </div>
          </div>

          {/* Right 2 Parchment Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            <Link
              to="/library/sukti"
              className="group rounded-[12px] border border-[#E3D3B3] hover:border-[#B8893A] bg-[var(--veda-surface)] shadow-[0_1px_2px_rgba(60,30,10,0.06)] overflow-hidden flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="aspect-[16/9] lg:aspect-auto lg:h-[126px] overflow-hidden bg-[#F1E6CF]">
                  <img
                    src={deityVishnu}
                    alt="Purusha Sukta illustration"
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="font-serif text-[17px] sm:text-[18px] font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] leading-snug">
                    Purusha Sukta
                  </h3>
                  <p className="font-serif text-[14.5px] font-bold text-[var(--veda-red-800)]">
                    पुरुष सूक्त
                  </p>
                  <p className="text-[13px] text-[var(--veda-ink-500)] mt-1 line-clamp-2 leading-snug">
                    The cosmic being from whom all creation emanates.
                  </p>
                </div>
              </div>
              <div className="px-3.5 pb-3.5 pt-1 flex items-center justify-between gap-2 border-t border-[var(--veda-cream-300)]/60 sm:border-t-0 sm:pt-0 sm:block">
                <p className="text-[12px] font-medium text-[var(--veda-ink-500)]">Rigveda 10.90</p>
                <span className="sm:mt-1 inline-flex items-center gap-1 text-[13px] font-bold text-[var(--veda-red-800)] group-hover:underline">
                  <span>Read & Listen</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </span>
              </div>
            </Link>

            <Link
              to="/library/veda/rigveda"
              className="group rounded-[12px] border border-[#E3D3B3] hover:border-[#B8893A] bg-[var(--veda-surface)] shadow-[0_1px_2px_rgba(60,30,10,0.06)] overflow-hidden flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="aspect-[16/9] lg:aspect-auto lg:h-[126px] overflow-hidden bg-[#F1E6CF]">
                  <img
                    src={cardYagyaFire}
                    alt="Agni Sukta sacred fire illustration"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="font-serif text-[17px] sm:text-[18px] font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] leading-snug">
                    Agni Sukta
                  </h3>
                  <p className="font-serif text-[14.5px] font-bold text-[var(--veda-red-800)]">
                    अग्नि सूक्त
                  </p>
                  <p className="text-[13px] text-[var(--veda-ink-500)] mt-1 line-clamp-2 leading-snug">
                    Hymns to Agni, the divine fire, messenger between worlds.
                  </p>
                </div>
              </div>
              <div className="px-3.5 pb-3.5 pt-1 flex items-center justify-between gap-2 border-t border-[var(--veda-cream-300)]/60 sm:border-t-0 sm:pt-0 sm:block">
                <p className="text-[12px] font-medium text-[var(--veda-ink-500)]">Rigveda 1.1</p>
                <span className="sm:mt-1 inline-flex items-center gap-1 text-[13px] font-bold text-[var(--veda-red-800)] group-hover:underline">
                  <span>Read & Listen</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions (4 rows, first open, +/- icon, no Q badges) */}
      <section id="vedas-faq" className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16 scroll-mt-20">
        <h2 className="font-serif text-[24px] sm:text-[30px] font-bold text-[var(--veda-ink-900)] mb-5">
          Frequently Asked Questions
        </h2>

        <div className="rounded-[12px] border border-[#E3D3B3] bg-[var(--veda-surface)] divide-y divide-[#E3D3B3] shadow-[0_1px_2px_rgba(60,30,10,0.06)]">
          {faqsList.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            const question = isHindi ? faq.qHi || faq.q : faq.enQ || faq.q;
            const answer = isHindi ? faq.aHi || faq.a : faq.enA || faq.a;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[var(--veda-cream-150)]/60 transition-colors cursor-pointer"
                >
                  <span className="font-serif text-[15px] sm:text-[16px] font-bold text-[var(--veda-ink-900)]">
                    {question}
                  </span>
                  {isOpen ? (
                    <Minus className="w-4 h-4 text-[var(--veda-red-800)] shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-[var(--veda-red-800)] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-[14px] text-[var(--veda-ink-700)] leading-relaxed line-clamp-3">
                    {answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
