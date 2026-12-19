import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Pause, Plus, Minus, Search } from "lucide-react";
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
  const [localFilter, setLocalFilter] = useState("");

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

  const displayCards = cards.filter((c) => {
    if (!localFilter.trim()) return true;
    const q = localFilter.toLowerCase();
    return (
      String(c.name || "").toLowerCase().includes(q) ||
      String(c.enName || "").toLowerCase().includes(q)
    );
  });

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

  return (
    <div className="bg-[#FEF7E7] text-[#2A1A12] min-h-screen">
      {/* 1 & 2. Breadcrumb + 2-Column Hero */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-5 pb-10 sm:pb-12">
        <div className="mb-5">
          <Breadcrumb
            items={[
              { label: "Home", path: "/" },
              { label: "Veda Library", path: "/library" },
              { label: "The Vedas" },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-3">
            <span className="block font-serif text-[28px] sm:text-[32px] font-bold text-[#7E0F15] leading-none">
              वेद
            </span>
            <h1 className="font-serif text-[34px] sm:text-[44px] font-bold text-[#2A1A12] leading-[1.1]">
              The Vedas
            </h1>
            <p className="text-[15px] text-[#3A2A1E] leading-relaxed line-clamp-2 max-w-lg">
              {isHindi
                ? catData?.description || "वैदिक ज्ञान परंपरा का मूल आधार — ऋग्वेद, यजुर्वेद, सामवेद एवं अथर्ववेद।"
                : catData?.enDescription ||
                  "The foundational Shruti corpus of Indian knowledge — hymns, ritual liturgy, sacred melodies, and philosophical inquiry."}
            </p>

            {/* Real Stats Row */}
            <p className="text-[13.5px] font-medium text-[#6B5A4A] pt-0.5">
              {cards.length || 4} Vedas · {branchTotal > 0 ? `${branchTotal} Branches · ` : ""}Samhita · Brahmana · Aranyaka · Upanishad
            </p>

            {/* Primary Maroon Button + Text Link */}
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <a
                href="#four-vedas"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[14px] font-semibold shadow-[0_1px_2px_rgba(60,30,10,0.06)] transition-colors"
              >
                <span>Explore the Four Vedas</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#vedas-faq"
                className="text-[14px] font-semibold text-[#7E0F15] underline underline-offset-4 hover:text-[#5A0A0F] transition-colors"
              >
                About the Vedas
              </a>
            </div>
          </div>

          {/* Right Column: Framed Manuscript-Style Illustration */}
          <div className="lg:col-span-6">
            <div className="rounded-[12px] border border-[#D9A441]/70 p-1.5 bg-[#FFF9EF] shadow-[0_2px_8px_rgba(60,30,10,0.08)]">
              <div className="aspect-[16/9] rounded-[8px] overflow-hidden">
                <img
                  src={bannerVedasHeritage}
                  alt="Vedic sages chanting and studying palm-leaf manuscripts beside the sacred fire"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Four Vedas */}
      <section id="four-vedas" className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-14 sm:pb-16 scroll-mt-20">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-serif text-[24px] sm:text-[30px] font-bold text-[#2A1A12]">
            The Four Vedas
          </h2>
          <Link
            to="/library/collections"
            className="text-[13.5px] font-semibold text-[#7E0F15] hover:underline whitespace-nowrap"
          >
            View All Texts →
          </Link>
        </div>

        {/* Show compact filter toolbar ONLY if more than 4 items exist */}
        {cards.length > 4 && (
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="relative max-w-xs w-full">
              <Search className="w-4 h-4 text-[#6B5A4A] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={localFilter}
                onChange={(e) => setLocalFilter(e.target.value)}
                placeholder="Filter texts..."
                className="w-full pl-9 pr-3 py-2 rounded-[8px] border border-[#E3D3B3] bg-[#FFF9EF] text-sm text-[#2A1A12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7E0F15]/60 focus:border-[#B8893A]"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {displayCards.slice(0, 4).map((card, idx) => {
            const slug = String(card.slug || card.id || "").toLowerCase();
            const fallbackKey = Object.keys(VEDA_CARD_IMAGES).find((k) => slug.includes(k)) || "rigveda";
            const imgSrc = VEDA_CARD_IMAGES[fallbackKey];
            const realInfo = VEDA_REAL_META[fallbackKey] || {};
            const branchCount = Array.isArray(card.children) ? card.children.length : 0;
            const metaLine = branchCount > 0 ? `${realInfo.meta} · ${branchCount} Branches` : realInfo.meta;

            return (
              <article
                key={card.id || idx}
                onClick={() => onSelectCard && onSelectCard(card)}
                className="group rounded-[12px] border border-[#E3D3B3] hover:border-[#B8893A] bg-[#FFF9EF] shadow-[0_1px_2px_rgba(60,30,10,0.06)] overflow-hidden flex flex-col justify-between transition-colors cursor-pointer"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#F1E6CF]">
                    <img
                      src={imgSrc}
                      alt={`${card.enName || card.name} manuscript illustration`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 pb-2">
                    <h3 className="font-serif text-[20px] font-bold text-[#2A1A12] group-hover:text-[#7E0F15] leading-snug transition-colors">
                      {card.enName || card.name}
                    </h3>
                    <p className="font-serif text-[16px] font-bold text-[#7E0F15] mt-0.5">
                      {card.name}
                    </p>
                    <p className="text-[13.5px] text-[#6B5A4A] mt-1.5 line-clamp-2 leading-snug">
                      {card.enDesc || card.desc || realInfo.desc}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2">
                  <p className="text-[12.5px] font-medium text-[#6B5A4A] border-t border-[#E3D3B3]/70 pt-2.5">
                    {metaLine}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[13.5px] font-bold text-[#7E0F15] group-hover:underline">
                    Read →
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Structure of the Vedas — Single Horizontal Timeline (Vertical on Mobile) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-serif text-[24px] sm:text-[30px] font-bold text-[#2A1A12]">
            Structure of the Vedas
          </h2>
          <Link
            to="/library/knowledge"
            className="text-[13.5px] font-semibold text-[#7E0F15] hover:underline whitespace-nowrap"
          >
            Learn More →
          </Link>
        </div>

        <div className="relative">
          {/* Connecting gold line on desktop */}
          <div className="hidden md:block absolute top-5 left-[6%] right-[6%] h-[1.5px] bg-[#D9A441]/60 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-8 gap-4 md:gap-2 relative z-10">
            {STRUCTURE_STEPS.map((step) => (
              <div
                key={step.num}
                className="flex md:flex-col items-start md:items-center gap-3 md:gap-0 text-left md:text-center"
              >
                <span className="w-10 h-10 rounded-full bg-[#B8893A] text-white font-bold text-sm flex items-center justify-center shrink-0 ring-4 ring-[#FEF7E7]">
                  {step.num}
                </span>
                <div className="md:mt-3">
                  <p className="font-serif text-[14px] font-bold text-[#2A1A12] leading-snug">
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
          <h2 className="font-serif text-[24px] sm:text-[30px] font-bold text-[#2A1A12]">
            Explore by Topic
          </h2>
          <Link
            to="/library/knowledge"
            className="text-[13.5px] font-semibold text-[#7E0F15] hover:underline whitespace-nowrap"
          >
            View All Topics →
          </Link>
        </div>

        <div className="flex overflow-x-auto gap-3 pb-2 sm:grid sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 sm:overflow-visible sm:pb-0 scrollbar-none">
          {TOPIC_TILES.map((topic) => (
            <Link
              key={topic.name}
              to={topic.path}
              className="group shrink-0 min-w-[140px] sm:min-w-0 rounded-[12px] border border-[#E3D3B3] hover:border-[#B8893A] bg-[#FFF9EF] px-3 py-2.5 flex items-center gap-3 shadow-[0_1px_2px_rgba(60,30,10,0.06)] transition-colors"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border border-[#D9A441] shrink-0 bg-[#F1E6CF]">
                <img
                  src={topic.image}
                  alt={`Illustration for ${topic.name}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span className="font-serif text-[14px] font-semibold text-[#2A1A12] group-hover:text-[#7E0F15] truncate">
                {topic.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Featured Suktas — Maroon VerseBlock + 2 Parchment Cards */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-serif text-[24px] sm:text-[30px] font-bold text-[#2A1A12]">
            Featured Suktas
          </h2>
          <Link
            to="/library/sukti"
            className="text-[13.5px] font-semibold text-[#7E0F15] hover:underline whitespace-nowrap"
          >
            View All Suktas →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left Maroon VerseBlock Card */}
          <div className="lg:col-span-6 rounded-[12px] border border-[#D9A441]/50 bg-gradient-to-br from-[#6A0E14] to-[#570104] text-[#FBE9D0] p-5 sm:p-6 shadow-[0_1px_2px_rgba(60,30,10,0.06)] flex flex-col justify-between gap-5">
            <div>
              <span className="text-[13px] font-bold uppercase tracking-widest text-[#8A5A00] block">
                FEATURED MANTRA
              </span>
              <h3 className="font-serif text-[22px] font-bold text-white mt-1">
                Gayatri Mantra
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 items-start">
                <p className="font-serif text-[19px] sm:text-[21px] font-semibold text-[#F6D365] leading-[1.75]">
                  ॐ भूर्भुवः स्वः ।
                  <br />
                  तत्सवितुर्वरेण्यं
                  <br />
                  भर्गो देवस्य धीमहि ।
                  <br />
                  धियो यो नः प्रचोदयात् ॥
                </p>
                <p className="text-[13.5px] text-[#FBE9D0]/90 italic leading-relaxed sm:pt-1">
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

            <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#D9A441]/30">
              <button
                type="button"
                onClick={toggleGayatriAudio}
                disabled={!speechSupported}
                title={!speechSupported ? "Audio coming soon" : isPlayingGayatri ? "Pause audio" : "Play audio"}
                className={`inline-flex items-center gap-2.5 text-[13px] font-semibold transition-opacity ${
                  speechSupported
                    ? "text-white hover:text-[#F6D365] cursor-pointer"
                    : "text-white/60 cursor-not-allowed"
                }`}
              >
                <span className="w-9 h-9 rounded-full bg-[#FBE9D0] text-[#6A0E14] flex items-center justify-center shrink-0">
                  {isPlayingGayatri ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </span>
                <span>{isPlayingGayatri ? "Pause Audio" : "Play Audio"}</span>
              </button>

              <span className="text-[13px] text-[#FBE9D0]/85 font-medium">
                Rigveda 3.62.10
              </span>
            </div>
          </div>

          {/* Right 2 Parchment Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to="/library/sukti"
              className="group rounded-[12px] border border-[#E3D3B3] hover:border-[#B8893A] bg-[#FFF9EF] shadow-[0_1px_2px_rgba(60,30,10,0.06)] overflow-hidden flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#F1E6CF]">
                  <img
                    src={deityVishnu}
                    alt="Purusha Sukta illustration"
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-[18px] font-bold text-[#2A1A12] group-hover:text-[#7E0F15]">
                    Purusha Sukta
                  </h3>
                  <p className="font-serif text-[15px] font-bold text-[#7E0F15]">
                    पुरुष सूक्त
                  </p>
                  <p className="text-[13px] text-[#6B5A4A] mt-1.5 line-clamp-2">
                    The cosmic being from whom all creation emanates.
                  </p>
                </div>
              </div>
              <div className="px-4 pb-4">
                <p className="text-[12px] text-[#6B5A4A]">Rigveda 10.90</p>
                <span className="mt-1 inline-block text-[13px] font-bold text-[#7E0F15] group-hover:underline">
                  Read & Listen →
                </span>
              </div>
            </Link>

            <Link
              to="/library/veda/rigveda"
              className="group rounded-[12px] border border-[#E3D3B3] hover:border-[#B8893A] bg-[#FFF9EF] shadow-[0_1px_2px_rgba(60,30,10,0.06)] overflow-hidden flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#F1E6CF]">
                  <img
                    src={cardYagyaFire}
                    alt="Agni Sukta sacred fire illustration"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-[18px] font-bold text-[#2A1A12] group-hover:text-[#7E0F15]">
                    Agni Sukta
                  </h3>
                  <p className="font-serif text-[15px] font-bold text-[#7E0F15]">
                    अग्नि सूक्त
                  </p>
                  <p className="text-[13px] text-[#6B5A4A] mt-1.5 line-clamp-2">
                    Hymns to Agni, the divine fire, messenger between worlds.
                  </p>
                </div>
              </div>
              <div className="px-4 pb-4">
                <p className="text-[12px] text-[#6B5A4A]">Rigveda 1.1</p>
                <span className="mt-1 inline-block text-[13px] font-bold text-[#7E0F15] group-hover:underline">
                  Read & Listen →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions (4 rows, first open, +/- icon, no Q badges) */}
      <section id="vedas-faq" className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16 scroll-mt-20">
        <h2 className="font-serif text-[24px] sm:text-[30px] font-bold text-[#2A1A12] mb-5">
          Frequently Asked Questions
        </h2>

        <div className="rounded-[12px] border border-[#E3D3B3] bg-[#FFF9EF] divide-y divide-[#E3D3B3] shadow-[0_1px_2px_rgba(60,30,10,0.06)]">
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
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FFF6E0]/60 transition-colors cursor-pointer"
                >
                  <span className="font-serif text-[15px] sm:text-[16px] font-bold text-[#2A1A12]">
                    {question}
                  </span>
                  {isOpen ? (
                    <Minus className="w-4 h-4 text-[#7E0F15] shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#7E0F15] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-[14px] text-[#3A2A1E] leading-relaxed line-clamp-3">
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
