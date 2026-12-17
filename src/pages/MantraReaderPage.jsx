import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import SEO from "../components/common/SEO.jsx";
import GlobalLoading from "../components/common/GlobalLoading.jsx";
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
import bannerSanctum from "../assets/images/library/banners/banner-sanctum.png";
import bannerFireRitual from "../assets/images/library/banners/banner-fire-ritual.png";
import bannerKashiGhat from "../assets/images/library/banners/banner-kashi-ghat.png";
import bannerSacredDetails from "../assets/images/library/banners/banner-sacred-details.png";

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
    subName: "Vedic Pure White",
    icon: Sun,
    pageBg: "bg-[#FFF9EF] text-[#2A1A12]",
    headerBg: "bg-white border-[#E3D3B3] text-[#2A1A12]",
    cardBg: "bg-white border-[#E3D3B3] shadow-xs text-[#2A1A12]",
    cardSubtle: "bg-white border-[#E3D3B3] text-[#6B5A4A]",
    sanctuaryBg: "bg-white border-[#E3D3B3] shadow-xs",
    sanctuaryText: "text-[#2A1A12]",
    transliterationColor: "text-[#6B5A4A]",
    accent: "text-[#D9A441]",
    accentBg: "bg-[#7E0F15] text-white font-bold",
    badge: "bg-[#7E0F15] text-white border-[#D9A441] font-bold",
    buttonPrimary: "bg-[#7E0F15] text-white hover:bg-[#D9A441] text-[#2A1A12] font-bold shadow-xs",
    buttonSecondary: "bg-white hover:bg-stone-50 text-[#2A1A12] border-[#E3D3B3] hover:border-[#D9A441] shadow-xs",
    chipBg: "bg-white hover:bg-[#FFF6E0] border-[#E3D3B3] text-[#6B5A4A]",
    chipActive: "bg-[#7E0F15] text-white border-[#D9A441] text-[#2A1A12] font-bold ring-2 ring-[#D9A441]/40 shadow-xs",
    highlightWord: "bg-[#7E0F15] text-white/30 text-[#2A1A12] ring-2 ring-[#D9A441] shadow-xs rounded px-1",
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
    pageBg: "bg-[#FEF7E7] text-[#111827]",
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
  const [isSimpleReading, setIsSimpleReading] = useState(true);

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
        const item = {
          ...record,
          recordId: record.id,
          verseNumber: verse.verseNumber,
          sanskrit: verse.sanskrit,
          hindiTranslation: verse.hindiTranslation || (verses.length > 1 && index > 0 ? "" : record.hindiTranslation),
          englishTranslation: verse.englishTranslation || (verses.length > 1 && index > 0 ? "" : record.englishTranslation),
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
        navigate(`/library/mantra/${mantra.previousId}`);
      } else if (e.key === "ArrowRight" && mantra.nextId) {
        e.preventDefault();
        navigate(`/library/mantra/${mantra.nextId}`);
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
  }, [mantra, navigate, showJapa, japaCount, japaTarget, japaSound, todayTotalJapa]);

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
                  className={trimmed === "।" || trimmed === "॥" ? "text-[#D9A441] font-bold px-0.5 select-none" : ""}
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
              <span
                key={tokIdx}
                onClick={() => {
                  setActiveWordMatch((prev) => (prev === trimmed ? null : trimmed));
                }}
                onMouseEnter={() => setActiveWordMatch(trimmed)}
                onMouseLeave={() => setActiveWordMatch((prev) => (prev === trimmed ? null : prev))}
                title={matchingPada ? `${matchingPada.word} : ${matchingPada.meaning}` : trimmed}
                className={`transition-all duration-200 cursor-pointer inline-block rounded-md px-1 py-0.5 mx-0.5 ${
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
      <main className="grid min-h-[60vh] place-items-center bg-white px-4 py-12 text-[#2A1A12]">
        <section className="max-w-lg text-center" role={mantraLoading ? "status" : "alert"}>
          <h1 className="font-serif text-2xl font-bold">
            {mantraLoading
              ? (isHindi ? "वेद पाठ लोड हो रहा है…" : "Loading Veda text…")
              : (isHindi ? "वेद पाठ उपलब्ध नहीं है" : "Veda text not found")}
          </h1>
          {!mantraLoading && (
            <p className="mt-2 text-sm leading-6 text-[#6B5A4A]">
              {isHindi
                ? "यह पाठ लाइब्रेरी API में नहीं मिला। उपलब्ध वेद संरचना से दूसरा पाठ चुनें।"
                : "This text was not found in the library API. Choose another text from the available Veda structure."}
            </p>
          )}
          <button
            type="button"
            onClick={() => navigate(`/library/veda/${liveMantra?.vedaId || subject || ""}`)}
            className="mt-5 inline-flex rounded-lg bg-[#7E0F15] text-white px-4 py-2 text-sm font-bold hover:bg-[#ffe052]"
          >
            {isHindi ? "वेद संरचना पर लौटें" : "Back to Veda structure"}
          </button>
        </section>
      </main>
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-sans selection:bg-amber-300 selection:text-amber-950 pb-20 sm:pb-12 ${
        themeObj.pageBg
      }`}
    >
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
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-amber-900 text-amber-100 border border-amber-500 shadow-2xl text-xs font-bold">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
      
        <main className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-5 px-4 py-6 sm:px-6 sm:py-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-6">
          <aside className={`order-first rounded-2xl border p-3 sm:p-4 lg:sticky lg:top-24 lg:col-start-1 lg:row-start-1 ${themeObj.cardBg}`}>
            {sectionParentNode && sectionNode && (
              <div className="mb-4 space-y-3 border-b border-[#EAEAEA] pb-4">
                {sectionContextOptions.length > 1 && (
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-[#777]">
                      {sectionParentNode.nodeType === "MANDALA"
                        ? isHindi
                          ? "मण्डल चुनें"
                          : "Select Mandala"
                        : isHindi
                          ? "संहिता / पाठ चुनें"
                          : "Select Samhita / text"}
                    </span>
                    <select
                      value={sectionParentNode.id}
                      onChange={(event) => {
                        const selected = sectionContextOptions.find(
                          (node) => node.id === event.target.value,
                        );
                        if (!selected) return;
                        const firstMantraId = findFirstMantraId(selected);
                        if (!firstMantraId) {
                          triggerToast(
                            isHindi
                              ? "इस मण्डल में अभी कोई मंत्र उपलब्ध नहीं है।"
                              : "No mantras are available in this Mandala yet.",
                          );
                          return;
                        }
                        navigate(`/library/veda/${subject}/mantra/${firstMantraId}`);
                      }}
                      className="min-h-10 w-full rounded-lg border border-[#E3D3B3] bg-white px-2 text-xs font-semibold text-[#333]"
                    >
                      {sectionContextOptions.map((node) => (
                        <option key={node.id} value={node.id}>
                          {getVedaNavigationLabel(node)}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                {sectionOptions.length > 1 ? (
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-[#777]">
                      {isHindi
                        ? `${sectionNode.badge || "अध्याय"} चुनें`
                        : `Select ${
                            sectionNode.enBadge ||
                            (sectionNode.badge === "सूक्त" ? "Sukta" : "chapter")
                          }`}
                    </span>
                    <select
                      value={sectionNode.id}
                      onChange={(event) => {
                        const selected = sectionOptions.find(
                          (node) => node.id === event.target.value,
                        );
                        if (!selected) return;
                        const firstMantraId = findFirstMantraId(selected);
                        if (!firstMantraId) {
                          triggerToast(
                            isHindi
                              ? "इस खंड में अभी कोई मंत्र उपलब्ध नहीं है।"
                              : "No mantras are available in this section yet.",
                          );
                          return;
                        }
                        navigate(`/library/veda/${subject}/mantra/${firstMantraId}`);
                      }}
                      className="min-h-10 w-full rounded-lg border border-[#E3D3B3] bg-white px-2 text-xs font-semibold text-[#333]"
                    >
                      {sectionOptions.map((node) => (
                        <option key={node.id} value={node.id}>
                          {getVedaNavigationLabel(node)}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : sectionNode ? (
                  <div className="space-y-1">
                    <span className="block text-[11px] font-semibold text-[#777]">
                      {isHindi
                        ? sectionNode.badge || "खंड"
                        : sectionNode.enBadge ||
                          (sectionNode.badge === "सूक्त" ? "Sukta" : "Section")}
                    </span>
                    <p className="text-xs font-semibold text-[#333]">
                      {getMantraDisplaySectionName(
                        isHindi ? sectionNode.name : sectionNode.enName || sectionNode.name,
                      )}
                    </p>
                  </div>
                ) : null}
              </div>
            )}

          </aside>

          <div className="order-last space-y-5 lg:col-start-2 lg:row-start-1">
          <div className="flex items-center justify-between gap-3">
            <Link
              to={`/library/veda/${mantra.vedaId || "rigveda"}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#E3D3B3] bg-white px-3 text-sm font-semibold text-[#333] hover:border-[#D9A441]"
            >
              <ArrowLeft className="h-4 w-4" />
              {isHindi ? "वेद परिचय" : "Veda overview"}
            </Link>
          </div>

          <header className="space-y-2 text-center">
            <p className="text-sm font-semibold text-[#777]">
              {vedaDisplayName}
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#171717]">
              {mantraDisplayTextName}
            </h1>
            <p className="text-sm text-[#666]">
              {availableSuktaMantras.length} {isHindi ? "मंत्र" : "verses"}
            </p>
          </header>

          <article className={`rounded-2xl border p-5 sm:p-8 shadow-xs ${themeObj.cardBg}`}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-amber-200/60 pb-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFontSizeIndex((size) => Math.max(0, size - 1))}
                  disabled={fontSizeIndex <= 0}
                  aria-label={isHindi ? "अक्षर छोटे करें" : "Decrease text size"}
                  className="h-9 w-9 rounded-lg border border-[#E3D3B3] font-bold disabled:opacity-40"
                >
                  A−
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFontSizeIndex((size) => Math.min(FONT_SIZES.length - 1, size + 1))
                  }
                  disabled={fontSizeIndex >= FONT_SIZES.length - 1}
                  aria-label={isHindi ? "अक्षर बड़े करें" : "Increase text size"}
                  className="h-9 w-9 rounded-lg border border-[#E3D3B3] font-bold disabled:opacity-40"
                >
                  A+
                </button>
              </div>
            </div>

            <div className="divide-y divide-amber-200/60">
              {availableSuktaMantras.map((item, index) => {
                const meaning = selectedLanguageHasCompleteTranslations
                  ? (isHindi ? item.hindiTranslation : item.englishTranslation)
                  : "";
                const isCurrentMantra = item.verseNumber === currentVerseNumber;
                return (
                  <section
                    id={`sukta-verse-${item.verseNumber}`}
                    key={`${item.recordId}-${item.verseNumber}`}
                    className={`scroll-mt-24 py-3 first:pt-2 last:pb-2 ${
                      isCurrentMantra ? "rounded-xl bg-amber-50/40 px-3 sm:px-4" : ""
                    }`}
                  >
                    <p
                      className={`whitespace-pre-line text-center font-devanagari font-semibold ${currentFontSize.cls} ${currentFontSize.lineCls} ${themeObj.sanctuaryText}`}
                    >
                      {item.sanskrit}
                    </p>
                    {meaning?.trim() && (
                      <div className="mt-2 border-t border-amber-200/60 pt-2">
                        <h4 className="mb-1 text-xs font-bold text-[#777]">
                          {simpleTranslationLabel}
                        </h4>
                        <p className={`text-sm leading-7 ${isHindi ? "font-devanagari" : "font-serif"}`}>
                          {meaning}
                        </p>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={handleToggleSpeech}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#7E0F15] text-white px-4 text-sm font-bold text-[#171717] hover:bg-[#f4c900]"
              >
                {isPlayingSpeech && !isPausedSpeech ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
                {isHindi ? "मंत्र सुनें" : "Listen"}
              </button>
              <button
                type="button"
                onClick={handleCopyMantra}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#E3D3B3] bg-white px-4 text-sm font-semibold text-[#333] hover:border-[#D9A441]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied
                  ? (isHindi ? "कॉपी हो गया" : "Copied")
                  : (isHindi ? "मंत्र कॉपी करें" : "Copy mantra")}
              </button>
            </div>
          </article>

          <details className={`rounded-xl border p-4 ${themeObj.cardBg}`}>
            <summary className="cursor-pointer text-sm font-semibold">
              {isHindi ? "ऋषि, देवता और छन्द" : "Rishi, deity and metre"}
            </summary>
            <dl className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-[#777]">{isHindi ? "ऋषि" : "Rishi"}</dt>
                <dd className="mt-1 flex items-center gap-2 font-semibold">
                  {mantra.rishi && (
                    <VedicEntityImage
                      name={mantra.rishi}
                      type="rishi"
                      className="h-9 w-9"
                    />
                  )}
                  <span>{mantra.rishi || "—"}</span>
                </dd>
              </div>
              <div>
                <dt className="text-[#777]">{isHindi ? "देवता" : "Deity"}</dt>
                <dd className="mt-1 flex items-center gap-2 font-semibold">
                  {mantra.devata && (
                    <VedicEntityImage
                      name={mantra.devata}
                      type="devata"
                      className="h-9 w-9"
                    />
                  )}
                  <span>{mantra.devata || "—"}</span>
                </dd>
              </div>
              <div><dt className="text-[#777]">{isHindi ? "छन्द" : "Metre"}</dt><dd className="font-semibold">{mantra.chhanda || "—"}</dd></div>
            </dl>
          </details>
          </div>

        </main>
      
    </div>
  );
}
