import { ReadingIntro } from "../common/ResponsiveReading.jsx";
import { usePhone } from "../common/ResponsiveReading.jsx";
import React, { useState, useMemo } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Search,
  Play,
  Pause,
  ArrowRight,
  Compass,
  BookOpen,
  Scroll,
  Sparkles,
} from "lucide-react";
import {
  CategoryTimeline,
  CategoryFAQ,
  SectionHeading,
} from "./CategorySectionPrimitives.jsx";
import Breadcrumb from "./Breadcrumb.jsx";
import { scrollFocusedInputIntoView } from "../../utils/mobileScroll.js";
import {
  UPANISHAD_ETYMOLOGY,
  MAHAVAKYAS_DATA,
  MUKHYA_UPANISHADS_DATA,
  MUKTIKA_CANON_SUMMARY,
} from "../../data/upanishadData.js";
import { UPANISHAD_EXPANDED_CATEGORY_DATA } from "../../data/granthaCategoryData.js";
import { playTempleChime } from "../../lib/playTempleChime.js";

// Existing Vedic manuscript illustrations (mapped 1:1 per Upanishad, zero repetition on page 1)
import bannerUpanishadsHero from "../../assets/images/library/banners/banner-upanishads-hero.jpg";
import cardIshaUpanishad from "../../assets/images/library/cards/card-isha-upanishad.jpg";
import deitySaraswati from "../../assets/images/library/deities/deity-saraswati.jpg";
import cardGita from "../../assets/images/library/cards/card-gita.jpg";
import rishiBharadwaja from "../../assets/images/library/rishis/rishi-bharadwaja.jpg";
import cardAranyaka from "../../assets/images/library/cards/card-aranyaka.jpg";
import cardUpanishad from "../../assets/images/library/cards/card-upanishad.jpg";
import cardYagyaFire from "../../assets/images/library/cards/card-yagya-fire.jpg";
import deityBrahma from "../../assets/images/library/deities/deity-brahma.jpg";
import rishiGautama from "../../assets/images/library/rishis/rishi-gautama.jpg";
import rishiVashishtha from "../../assets/images/library/rishis/rishi-vashishtha.jpg";
import deityShiva from "../../assets/images/library/deities/deity-shiva.jpg";
import rishiVishwamitra from "../../assets/images/library/rishis/rishi-vishwamitra.jpg";
import cardMahabharata from "../../assets/images/library/cards/card-mahabharata.jpg";

const UPANISHAD_IMAGES = {
  "isha-upanishad": cardIshaUpanishad,
  "kena-upanishad": deitySaraswati,
  "katha-upanishad": cardGita,
  "prashna-upanishad": rishiBharadwaja,
  "mundaka-upanishad": cardAranyaka,
  "mandukya-upanishad": cardUpanishad,
  "taittiriya-upanishad": cardYagyaFire,
  "aitareya-upanishad": deityBrahma,
  "chandogya-upanishad": rishiGautama,
  "brihadaranyaka-upanishad": rishiVashishtha,
  "shvetashvatara-upanishad": deityShiva,
};

const UPANISHAD_EN_DESCRIPTIONS = {
  "isha-upanishad": "On the all-pervading Brahman and living with detachment and harmony.",
  "kena-upanishad": "Inquiring into the supreme force that moves the mind, speech, and senses.",
  "katha-upanishad": "Nachiketa and Yama's dialogue on life, death, and the eternal Self.",
  "prashna-upanishad": "Six foundational spiritual questions answered by Sage Pippalada.",
  "mundaka-upanishad": "Distinguishing higher wisdom (Para) from lower knowledge (Apara).",
  "mandukya-upanishad": "Analyzing Om and the four states of consciousness leading to Turiya.",
  "taittiriya-upanishad": "The five sheaths (Panchakosha) and the ascending bliss of Brahman.",
  "aitareya-upanishad": "Cosmic creation, entry of Atman, and the Mahavakya Prajnanam Brahma.",
  "chandogya-upanishad": "Uddalaka-Shvetaketu dialogue and the teaching of Tat Tvam Asi.",
  "brihadaranyaka-upanishad": "Yajnavalkya's dialogues with Maitreyi and Gargi on Neti-Neti.",
  "shvetashvatara-upanishad": "Synthesis of Vedanta, Yoga, and supreme devotion to Rudra-Shiva.",
};

