import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import SEO from "../components/common/SEO.jsx";
import GlobalLoading from "../components/common/GlobalLoading.jsx";
import Breadcrumb from "../components/library/Breadcrumb.jsx";
import {
  Home,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  BookOpen,
  Copy,
  Check,
  Share2,
  Bookmark,
  BookmarkCheck,
  Eye,
  Type,
  Layers,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sun,
  Moon,
  Flame,
  Info,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  Volume1,
  Play,
  Pause,
  Square,
  RotateCcw,
  Languages,
  Search,
  X,
  Filter,
  Heart,
  Maximize2,
  Minimize2,
  Settings,
  List,
  Grid,
  HelpCircle,
  Compass,
  Feather,
  Bell,
  Headphones,
  FileText,
  AlignLeft,
  Palette,
} from "lucide-react";
import VedicLibraryService from "../services/vedicLibraryService.js";
import { getMantraById, ALL_VEDIC_MANTRAS } from "../data/vedicMantrasData.js";
import { playTempleChime } from "../lib/playTempleChime.js";
import { findNodeById } from "../data/vedaHierarchyTree.js";
import VedicEntityImage from "../components/common/VedicEntityImage.jsx";
import bannerRigveda from "../assets/images/library/banners/banner-rigveda.jpg";
import bannerYajurveda from "../assets/images/library/banners/banner-yajurveda.jpg";
import bannerSamaveda from "../assets/images/library/banners/banner-samaveda.jpg";
import bannerAtharvaveda from "../assets/images/library/banners/banner-atharvaveda.jpg";
import bannerSanctum from "../assets/images/library/banners/banner-sanctum.jpg";
import bannerFireRitual from "../assets/images/library/banners/banner-fire-ritual.jpg";
import bannerKashiGhat from "../assets/images/library/banners/banner-kashi-ghat.jpg";
import bannerSacredDetails from "../assets/images/library/banners/banner-sacred-details.jpg";

const VEDA_BANNERS = {
  rigveda: bannerRigveda,
  yajurveda: bannerYajurveda,
  samaveda: bannerSamaveda,
  atharvaveda: bannerAtharvaveda
};

const VEDA_ENGLISH_NAMES = {
  rigveda: "Rigveda Samhita",
  yajurveda: "Yajurveda Samhita",
  samaveda: "Samaveda Samhita",
  atharvaveda: "Atharvaveda Samhita",
};

const VEDA_NODE_ID_ALIASES = {
  "rv-sukta-gayatri": "rv-sukta-3-62",
};

const getMantraDisplayTextName = (textName = "") =>
  String(textName).replace(/\s*\([^)]*(?:shakha|śākhā|शाखा)[^)]*\)/gi, "").trim();

const getVedaNavigationLabel = (node) => {
  const type = String(node?.nodeType || "").toUpperCase();
  if (["MANDALA", "SUKTA"].includes(type)) {
    const source = String(node.number || node.enName || node.name || node.slug || node.orderIndex || "");
    const number = source.match(/[0-9]+/)?.[0];
    if (number) return String(Number(number));
  }
  return getMantraDisplaySectionName(node?.enName || node?.name || "");
};

const getMantraDisplaySectionName = (sectionName = "") =>
  String(sectionName).replace(/\s*\([^)]*(?:mandala|sukta|मण्डल|सूक्त)[^)]*\)/gi, "").trim();

// ============================================================================
// 1. FOUR SACRED READING THEMES (चतुर्विध पठन वातावरण)
// ============================================================================
const THEMES = {
  sattvic: {
    id: "sattvic",
    name: "सात्विक",
    subName: "Vedic Parchment",
    icon: Sun,
    pageBg: "bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)]",
    headerBg: "bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-ink-900)]",
    cardBg: "bg-[var(--veda-surface)] border-[#E3D3B3] shadow-xs text-[var(--veda-ink-900)]",
    cardSubtle: "bg-[var(--veda-cream-150)] border-[#E3D3B3] text-[#6B5A4A]",
    sanctuaryBg: "bg-[var(--veda-surface)] border-[var(--veda-gold-500)]/70 shadow-xs",
    sanctuaryText: "text-[var(--veda-ink-900)]",
    transliterationColor: "text-[#6B5A4A]",
    accent: "text-[#B8893A]",
    accentBg: "bg-[var(--veda-red-800)] text-white font-bold",
    badge: "bg-[var(--veda-red-800)] text-white border-[var(--veda-gold-500)] font-bold",
    buttonPrimary: "bg-[var(--veda-red-800)] text-white hover:bg-[var(--veda-red-900)] font-bold shadow-xs",
    buttonSecondary: "bg-[var(--veda-surface)] hover:bg-[var(--veda-cream-150)] text-[var(--veda-red-800)] border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-xs",
    chipBg: "bg-[var(--veda-surface)] hover:bg-[var(--veda-cream-150)] border-[#E3D3B3] text-[#6B5A4A]",
    chipActive: "bg-[var(--veda-red-800)] text-white border-[var(--veda-red-800)] font-bold ring-2 ring-[var(--veda-gold-500)]/40 shadow-xs",
    highlightWord: "bg-[#FFE9B0] text-[var(--veda-red-800)] ring-2 ring-[var(--veda-gold-500)] shadow-xs rounded px-1",
    subtleBorder: "border-[#E3D3B3]",
    isDark: false
  },
  dhyana: {
    id: "dhyana",
    name: "ध्यान",
    subName: "Dhyana Midnight Amber",
    icon: Moon,
    pageBg: "bg-[#120e0a] text-[#fef3c7]",
    headerBg: "bg-[#1a130d] border-amber-950/90 text-[#fef3c7]",
    cardBg: "bg-[#1b140d] border-amber-950/80 shadow-md text-[#fef3c7]",
    cardSubtle: "bg-[#241910] border-amber-950 text-amber-200/90",
    sanctuaryBg: "bg-gradient-to-b from-[#24170d] via-[#1a110a] to-[#20140c] border-amber-700/60 shadow-2xl",
    sanctuaryText: "text-[#ffeed4]",
    transliterationColor: "text-amber-200/80",
    accent: "text-amber-400",
    accentBg: "bg-amber-600 text-stone-950 font-bold",
    badge: "bg-[#2d1b0e] text-amber-200 border-amber-800",
    buttonPrimary: "bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold shadow-md",
    buttonSecondary: "bg-[#25180d] hover:bg-[#342213] text-amber-200 border-amber-900/80",
    chipBg: "bg-[#23170c] hover:bg-amber-950/90 border-amber-900/80 text-amber-100",
    chipActive: "bg-amber-900/90 border-amber-400 text-amber-100 font-bold ring-2 ring-amber-400/80 shadow-md",
    highlightWord: "bg-amber-500/30 text-amber-100 ring-2 ring-amber-400 shadow-md rounded px-1",
    subtleBorder: "border-amber-950/80",
    isDark: true
  },
  tamrapatra: {
    id: "tamrapatra",
    name: "ताम्रपत्र",
    subName: "Ancient Sepia Parchment",
    icon: Feather,
    pageBg: "bg-[#f6eee0] text-[#3c2415]",
    headerBg: "bg-[#efe3ce] border-[#ddcbb1] text-[#3c2415]",
    cardBg: "bg-[#faf3e6] border-[#decbb0] shadow-2xs text-[#3c2415]",
    cardSubtle: "bg-[#f2e4cf] border-[#d8be9a] text-[#4a2e16]",
    sanctuaryBg: "bg-gradient-to-b from-[#fdf7ec] via-[#f7ebd4] to-[#f0dfc1] border-[#cca779] shadow-md",
    sanctuaryText: "text-[#321a0c]",
    transliterationColor: "text-[#583319]",
    accent: "text-[#92400e]",
    accentBg: "bg-[#92400e] text-white",
    badge: "bg-[#ebdabf] text-[#6b370d] border-[#d8be9a]",
    buttonPrimary: "bg-[#92400e] hover:bg-[#78350f] text-white shadow-2xs",
    buttonSecondary: "bg-[#f5e9d5] hover:bg-[#ebdabf] text-[#5c300c] border-[#d8be9a]",
    chipBg: "bg-[#f4e7d1] hover:bg-[#ebd7b7] border-[#d8be9a] text-[#3c2415]",
    chipActive: "bg-[#ebd2a8] border-[#9f692b] text-[#2c1404] font-bold ring-2 ring-[#c68e4a]/70 shadow-xs",
    highlightWord: "bg-[#dfbe89] text-[#281303] ring-2 ring-[#a06828] shadow-xs rounded px-1",
    subtleBorder: "border-[#d8be9a]/80",
    isDark: false
  },
  crisp: {
    id: "crisp",
    name: "सुस्पष्ट",
    subName: "High Contrast Clean White",
    icon: Eye,
    pageBg: "bg-[var(--veda-cream-100)] text-[#111827]",
    headerBg: "bg-[#f9fafb] border-gray-200 text-[#111827]",
    cardBg: "bg-white border-gray-200 shadow-2xs text-[#111827]",
    cardSubtle: "bg-[#f9fafb] border-gray-200 text-[#374151]",
    sanctuaryBg: "bg-gradient-to-b from-[#ffffff] via-[#fafafa] to-[#f4f4f5] border-gray-300 shadow-md",
    sanctuaryText: "text-[#09090b]",
    transliterationColor: "text-gray-700",
    accent: "text-gray-900",
    accentBg: "bg-black text-white",
    badge: "bg-gray-100 text-gray-900 border-gray-300",
    buttonPrimary: "bg-black hover:bg-gray-800 text-white shadow-2xs",
    buttonSecondary: "bg-white hover:bg-gray-100 text-gray-900 border-gray-300",
    chipBg: "bg-[#f9fafb] hover:bg-gray-100 border-gray-200 text-gray-900",
    chipActive: "bg-gray-100 border-gray-900 text-black font-bold ring-2 ring-gray-900 shadow-xs",
    highlightWord: "bg-yellow-200 text-black ring-2 ring-yellow-400 shadow-xs rounded px-1",
    subtleBorder: "border-gray-200",
    isDark: false
  }
};