function getParentVedaGroup(vedaStr = "") {
  const v = vedaStr.toLowerCase();
  if (v.includes("ऋग्वेद") || v.includes("rig")) return "rigveda";
  if (v.includes("यजुर्वेद") || v.includes("yajur")) return "yajurveda";
  if (v.includes("सामवेद") || v.includes("sama")) return "samaveda";
  if (v.includes("अथर्ववेद") || v.includes("atharva")) return "atharvaveda";
  return "other";
}

function getExactVedaTag(vedaStr = "", isHindi = false) {
  if (vedaStr.includes("शुक्ल यजुर्वेद")) return isHindi ? "शुक्ल यजुर्वेद" : "Shukla Yajurveda";
  if (vedaStr.includes("कृष्ण यजुर्वेद")) return isHindi ? "कृष्ण यजुर्वेद" : "Krishna Yajurveda";
  if (vedaStr.includes("यजुर्वेद")) return isHindi ? "यजुर्वेद" : "Yajurveda";
  if (vedaStr.includes("ऋग्वेद")) return isHindi ? "ऋग्वेद" : "Rigveda";
  if (vedaStr.includes("सामवेद")) return isHindi ? "सामवेद" : "Samaveda";
  if (vedaStr.includes("अथर्ववेद")) return isHindi ? "अथर्ववेद" : "Atharvaveda";
  return isHindi ? "वैदिक शाखा" : "Vedic Canon";
}



export default function UpanishadsCategoryView({ isHindi = false }) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [aboutOpen, setAboutOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [isPlayingMahavakya, setIsPlayingMahavakya] = useState(false);

  const selectedVeda = searchParams.get("veda") || "all";
  const searchQuery = searchParams.get("q") || "";
  const currentPage = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);

  const speechSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  const updateUrlParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (!v || v === "all" || (k === "page" && v === 1)) {
        next.delete(k);
      } else {
        next.set(k, String(v));
      }
    });
    setSearchParams(next, { replace: true });
  };

  // Build real Principal Upanishads list merged with UPANISHAD_EXPANDED_CATEGORY_DATA
  const upanishads = useMemo(() => {
    const subMap = new Map(
      (UPANISHAD_EXPANDED_CATEGORY_DATA.subCategories || []).map((s) => [s.slug, s])
    );
    return MUKHYA_UPANISHADS_DATA.map((u) => {
      const sub = subMap.get(u.slug) || {};
      return {
        id: u.id,
        slug: u.slug,
        name: sub.name || u.name,
        enName: u.enName,
        vedaRaw: u.veda,
        vedaGroup: getParentVedaGroup(u.veda),
        vedaTag: getExactVedaTag(u.veda, isHindi),
        hiDesc: sub.desc || u.centralTheme,
        enDesc: UPANISHAD_EN_DESCRIPTIONS[u.slug] || u.centralTheme,
        image: UPANISHAD_IMAGES[u.slug] || cardUpanishad,
      };
    });
  }, [isHindi]);

  // Filter chips built from real data counts
  const vedaFilters = useMemo(() => {
    const counts = {
      all: upanishads.length,
      rigveda: upanishads.filter((u) => u.vedaGroup === "rigveda").length,
      yajurveda: upanishads.filter((u) => u.vedaGroup === "yajurveda").length,
      samaveda: upanishads.filter((u) => u.vedaGroup === "samaveda").length,
      atharvaveda: upanishads.filter((u) => u.vedaGroup === "atharvaveda").length,
    };
    return [
      { id: "all", label: isHindi ? `सभी (${counts.all})` : `All (${counts.all})` },
      { id: "rigveda", label: isHindi ? "ऋग्वेद" : "Rigveda" },
      { id: "yajurveda", label: isHindi ? "यजुर्वेद" : "Yajurveda" },
      { id: "samaveda", label: isHindi ? "सामवेद" : "Samaveda" },
      { id: "atharvaveda", label: isHindi ? "अथर्ववेद" : "Atharvaveda" },
    ];
  }, [upanishads, isHindi]);

  const filteredUpanishads = useMemo(() => {
    return upanishads.filter((u) => {
      if (selectedVeda !== "all" && u.vedaGroup !== selectedVeda) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          u.enName.toLowerCase().includes(q) ||
          u.name.toLowerCase().includes(q) ||
          u.vedaTag.toLowerCase().includes(q) ||
          u.enDesc.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [upanishads, selectedVeda, searchQuery]);

  const itemsPerPage = usePhone() ? 6 : 8;
  const totalPages = Math.max(1, Math.ceil(filteredUpanishads.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedUpanishads = filteredUpanishads.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  // Mahavakyas from real MAHAVAKYAS_DATA
  const tatTvamAsi =
    MAHAVAKYAS_DATA.find((m) => m.id === "tat-tvam-asi") || MAHAVAKYAS_DATA[1];
  const otherMahavakyas = MAHAVAKYAS_DATA.filter((m) => m.id !== "tat-tvam-asi").slice(0, 3);

  const toggleMahavakyaAudio = () => {
    if (!speechSupported) return;
    if (isPlayingMahavakya) {
      window.speechSynthesis.cancel();
      setIsPlayingMahavakya(false);
      return;
    }
    try {
      playTempleChime();
    } catch {
      // ignore audio context block
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(tatTvamAsi.text);
    utterance.lang = "hi-IN";
    utterance.rate = 0.82;
    utterance.onend = () => setIsPlayingMahavakya(false);
    utterance.onerror = () => setIsPlayingMahavakya(false);
    setIsPlayingMahavakya(true);
    window.speechSynthesis.speak(utterance);
  };

  const timelineSteps = useMemo(() => {
    if (isHindi) {
      return [
        { num: 1, title: "वेद एवं शाखा", sub: "संबद्ध वैदिक परंपरा" },
        { num: 2, title: "उपनिषद", sub: "ग्रंथ एवं परंपरा" },
        { num: 3, title: "शांति मंत्र", sub: "मंगलाचरण पाठ" },
        { num: 4, title: "अध्याय / वल्ली", sub: "ग्रंथ का विभाजन" },
        { num: 5, title: "खंड / मंत्र", sub: "दार्शनिक ऋचाएँ" },
        { num: 6, title: "महावाक्य", sub: "ब्रह्म-आत्म साक्षात्कार" },
      ];
    }
    return [
      { num: 1, title: "Veda & Recension", sub: "Associated Veda & shakha" },
      { num: 2, title: "Upanishad", sub: "Name and tradition" },
      { num: 3, title: "Shanti Mantra", sub: "Invocation for peace" },
      { num: 4, title: "Chapter / Valli", sub: "Divisions of the text" },
      { num: 5, title: "Section / Mantra", sub: "Verses and teachings" },
      { num: 6, title: "Mahavakya", sub: "Central realization" },
    ];
  }, [isHindi]);

  const featuredArticles = [
    {
      id: "tat-tvam-asi",
      title: isHindi ? "तत्त्वमसि — अद्वैत का महाउपदेश" : "Tat Tvam Asi",
      subtitle: isHindi
        ? "छान्दोग्य उपनिषद् ६.८.७"
        : "The Great Teaching of Oneness",
      excerpt: isHindi
        ? "आरुणि ऋषि द्वारा श्वेतकेतु को दिया गया जीव और परब्रह्म की एकात्मता का अमर उद्घोष।"
        : "Exploring the meaning, context, and relevance of the Chandogya Mahavakya 'Tat Tvam Asi'.",
      image: rishiVishwamitra,
      to: "/library/upanishads/chandogya-upanishad",
    },
    {
      id: "chariot-metaphor",
      title: isHindi
        ? "कठोपनिषद् — रथ रूपक"
        : "Katha Upanishad — Chariot Metaphor",
      subtitle: isHindi
        ? "आत्म-संयम की यात्रा"
        : "The Journey of the Self",
      excerpt: isHindi
        ? "आत्मा रथी है, शरीर रथ, बुद्धि सारथि, मन लगाम और इंद्रियाँ घोड़े हैं — श्रेयस् पथ का बोध।"
        : "How the chariot allegory explains the harmony between body, mind, intellect, and the Self.",
      image: cardMahabharata,
      to: "/library/upanishads/katha-upanishad",
    },
  ];

  const relatedScriptures = [
    {
      title: isHindi ? "वेदांग" : "Vedanga",
      desc: isHindi ? "वेदों के छह सहायक अंग" : "The auxiliary sciences of the Vedas",
      icon: Scroll,
      to: "/library/vedanga",
    },
    {
      title: isHindi ? "षड्दर्शन" : "Shaddarshana",
      desc: isHindi ? "छह आस्तिक भारतीय दर्शन" : "Six systems of Indian philosophy",
      icon: Compass,
      to: "/library/darshana",
    },
    {
      title: isHindi ? "पुराण एवं इतिहास" : "Purana & Itihasa",
      desc: isHindi ? "वैदिक कथाएँ एवं महाकाव्य" : "Sacred histories and cosmic wisdom",
      icon: BookOpen,
      to: "/library/purana",
    },
    {
      title: isHindi ? "मंत्र व स्तोत्र" : "Mantra & Stotra",
      desc: isHindi ? "पावन वैदिक मंत्र एवं स्तुतियाँ" : "Sacred chants and devotional hymns",
      icon: Sparkles,
      to: "/library/mantra-stotra/all",
    },
  ];

  const faqsList = useMemo(() => {
    if (isHindi) {
      return [
        {
          q: "उपनिषद क्या हैं?",
          a: "उपनिषद वेदों के अंतिम भाग (वेदान्त) हैं, जो गुरु-शिष्य संवाद के माध्यम से आत्मा (आत्मन्), ब्रह्म और परम सत्य की विवेचना करते हैं।",
        },
        {
          q: "चार वेदों के चार महावाक्य कौन से हैं?",
          a: "प्रज्ञानं ब्रह्म (ऋग्वेद / ऐतरेय), अहं ब्रह्मास्मि (यजुर्वेद / बृहदारण्यक), तत्त्वमसि (सामवेद / छान्दोग्य), और अयमात्मा ब्रह्म (अथर्ववेद / माण्डूक्य)।",
        },
        {
          q: "दशोपनिषद कौन से हैं?",
          a: "ईश, केन, कठ, प्रश्न, मुण्डक, माण्डूक्य, तैत्तिरीय, ऐतरेय, छान्दोग्य और बृहदारण्यक (साथ ही श्वेताश्वतर एकादश मुख्य उपनिषद हैं)।",
        },
      ];
    }
    return [
      {
        q: "What are the Upanishads?",
        a: "The Upanishads are philosophical texts at the end of the Vedas (Vedanta), exploring the nature of reality, the Self (Atman), and ultimate truth (Brahman).",
      },
      {
        q: "What are the four Mahavakyas?",
        a: "They are Prajnanam Brahma (Rigveda), Aham Brahmasmi (Yajurveda), Tat Tvam Asi (Samaveda), and Ayam Atma Brahma (Atharvaveda).",
      },
      {
        q: "Which texts form the Dashopanishads (Principal Upanishads)?",
        a: "Isha, Kena, Katha, Prashna, Mundaka, Mandukya, Taittiriya, Aitareya, Chandogya, and Brihadaranyaka (often joined by Shvetashvatara as the 11th).",
      },
    ];
  }, [isHindi]);

  return (
    <div className="bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)] min-h-screen">
      {/* 1 & 2. Full-bleed Upanishads Banner matching reference mockup */}
      <section className="reading-hero relative overflow-hidden bg-[linear-gradient(90deg,#FAF0D9_0%,#F4E4C3_48%,#EAD3A8_100%)] border-b border-[#E3D3B3]">
        {/* Desktop/Tablet right-side artwork with seamless multi-stop alpha blend */}
        <div
          className="hidden md:block absolute inset-y-0 right-0 md:w-[58%] lg:w-[68%] pointer-events-none"
          style={{
            maskImage:
              "linear-gradient(to left, rgba(0,0,0,1) 44%, rgba(0,0,0,0.82) 58%, rgba(0,0,0,0.5) 72%, rgba(0,0,0,0.2) 86%, rgba(0,0,0,0) 100%)",
            WebkitMaskImage:
              "linear-gradient(to left, rgba(0,0,0,1) 44%, rgba(0,0,0,0.82) 58%, rgba(0,0,0,0.5) 72%, rgba(0,0,0,0.2) 86%, rgba(0,0,0,0) 100%)",
          }}
          aria-hidden="true"
        >
          <img
            src={bannerUpanishadsHero}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover object-right"
          />
        </div>
        {/* Mobile full-bleed artwork with light dark scrim matching Home hero */}
        <div className="md:hidden absolute inset-0 pointer-events-none" aria-hidden="true">
          <img
            src={bannerUpanishadsHero}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover object-[72%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/52 via-black/42 to-black/58" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-3 pb-4 md:pt-6 md:pb-10 min-h-[195px] md:min-h-[265px] flex flex-col justify-center">
          <Breadcrumb
            onDarkMobile
            items={[
              { label: isHindi ? "मुख्य पृष्ठ" : "Home", path: "/" },
              { label: isHindi ? "वेद पुस्तकालय" : "Library", path: "/library" },
              { label: isHindi ? "उपनिषद्" : "Upanishads" },
            ]}
          />

          <div className="mt-2 md:mt-4">
            <div className="max-w-full md:max-w-[400px] lg:max-w-[470px]">
              <h1 className="font-serif text-[26px] sm:text-[42px] font-bold text-[var(--veda-cream-50)] md:text-[#4B1F0A] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] md:drop-shadow-none leading-[1.2] tracking-[-0.01em]">
                {isHindi ? "उपनिषद्" : "Upanishads"}
              </h1>
              <ReadingIntro className="mt-1.5 md:mt-2.5 text-[13.5px] sm:text-[15.5px] text-white/95 md:text-[var(--veda-ink-700)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] md:drop-shadow-none leading-snug md:leading-relaxed">
                {isHindi
                  ? "वेदों का दार्शनिक सार — सत्य, आत्मा (आत्मन्) और परम ब्रह्म के गहन ज्ञान का प्रामाणिक संग्रह।"
                  : "The Upanishads are the philosophical culmination of the Vedas, offering profound insights into the nature of reality, the Self (Atman), and the ultimate truth (Brahman)."}
              </ReadingIntro>
            </div>

            <div className="hidden md:flex mt-5 items-center gap-2.5 max-w-[520px]">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#8B7A68] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => updateUrlParams({ q: e.target.value, page: 1 })}
                  placeholder={isHindi ? "उपनिषदों में खोजें..." : "Search in Upanishads..."}
                  aria-label={isHindi ? "उपनिषदों में खोजें" : "Search in Upanishads"}
                  className="w-full min-h-[44px] pl-10 pr-4 rounded-[10px] bg-[#FFFDF8] border border-[#E3D3B3] text-[14px] text-[var(--veda-ink-900)] placeholder:text-[#8B7A68] shadow-[0_2px_8px_rgba(120,60,10,0.06)] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)]"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById("principal-upanishads")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold shadow-xs transition-colors cursor-pointer border-0 shrink-0"
              >
                <span>{isHindi ? "उपनिषद् देखें" : "Explore Upanishads"}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile-only Search + Explore CTA placed below the hero banner */}
      <div className="md:hidden bg-[var(--veda-surface)] border-b border-[#E3D3B3] px-4 py-3.5">
        <div className="flex flex-col gap-2.5">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#8B7A68] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onFocus={scrollFocusedInputIntoView}
              onChange={(e) => updateUrlParams({ q: e.target.value, page: 1 })}
              placeholder={isHindi ? "उपनिषदों में खोजें..." : "Search in Upanishads..."}
              aria-label={isHindi ? "उपनिषदों में खोजें" : "Search in Upanishads"}
              className="w-full min-h-[44px] pl-10 pr-4 rounded-[10px] bg-[#FFFDF8] border border-[#E3D3B3] text-[14px] text-[var(--veda-ink-900)] placeholder:text-[#8B7A68] shadow-[0_2px_8px_rgba(120,60,10,0.06)] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)]"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              document
                .getElementById("principal-upanishads")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold shadow-xs transition-colors cursor-pointer border-0"
          >
            <span>{isHindi ? "उपनिषद् देखें" : "Explore Upanishads"}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 3. Principal Upanishads Grid + Filter Chips + Search + URL Pagination */}
      <section
        id="principal-upanishads"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 scroll-mt-20"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <h2 className="font-serif-title text-[24px] md:text-[28px] font-bold text-[var(--veda-ink-900)]">
            {isHindi ? "प्रमुख उपनिषद" : "Principal Upanishads"}
          </h2>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Horizontal-scroll filter chips */}
            <div
              className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar"
              role="tablist"
              aria-label={isHindi ? "वेद के अनुसार फ़िल्टर" : "Filter by Veda"}
            >
              {vedaFilters.map((f) => {
                const active = selectedVeda === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => updateUrlParams({ veda: f.id, page: 1 })}
                    className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                      active
                        ? "bg-[var(--veda-red-800)] text-white border-[var(--veda-red-800)]"
                        : "bg-[#FFFAF0] text-[var(--veda-ink-700)] border-[#E3D3B3] hover:border-[#B8893A]"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            {/* Compact Search (desktop/tablet; mobile uses the strip right below hero) */}
            <div className="hidden md:block relative w-full sm:w-[210px] shrink-0">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B5A4A]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => updateUrlParams({ q: e.target.value, page: 1 })}
                placeholder={isHindi ? "उपनिषद खोजें..." : "Search Upanishads..."}
                aria-label={isHindi ? "उपनिषद खोजें" : "Search Upanishads"}
                className="w-full h-[36px] pl-9 pr-3 rounded-[8px] border border-[#E3D3B3] bg-[#FFFAF0] text-[13.5px] text-[var(--veda-ink-900)] placeholder:text-[#8C7A68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25 focus:border-[#B8893A]"
              />
            </div>
          </div>
        </div>

        {/* 4x2 Card Grid */}
        {paginatedUpanishads.length === 0 ? (
          <div className="rounded-[12px] border border-[#E3D3B3] bg-[#FFFAF0] p-8 text-center">
            <p className="text-[15px] text-[#5C4938] mb-3">
              {isHindi
                ? "चयनित फ़िल्टर के लिए कोई उपनिषद नहीं मिला।"
                : "No Upanishads matched your current filter."}
            </p>
            <button
              type="button"
              onClick={() => updateUrlParams({ veda: "all", q: "", page: 1 })}
              className="px-4 py-2 rounded-[8px] bg-[var(--veda-red-800)] text-white text-[13.5px] font-semibold cursor-pointer border-0"
            >
              {isHindi ? "फ़िल्टर रीसेट करें" : "Reset Filters"}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
            {paginatedUpanishads.map((item) => (
              <article
                key={item.id}
                onClick={() => navigate(`/library/upanishads/${item.slug}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigate(`/library/upanishads/${item.slug}`);
                  }
                }}
                role="link"
                tabIndex={0}
                className="group rounded-[12px] border border-[#E3D3B3] hover:border-[#B8893A] bg-[#FFFAF0] shadow-[0_1px_2px_rgba(60,30,10,0.06)] overflow-hidden flex flex-col justify-between transition-colors cursor-pointer"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#F1E6CF]">
                    <img
                      src={item.image}
                      alt={`${item.enName} illustration`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3 sm:p-4 pb-2">
                    <h3 className="font-serif-title text-[15px] sm:text-[17px] font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] leading-snug">
                      {isHindi ? item.name : item.enName}
                    </h3>
                    <p className="font-devanagari text-[14.5px] font-semibold text-[var(--veda-red-800)] mt-0.5">
                      {isHindi ? item.enName : item.name}
                    </p>
                    <span className="inline-block mt-2 px-2.5 py-0.5 rounded-[6px] bg-[#F5E6C4] text-[#6B4A14] text-[12px] font-semibold">
                      {item.vedaTag}
                    </span>
                    <p className="hidden sm:block mt-2 text-[13.5px] text-[#5C4938] leading-snug line-clamp-2">
                      {isHindi ? item.hiDesc : item.enDesc}
                    </p>
                  </div>
                </div>
                <div className="px-3 sm:px-4 pb-3 sm:pb-4 pt-1 sm:pt-2">
                  <span className="text-[13.5px] font-semibold text-[var(--veda-red-800)] group-hover:underline">
                    {isHindi ? "पढ़ें →" : "Read →"}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination + Showing X of Y */}
        {filteredUpanishads.length > 0 && (
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="hidden sm:block w-[140px]" />

            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => updateUrlParams({ page: p })}
                  className={`w-10 h-10 rounded-[8px] text-[13.5px] font-semibold cursor-pointer border transition-colors ${
                    p === safePage
                      ? "bg-[var(--veda-red-800)] text-white border-[var(--veda-red-800)]"
                      : "bg-[#FFFAF0] text-[var(--veda-ink-700)] border-[#E3D3B3] hover:border-[#B8893A]"
                  }`}
                >
                  {p}
                </button>
              ))}
              {safePage < totalPages && (
                <button
                  type="button"
                  onClick={() => updateUrlParams({ page: safePage + 1 })}
                  className="px-3 h-10 rounded-[8px] bg-[#FFFAF0] text-[var(--veda-ink-700)] border border-[#E3D3B3] hover:border-[#B8893A] text-[13.5px] font-medium cursor-pointer"
                >
                  {isHindi ? "अगला →" : "Next →"}
                </button>
              )}
            </div>

            <p className="text-[13px] text-[#6B5A4A]">
              {isHindi
                ? `${filteredUpanishads.length} में से ${paginatedUpanishads.length} प्रदर्शित`
                : `Showing ${paginatedUpanishads.length} of ${filteredUpanishads.length}`}
            </p>
          </div>
        )}
      </section>

      {/* 4. Structure of the Upanishads (Shared Timeline) */}
      <CategoryTimeline
        title={isHindi ? "उपनिषदों की संरचना" : "Structure of the Upanishads"}
        steps={timelineSteps}
      />

      {/* 5. The Four Mahavakyas */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <h2 className="font-serif-title text-[24px] md:text-[28px] font-bold text-[var(--veda-ink-900)] mb-6">
          {isHindi ? "चतुर्वेद के चार महावाक्य" : "The Four Mahavakyas"}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Large Maroon Card: Tat Tvam Asi */}
          <div className="lg:col-span-5 rounded-[12px] bg-[var(--veda-red-800)] text-white p-6 flex flex-col justify-between shadow-[0_2px_8px_rgba(60,30,10,0.12)] border border-[var(--veda-red-900)]">
            <div className="text-center pt-2">
              <div className="font-devanagari text-[34px] md:text-[40px] font-bold text-[#F5D08A] leading-tight">
                {tatTvamAsi.text}
              </div>
              <div className="font-serif-title text-[20px] font-semibold text-white/95 mt-1">
                {tatTvamAsi.enText}
              </div>

              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={toggleMahavakyaAudio}
                  disabled={!speechSupported}
                  title={
                    speechSupported
                      ? isPlayingMahavakya
                        ? (isHindi ? "पाठ रोकें" : "Pause recitation")
                        : (isHindi ? "पाठ सुनें" : "Play recitation")
                      : (isHindi ? "इस ब्राउज़र में पाठ सुनने की सुविधा उपलब्ध नहीं है" : "Recitation is unavailable in this browser")
                  }
                  className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[13px] font-medium border transition-colors ${
                    speechSupported
                      ? "bg-[var(--veda-red-900)] hover:bg-[#45070B] text-white border-[var(--veda-gold-500)]/50 cursor-pointer"
                      : "bg-[var(--veda-red-900)]/60 text-white/60 border-white/20 cursor-not-allowed"
                  }`}
                >
                  {isPlayingMahavakya ? <Pause size={14} /> : <Play size={14} />}
                  <span>
                    {speechSupported
                      ? isPlayingMahavakya
                        ? isHindi
                          ? "रोकें"
                          : "Pause Audio"
                        : isHindi
                        ? "श्रवण करें"
                        : "Play Audio"
                      : (isHindi ? "ऑडियो उपलब्ध नहीं है" : "Audio unavailable")}
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/15 text-center space-y-1">
              <p className="text-[14.5px] font-medium text-[#FDF6E9]">
                {isHindi ? tatTvamAsi.meaning : '"That Thou Art"'}
              </p>
              <p className="text-[12.5px] text-[#F5D08A]/90">
                — {isHindi ? `${tatTvamAsi.upanishad} (${tatTvamAsi.veda})` : "Chandogya Upanishad 6.8.7 (Samaveda)"}
              </p>
            </div>
          </div>

          {/* Right 3 Parchment Mahavakya Cards */}
          <div className="phone-rail lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherMahavakyas.map((m) => (
              <div
                key={m.id}
                className="rounded-[12px] border border-[#E3D3B3] bg-[#FFFAF0] p-5 flex flex-col justify-between text-center shadow-[0_1px_2px_rgba(60,30,10,0.06)]"
              >
                <div>
                  <div className="font-devanagari text-[22px] font-bold text-[var(--veda-red-800)] leading-snug">
                    {m.text}
                  </div>
                  <div className="font-serif-title text-[16px] font-bold text-[var(--veda-ink-900)] mt-1">
                    {m.enText}
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E3D3B3]/60 space-y-1">
                  <p className="text-[13.5px] italic text-[var(--veda-ink-700)]">
                    {isHindi
                      ? m.meaning
                      : `"${m.meaning.match(/\(([^)]+)\)/)?.[1] || m.meaning}"`}
                  </p>
                  <p className="text-[12.5px] text-[#6B5A4A]">
                    — {isHindi ? m.upanishad : getEnglishMahavakyaSource(m.id)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Articles (2 Horizontal ArticleCards) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <SectionHeading
          title={isHindi ? "प्रमुख ज्ञान आलेख" : "Featured Articles"}
          actionLabel={isHindi ? "सभी आलेख देखें" : "View All Articles"}
          actionTo="/articles"
        />

        <div className="phone-rail grid grid-cols-1 md:grid-cols-2 gap-5">
          {featuredArticles.map((art) => (
            <Link
              key={art.id}
              to={art.to}
              className="group rounded-[12px] border border-[#E3D3B3] hover:border-[#B8893A] bg-[#FFFAF0] p-4 flex flex-col sm:flex-row gap-4 items-stretch shadow-[0_1px_2px_rgba(60,30,10,0.06)] transition-colors"
            >
              <div className="w-full sm:w-[190px] shrink-0 rounded-[8px] overflow-hidden bg-[#F1E6CF] aspect-[16/10] sm:aspect-auto">
                <img
                  src={art.image}
                  alt={art.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col justify-between py-0.5">
                <div>
                  <h3 className="font-serif-title text-[18px] font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-[13.5px] font-medium text-[var(--veda-red-800)] mt-0.5">
                    {art.subtitle}
                  </p>
                  <p className="text-[13.5px] text-[#5C4938] mt-2 line-clamp-2 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-semibold text-[var(--veda-red-800)] group-hover:underline">
                  {isHindi ? "आलेख पढ़ें" : "Read Article"} <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Related Scriptures (4 compact cards + single Also Read row) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <h2 className="font-serif-title text-[24px] md:text-[28px] font-bold text-[var(--veda-ink-900)] mb-5">
          {isHindi ? "संबद्ध शास्त्र एवं परंपराएँ" : "Related Scriptures"}
        </h2>

        <div className="phone-rail grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {relatedScriptures.map((rel) => {
            const Icon = rel.icon;
            return (
              <Link
                key={rel.to}
                to={rel.to}
                className="group rounded-[12px] border border-[#E3D3B3] hover:border-[#B8893A] bg-[#FFFAF0] p-4 flex items-start gap-3.5 shadow-[0_1px_2px_rgba(60,30,10,0.06)] transition-colors"
              >
                <div className="w-10 h-10 rounded-[8px] bg-[#F5E6C4] text-[var(--veda-red-800)] flex items-center justify-center shrink-0">
                  <Icon size={20} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-serif-title text-[16px] font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)]">
                    {rel.title}
                  </h3>
                  <p className="text-[13px] text-[#5C4938] mt-0.5 line-clamp-2">
                    {rel.desc}
                  </p>
                  <span className="mt-1.5 inline-block text-[13px] font-semibold text-[var(--veda-red-800)] group-hover:underline">
                    {isHindi ? "देखें →" : "Explore →"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Also read text-link row */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13.5px] text-[#5C4938]">
          <span className="font-semibold text-[var(--veda-ink-900)]">
            {isHindi ? "यह भी पढ़ें:" : "Also read:"}
          </span>
          <Link to="/library/veda/rigveda" className="text-[var(--veda-red-800)] hover:underline">
            {isHindi ? "ऋग्वेद संहिता" : "Rigveda Samhita"}
          </Link>
          <span aria-hidden="true">·</span>
          <Link
            to="/library/upanishads/isha-upanishad"
            className="text-[var(--veda-red-800)] hover:underline"
          >
            {isHindi ? "ईशावास्योपनिषद्" : "Isha Upanishad"}
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/library/purana-itihasa?tab=mahabharata" className="text-[var(--veda-red-800)] hover:underline">
            {isHindi ? "श्रीमद्भगवद्गीता" : "Bhagavad Gita"}
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/library/brahmana" className="text-[var(--veda-red-800)] hover:underline">
            {isHindi ? "शतपथ ब्राह्मण" : "Shatapatha Brahmana"}
          </Link>
        </div>
      </section>

      {/* 8. FAQ (Shared CategoryFAQ, 3 rows, first open, no Q badges) */}
      <CategoryFAQ
        title={isHindi ? "सामान्य प्रश्न (FAQ)" : "Frequently Asked Questions"}
        faqs={faqsList}
        openIdx={openFaqIdx}
        onToggle={setOpenFaqIdx}
      />
    </div>
  );
}

function getEnglishMahavakyaSource(id) {
  switch (id) {
    case "prajnanam-brahma":
      return "Aitareya Upanishad 3.1.3 (Rigveda)";
    case "aham-brahmasmi":
      return "Brihadaranyaka Upanishad 1.4.10 (Shukla Yajurveda)";
    case "ayam-atma-brahma":
      return "Mandukya Upanishad 2 (Atharvaveda)";
    default:
      return "Principal Upanishad";
  }
}