// ============================================================================
// 2. FONT SIZES SCALER PRESETS (अक्षर आकार विन्यास)
// ============================================================================
const FONT_SIZES = [
  { id: "compact", label: "A--", title: "अति लघु (Compact)", cls: "text-lg sm:text-xl", lineCls: "leading-[1.7] sm:leading-[1.75]" },
  { id: "small", label: "A-", title: "लघु (Medium)", cls: "text-xl sm:text-2xl", lineCls: "leading-[1.7] sm:leading-[1.75]" },
  { id: "default", label: "A", title: "सामान्य (Default)", cls: "text-2xl sm:text-3xl", lineCls: "leading-[1.75] sm:leading-[1.8]" },
  { id: "large", label: "A+", title: "विशाल (Large)", cls: "text-3xl sm:text-4xl", lineCls: "leading-[1.8] sm:leading-[1.85]" },
  { id: "extralarge", label: "A++", title: "महाविशाल (Extra Large)", cls: "text-4xl sm:text-5xl", lineCls: "leading-[1.85] sm:leading-[1.9]" }
];

// Helper to strip Vedic swara diacritics and punctuation for clean speech synthesis & word matching
function cleanSanskritForSpeech(text = "") {
  return text
    .replace(/[\u0951\u0952\u1CDA]/g, "") // strip udatta, anudatta, svarita
    .replace(/[।॥०-९0-9||\n]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeWordForMatching(word = "") {
  return word
    .replace(/[\u0951\u0952\u1CDA]/g, "")
    .replace(/[।,॥\s\dऽ\-–—()]/g, "")
    .trim()
    .toLowerCase();
}

function toArabicDigits(value = "") {
  const devanagariDigits = "०१२३४५६७८९";
  return String(value).replace(/[०-९]/g, (digit) =>
    String(devanagariDigits.indexOf(digit))
  );
}

function getMantraReferenceFromId(id = "") {
  const match = String(id).match(/^[a-z]{2}-(\d+)-(\d+)-(\d+)$/i);
  return match ? match.slice(1).join(".") : "";
}

function normalizeMantraReference(value = "") {
  return toArabicDigits(value)
    .replace(/[^\d.]+/g, ".")
    .replace(/\.{2,}/g, ".")
    .replace(/^\.|\.$/g, "");
}

function getMantraVerseNumber(value = "") {
  const parts = toArabicDigits(String(value)).match(/\d+/g);
  return parts?.[parts.length - 1] || "";
}

function getMantraVerses(mantra) {
  if (Array.isArray(mantra?.verses) && mantra.verses.length) {
    return mantra.verses.map((verse, index) => ({
      ...verse,
      sanskrit: String(verse.sanskrit || "").trim(),
      verseNumber: Number(verse.verseNumber || getMantraVerseNumber(verse.mantraNumber) || index + 1),
    })).filter((verse) => verse.sanskrit);
  }
  const sanskrit = String(mantra?.sanskrit || "").trim();
  const versePattern = new RegExp(`([\\s\\S]*?\\u0965\\s*([\\d\\u0966-\\u096f]+)(?:\\s*\\u0965)?)`, "g");
  const verses = [];
  let match;
  let lastIndex = 0;
  while ((match = versePattern.exec(sanskrit)) !== null) {
    verses.push({ sanskrit: match[1].trim(), verseNumber: Number(match[2].replace(/[\u0966-\u096f]/g, (digit) => String(digit.charCodeAt(0) - 0x0966))) });
    lastIndex = versePattern.lastIndex;
  }
  const remainder = sanskrit.slice(lastIndex).trim();
  if (remainder) verses.push({ sanskrit: remainder, verseNumber: Number(getMantraVerseNumber(mantra?.mantraNumber)) || verses.length + 1 });
  if (verses.length) return verses;
  return sanskrit ? [{ sanskrit, verseNumber: Number(getMantraVerseNumber(mantra?.mantraNumber)) || 1 }] : [];
}
function findFirstMantraId(node) {
  if (node?.mantraId) return node.mantraId;
  for (const child of node?.children || []) {
    const mantraId = findFirstMantraId(child);
    if (mantraId) return mantraId;
  }
  return null;
}

export default function MantraReaderPage({ onOpenSearch }) {
  const { isHindi, isEnglish } = useLanguage();
  const { mantraId: routeMantraId, slug, category = "veda", subject = "rigveda" } = useParams();
  const mantraId = routeMantraId || slug || "rv-1-1-1";
  const isVedaMantraRoute = ["veda", "vedas"].includes(String(category).toLowerCase());
  const navigate = useNavigate();

  // --------------------------------------------------------------------------
  // Persistent Settings & States
  // --------------------------------------------------------------------------
  const [currentTheme, setCurrentTheme] = useState(() => {
    return localStorage.getItem("veda_reader_theme") || "sattvic";
  });
  const [fontSizeIndex, setFontSizeIndex] = useState(() => {
    const saved = localStorage.getItem("veda_reader_fontsize_idx");
    return saved !== null ? Number(saved) : 2; // Default to index 2: "text-2xl sm:text-3xl"
  });
  const [fontFamily, setFontFamily] = useState(() => {
    return localStorage.getItem("veda_reader_font_family") || "serif"; // 'serif', 'sans'
  });
  const [activeTab, setActiveTab] = useState(() => (isHindi ? "hindi" : "english"));
  const [viewAllTranslations, setViewAllTranslations] = useState(false);

  useEffect(() => {
    setActiveTab(isHindi ? "hindi" : "english");
  }, [isHindi]);
  const [showPadapatha, setShowPadapatha] = useState(true);
  const [padapathaViewMode, setPadapathaViewMode] = useState("grid"); // 'grid' | 'table'
  const [padapathaFilter, setPadapathaFilter] = useState("");
  const [activeWordMatch, setActiveWordMatch] = useState(null);

  // Focus & Fullscreen
  const [focusMode, setFocusMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [unavailableMantraIds, setUnavailableMantraIds] = useState(() => new Set());
  const [checkingSectionId, setCheckingSectionId] = useState(null);
  const [isSimpleReading, setIsSimpleReading] = useState(true);
  const [showMeaning, setShowMeaningState] = useState(() => localStorage.getItem("veda_reader_show_meaning") === "1");
  const [openMeanings, setOpenMeanings] = useState(() => new Set());
  const setShowMeaning = (value) => {
    setShowMeaningState(value);
    setOpenMeanings(new Set());
    localStorage.setItem("veda_reader_show_meaning", value ? "1" : "0");
  };
  const toggleVerseMeaning = (verseNumber) =>
    setOpenMeanings((prev) => {
      const next = new Set(prev);
      if (next.has(verseNumber)) next.delete(verseNumber);
      else next.add(verseNumber);
      return next;
    });

  // Digital Japa Mala Recitation Counter
  const [showJapa, setShowJapa] = useState(false);
  const [japaCount, setJapaCount] = useState(0);
  const [japaTarget, setJapaTarget] = useState(108); // 11, 21, 54, 108
  const [japaSound, setJapaSound] = useState(true);
  const [todayTotalJapa, setTodayTotalJapa] = useState(() => {
    const todayKey = `veda_japa_${new Date().toISOString().slice(0, 10)}`;
    return Number(localStorage.getItem(todayKey) || 0);
  });

  // Audio / Speech Synthesis (उच्चारण व सस्वर पाठ)
  const [isPlayingSpeech, setIsPlayingSpeech] = useState(false);
  const [isPausedSpeech, setIsPausedSpeech] = useState(false);
  const [speechRate, setSpeechRate] = useState(1.0); // 0.75, 1.0, 1.25
  const [speechTarget, setSpeechTarget] = useState("sanskrit"); // 'sanskrit' | 'hindi'
  const [audioWaveTick, setAudioWaveTick] = useState(0);

  // Utilities, Search & Bookmarks
  const [copied, setCopied] = useState(false);
  const [showFinder, setShowFinder] = useState(false);
  const [finderQuery, setFinderQuery] = useState("");
  const [finderVeda, setFinderVeda] = useState("all");
  const [finderDeity, setFinderDeity] = useState("all");
  const [finderMantras, setFinderMantras] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [favoritesList, setFavoritesList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("veda_library_favorites") || "[]");
    } catch {
      return [];
    }
  });
  const [toastMessage, setToastMessage] = useState(null);
  const [liveMantra, setLiveMantra] = useState(null);
  const [mantraLoading, setMantraLoading] = useState(true);
  const [liveMantraTree, setLiveMantraTree] = useState(null);
  const [selectedVerseNumber, setSelectedVerseNumber] = useState(null);

  const themeObj = THEMES[currentTheme] || THEMES.sattvic;
  const currentFontSize = FONT_SIZES[fontSizeIndex] || FONT_SIZES[2];

  // Save Theme and Settings to localStorage
  useEffect(() => {
    localStorage.setItem("veda_reader_theme", currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    localStorage.setItem("veda_reader_fontsize_idx", String(fontSizeIndex));
  }, [fontSizeIndex]);

  useEffect(() => {
    localStorage.setItem("veda_reader_font_family", fontFamily);
  }, [fontFamily]);

  // Toast Helper
  const triggerToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  // Fetch live mantra from backend on mantraId change
  useEffect(() => {
    let isMounted = true;
    setLiveMantra(null);
    setMantraLoading(true);
    VedicLibraryService.getMantraById(mantraId, { apiOnly: isVedaMantraRoute })
      .then((res) => {
        if (isMounted && res && res.mantra) {
          setLiveMantra(res.mantra);
        }
      })
      .catch(() => {})
      .finally(() => { if (isMounted) setMantraLoading(false); });

    // Stop speaking when switching mantras
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsPlayingSpeech(false);
      setIsPausedSpeech(false);
    }
    // Deselect matched words
    setActiveWordMatch(null);
    setSelectedVerseNumber(null);

    return () => {
      isMounted = false;
    };
  }, [mantraId, isVedaMantraRoute]);

  const requestedReference = getMantraReferenceFromId(mantraId);
  const liveReferenceMatches =
    !requestedReference ||
    normalizeMantraReference(liveMantra?.mantraNumber) === requestedReference ||
    (Array.isArray(liveMantra?.verses) && liveMantra.verses.some(
      (verse) => normalizeMantraReference(verse?.mantraNumber) === requestedReference,
    )) ||
    liveMantra?.id === mantraId ||
    liveMantra?.slug === mantraId;
  const staticMantra = isVedaMantraRoute ? null : getMantraById(mantraId);
  const fallbackMantra = staticMantra || (!isVedaMantraRoute ? ALL_VEDIC_MANTRAS[0] : null);
  const mantra = liveMantra && liveReferenceMatches ? liveMantra : fallbackMantra || {
    id: mantraId,
    padapatha: [],
    chapterMantraIds: [],
    siblings: [],
    verses: [],
  };
  const simpleTranslationLabel = isHindi
    ? "सरल हिन्दी अर्थ"
    : mantra.englishTranslation
      ? "English meaning"
      : "हिन्दी अर्थ";
  // Sibling Mantras
  const siblingMantras = useMemo(() => {
    const sameNodeMantras = !isVedaMantraRoute && mantra.nodeId
      ? ALL_VEDIC_MANTRAS.filter((item) => item.nodeId === mantra.nodeId)
      : [];
    const chapterMantras = !isVedaMantraRoute
      ? (mantra.chapterMantraIds || []).map((id) => getMantraById(id)).filter(Boolean)
      : [];
    const candidates = [
      ...sameNodeMantras,
      ...chapterMantras,
      ...(Array.isArray(mantra.siblings) ? mantra.siblings : []),
      mantra,
    ];
    const uniqueMantras = new Map();
    candidates.forEach((item) => {
      if (item?.id) uniqueMantras.set(item.id, item);
    });

    return [...uniqueMantras.values()].sort(
      (left, right) =>
        Number(getMantraVerseNumber(left.mantraNumber)) -
        Number(getMantraVerseNumber(right.mantraNumber))
    );
  }, [isVedaMantraRoute, mantra]);

  const availableSuktaMantras = useMemo(() => {
    const recordsById = new Map(
      [...siblingMantras, mantra]
        .filter((item) => item?.id)
        .map((item) => [item.id, item]),
    );
    const versesByNumber = new Map();

    for (const record of recordsById.values()) {
      const verses = getMantraVerses(record);
      verses.forEach((verse, index) => {
        if (!verse.verseNumber) return;
        const localFallback =
          getMantraById(record.id) ||
          ALL_VEDIC_MANTRAS.find(
            (m) =>
              Number(getMantraVerseNumber(m.mantraNumber)) === verse.verseNumber &&
              ((record.nodeId && m.nodeId === record.nodeId) ||
                (m.vedaId === record.vedaId &&
                  String(m.sectionRef || "").includes(String(record.sectionRef || "").split(",")[0] || ""))),
          );
        const item = {
          ...record,
          recordId: record.id,
          verseNumber: verse.verseNumber,
          sanskrit: verse.sanskrit,
          hindiTranslation: verse.hindiTranslation || (verses.length > 1 && index > 0 ? "" : record.hindiTranslation),
          englishTranslation:
            verse.englishTranslation ||
            (verses.length > 1 && index > 0 ? "" : record.englishTranslation) ||
            (verse.verseNumber === Number(getMantraVerseNumber(localFallback?.mantraNumber))
              ? localFallback?.englishTranslation
              : ""),
          hinglishTranslation:
            verse.hinglishTranslation ||
            (verses.length > 1 && index > 0 ? "" : record.hinglishTranslation) ||
            (verse.verseNumber === Number(getMantraVerseNumber(localFallback?.mantraNumber))
              ? localFallback?.hinglishTranslation
              : ""),
          isBundleVerse: verses.length > 1,
        };
        const existing = versesByNumber.get(verse.verseNumber);
        if (
          !existing ||
          item.isBundleVerse ||
          (!existing.isBundleVerse && item.recordId === mantra.id)
        ) {
          versesByNumber.set(verse.verseNumber, item);
        }
      });
    }

    return [...versesByNumber.values()].sort(
      (left, right) => left.verseNumber - right.verseNumber,
    );
  }, [mantra, siblingMantras]);
  useEffect(() => {
    let active = true;
    if (!isVedaMantraRoute) {
      setLiveMantraTree(null);
      return () => { active = false; };
    }
    const vedaSlug = liveMantra?.vedaId || subject;
    if (!vedaSlug) {
      setLiveMantraTree(null);
      return () => { active = false; };
    }
    VedicLibraryService.getVedaBySlug(vedaSlug).then((result) => {
      if (active) setLiveMantraTree(result?.isLive ? result.treeNode : null);
    }).catch(() => { if (active) setLiveMantraTree(null); });
    return () => { active = false; };
  }, [isVedaMantraRoute, liveMantra?.vedaId, subject]);
  const findLiveTreeNode = (node, targetId, ancestors = []) => {
    if (!node) return null;
    if (node.id === targetId || node.slug === targetId) return { node, ancestors };
    for (const child of node.children || []) {
      const match = findLiveTreeNode(child, targetId, [...ancestors, node]);
      if (match) return match;
    }
    return null;
  };
  const hierarchyMatch = useMemo(
    () =>
      mantra.nodeId
        ? isVedaMantraRoute
          ? liveMantraTree
            ? findLiveTreeNode(liveMantraTree, VEDA_NODE_ID_ALIASES[mantra.nodeId] || mantra.nodeId)
            : null
          : findNodeById(VEDA_NODE_ID_ALIASES[mantra.nodeId] || mantra.nodeId)
        : null,
    [isVedaMantraRoute, mantra.nodeId, liveMantraTree],
  );
  const sectionNode = hierarchyMatch?.node;
  const hierarchyAncestors = hierarchyMatch?.ancestors || [];
  const sectionParentNode =
    hierarchyAncestors[hierarchyAncestors.length - 1] || null;
  const sectionContextNode =
    hierarchyAncestors[hierarchyAncestors.length - 2] || null;
  const sectionContextOptions = sectionContextNode?.children || [];
  const sectionOptions = sectionParentNode?.children || [];
  const selectedLanguageHasCompleteTranslations = availableSuktaMantras.every((item) =>
    Boolean((isHindi ? item.hindiTranslation : item.englishTranslation)?.trim()),
  );
  const currentVerseNumber =
    selectedVerseNumber ||
    Number(getMantraVerseNumber(requestedReference)) ||
    Number(getMantraVerseNumber(mantra.mantraNumber));
  useEffect(() => {
    const routeVerseNumber =
      Number(getMantraVerseNumber(requestedReference)) ||
      Number(getMantraVerseNumber(mantra.mantraNumber));
    if (!routeVerseNumber) return;

    document
      .getElementById(`sukta-verse-${routeVerseNumber}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [mantraId, mantra.mantraNumber, requestedReference]);

  const currentAvailableIndex = availableSuktaMantras.findIndex(
    (item) => item.verseNumber === currentVerseNumber,
  );
  const previousAvailableMantra =
    currentAvailableIndex > 0
      ? availableSuktaMantras[currentAvailableIndex - 1]
      : null;
  const nextAvailableMantra =
    currentAvailableIndex >= 0 &&
    currentAvailableIndex < availableSuktaMantras.length - 1
      ? availableSuktaMantras[currentAvailableIndex + 1]
      : null;
  const selectAvailableVerse = (item) => {
    if (!item) return;
    if (item.recordId !== mantra.id && !item.isBundleVerse) {
      navigate(`/library/mantra/${item.recordId}`);
      return;
    }

    if (item.isBundleVerse && item.recordId !== mantra.id) {
      navigate(`/library/mantra/${item.recordId}`);
    }
    setSelectedVerseNumber(item.verseNumber);
    document
      .getElementById(`sukta-verse-${item.verseNumber}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    let active = true;
    VedicLibraryService.searchMantras({
      query: finderQuery,
      vedaId: finderVeda,
      page: 1,
      limit: 100,
      apiOnly: true,
    }).then((result) => {
      if (active) setFinderMantras(result?.isLive ? result.mantras || [] : []);
    }).catch(() => { if (active) setFinderMantras([]); });
    return () => { active = false; };
  }, [finderQuery, finderVeda]);

  const matchingMantras = useMemo(() => {
    return finderMantras.filter((m) => {
      if (finderVeda !== "all" && m.vedaId !== finderVeda) return false;
      if (finderDeity !== "all") {
        const d = `${m.devata || ""} ${m.textName || ""}`.toLowerCase();
        if (finderDeity === "shiva" && !d.includes("शिव") && !d.includes("रुद्र") && !d.includes("shiva") && !d.includes("त्र्यम्बक")) return false;
        if (finderDeity === "vishnu" && !d.includes("विष्णु") && !d.includes("पुरुष") && !d.includes("narayan") && !d.includes("कृष्ण")) return false;
        if (finderDeity === "devi" && !d.includes("गायत्री") && !d.includes("देवी") && !d.includes("सविता") && !d.includes("सरस्वती") && !d.includes("लक्ष्मी") && !d.includes("भूमि")) return false;
        if (finderDeity === "surya" && !d.includes("सूर्य") && !d.includes("सविता") && !d.includes("आदित्य") && !d.includes("भास्कर")) return false;
        if (finderDeity === "agni" && !d.includes("अग्नि") && !d.includes("यज्ञ") && !d.includes("सोम") && !d.includes("पलाश")) return false;
      }
      if (!finderQuery.trim()) return true;
      const q = finderQuery.toLowerCase().trim();
      return (
        (m.id && m.id.toLowerCase().includes(q)) ||
        (m.textName && m.textName.toLowerCase().includes(q)) ||
        (m.sectionRef && m.sectionRef.toLowerCase().includes(q)) ||
        (m.sanskrit && m.sanskrit.toLowerCase().includes(q)) ||
        (m.hindiTranslation && m.hindiTranslation.toLowerCase().includes(q)) ||
        (m.rishi && m.rishi.toLowerCase().includes(q)) ||
        (m.devata && m.devata.toLowerCase().includes(q))
      );
    });
  }, [finderMantras, finderQuery, finderDeity]);

  // Audio wave ticker animation when speaking
  useEffect(() => {
    if (!isPlayingSpeech || isPausedSpeech) return;
    const interval = setInterval(() => {
      setAudioWaveTick((t) => (t + 1) % 100);
    }, 120);
    return () => clearInterval(interval);
  }, [isPlayingSpeech, isPausedSpeech]);

  // Web Speech API Pronunciation Engine
  const handleToggleSpeech = () => {
    if (!window.speechSynthesis) {
      triggerToast("आपके ब्राउज़र में स्पीच सिंथेसिस उपलब्ध नहीं है।");
      return;
    }

    if (isPlayingSpeech) {
      if (isPausedSpeech) {
        window.speechSynthesis.resume();
        setIsPausedSpeech(false);
      } else {
        window.speechSynthesis.pause();
        setIsPausedSpeech(true);
      }
      return;
    }

    window.speechSynthesis.cancel();

    const textToSpeak =
      speechTarget === "hindi"
        ? mantra.hindiTranslation
        : cleanSanskritForSpeech(mantra.sanskrit);

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = speechRate;
    utterance.lang = speechTarget === "hindi" ? "hi-IN" : "hi-IN"; // hi-IN delivers great Sanskrit pronunciation

    // Attempt to pick optimal Indian or Hindi voice
    const voices = window.speechSynthesis.getVoices();
    const optimalVoice = voices.find(
      (v) => v.lang.startsWith("hi") || v.lang.startsWith("sa") || v.name.includes("India")
    );
    if (optimalVoice) {
      utterance.voice = optimalVoice;
    }

    utterance.onstart = () => {
      setIsPlayingSpeech(true);
      setIsPausedSpeech(false);
    };

    utterance.onend = () => {
      setIsPlayingSpeech(false);
      setIsPausedSpeech(false);
    };

    utterance.onerror = () => {
      setIsPlayingSpeech(false);
      setIsPausedSpeech(false);
    };

    utterance.onpause = () => setIsPausedSpeech(true);
    utterance.onresume = () => setIsPausedSpeech(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleStopSpeech = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingSpeech(false);
    setIsPausedSpeech(false);
  };

  const handleChangeSpeechRate = (newRate) => {
    setSpeechRate(newRate);
    if (isPlayingSpeech) {
      handleStopSpeech();
      triggerToast(`उच्चारण गति: ${newRate}x सेट की गई। पुनः सुनें।`);
    }
  };

  // Japa Recitation Counter Logic
  const handleIncrementJapa = () => {
    const newCount = japaCount + 1;
    setJapaCount(newCount);

    if (japaSound) {
      playTempleChime(528, newCount >= japaTarget ? 108 : 1);
    }

    // Update today total
    const todayKey = `veda_japa_${new Date().toISOString().slice(0, 10)}`;
    const newToday = todayTotalJapa + 1;
    setTodayTotalJapa(newToday);
    localStorage.setItem(todayKey, String(newToday));

    if (newCount === japaTarget) {
      triggerToast(`॥ ${japaTarget} जप पूर्ण • ॐ तत्सत् ॥`);
    }
  };

  const handleResetJapa = () => {
    setJapaCount(0);
    triggerToast("जप माला रीसेट की गई।");
  };

  // Keyboard navigation & Shortcuts (← / → / Space / Esc / F)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

      if (e.key === "ArrowLeft" && mantra.previousId) {
        e.preventDefault();
        navigate(isVedaMantraRoute ? `/library/veda/${subject}/mantra/${mantra.previousId}` : `/library/mantra/${mantra.previousId}`);
      } else if (e.key === "ArrowRight" && mantra.nextId) {
        e.preventDefault();
        navigate(isVedaMantraRoute ? `/library/veda/${subject}/mantra/${mantra.nextId}` : `/library/mantra/${mantra.nextId}`);
      } else if (e.code === "Space" && showJapa) {
        e.preventDefault();
        handleIncrementJapa();
      } else if (e.key === "Escape") {
        setShowFinder(false);
        setShowFavorites(false);
      } else if (e.key.toLowerCase() === "f" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setFocusMode((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mantra, navigate, showJapa, japaCount, japaTarget, japaSound, todayTotalJapa, isVedaMantraRoute, subject]);

  // Fullscreen Handler
  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(() => {});
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      }).catch(() => {});
    }
  };

  // 1-Click Copy with Scholarly Citation
  const handleCopyMantra = () => {
    const textToCopy = `॥ ॐ ॥
${mantra.sanskrit}

— मंत्र ${mantra.mantraNumber}
ऋषि: ${mantra.rishi || "वैदिक ऋषि"} | देवता: ${mantra.devata || "परमेश्वर"} | छन्द: ${mantra.chhanda || "वैदिक छन्द"}

सरल हिन्दी भावार्थ:
${mantra.hindiTranslation}

English Translation:
${mantra.englishTranslation || ""}

सरल हिंग्लिश व्याख्या:
${mantra.hinglishTranslation || ""}

स्रोत: Veda Library — https://vedalibrary.org`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    triggerToast("मंत्र पूर्ण शास्त्रीय संदर्भ सहित कॉपी किया गया!");
    setTimeout(() => setCopied(false), 2200);
  };

  // Bookmark / Favorite Toggle
  const isBookmarked = favoritesList.includes(mantra.id);
  const handleToggleFavorite = () => {
    let updated;
    if (isBookmarked) {
      updated = favoritesList.filter((id) => id !== mantra.id);
      triggerToast("मंत्र पसंदीदा सूची से हटाया गया।");
    } else {
      updated = [...favoritesList, mantra.id];
      triggerToast("मंत्र पसंदीदा सूची में सहेजा गया!");
    }
    setFavoritesList(updated);
    localStorage.setItem("veda_library_favorites", JSON.stringify(updated));
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: isHindi
            ? `${getMantraDisplayTextName(mantra.textName)} - मंत्र ${mantra.mantraNumber}`
            : `${mantraDisplayTextName} - Mantra ${displayMantraNumber}`,
          text: `${mantra.sanskrit}\n\n${mantra.hindiTranslation}`,
          url: window.location.href
        })
        .catch(() => {});
    } else {
      handleCopyMantra();
    }
  };

  // Padapatha filtered list
  const filteredPadapatha = useMemo(() => {
    if (!mantra.padapatha) return [];
    if (!padapathaFilter.trim()) return mantra.padapatha;
    const q = padapathaFilter.toLowerCase().trim();
    return mantra.padapatha.filter(
      (p) =>
        (p.word && p.word.toLowerCase().includes(q)) ||
        (p.meaning && p.meaning.toLowerCase().includes(q))
    );
  }, [mantra.padapatha, padapathaFilter]);

  // Construct Synthetic Prose Order (अन्वय - Anvaya) if not directly supplied
  const syntheticAnvaya = useMemo(() => {
    if (mantra.anvaya) return mantra.anvaya;
    if (mantra.padapatha && mantra.padapatha.length > 0) {
      return `${mantra.padapatha.map((p) => p.word).join(" ")} ${isHindi ? "इति अन्वयक्रमः।" : "(word-by-word order)"}`;
    }
    return mantra.sanskrit;
  }, [mantra]);

  // Split Sanskrit verse into interactive word tokens
  const renderedSanskritTokens = useMemo(() => {
    const lines = (mantra.sanskrit || "").split("\n");
    return lines.map((line, lineIdx) => {
      const tokens = line.split(/(\s+|[।॥])/);
      return (
        <span key={lineIdx} className="block my-1">
          {tokens.map((token, tokIdx) => {
            const trimmed = token.trim();
            if (!trimmed || trimmed === "।" || trimmed === "॥") {
              return (
                <span
                  key={tokIdx}
                  className={trimmed === "।" || trimmed === "॥" ? "text-[var(--veda-gold-500)] font-bold px-0.5 select-none" : ""}
                >
                  {token}
                </span>
              );
            }

            const normToken = normalizeWordForMatching(trimmed);
            // Check if matches active hovered word
            const isMatched =
              activeWordMatch &&
              (normalizeWordForMatching(activeWordMatch) === normToken ||
                normToken.includes(normalizeWordForMatching(activeWordMatch)) ||
                normalizeWordForMatching(activeWordMatch).includes(normToken));

            // Find matching padapatha
            const matchingPada = (mantra.padapatha || []).find((p) => {
              const pNorm = normalizeWordForMatching(p.word);
              return pNorm === normToken || normToken.includes(pNorm) || pNorm.includes(normToken);
            });

            return (
              <span role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                key={tokIdx}
                onClick={() => {
                  setActiveWordMatch((prev) => (prev === trimmed ? null : trimmed));
                }}
                onMouseEnter={() => setActiveWordMatch(trimmed)}
                onMouseLeave={() => setActiveWordMatch((prev) => (prev === trimmed ? null : prev))}
                title={matchingPada ? `${matchingPada.word} : ${matchingPada.meaning}` : trimmed}
                className={`transition-[color,background-color,border-color,box-shadow,transform] duration-200 cursor-pointer inline-block rounded-md px-1 py-0.5 mx-0.5 ${
                  isMatched
                    ? themeObj.highlightWord
                    : "hover:bg-amber-500/20 hover:scale-105"
                }`}
              >
                {token}
              </span>
            );
          })}
        </span>
      );
    });
  }, [mantra.sanskrit, mantra.padapatha, activeWordMatch, themeObj]);

  // Mala progress percentage & circumference
  const malaProgress = Math.min(100, Math.round((japaCount / japaTarget) * 100));
  const circleRadius = 42;
  const circleCircumference = 2 * Math.PI * circleRadius;
  const strokeOffset = circleCircumference - (malaProgress / 100) * circleCircumference;

  // Dynamic SEO metadata calculation (Document Section 11 & Mantra Specification)
  const vedaDisplayName = isHindi
    ? mantra.vedaName || "वेद संहिता"
    : VEDA_ENGLISH_NAMES[mantra.vedaId] ||
      mantra.enVedaName ||
      mantra.vedaName ||
      "Veda Samhita";
  const displayMantraNumber = isHindi
    ? mantra.mantraNumber
    : toArabicDigits(mantra.mantraNumber);
  const mantraDisplayTextName = getMantraDisplayTextName(
    isHindi
      ? mantra.textName || "वैदिक मंत्र"
      : mantra.enTextName ||
          sectionNode?.enName ||
          VEDA_ENGLISH_NAMES[mantra.vedaId] ||
          mantra.textName ||
          "Vedic mantra",
  );
  const mantraDisplayTitle = getMantraDisplayTextName(
    isHindi
      ? mantra.title ||
          `${mantraDisplayTextName}${mantra.mantraNumber ? ` • मंत्र ${mantra.mantraNumber}` : ""}`
      : mantra.enTitle ||
          `${mantraDisplayTextName}${displayMantraNumber ? ` • Mantra ${displayMantraNumber}` : ""}`,
  );

  const seoTitle = isHindi
    ? `${mantraDisplayTitle} — देवता: ${mantra.devata || "वैदिक"}, ऋषि: ${mantra.rishi || "वैदिक"} (${mantra.vedaName || "वेद"}) | Veda Library`
    : `${mantraDisplayTitle} — ${vedaDisplayName} | Veda Library`;

  const seoDescription = (
    isHindi
      ? `${mantraDisplayTitle} — मूल संस्कृत देवनागरी ऋचा, पद-पाठ, अन्वय, हिन्दी एवं English भावार्थ। देवता: ${mantra.devata || "वैदिक"}, ऋषि: ${mantra.rishi || "वैदिक"}, छन्द: ${mantra.chhandas || "वैदिक"} | Veda Library`
      : `${mantraDisplayTitle} — Sanskrit Vedic verse with transliteration and English meaning. ${vedaDisplayName} | Veda Library`
  )
    .trim()
    .slice(0, 160);

  const canonicalPath = `/library/mantra/${mantra.id || mantraId}`;

  const breadcrumbElements = [
    {
      "@type": "ListItem",
      position: 1,
      name: "होम (Home)",
      item: "https://library.vedastructure.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "वेद लाइब्रेरी (Veda Library)",
      item: "https://library.vedastructure.com/library",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "वेद (The Vedas)",
      item: "https://library.vedastructure.com/library/veda",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: mantra.vedaName || "वैदिक संहिता",
      item: `https://library.vedastructure.com/library/veda/${mantra.vedaId || "rigveda"}`,
    },
    {
      "@type": "ListItem",
      position: 5,
      name: mantraDisplayTitle,
      item: `https://library.vedastructure.com${canonicalPath}`,
    },
  ];

  const jsonLdSchema = [
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbElements,
    },
    {
      "@type": "CreativeWork",
      name: mantraDisplayTitle,
      headline: mantraDisplayTitle,
      text: mantra.sanskrit,
      inLanguage: ["sa", "hi", "en"],
      genre: "Vedic Mantra / Shloka",
      url: `https://library.vedastructure.com${canonicalPath}`,
      about: {
        "@type": "Thing",
        name: mantra.devata || "वैदिक देवता",
        description: `उपास्य देवता: ${mantra.devata || "वैदिक"}`,
      },
      creator: {
        "@type": "Person",
        name: mantra.rishi || "वैदिक ऋषि",
        jobTitle: "मन्त्र द्रष्टा ऋषि",
      },
      isPartOf: {
        "@type": "Book",
        name: mantra.vedaName || "वेद संहिता",
        isPartOf: {
          "@type": "WebSite",
          name: "Veda Library",
          url: "https://library.vedastructure.com/",
        },
      },
      publisher: {
        "@type": "Organization",
        name: "Veda Library",
        url: "https://library.vedastructure.com/",
      },
      description:
        mantra.hindiTranslation ||
        mantra.englishTranslation ||
        "वैदिक ऋचा एवं भावार्थ",
    },
    {
      "@type": "ItemPage",
      name: seoTitle,
      url: `https://library.vedastructure.com${canonicalPath}`,
      description: seoDescription,
    },
  ];

  if (isVedaMantraRoute && mantraLoading) {
    return <GlobalLoading label={isHindi ? "वेद पाठ लोड हो रहा है…" : "Loading Veda text…"} />;
  }

  if (isVedaMantraRoute && (!liveMantra || !liveReferenceMatches)) {
    return (
      <div className="grid min-h-[65vh] place-items-center bg-[var(--veda-cream-100)] px-4 py-12 text-[var(--veda-ink-900)]">
        <section className="max-w-lg rounded-2xl border border-[#E3D3B3] bg-[var(--veda-surface)] p-8 text-center shadow-xs space-y-4" role="alert">
          <div className="w-12 h-12 rounded-full bg-[var(--veda-cream-100)] border border-[#E3D3B3] text-[var(--veda-red-800)] flex items-center justify-center mx-auto">
            <BookOpen className="w-6 h-6" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[var(--veda-red-800)]">
            {isHindi ? "यह पाठ उपलब्ध नहीं है" : "This text is unavailable"}
          </h1>
          <p className="text-sm leading-6 text-[#6B5A4A]">
            {isHindi
              ? "वेद की पाठ सूची से कोई दूसरा पाठ चुनें।"
              : "Choose another text from the Veda index."}
          </p>
          <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#E3D3B3] bg-[var(--veda-cream-150)] hover:border-[var(--veda-red-800)] text-[var(--veda-ink-900)] px-4 py-2 text-sm font-bold transition-colors cursor-pointer"
            >
              {isHindi ? "पिछले पृष्ठ पर लौटें" : "Go back"}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/library/veda/${liveMantra?.vedaId || subject || ""}`)}
              className="min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white px-4 py-2 text-sm font-bold transition-colors cursor-pointer"
            >
              {isHindi ? "वेद की पाठ सूची देखें" : "Browse the Veda index"}
            </button>
          </div>
        </section>
      </div>
    );
  }

  // ---- Redesigned reader: derived display data (UI only) ----
  const verseMetaSource = getMantraVerses(mantra);
  const uniqueJoin = (key) =>
    [...new Set(verseMetaSource.map((verse) => String(verse?.[key] || "").trim()).filter(Boolean))].join(", ");
  const metaRishi = mantra.rishi || uniqueJoin("rishi");
  const metaDevata = mantra.devata || uniqueJoin("devata");
  const metaChhanda = mantra.chhanda || uniqueJoin("chhanda");
  const verseMetaByNumber = new Map(verseMetaSource.map((verse) => [verse.verseNumber, verse]));
  const heroImage = VEDA_BANNERS[mantra.vedaId] || bannerSanctum;
  const vedaHomePath = `/library/veda/${mantra.vedaId || subject || "rigveda"}`;
  const stripLeadingNumber = (value = "") => String(value).replace(/^[\d\u0966-\u096f]+\.\s*/, "").trim();
  const suktaTitle =
    stripLeadingNumber(getMantraDisplaySectionName(
      isHindi ? sectionNode?.name || "" : sectionNode?.enName || sectionNode?.name || "",
    )) || mantraDisplayTextName;
  const mandalaLabel = sectionParentNode ? getVedaNavigationLabel(sectionParentNode) : "";
  const suktaLabel = sectionNode ? getVedaNavigationLabel(sectionNode) : "";
  const locationLine = [
    mandalaLabel && `${isHindi ? "मण्डल" : "Mandala"} ${mandalaLabel}`,
    suktaLabel && `${isHindi ? "सूक्त" : "Sukta"} ${suktaLabel}`,
  ].filter(Boolean).join(" · ");
  const sectionIndex = sectionNode ? sectionOptions.findIndex((node) => node.id === sectionNode.id) : -1;
  const previousSection = sectionIndex > 0
    ? [...sectionOptions.slice(0, sectionIndex)].reverse().find((node) => {
        const id = findFirstMantraId(node);
        return id && !unavailableMantraIds.has(id);
      }) || null
    : null;
  const nextSection = sectionIndex >= 0
    ? sectionOptions.slice(sectionIndex + 1).find((node) => {
        const id = findFirstMantraId(node);
        return id && !unavailableMantraIds.has(id);
      }) || null
    : null;
  const goToSection = async (node) => {
    const firstMantraId = node && findFirstMantraId(node);
    if (!firstMantraId || unavailableMantraIds.has(firstMantraId)) {
      triggerToast(isHindi ? "इस खंड में अभी कोई मंत्र उपलब्ध नहीं है।" : "No mantras are available in this section yet.");
      return;
    }
    if (isVedaMantraRoute) {
      setCheckingSectionId(node.id);
      try {
        const check = await VedicLibraryService.getMantraById(firstMantraId, { apiOnly: true });
        if (!check?.isLive || !check?.mantra) {
          setUnavailableMantraIds((prev) => {
            const next = new Set(prev);
            next.add(firstMantraId);
            return next;
          });
          triggerToast(isHindi ? "यह खंड अभी उपलब्ध नहीं है।" : "This section is not available yet.");
          return;
        }
      } catch {
        triggerToast(isHindi ? "यह खंड अभी उपलब्ध नहीं है।" : "This section is not available yet.");
        return;
      } finally {
        setCheckingSectionId(null);
      }
    }
    navigate(`/library/veda/${subject}/mantra/${firstMantraId}`);
  };
  const getVerseMeaning = (item) => {
    const english = String(item.englishTranslation || "").trim();
    const hindi = String(item.hindiTranslation || "").trim();
    const placeholder = /शीघ्र उपलब्ध/;
    if (isHindi) return hindi && !placeholder.test(hindi) ? { text: hindi, hindi: true } : null;
    if (english) return { text: english, hindi: false };
    return hindi && !placeholder.test(hindi) ? { text: hindi, hindi: true } : null;
  };
  const handleCopyVerse = (item) => {
    const meaning = getVerseMeaning(item);
    navigator.clipboard?.writeText(
      `${item.sanskrit}${meaning ? `\n\n${meaning.text}` : ""}\n\n— ${vedaDisplayName} ${item.mantraNumber || ""}`.trim(),
    );
    triggerToast(isHindi ? `मंत्र ${item.verseNumber} कॉपी किया गया` : `Verse ${item.verseNumber} copied`);
  };
  const isSpeaking = isPlayingSpeech && !isPausedSpeech;
  const iconButton =
    "inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E3D3B3] bg-white text-[var(--veda-red-800)] transition-colors hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-gold-500)]";
  const selectClass =
    "min-h-11 w-full rounded-lg border border-[#E3D3B3] bg-white px-3 text-sm font-semibold text-[var(--veda-ink-900)] focus:border-[var(--veda-gold-500)] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)]/30";

  const renderNavigator = () => (
    <div className="space-y-5">
      {sectionParentNode && sectionNode && (
        <div className="space-y-4">
          {sectionContextOptions.filter((node) => node.nodeType === sectionParentNode.nodeType && (node.nodeType !== "MANDALA" || /^\d+$/.test(String(getVedaNavigationLabel(node))))).length > 1 && (
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#6B5A4A]">
                {sectionParentNode.nodeType === "MANDALA"
                  ? (isHindi ? "मण्डल चुनें" : "Mandala")
                  : (isHindi ? "संहिता / पाठ" : "Samhita / text")}
              </p>
              <div role="tablist" aria-label={isHindi ? "मण्डल" : "Mandala"} className="flex gap-2 overflow-x-auto pb-1 lg:grid lg:grid-cols-5 lg:overflow-visible">
                {sectionContextOptions.filter((node) => node.nodeType === sectionParentNode.nodeType && (node.nodeType !== "MANDALA" || /^\d+$/.test(String(getVedaNavigationLabel(node))))).map((node) => {
                  const active = node.id === sectionParentNode.id;
                  const firstId = findFirstMantraId(node);
                  const available = Boolean(firstId) && !unavailableMantraIds.has(firstId);
                  const isChecking = checkingSectionId === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      disabled={!available || isChecking}
                      title={available ? undefined : (isHindi ? "अभी उपलब्ध नहीं" : "Not available yet")}
                      onClick={() => !active && goToSection(node)}
                      className={`h-11 min-w-11 shrink-0 rounded-lg border text-sm font-bold transition-colors ${
                        active
                          ? "border-[var(--veda-red-800)] bg-[var(--veda-red-800)] text-white shadow-sm"
                          : available
                            ? "border-[#E3D3B3] bg-[#FFFBF3] text-[var(--veda-ink-900)] hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)]"
                            : "cursor-not-allowed border-dashed border-[#E3D3B3] bg-transparent text-[#B9A88E]"
                      } ${isChecking ? "opacity-60" : ""}`}
                    >
                      {getVedaNavigationLabel(node)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          {sectionOptions.length > 0 && (
            <div>
              <p className="mb-2 flex items-baseline justify-between text-xs font-bold uppercase tracking-wide text-[#6B5A4A]">
                <span>
                  {String(sectionNode.nodeType).toUpperCase() === "SUKTA"
                    ? (isHindi ? "सूक्त" : "Suktas")
                    : isHindi ? sectionNode.badge || "खंड" : sectionNode.enBadge || "Sections"}
                </span>
                <span className="font-semibold normal-case tracking-normal text-[#9A8873]">
                  {sectionOptions.filter((node) => node.id === sectionNode.id || findFirstMantraId(node)).length}/{sectionOptions.length} {isHindi ? "उपलब्ध" : "available"}
                </span>
              </p>
              <ul className="flex gap-2 overflow-x-auto pb-1 lg:max-h-64 lg:flex-col lg:gap-1 lg:overflow-y-auto lg:overflow-x-visible lg:pr-1">
                {sectionOptions.map((node) => {
                  const active = node.id === sectionNode.id;
                  const name = stripLeadingNumber(getMantraDisplaySectionName(isHindi ? node.name : node.enName || node.name));
                  const number = getVedaNavigationLabel(node);
                  const firstId = findFirstMantraId(node);
                  const available = active || (Boolean(firstId) && !unavailableMantraIds.has(firstId));
                  return (
                    <li key={node.id} className="shrink-0">
                      <button
                        type="button"
                        aria-current={active ? "page" : undefined}
                        disabled={!available || checkingSectionId === node.id}
                        title={available ? undefined : (isHindi ? "अभी उपलब्ध नहीं" : "Not available yet")}
                        onClick={() => !active && goToSection(node)}
                        className={`flex min-h-10 w-full items-center gap-2.5 rounded-lg border px-2.5 py-1.5 text-left text-sm transition-colors ${
                          active
                            ? "border-[var(--veda-gold-500)] bg-[#FFF1D6] font-bold text-[#5A0B10]"
                            : !available
                              ? "cursor-not-allowed border-dashed border-[#E3D3B3] text-[#B9A88E] lg:border-transparent"
                              : "border-[#EADBC0] bg-white text-[var(--veda-ink-900)] hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)] lg:border-transparent"
                        }`}
                      >
                        <span className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 text-xs font-bold ${active ? "bg-[var(--veda-red-800)] text-white" : "bg-[#FBEBD0] text-[var(--veda-red-800)]"}`}>
                          {number}
                        </span>
                        <span className="whitespace-nowrap lg:truncate">{name && name !== number && !/^(Sukta|सूक्त)\s/.test(name) ? name : (isHindi ? `सूक्त ${number}` : `Sukta ${number}`)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="hidden border-t border-[#EADBC0] pt-4 lg:block">
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#6B5A4A]">
          {isHindi ? "पठन सेटिंग" : "Reading"}
        </p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setFontSizeIndex((size) => Math.max(0, size - 1))} disabled={fontSizeIndex <= 0} aria-label={isHindi ? "अक्षर छोटे करें" : "Decrease text size"} className="h-10 w-10 rounded-lg border border-[#E3D3B3] bg-white font-bold text-[var(--veda-ink-900)] hover:border-[var(--veda-gold-500)] disabled:opacity-40">A−</button>
          <button type="button" onClick={() => setFontSizeIndex((size) => Math.min(FONT_SIZES.length - 1, size + 1))} disabled={fontSizeIndex >= FONT_SIZES.length - 1} aria-label={isHindi ? "अक्षर बड़े करें" : "Increase text size"} className="h-10 w-10 rounded-lg border border-[#E3D3B3] bg-white font-bold text-[var(--veda-ink-900)] hover:border-[var(--veda-gold-500)] disabled:opacity-40">A+</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--veda-cream-100)] pb-16 font-sans text-[var(--veda-ink-900)] selection:bg-[var(--veda-gold-500)]/30">
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonical={canonicalPath}
        schema={jsonLdSchema}
        keywords={[
          mantraDisplayTitle,
          mantra.devata,
          mantra.rishi,
          mantra.chhandas,
          mantra.vedaName,
          "वैदिक मंत्र",
          "ऋचा",
          "Veda Library",
        ].filter(Boolean)}
      />
      {toastMessage && (
        <div className="fixed left-1/2 top-[calc(var(--site-header-height,4rem)+1rem)] z-50 -translate-x-1/2" role="status">
          <div className="flex items-center gap-2 rounded-full border border-[var(--veda-gold-500)] bg-[var(--veda-red-800)] px-4 py-2.5 text-sm font-semibold text-white shadow-lg">
            <Check className="h-4 w-4 shrink-0 text-[#F3D28A]" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* HERO — matching Reference Image 3 Middle-Right (Rigveda 1.1 Agni Sukta) */}
      <header className="reading-hero relative overflow-hidden bg-[#FBEFD5] border-b border-[#E3D3B3]">
        <div className="absolute inset-y-0 right-0 w-full md:w-[58%]" aria-hidden="true">
          <img src={heroImage} alt="" className="h-full w-full object-cover object-center" />
          <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,#FBEFD5_0%,rgba(251,239,213,0.9)_18%,rgba(251,239,213,0)_42%)]" />
          <div className="md:hidden absolute inset-0 bg-gradient-to-b from-black/52 via-black/42 to-black/58" />
        </div>

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 pt-3 pb-6 md:pt-5 md:pb-12 min-h-[195px] md:min-h-0 flex flex-col justify-center">
          <Breadcrumb
            items={[
              { label: isHindi ? "होम" : "Home", path: "/" },
              { label: isHindi ? "वेद" : "The Vedas", path: "/category/vedas" },
              {
                label: isHindi
                  ? mantra.vedaName || "वेद"
                  : (VEDA_ENGLISH_NAMES[mantra.vedaId] || "Veda").replace(" Samhita", ""),
                path: vedaHomePath,
              },
              { label: locationLine || suktaTitle },
            ]}
          />

          <div className="mt-3 md:mt-5 max-w-[540px]">
            <p className="text-sm font-semibold text-[#FCE8B8] md:text-[#8A5A00] drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)] md:drop-shadow-none">
              {vedaDisplayName}{locationLine ? ` · ${locationLine}` : ""}
            </p>
            <h1 className={`mt-1 md:mt-1.5 text-[26px] sm:text-[38px] font-bold leading-[1.2] md:leading-[1.1] text-[var(--veda-cream-50)] md:text-[var(--veda-red-800)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] md:drop-shadow-none ${isHindi ? "font-devanagari" : "font-serif"}`}>
              {suktaTitle}
            </h1>

            <dl className="mt-4 flex flex-wrap gap-2.5 text-sm">
              {[
                [isHindi ? "ऋषि" : "Rishi", metaRishi],
                [isHindi ? "देवता" : "Devata", metaDevata],
                [isHindi ? "छन्द" : "Chandas", metaChhanda],
              ].filter(([, value]) => value).map(([label, value]) => (
                <div key={label} className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#E3D3B3] bg-[var(--veda-surface)]/95 px-3.5 py-2 shadow-2xs">
                  <dt className="text-[12px] font-bold uppercase tracking-wide text-[#8A5A00]">{label}:</dt>
                  <dd className="text-[13.5px] font-semibold text-[var(--veda-ink-900)]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>

      {/* 2-COLUMN MAIN CONTENT (Left Reader + Right On This Page Sidebar) */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT MAIN COLUMN */}
          <div className="lg:col-span-8 min-w-0 space-y-6">
            {/* Ornamental Sukta / Mantra Box */}
            <section id="section-mantra" aria-label={isHindi ? "मंत्र" : "Verses"} className="scroll-mt-24 rounded-[16px] border-2 border-[var(--veda-gold-500)]/70 bg-[var(--veda-surface)] p-5 sm:p-8 shadow-[0_4px_16px_rgba(120,60,10,0.08)]">
              <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#EFE3CB]">
                <span className="text-[13px] font-bold uppercase tracking-wider text-[#8A5A00]">
                  {availableSuktaMantras.length} {isHindi ? "मंत्र" : "verses"}
                </span>
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => setFontSizeIndex((size) => Math.max(0, size - 1))} disabled={fontSizeIndex <= 0} aria-label={isHindi ? "अक्षर छोटे करें" : "Decrease text size"} className="h-8 w-8 rounded-lg border border-[#E3D3B3] bg-[var(--veda-cream-150)] text-xs font-bold text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)] disabled:opacity-40 cursor-pointer">A−</button>
                  <button type="button" onClick={() => setFontSizeIndex((size) => Math.min(FONT_SIZES.length - 1, size + 1))} disabled={fontSizeIndex >= FONT_SIZES.length - 1} aria-label={isHindi ? "अक्षर बड़े करें" : "Increase text size"} className="h-8 w-8 rounded-lg border border-[#E3D3B3] bg-[var(--veda-cream-150)] text-xs font-bold text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)] disabled:opacity-40 cursor-pointer">A+</button>
                </div>
              </div>

              <div className="space-y-5">
                {availableSuktaMantras.map((item) => (
                  <p
                    id={`sukta-verse-${item.verseNumber}`}
                    key={`${item.recordId}-${item.verseNumber}`}
                    className={`scroll-mt-28 whitespace-pre-line rounded-lg text-center font-shloka font-semibold text-[var(--veda-ink-900)] ${currentFontSize.cls} ${currentFontSize.lineCls}`}
                  >
                    {item.sanskrit}
                  </p>
                ))}
              </div>

              {/* Audio + Action Bar */}
              <div className="mt-7 pt-4 border-t border-[#EFE3CB] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleSpeech}
                    className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[13.5px] font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    {isSpeaking ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    {isSpeaking ? (isHindi ? "रोकें" : "Pause") : isPausedSpeech ? (isHindi ? "जारी रखें" : "Resume") : (isHindi ? "सूक्त सुनें" : "Play Audio")}
                  </button>
                  {isPlayingSpeech && (
                    <button type="button" onClick={handleStopSpeech} aria-label={isHindi ? "बंद करें" : "Stop"} className={iconButton}>
                      <Square className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" onClick={handleCopyMantra} className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-lg border border-[#E3D3B3] bg-[var(--veda-cream-150)] hover:border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[13px] font-semibold cursor-pointer">
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? (isHindi ? "कॉपी हुआ" : "Copied") : (isHindi ? "कॉपी" : "Copy Text")}
                  </button>
                  <button type="button" onClick={handleShare} className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-lg border border-[#E3D3B3] bg-[var(--veda-cream-150)] hover:border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[13px] font-semibold cursor-pointer">
                    <Share2 className="h-3.5 w-3.5" />
                    {isHindi ? "साझा करें" : "Share"}
                  </button>
                  <button type="button" onClick={handleToggleFavorite} aria-pressed={isBookmarked} className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-lg border border-[#E3D3B3] bg-[var(--veda-cream-150)] hover:border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[13px] font-semibold cursor-pointer">
                    {isBookmarked ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                    {isBookmarked ? (isHindi ? "सहेजा" : "Saved") : (isHindi ? "बुकमार्क" : "Bookmark")}
                  </button>
                </div>
              </div>
            </section>

            {/* Numbered Sections matching Reference Image 3 Middle-Right */}
            <section id="section-verses-detail" className="scroll-mt-24 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[var(--veda-red-800)] text-white text-[13px] font-bold inline-flex items-center justify-center shrink-0">1</span>
                <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[var(--veda-red-800)]">
                  {isHindi ? "मंत्र एवं भावार्थ" : "Mantra & Translation"}
                </h2>
              </div>
              <div className="space-y-3">
                {availableSuktaMantras.map((item) => {
                  const meaning = getVerseMeaning(item);
                  const hinglish = String(item.hinglishTranslation || "").trim();
                  return (
                    <div key={`detail-${item.recordId}-${item.verseNumber}`} className="rounded-[12px] border border-[#F0DDB4] bg-[#FFFCF5] p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-bold uppercase tracking-wider text-[#8A5A00]">
                          {isHindi ? `मंत्र ${item.verseNumber}` : `Verse ${item.verseNumber}`}
                        </span>
                        <button type="button" onClick={() => handleCopyVerse(item)} className="text-[12px] font-semibold text-[var(--veda-red-800)] hover:underline cursor-pointer">
                          {isHindi ? "कॉपी करें" : "Copy"}
                        </button>
                      </div>
                      <p className="font-shloka text-[17px] leading-relaxed text-[var(--veda-ink-900)] whitespace-pre-line">{item.sanskrit}</p>
                      {meaning && (
                        <p className={`text-[14.5px] leading-relaxed text-[var(--veda-ink-700)] pt-1 border-t border-[#F0DDB4] ${meaning.hindi ? "font-devanagari" : ""}`}>
                          {meaning.text}
                        </p>
                      )}
                      {hinglish && (
                        <p className="text-[13.5px] leading-relaxed text-[#5C4433] pt-1 border-t border-[#F0DDB4]/60">
                          <span className="font-bold text-[#8A5A00] mr-1.5">Hinglish:</span>
                          {hinglish}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* About this sukta */}
            {(metaRishi || metaDevata || metaChhanda) && (
              <section id="section-info" className="scroll-mt-24 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[var(--veda-red-800)] text-white text-[13px] font-bold inline-flex items-center justify-center shrink-0">2</span>
                  <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[var(--veda-red-800)]">
                    {isHindi ? "सूक्त परिचय" : "About This Sukta"}
                  </h2>
                </div>
                <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                  {[
                    { label: isHindi ? "ऋषि" : "Rishi", hint: isHindi ? "मंत्र द्रष्टा" : "Seer of the hymn", value: metaRishi, type: "rishi" },
                    { label: isHindi ? "देवता" : "Deity", hint: isHindi ? "जिनकी स्तुति है" : "Addressed to", value: metaDevata, type: "devata" },
                    { label: isHindi ? "छन्द" : "Metre", hint: isHindi ? "पद्य की लय" : "Poetic metre", value: metaChhanda, type: null },
                  ].map(({ label, hint, value, type }) => (
                    <div key={label} className="flex items-center gap-3 rounded-xl border border-[#EADBC0] bg-[#FFFBF3] p-3">
                      {type && value ? (
                        <VedicEntityImage name={value} type={type} className="h-12 w-12 shrink-0" />
                      ) : (
                        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FBEBD0] text-[#9A6B1F]">
                          <Feather className="h-5 w-5" />
                        </span>
                      )}
                      <div className="min-w-0">
                        <dt className="text-xs font-bold uppercase tracking-wide text-[#8A5A00]">{label}</dt>
                        <dd className="font-semibold leading-normal text-[var(--veda-ink-900)]">{value || "—"}</dd>
                        <dd className="text-xs text-[#6B5A4A]">{hint}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* Previous / next sukta */}
            {(previousSection || nextSection) && (
              <nav aria-label={isHindi ? "पिछला / अगला सूक्त" : "Previous and next sukta"} className="grid gap-3 sm:grid-cols-2">
                {previousSection ? (
                  <button type="button" onClick={() => goToSection(previousSection)} className="group flex min-h-16 items-center gap-3 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 text-left transition-colors hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)] cursor-pointer">
                    <ArrowLeft className="h-5 w-5 shrink-0 text-[var(--veda-red-800)]" />
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-wide text-[#6B5A4A]">{isHindi ? "पिछला सूक्त" : "Previous sukta"}</span>
                      <span className="block font-semibold text-[var(--veda-ink-900)]">{stripLeadingNumber(getMantraDisplaySectionName(isHindi ? previousSection.name : previousSection.enName || previousSection.name)) || getVedaNavigationLabel(previousSection)}</span>
                    </span>
                  </button>
                ) : <span className="hidden sm:block" />}
                {nextSection && (
                  <button type="button" onClick={() => goToSection(nextSection)} className="group flex min-h-16 items-center justify-end gap-3 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 text-right transition-colors hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)] cursor-pointer">
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-wide text-[#6B5A4A]">{isHindi ? "अगला सूक्त" : "Next sukta"}</span>
                      <span className="block font-semibold text-[var(--veda-ink-900)]">{stripLeadingNumber(getMantraDisplaySectionName(isHindi ? nextSection.name : nextSection.enName || nextSection.name)) || getVedaNavigationLabel(nextSection)}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[var(--veda-red-800)]" />
                  </button>
                )}
              </nav>
            )}
          </div>

          {/* RIGHT SIDEBAR: On This Page + Sukta Navigator (matching Reference Image 3 Middle-Right) */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-[calc(var(--site-header-height,4rem)+1rem)]">
            <div className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-hidden shadow-[0_2px_8px_rgba(120,60,10,0.06)]">
              <div className="bg-[var(--veda-red-800)] px-4 py-3 text-white font-serif text-[17px] font-bold">
                {isHindi ? "इस पृष्ठ पर" : "On This Page"}
              </div>
              <ul className="divide-y divide-[#F0DDB4]">
                {[
                  { href: "#section-mantra", label: isHindi ? "मूल मंत्र" : "Mantra" },
                  { href: "#section-verses-detail", label: isHindi ? "मंत्र एवं भावार्थ" : "Translation & Meaning" },
                  (metaRishi || metaDevata || metaChhanda) ? { href: "#section-info", label: isHindi ? "सूक्त परिचय" : "About This Sukta" } : null,
                ].filter(Boolean).map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-[14px] font-medium text-[var(--veda-ink-700)] hover:bg-[var(--veda-cream-150)] hover:text-[var(--veda-red-800)] transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--veda-gold-500)] shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div aria-label={isHindi ? "सूक्त नेविगेशन" : "Sukta navigation"} className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 shadow-[0_2px_8px_rgba(120,60,10,0.06)]">
              {renderNavigator()}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
