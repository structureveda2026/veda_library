import { ReadingIntro } from "../components/common/ResponsiveReading.jsx";
import React, { useState, useMemo, useEffect, useRef } from "react";
import { scrollFocusedInputIntoView } from "../utils/mobileScroll.js";
import GlobalLoading from "../components/common/GlobalLoading.jsx";
import {
  Link,
  useSearchParams,
  useLocation,
  useParams,
} from "react-router-dom";
import {
  Search,
  Sparkles,
  BookOpen,
  Volume2,
  Copy,
  Check,
  ArrowRight,
  Home,
  Flame,
  Filter,
  Tag,
  Clock,
  Eye,
  SlidersHorizontal,
  X,
  Compass,
  Share2,
  LayoutGrid,
  List,
  ChevronLeft,
  ChevronRight,
  Flower2,
  Sun,
} from "lucide-react";
import bannerMantraSunrise from "../assets/images/library/banners/banner-mantra-sunrise.jpg";
import {
  MANTRAS_STOTRAS_LIST,
  MANTRA_CATEGORIES,
} from "../data/mantraStotraData.js";
import SEO from "../components/common/SEO.jsx";
import Breadcrumb from "../components/library/Breadcrumb.jsx";
import {
  OrnateHeading,
  PrimaryButton,
  SecondaryButton,
} from "../components/library/vedaSubjectShared.jsx";
import VedicLibraryService, {
  normalizeCategorySlugInput,
} from "../services/vedicLibraryService.js";
import {
  resolveLibraryImage,
  handleImageError,
  DEFAULT_ALTAR_FALLBACK,
  bannerAltar,
} from "../lib/libraryMedia.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const DEITIES = [
  { id: "all", labelHi: "समस्त देव", labelEn: "All Deities", imageUrl: "" },
  {
    id: "shiva",
    labelHi: "भगवान शिव",
    labelEn: "Lord Shiva",
    imageUrl: resolveLibraryImage([], "Lord Shiva", "deity"),
  },
  {
    id: "vishnu",
    labelHi: "भगवान विष्णु",
    labelEn: "Lord Vishnu",
    imageUrl: resolveLibraryImage([], "Lord Vishnu", "deity"),
  },
  {
    id: "devi",
    labelHi: "देवी (दुर्गा व लक्ष्मी)",
    labelEn: "Maa Lakshmi & Durga",
    imageUrl: resolveLibraryImage([], "Maa Durga Lakshmi Devi", "deity"),
  },
  {
    id: "surya",
    labelHi: "सूर्य देव",
    labelEn: "Surya Deva",
    imageUrl: resolveLibraryImage([], "Surya Deva", "deity"),
  },
  {
    id: "vedic",
    labelHi: "वैदिक / ब्रह्माण्डीय",
    labelEn: "Vedic Rites",
    imageUrl: resolveLibraryImage([], "Vedic Agni Yajna", "deity"),
  },
];

export default function MantraStotraHubPage() {
  const params = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const { isHindi } = useLanguage();

  const pathname = location.pathname.toLowerCase();
  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
  const defaultType =
    normalizedPathname === "/library/stotra" ||
    normalizedPathname === "/library/stotras" ||
    pathname.startsWith("/stotras") ||
    pathname.startsWith("/stotram")
      ? "stotra"
      : normalizedPathname === "/library/sukti" ||
          normalizedPathname === "/library/suktis" ||
          pathname.startsWith("/sukti") ||
          pathname.startsWith("/suktis")
        ? "sukti"
        : normalizedPathname === "/library/mantra" ||
            normalizedPathname === "/library/mantras" ||
            pathname.startsWith("/mantras")
          ? "mantra"
          : "all";

  // If :type param is present from route (or query param type), use it dynamically as currentType!
  const routeType = params.type ? String(params.type).trim().toLowerCase() : "";
  const queryType = searchParams.get("type")
    ? String(searchParams.get("type")).trim().toLowerCase()
    : "";
  const effectiveRawType = queryType || routeType || defaultType || "all";
  const normalizedCategorySlug =
    effectiveRawType !== "all"
      ? normalizeCategorySlugInput(effectiveRawType)
      : "all";
  const currentType = normalizedCategorySlug || "all";

  // Dynamic type label capitalization and formatting for hero & breadcrumbs
  const capitalizedType = useMemo(() => {
    if (
      !currentType ||
      currentType === "all" ||
      currentType === "mantra-stotra"
    ) {
      return "";
    }
    return currentType
      .split(/[-_\s]+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }, [currentType]);

  const typeDisplayLabel = useMemo(() => {
    if (
      !currentType ||
      currentType === "all" ||
      currentType === "mantra-stotra"
    ) {
      return isHindi ? "मंत्र एवं स्तोत्र साधना" : "Mantra & Stotra Library";
    }
    const TYPE_LABELS = {
      mantra: { hi: "वैदिक महामंत्र", en: "Vedic Mantras" },
      stotra: { hi: "स्तोत्र संग्रह", en: "Stotras" },
      sukti: { hi: "वैदिक सूक्त", en: "Vedic Suktis" },
      sukta: { hi: "वैदिक सूक्त", en: "Vedic Suktas" },
      stuti: { hi: "पावन स्तुति", en: "Stutis" },
      kavach: { hi: "रक्षा कवच", en: "Kavach & Raksha" },
      aarti: { hi: "आरती संग्रह", en: "Aartis" },
      chalisa: { hi: "चालीसा संग्रह", en: "Chalisas" },
      ashtakam: { hi: "अष्टकम", en: "Ashtakams" },
      sahasranama: { hi: "सहस्रनाम", en: "Sahasranama" },
      namavali: { hi: "नामावली", en: "Namavali" },
    };
    if (TYPE_LABELS[currentType]) {
      return isHindi
        ? TYPE_LABELS[currentType].hi
        : TYPE_LABELS[currentType].en;
    }
    return isHindi ? `${capitalizedType} संग्रह` : capitalizedType;
  }, [currentType, capitalizedType, isHindi]);

  const heroHeading = useMemo(() => {
    if (
      !currentType ||
      currentType === "all" ||
      currentType === "mantra-stotra"
    ) {
      return isHindi
        ? "वैदिक मन्त्र, स्तोत्र एवं सूक्त"
        : "Vedic Mantras, Stotras & Suktas";
    }
    return typeDisplayLabel;
  }, [currentType, capitalizedType, typeDisplayLabel, isHindi]);

  const getItemDetailUrl = (m) => {
    if (!m) return "/library/mantra-stotra";
    const itemType =
      currentType && currentType !== "all" && currentType !== "mantra-stotra"
        ? currentType
        : m.type || "mantra-stotra";
    return `/library/${itemType}/${m.slug}`;
  };

  const dynamicTabs = useMemo(() => {
    const base = [
      { id: "all", labelHi: "सभी (All)", labelEn: "All" },
      { id: "mantra", labelHi: "मंत्र (Mantras)", labelEn: "Mantras" },
      { id: "stotra", labelHi: "स्तोत्र (Stotras)", labelEn: "Stotras" },
      { id: "sukti", labelHi: "सूक्त (Suktis)", labelEn: "Suktis" },
    ];
    if (
      currentType &&
      currentType !== "all" &&
      !base.some((b) => b.id === currentType)
    ) {
      base.push({
        id: currentType,
        labelHi: typeDisplayLabel,
        labelEn: capitalizedType,
      });
    }
    return base;
  }, [currentType, typeDisplayLabel, capitalizedType]);

  const currentCategory = searchParams.get("category") || "all";
  const currentDeity =
    searchParams.get("deity") ||
    searchParams.get("branch") ||
    searchParams.get("branchSlug") ||
    "all";
  const currentSearch = searchParams.get("search") || "";
  const currentTag = searchParams.get("tag") || "";

  const [items, setItems] = useState([]);
  const [liveBranches, setLiveBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(currentSearch);
  const [copiedId, setCopiedId] = useState(null);
  const [playingAudioId, setPlayingAudioId] = useState(null);
  const audioRef = useRef(null);
  const categoryScrollRef = useRef(null);
  const deityScrollRef = useRef(null);

  const [viewMode, setViewMode] = useState("grid"); // "grid" | "list"
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 6;

  useEffect(() => {
    setCurrentPage(1);
  }, [currentType, currentCategory, currentDeity, currentSearch, currentTag]);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  useEffect(() => {
    setSearchInput(currentSearch);
  }, [currentSearch]);

  // Fetch live mantras/stotras & branches with seamless offline fallback
  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    const branchCat =
      currentType === "mantra"
        ? "mantra"
        : currentType === "stotra"
          ? "stotra"
          : currentType === "sukti"
            ? "sukti"
            : currentType !== "all" && currentType !== "mantra-stotra"
              ? currentType
              : "mantra-stotra";

    Promise.all([
      VedicLibraryService.getMantraStotras({
        type:
          currentType !== "all" && currentType !== "mantra-stotra"
            ? currentType
            : undefined,
        limit: 100,
      }),
      VedicLibraryService.getLibraryBranches(branchCat),
    ])
      .then(([itemsRes, branchesRes]) => {
        if (cancelled) return;
        const fetchedItems = Array.isArray(itemsRes?.items)
          ? itemsRes.items
          : [];
        if (fetchedItems.length > 0) {
          const scopedItems =
            currentType === "all" || currentType === "mantra-stotra"
              ? fetchedItems
              : fetchedItems.filter(
                  (item) =>
                    normalizeCategorySlugInput(item.type) === currentType,
                );
          setItems(scopedItems);
        } else {
          const fallbackItems = MANTRAS_STOTRAS_LIST.map(
            VedicLibraryService.normalizeMantraStotraItem,
          )
            .filter(Boolean)
            .filter((i) => {
              if (currentType === "all" || currentType === "mantra-stotra")
                return true;
              const ct = currentType.toLowerCase();
              return normalizeCategorySlugInput(i.type) === ct;
            });
          setItems(fallbackItems);
        }

        const fetchedBranches = Array.isArray(branchesRes?.branches)
          ? branchesRes.branches
          : [];
        setLiveBranches(fetchedBranches);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        const fallbackItems = MANTRAS_STOTRAS_LIST.map(
          VedicLibraryService.normalizeMantraStotraItem,
        )
          .filter(Boolean)
          .filter((i) => {
            if (currentType === "all" || currentType === "mantra-stotra")
              return true;
            const ct = currentType.toLowerCase();
            return normalizeCategorySlugInput(i.type) === ct;
          });
        setItems(fallbackItems);
        setLiveBranches([]);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [currentType]);

  // Deduplicated deity filter pills built dynamically from live branches (with static fallback)
  const deityOptions = useMemo(() => {
    const allOption = {
      id: "all",
      labelHi: "समस्त देव",
      labelEn: "All Deities",
      imageUrl: "",
    };
    if (!liveBranches || liveBranches.length === 0) {
      return DEITIES;
    }
    const seen = new Set();
    const dynamicList = [];
    for (const b of liveBranches) {
      const slug = String(b.slug || b.id || "")
        .trim()
        .toLowerCase();
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      dynamicList.push({
        id: b.slug || b.id,
        labelHi: b.name || b.enName || b.slug,
        labelEn: b.enName || b.name || b.slug,
        imageUrl: resolveLibraryImage(
          [b.resolvedImageUrl, b.imageKey, b.featuredImage],
          b.enName || b.name || slug,
          b.badge || "deity",
          DEFAULT_ALTAR_FALLBACK,
        ),
      });
    }
    return [allOption, ...dynamicList];
  }, [liveBranches]);

  // Context-aware sub-categories based on selected Type (prevents duplicates & filter conflicts)
  const visibleCategories = useMemo(() => {
    if (currentType === "mantra") {
      return [
        { id: "all", nameEn: "All Mantras", nameHi: "समस्त मंत्र" },
        {
          id: "vedic-mantra",
          nameEn: "Vedic Mantras",
          nameHi: "वैदिक महामंत्र",
        },
        { id: "sukta", nameEn: "Vedic Suktas", nameHi: "वेद सूक्त" },
        { id: "beej-mantra", nameEn: "Beej Mantras", nameHi: "बीज मंत्र" },
        { id: "kavach", nameEn: "Kavach & Raksha", nameHi: "रक्षा कवच" },
      ];
    }
    if (currentType === "stotra") {
      return [
        { id: "all", nameEn: "All Stotras", nameHi: "समस्त स्तोत्र" },
        { id: "stotra", nameEn: "Stotra Sangrah", nameHi: "स्तोत्र संग्रह" },
        { id: "sukta", nameEn: "Suktas & Stutis", nameHi: "सूक्त एवं स्तुति" },
        { id: "kavach", nameEn: "Kavach & Raksha", nameHi: "रक्षा कवच" },
      ];
    }
    if (currentType === "sukti") {
      return [
        { id: "all", nameEn: "All Suktis", nameHi: "समस्त सूक्त" },
        { id: "sukta", nameEn: "Vedic Suktas", nameHi: "वैदिक सूक्त" },
      ];
    }
    return MANTRA_CATEGORIES;
  }, [currentType]);

  // Smoothly scroll the selected Category pill into the horizontal center of the strip
  useEffect(() => {
    const container = categoryScrollRef.current;
    if (!container) return;

    const activeBtn = container.querySelector('[data-active-category="true"]');
    if (!activeBtn) return;

    const containerRect = container.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const targetScrollLeft =
      container.scrollLeft +
      (btnRect.left - containerRect.left) -
      containerRect.width / 2 +
      btnRect.width / 2;

    container.scrollTo({
      left: Math.max(0, targetScrollLeft),
      behavior: "smooth",
    });
  }, [currentCategory, visibleCategories]);

  // Smoothly scroll the selected Deity chip into the horizontal center of the strip
  useEffect(() => {
    const container = deityScrollRef.current;
    if (!container) return;

    const activeBtn = container.querySelector('[data-active-deity="true"]');
    if (!activeBtn) return;

    const containerRect = container.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const targetScrollLeft =
      container.scrollLeft +
      (btnRect.left - containerRect.left) -
      containerRect.width / 2 +
      btnRect.width / 2;

    container.scrollTo({
      left: Math.max(0, targetScrollLeft),
      behavior: "smooth",
    });
  }, [currentDeity, deityOptions]);

  // Clean Web Speech API and Audio element cleanup

  // Update query params helper
  const updateParams = (newParams) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, value]) => {
      if (key === "deity") {
        next.delete("branch");
        next.delete("branchSlug");
      }
      if (key === "type" && value === "all" && defaultType !== "all") {
        next.set("type", "all");
        return;
      }
      if (
        value === null ||
        value === undefined ||
        value === "" ||
        value === "all"
      ) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    setSearchParams(next);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParams({ search: searchInput.trim() });
  };

  const handleClearSearch = () => {
    setSearchInput("");
    updateParams({ search: "" });
  };

  // 1-Click Copy Shloka
  const handleCopyShloka = (m, e) => {
    e.preventDefault();
    e.stopPropagation();
    const text = `“${m.keyVerse.sanskrit}”\n\n${m.title.hi} (${m.title.en})\nहिन्दी भावार्थ: ${m.keyVerse.meaningHi}\nEnglish: ${m.keyVerse.meaningEn || ""}\n— स्रोत: Veda Library`;
    navigator.clipboard.writeText(text);
    setCopiedId(m.id);
    triggerToast("मंत्र श्लोक व भावार्थ कॉपी किया गया!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Native Share
  const handleShareShloka = (m, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.share) {
      navigator
        .share({
          title: `${m.title.hi} — Veda Library`,
          text: `“${m.keyVerse.sanskrit}”\n\n${m.keyVerse.meaningHi}`,
          url: `${window.location.origin}${getItemDetailUrl(m)}`,
        })
        .catch(() => {});
    } else {
      handleCopyShloka(m, e);
    }
  };

  const stopAllAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  };

  const speakSanskritFallback = (mantra) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      triggerToast(
        isHindi
          ? "ब्राउज़र में स्पीच सिंथेसिस उपलब्ध नहीं है।"
          : "Speech synthesis is not supported in this browser.",
      );
      setPlayingAudioId(null);
      return;
    }

    const cleanText = (mantra.keyVerse?.sanskrit || mantra.sanskrit || "")
      .replace(/[।॥\n]/g, " ")
      .trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "hi-IN";
    utterance.rate = 0.85; // Serene Vedic cadence

    utterance.onend = () => {
      setPlayingAudioId(null);
    };
    utterance.onerror = () => {
      setPlayingAudioId(null);
    };

    setPlayingAudioId(mantra.id);
    window.speechSynthesis.speak(utterance);
  };

  // Real Audio URL playback with Web Speech API fallback
  const handleToggleAudio = (mantra, e) => {
    e.preventDefault();
    e.stopPropagation();

    if (playingAudioId === mantra.id) {
      stopAllAudio();
      setPlayingAudioId(null);
      return;
    }

    stopAllAudio();

    if (mantra.audioUrl) {
      try {
        const audio = new Audio(mantra.audioUrl);
        audioRef.current = audio;
        audio.onended = () => {
          setPlayingAudioId(null);
          audioRef.current = null;
        };
        audio.onerror = () => {
          audioRef.current = null;
          speakSanskritFallback(mantra);
        };
        setPlayingAudioId(mantra.id);
        audio.play().catch(() => {
          audioRef.current = null;
          speakSanskritFallback(mantra);
        });
        return;
      } catch {
        audioRef.current = null;
      }
    }

    speakSanskritFallback(mantra);
  };

  // Filtered List
  const filteredMantras = useMemo(() => {
    return items.filter((item) => {
      // Type filter (All / Mantras / Stotras / Dynamic Types)
      if (currentType !== "all" && currentType !== "mantra-stotra") {
        const ct = currentType.toLowerCase();
        if (normalizeCategorySlugInput(item.type) !== ct) return false;
      }

      // Category filter (supports both granular static categories & live backend types)
      if (currentCategory !== "all") {
        const titleBlob =
          `${item.slug || ""} ${item.title?.en || ""} ${item.title?.hi || ""} ${(item.tags || []).join(" ")}`.toLowerCase();
        if (currentCategory === "vedic-mantra") {
          if (item.category !== "vedic-mantra" && item.type !== "mantra")
            return false;
        } else if (currentCategory === "stotra") {
          if (item.category !== "stotra" && item.type !== "stotra")
            return false;
        } else if (currentCategory === "sukta") {
          if (
            item.category !== "sukta" &&
            !titleBlob.includes("sukta") &&
            !titleBlob.includes("सूक्त")
          ) {
            return false;
          }
        } else if (currentCategory === "beej-mantra") {
          if (
            item.category !== "beej-mantra" &&
            !titleBlob.includes("beej") &&
            !titleBlob.includes("बीज")
          ) {
            return false;
          }
        } else if (currentCategory === "kavach") {
          if (
            item.category !== "kavach" &&
            !titleBlob.includes("kavach") &&
            !titleBlob.includes("कवच")
          ) {
            return false;
          }
        } else if (item.category !== currentCategory) {
          return false;
        }
      }

      // Deity / Branch filter (supports any dynamic Admin branch & deities)
      if (currentDeity !== "all") {
        const dq = currentDeity.toLowerCase();
        const branchSlug = (item.branchSlug || "").toLowerCase();
        const branchId = (item.branchId || "").toLowerCase();
        const itemBranchSlug = (item.branch?.slug || "").toLowerCase();
        const itemBranchId = (item.branch?.id || "").toLowerCase();
        const deityText =
          `${item.deity?.en || ""} ${item.deity?.hi || ""}`.toLowerCase();
        const titleText =
          `${item.title?.en || ""} ${item.title?.hi || ""}`.toLowerCase();
        const tagsMatch = (item.tags || []).some(
          (t) =>
            String(t).toLowerCase() === dq ||
            String(t).toLowerCase().includes(dq),
        );
        const directMatch =
          branchSlug === dq ||
          branchId === dq ||
          itemBranchSlug === dq ||
          itemBranchId === dq ||
          (branchSlug && dq.includes(branchSlug)) ||
          (branchId && dq.includes(branchId)) ||
          (deityText.trim() &&
            (deityText.includes(dq) || dq.includes(deityText.trim()))) ||
          tagsMatch;

        if (!directMatch) {
          const isSpecialMatch =
            (dq.includes("shiva") &&
              (deityText.includes("शिव") ||
                deityText.includes("tryambaka") ||
                deityText.includes("rudra") ||
                titleText.includes("shiva") ||
                titleText.includes("शिव"))) ||
            (dq.includes("vishnu") &&
              (deityText.includes("विष्णु") ||
                deityText.includes("purusha") ||
                deityText.includes("narayan") ||
                titleText.includes("vishnu") ||
                titleText.includes("विष्णु"))) ||
            ((dq.includes("devi") ||
              dq.includes("durga") ||
              dq.includes("lakshmi")) &&
              (deityText.includes("lakshmi") ||
                deityText.includes("लक्ष्मी") ||
                deityText.includes("savitri") ||
                deityText.includes("गायत्री") ||
                deityText.includes("दुर्गा") ||
                deityText.includes("durga") ||
                deityText.includes("देवी") ||
                titleText.includes("durga") ||
                titleText.includes("lakshmi"))) ||
            ((dq.includes("gayatri") || dq.includes("savitri")) &&
              (deityText.includes("gayatri") ||
                deityText.includes("गायत्री") ||
                titleText.includes("gayatri") ||
                titleText.includes("गायत्री"))) ||
            (dq.includes("surya") &&
              (deityText.includes("सूर्य") ||
                deityText.includes("aditya") ||
                deityText.includes("आदित्य") ||
                titleText.includes("surya") ||
                titleText.includes("सूर्य"))) ||
            ((dq.includes("ganesh") || dq.includes("ganapati")) &&
              (deityText.includes("गणेश") ||
                deityText.includes("ganapati") ||
                titleText.includes("ganesh") ||
                titleText.includes("गणेश"))) ||
            (dq.includes("hanuman") &&
              (deityText.includes("हनुमान") ||
                titleText.includes("hanuman") ||
                titleText.includes("हनुमान"))) ||
            (dq.includes("saraswati") &&
              (deityText.includes("सरस्वती") ||
                titleText.includes("saraswati") ||
                titleText.includes("सरस्वती") ||
                deityText.includes("lakshmi") ||
                titleText.includes("lakshmi") ||
                branchSlug === "saraswati")) ||
            ((dq.includes("navagraha") || dq.includes("planet")) &&
              (deityText.includes("planet") ||
                deityText.includes("navagraha") ||
                deityText.includes("ग्रह") ||
                branchSlug.includes("navgrah") ||
                titleText.includes("planetry") ||
                titleText.includes("navagraha"))) ||
            ((dq.includes("vedic") || dq.includes("agni")) &&
              (deityText.includes("virat") ||
                deityText.includes("विराट्") ||
                deityText.includes("purusha") ||
                deityText.includes("agni") ||
                titleText.includes("agni") ||
                titleText.includes("अग्नि")));
          if (!isSpecialMatch) return false;
        }
      }

      // Tag filter
      if (
        currentTag &&
        !(item.tags || []).some(
          (t) => String(t).toLowerCase() === currentTag.toLowerCase(),
        )
      ) {
        return false;
      }

      // Search query (3-Language System: searches Devanagari Sanskrit + Hindi/English/Hinglish + Rishi + Tags)
      if (currentSearch) {
        const q = currentSearch.toLowerCase();
        const matchesTitle =
          (item.title?.en || "").toLowerCase().includes(q) ||
          (item.title?.hi || "").toLowerCase().includes(q);
        const matchesSubtitle =
          (item.subtitle?.en || "").toLowerCase().includes(q) ||
          (item.subtitle?.hi || "").toLowerCase().includes(q);
        const matchesVerse =
          (item.keyVerse?.sanskrit || "").toLowerCase().includes(q) ||
          (item.keyVerse?.meaningHi || "").toLowerCase().includes(q) ||
          (item.keyVerse?.meaningEn || "").toLowerCase().includes(q) ||
          (item.hinglishTranslation || "").toLowerCase().includes(q);
        const matchesDeity =
          (item.deity?.en || "").toLowerCase().includes(q) ||
          (item.deity?.hi || "").toLowerCase().includes(q);
        const matchesRishi =
          (item.canonAnga?.rishi?.en || "").toLowerCase().includes(q) ||
          (item.canonAnga?.rishi?.hi || "").toLowerCase().includes(q);
        const matchesTags = (item.tags || []).some((t) =>
          String(t).toLowerCase().includes(q),
        );
        return (
          matchesTitle ||
          matchesSubtitle ||
          matchesVerse ||
          matchesDeity ||
          matchesRishi ||
          matchesTags
        );
      }

      return true;
    });
  }, [
    items,
    currentType,
    currentCategory,
    currentDeity,
    currentSearch,
    currentTag,
  ]);

  const L = (en, hi) => (isHindi ? hi : en);
  const pick = (obj) =>
    isHindi ? obj?.hi || obj?.en || "" : obj?.en || obj?.hi || "";
  const isAllType = currentType === "all" || currentType === "mantra-stotra";
  const hasActiveFilters = Boolean(
    currentSearch ||
      currentTag ||
      !isAllType ||
      currentCategory !== "all" ||
      currentDeity !== "all",
  );

  const typeCounts = useMemo(() => {
    const c = { all: items.length, mantra: 0, stotra: 0, sukti: 0 };
    items.forEach((i) => {
      const t = normalizeCategorySlugInput(i.type);
      if (c[t] !== undefined) c[t] += 1;
    });
    return c;
  }, [items]);

  const featuredItems = useMemo(() => {
    if (hasActiveFilters) return [];
    const pool = items.filter((i) => i.isFeatured);
    const list = (pool.length ? pool : items)
      .slice()
      .sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0));
    return list.slice(0, 3);
  }, [items, hasActiveFilters]);

  const popularTags = useMemo(() => {
    const counts = new Map();
    items.forEach((i) =>
      (i.tags || []).forEach((t) => {
        const k = String(t).trim();
        if (k) counts.set(k, (counts.get(k) || 0) + 1);
      }),
    );
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 14)
      .map(([t]) => t);
  }, [items]);

  const breadcrumbItems = [
    { label: L("Home", "होम"), path: "/" },
    isAllType
      ? { label: L("Mantra & Stotra", "मंत्र एवं स्तोत्र") }
      : { label: L("Mantra & Stotra", "मंत्र एवं स्तोत्र"), path: "/library/mantra-stotra" },
    ...(!isAllType ? [{ label: typeDisplayLabel }] : []),
  ];

  const heroTagline = {
    all: L(
      "Pure Devanagari texts of Vedic mantras, stotras and suktas — with meaning, Shadanga canon, chanting rules and audio.",
      "वैदिक मंत्र, स्तोत्र एवं सूक्तों का शुद्ध देवनागरी पाठ — अर्थ, षडङ्ग विधान, जप विधि एवं सस्वर पाठ सहित।",
    ),
    mantra: L(
      "Seed, Gayatri and Vedic mantras with Rishi, Chhandas, Devata and the traditional Japa vidhi.",
      "बीज, गायत्री एवं वैदिक मंत्र — ऋषि, छन्द, देवता तथा पारम्परिक जप विधि सहित।",
    ),
    stotra: L(
      "Complete hymns of praise verse by verse — Ashtakams, Kavachas and classic stotras with meaning.",
      "सम्पूर्ण स्तुतियाँ श्लोक-दर-श्लोक — अष्टकम, कवच एवं प्रसिद्ध स्तोत्र, भावार्थ सहित।",
    ),
    sukti: L(
      "Hymns drawn straight from the Vedic Samhitas, such as the Purusha and Shri Suktas.",
      "वैदिक संहिताओं से लिए गए सूक्त — जैसे पुरुष सूक्त एवं श्री सूक्त।",
    ),
  };
  const tagline = heroTagline[isAllType ? "all" : currentType] || heroTagline.all;

  const HERO_TABS = [
    { id: "all", en: "All Mantras", hi: "सभी मंत्र", Icon: Flower2, action: () => updateParams({ type: "all", category: "all", deity: "all" }), isActive: isAllType && currentCategory === "all" && currentDeity === "all" },
    { id: "gayatri", en: "Gayatri Mantra", hi: "गायत्री मंत्र", Icon: Sun, action: () => updateParams({ type: "mantra", category: "vedic-mantra", deity: "all" }), isActive: currentType === "mantra" && currentCategory === "vedic-mantra" },
    { id: "stotra", en: "Stotra", hi: "स्तोत्र", Icon: BookOpen, action: () => updateParams({ type: "stotra", category: "all", deity: "all" }), isActive: currentType === "stotra" },
    { id: "sukti", en: "Shanti & Sukta", hi: "शान्ति व सूक्त", Icon: Compass, action: () => updateParams({ type: "sukti", category: "all", deity: "all" }), isActive: currentType === "sukti" },
    { id: "other", en: "Other Mantras", hi: "अन्य मंत्र", Icon: Sparkles, action: () => updateParams({ type: "mantra", category: "all", deity: "all" }), isActive: currentType === "mantra" && currentCategory === "all" },
  ];

  const totalPages = Math.max(1, Math.ceil(filteredMantras.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedMantras = useMemo(
    () => filteredMantras.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE),
    [filteredMantras, safePage]
  );

  const itemImage = (m) =>
    resolveLibraryImage(
      [m.resolvedFeaturedImage, m.featuredImage, m.branch?.resolvedImageUrl, m.branch?.imageKey],
      `${m.deity?.en || ""} ${m.slug || ""}`,
      m.categoryLabel?.en || m.type,
      DEFAULT_ALTAR_FALLBACK,
    );
  const detailHref = (m) => `/library/mantra-stotra/${m.slug}`;
  const firstLine = (m) =>
    String(m.keyVerse?.sanskrit || m.verses?.[0]?.sanskrit || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean)[0] || "";
  const typeBadge = (m) => {
    const t = normalizeCategorySlugInput(m.type);
    if (t === "stotra") return L("Stotra", "स्तोत्र");
    if (t === "sukti" || t === "sukta") return L("Sukta", "सूक्त");
    if (t === "mantra") return L("Mantra", "मंत्र");
    return pick(m.categoryLabel) || m.type;
  };

  const renderCard = (m, variant = "grid") => {
    const title = isHindi ? m.title?.hi || m.title?.en : m.title?.en || m.title?.hi;
    const altTitle = isHindi ? m.title?.en : m.title?.hi;
    const showAlt =
      altTitle && altTitle.trim().toLowerCase() !== String(title || "").trim().toLowerCase();
    const verseCount = m.verses?.length || 0;
    const line = firstLine(m);
    const isPlaying = playingAudioId === m.id;

    if (variant === "list") {
      return (
        <article
          key={m.id}
          className="group flex gap-4 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-3 sm:p-4 hover:border-[var(--veda-gold-500)] hover:shadow-[0_6px_18px_rgba(120,60,10,0.10)] transition-[color,background-color,border-color,box-shadow,transform]"
        >
          <Link to={detailHref(m)} className="shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-[12px] overflow-hidden bg-[#F1E6CF]">
            <img
              src={itemImage(m)}
              onError={handleImageError(DEFAULT_ALTAR_FALLBACK)}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-bold uppercase tracking-wider text-[#8A5A00]">
              {typeBadge(m)} · {pick(m.deity)}
            </p>
            <Link to={detailHref(m)}>
              <h3 className="mt-0.5 font-serif text-[17px] sm:text-[18px] font-bold text-[var(--veda-red-800)] leading-snug! line-clamp-1 group-hover:underline underline-offset-4">
                {title}
              </h3>
            </Link>
            {line && (
              <p className="mt-1 font-shloka text-[14.5px] text-[var(--veda-ink-700)] line-clamp-1">{line}</p>
            )}
            <div className="mt-2 flex items-center justify-between gap-3 text-[13px] text-[#6B5A4A]">
              <span className="truncate">
                {verseCount > 1 ? `${verseCount} ${L("verses", "श्लोक")}` : m.sourceRef || ""}
              </span>
              <Link to={detailHref(m)} className="shrink-0 inline-flex items-center gap-1 font-semibold text-[var(--veda-red-800)]">
                {L("Read", "पाठ करें")} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      );
    }

    return (
      <article
        key={m.id}
        className="group flex flex-col rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-hidden shadow-[0_1px_2px_rgba(60,30,10,0.06)] hover:border-[var(--veda-gold-500)] hover:shadow-[0_10px_24px_rgba(120,60,10,0.12)] hover:-translate-y-0.5 transition-[color,background-color,border-color,box-shadow,transform] duration-300"
      >
        <Link to={detailHref(m)} className="relative block h-44 overflow-hidden bg-[var(--veda-ink-900)]">
          <img
            src={itemImage(m)}
            onError={handleImageError(DEFAULT_ALTAR_FALLBACK)}
            alt={title || "Mantra"}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--veda-ink-900)]/70 via-transparent to-transparent" />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[var(--veda-cream-150)] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[12px] font-bold">
            {typeBadge(m)}
          </span>
          {verseCount > 1 && (
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[var(--veda-ink-900)]/70 text-[var(--veda-cream-150)] text-[12px] font-semibold">
              {verseCount} {L("verses", "श्लोक")}
            </span>
          )}
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 text-[13px] font-semibold text-white drop-shadow">
            <Flame className="w-3.5 h-3.5 text-[#F4C95D]" aria-hidden="true" />
            {pick(m.deity)}
          </span>
        </Link>
        <div className="flex flex-col flex-1 p-4 sm:p-5">
          <Link to={detailHref(m)}>
            <h3 className="font-serif text-[18px] font-bold text-[var(--veda-red-800)] leading-snug! line-clamp-2 group-hover:underline underline-offset-4">
              {title}
            </h3>
          </Link>
          {showAlt && <p className="mt-0.5 text-[13.5px] text-[#6B5A4A] line-clamp-1">{altTitle}</p>}
          {line && (
            <p className="mt-3 rounded-[10px] bg-[#FFF1D6] border border-[#F0DDB4] px-3 py-2 font-shloka text-[15px] leading-relaxed text-[var(--veda-ink-700)] line-clamp-2">
              {line}
            </p>
          )}
          <div className="mt-auto pt-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={(e) => handleToggleAudio(m, e)}
              aria-label={isPlaying ? L("Stop audio", "ध्वनि रोकें") : L("Listen", "सुनें")}
              className={`inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 rounded-full border text-[13px] font-semibold transition-colors cursor-pointer ${
                isPlaying
                  ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white"
                  : "bg-[var(--veda-cream-150)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]"
              }`}
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              {isPlaying ? L("Stop", "रोकें") : L("Listen", "सुनें")}
            </button>
            <Link
              to={detailHref(m)}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-4 rounded-full bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[13.5px] font-semibold transition-colors"
            >
              {L("Read Text", "पाठ पढ़ें")} <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  };

  const activeCategoryLabel = (() => {
    const cat =
      visibleCategories.find((c) => c.id === currentCategory) ||
      MANTRA_CATEGORIES.find((c) => c.id === currentCategory);
    return isHindi ? cat?.nameHi || currentCategory : cat?.nameEn || cat?.nameHi || currentCategory;
  })();
  const activeDeityLabel = (() => {
    const d = deityOptions.find((x) => String(x.id).toLowerCase() === currentDeity.toLowerCase());
    return isHindi ? d?.labelHi || currentDeity : d?.labelEn || d?.labelHi || currentDeity;
  })();

  const FilterChip = ({ children, onClear }) => (
    <span className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full bg-[var(--veda-cream-150)] border border-[var(--veda-gold-500)] text-[13px] font-semibold text-[var(--veda-red-800)]">
      {children}
      <button
        type="button"
        onClick={onClear}
        aria-label={L("Remove filter", "फ़िल्टर हटाएँ")}
        className="w-6 h-6 inline-flex items-center justify-center rounded-full hover:bg-[#F7E5B7] cursor-pointer"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </span>
  );

  return (
    <div className="bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)]">
      <SEO
        title={`${heroHeading} | Veda Library`}
        description={tagline}
        canonical={isAllType ? "/library/mantra-stotra" : `/library/${currentType}`}
      />

      {toastMessage && (
        <div className="fixed top-[calc(var(--site-header-height,4rem)+0.75rem)] left-1/2 -translate-x-1/2 z-50" role="status">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--veda-surface)] text-[var(--veda-ink-900)] border border-[var(--veda-gold-500)] shadow-xl text-[13.5px] font-semibold">
            <Sparkles className="w-4 h-4 text-[var(--veda-gold-500)]" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* HERO */}
      <section className="reading-hero relative overflow-hidden bg-[#FBEFD5] border-b border-[#E3D3B3]">
        <div className="absolute inset-y-0 right-0 w-full md:w-[58%]" aria-hidden="true">
          <img src={bannerMantraSunrise} alt="" className="w-full h-full object-cover object-center" />
          <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,#FBEFD5_0%,rgba(251,239,213,0.85)_18%,rgba(251,239,213,0)_42%)]" />
          <div className="md:hidden absolute inset-0 bg-gradient-to-b from-black/52 via-black/42 to-black/58" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-3 pb-5 md:pt-5 md:pb-20 min-h-[195px] md:min-h-0 flex flex-col justify-center">
          <Breadcrumb items={breadcrumbItems} onDarkMobile />
          <div className="mt-2.5 md:mt-6 max-w-[580px]">
            <h1 className="font-serif text-[26px] sm:text-[42px] font-bold text-[var(--veda-cream-50)] md:text-[var(--veda-red-800)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] md:drop-shadow-none leading-[1.2] md:leading-[1.08] tracking-[-0.01em]">
              {heroHeading}
            </h1>
            <ReadingIntro className="mt-1.5 md:mt-2.5 text-[14px] sm:text-[18px] text-white/95 md:text-[var(--veda-ink-700)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] md:drop-shadow-none font-medium leading-snug md:leading-relaxed">
              {tagline}
            </ReadingIntro>
            <p className="mt-2 md:mt-3 font-shloka text-[15px] sm:text-[20px] text-[#FCE8B8] md:text-[#A0522D] drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] md:drop-shadow-none" lang="sa">
              <span className="text-[var(--veda-gold-500)] md:text-[#C8902E] mr-1.5">॥</span>
              मन्त्राः जीवनस्य प्रकाशः
              <span className="text-[var(--veda-gold-500)] md:text-[#C8902E] ml-1.5">॥</span>
            </p>
          </div>
        </div>
      </section>

      {/* 5 CATEGORY ICON TABS */}
      <div className="max-w-[1060px] mx-auto px-4 sm:px-6 mt-3 md:-mt-8 relative z-10">
        <div className="flex overflow-x-auto sm:grid sm:grid-cols-5 gap-2 sm:gap-3 pb-1 sm:pb-0 scrollbar-none">
          {HERO_TABS.map(({ id, en, hi, Icon, action, isActive }) => (
            <button
              key={id}
              type="button"
              aria-pressed={isActive}
              onClick={action}
              className={`shrink-0 sm:shrink flex flex-row sm:flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-full sm:rounded-[12px] border px-3.5 py-2.5 sm:px-3 sm:py-4 text-center whitespace-nowrap sm:whitespace-normal transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer ${
                isActive
                  ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white shadow-[0_4px_12px_rgba(126,15,21,0.22)] sm:shadow-[0_8px_20px_rgba(126,15,21,0.25)]"
                  : "bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)] shadow-[0_2px_8px_rgba(120,60,10,0.06)]"
              }`}
            >
              <Icon className={`w-4 h-4 sm:w-6 sm:h-6 shrink-0 ${isActive ? "text-[#FFE9B0]" : "text-[#8A5A00]"}`} aria-hidden="true" />
              <span className="font-serif text-[13.5px] sm:text-[15px] font-bold leading-tight">
                {isHindi ? hi : en}
              </span>
            </button>
          ))}
        </div>

        {/* SEARCH BAR */}
        <form onSubmit={handleSearchSubmit} role="search" className="mt-3 sm:mt-5 max-w-[780px] mx-auto flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#8B7A68] pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={searchInput}
              onFocus={scrollFocusedInputIntoView}
              onChange={(e) => setSearchInput(e.target.value)}
              aria-label={L("Search mantras and stotras", "मंत्र एवं स्तोत्र खोजें")}
              placeholder={L("Search mantras...", "मंत्र खोजें...")}
              className="w-full min-h-[46px] pl-11 pr-10 rounded-[10px] bg-[#FFFDF8] border border-[#E3D3B3] text-[15px] text-[var(--veda-ink-900)] placeholder:text-[#8B7A68] shadow-[0_2px_6px_rgba(120,60,10,0.05)] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)] font-devanagari"
            />
            {searchInput && (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label={L("Clear search", "खोज साफ़ करें")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-full text-[#8B7A68] hover:text-[var(--veda-ink-900)] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="min-h-[46px] px-7 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14.5px] font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
          >
            {L("Search", "खोजें")}
          </button>
        </form>
      </div>

      {/* 2-COLUMN MAIN CONTENT: SIDEBAR + FEATURED MANTRAS */}
      <section id="collection" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-12 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT SIDEBAR: BROWSE BY CATEGORY + QUOTE */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-5">
            <div className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-hidden shadow-[0_2px_8px_rgba(120,60,10,0.06)]">
              <div className="bg-[var(--veda-red-800)] px-4 py-3 text-white font-serif text-[17px] font-bold">
                {L("Browse by Category", "श्रेणी के अनुसार")}
              </div>
              <ul className="divide-y divide-[#F0DDB4]">
                {deityOptions.map((deity) => {
                  const active = currentDeity.toLowerCase() === String(deity.id).toLowerCase();
                  return (
                    <li key={deity.id}>
                      <button
                        type="button"
                        onClick={() => updateParams({ deity: deity.id })}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-[14px] transition-colors cursor-pointer ${
                          active
                            ? "bg-[#FFF1D6] text-[var(--veda-red-800)] font-bold"
                            : "text-[var(--veda-ink-700)] hover:bg-[var(--veda-cream-150)] hover:text-[var(--veda-red-800)] font-medium"
                        }`}
                      >
                        {deity.imageUrl ? (
                          <img
                            src={deity.imageUrl}
                            onError={handleImageError(DEFAULT_ALTAR_FALLBACK)}
                            alt=""
                            className="w-6 h-6 rounded-full object-cover border border-[var(--veda-gold-500)]/50 shrink-0"
                          />
                        ) : (
                          <span className="w-6 h-6 rounded-full bg-[#FFE9B0] text-[var(--veda-red-800)] inline-flex items-center justify-center text-[12px] font-serif shrink-0">
                            ॐ
                          </span>
                        )}
                        <span className="truncate">{isHindi ? deity.labelHi : deity.labelEn}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-cream-150)] p-5 text-center shadow-[0_1px_4px_rgba(120,60,10,0.05)]">
              <p className="font-serif italic text-[14.5px] text-[#5A4636] leading-relaxed">
                {L(
                  "“Mantra is the bridge between the finite and the infinite.”",
                  "“मंत्र सीमित और अनन्त के बीच का पावन सेतु है।”"
                )}
              </p>
              <div className="mt-3 flex items-center justify-center gap-2 text-[#C8902E]" aria-hidden="true">
                <span className="h-px w-8 bg-[var(--veda-gold-500)]/60" />
                <Flower2 className="w-4 h-4 text-[#B8893A]" />
                <span className="h-px w-8 bg-[var(--veda-gold-500)]/60" />
              </div>
            </div>
          </aside>

          {/* RIGHT MAIN AREA */}
          <div className="lg:col-span-8 xl:col-span-9 min-w-0">
            {/* Ornamental heading */}
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-[var(--veda-gold-500)]" aria-hidden="true" />
              <h2 className="font-serif text-[24px] sm:text-[28px] font-bold text-[var(--veda-red-800)] text-center">
                {isAllType ? L("Featured Mantras", "प्रमुख मंत्र एवं स्तोत्र") : typeDisplayLabel}
              </h2>
              <span className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-[var(--veda-gold-500)]" aria-hidden="true" />
            </div>

            {/* Active filter chips */}
            {(currentCategory !== "all" || currentDeity !== "all" || currentTag || currentSearch) && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {currentCategory !== "all" && (
                  <FilterChip onClear={() => updateParams({ category: "all" })}>{activeCategoryLabel}</FilterChip>
                )}
                {currentDeity !== "all" && (
                  <FilterChip onClear={() => updateParams({ deity: "all" })}>{activeDeityLabel}</FilterChip>
                )}
                {currentTag && <FilterChip onClear={() => updateParams({ tag: "" })}>#{currentTag}</FilterChip>}
                {currentSearch && <FilterChip onClear={handleClearSearch}>“{currentSearch}”</FilterChip>}
                <button
                  type="button"
                  onClick={() => setSearchParams(isAllType ? {} : defaultType === currentType ? {} : { type: currentType })}
                  className="text-[13px] font-semibold text-[var(--veda-red-800)] underline underline-offset-4 cursor-pointer ml-1"
                >
                  {L("Clear all", "सब हटाएँ")}
                </button>
              </div>
            )}

            {/* Horizontal Mantra List */}
            {loading && items.length === 0 ? (
              <GlobalLoading compact label={L("Loading mantras & stotras…", "मंत्र और स्तोत्र लोड हो रहे हैं…")} />
            ) : filteredMantras.length === 0 ? (
              <div className="rounded-[16px] border border-dashed border-[var(--veda-gold-500)] bg-[var(--veda-surface)] px-6 py-12 text-center">
                <span className="font-serif text-[34px] text-[var(--veda-gold-500)]" aria-hidden="true">ॐ</span>
                <h3 className="mt-2 font-serif text-[22px] font-bold text-[var(--veda-red-800)]">
                  {L("Nothing matches these filters", "इन फ़िल्टर से कोई पाठ नहीं मिला")}
                </h3>
                <p className="mt-2 text-[14.5px] text-[#6B5A4A]">
                  {L("Try another word, deity or category.", "कोई दूसरा शब्द, देवता या श्रेणी चुनें।")}
                </p>
                <div className="mt-5">
                  <SecondaryButton to="/library/mantra-stotra">{L("View all texts", "सम्पूर्ण संग्रह देखें")}</SecondaryButton>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {paginatedMantras.map((m, idx) => {
                  const title = isHindi ? m.title?.hi || m.title?.en : m.title?.en || m.title?.hi;
                  const rawSubtitle = isHindi
                    ? m.subtitle?.hi || m.keyVerse?.meaningHi || m.subtitle?.en || ""
                    : m.subtitle?.en || m.keyVerse?.meaningEn || m.subtitle?.hi || "";
                  const subtitle = String(rawSubtitle).replace(/\*\*?(.*?)\*\*?/g, "$1");
                  const tagsList = [
                    pick(m.deity),
                    typeBadge(m),
                    ...(Array.isArray(m.tags) ? m.tags.slice(0, 2) : []),
                  ].filter(Boolean);
                  return (
                    <Link
                      key={m.id || m.slug}
                      to={detailHref(m)}
                      className="group flex items-center gap-4 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-3 sm:p-3.5 hover:border-[var(--veda-gold-500)] hover:bg-[#FFFDF8] hover:shadow-[0_4px_14px_rgba(120,60,10,0.08)] transition-[color,background-color,border-color,box-shadow,transform]"
                    >
                      <div className="w-24 h-16 sm:w-28 sm:h-20 rounded-[10px] overflow-hidden bg-[#F1E6CF] border border-[#E3D3B3] shrink-0">
                        <img
                          src={itemImage(m)}
                          onError={handleImageError(DEFAULT_ALTAR_FALLBACK)}
                          alt=""
                          loading={idx < 4 ? "eager" : "lazy"}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif text-[17px] sm:text-[19px] font-bold text-[var(--veda-red-800)] leading-snug line-clamp-1 group-hover:underline underline-offset-4">
                          {title}
                        </h3>
                        {subtitle && (
                          <p className="mt-0.5 text-[13.5px] sm:text-[14px] text-[var(--veda-ink-700)] line-clamp-1">
                            {subtitle}
                          </p>
                        )}
                        <p className="mt-1.5 text-[12px] font-medium text-[#8A5A00] truncate">
                          {tagsList.join("  •  ")}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-[#B8893A] group-hover:text-[var(--veda-red-800)] group-hover:translate-x-0.5 transition-[color,background-color,border-color,box-shadow,transform] shrink-0" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav aria-label="Pagination" className="mt-7 flex items-center justify-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                  className="w-9 h-9 rounded-full border border-[#E3D3B3] bg-[var(--veda-surface)] inline-flex items-center justify-center text-[var(--veda-red-800)] disabled:opacity-40 hover:border-[var(--veda-gold-500)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((p) => p === 1 || p === totalPages || Math.abs(p - safePage) <= 1)
                  .map((p, idx, arr) => (
                    <React.Fragment key={p}>
                      {idx > 0 && p - arr[idx - 1] > 1 && (
                        <span className="px-1 text-[#8A5A00] text-sm">…</span>
                      )}
                      <button
                        type="button"
                        onClick={() => setCurrentPage(p)}
                        className={`w-9 h-9 rounded-full text-[13.5px] font-bold transition-colors cursor-pointer ${
                          p === safePage
                            ? "bg-[var(--veda-red-800)] text-white"
                            : "bg-[var(--veda-surface)] border border-[#E3D3B3] text-[var(--veda-ink-700)] hover:border-[var(--veda-gold-500)]"
                        }`}
                      >
                        {p}
                      </button>
                    </React.Fragment>
                  ))}
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  aria-label="Next page"
                  className="w-9 h-9 rounded-full border border-[#E3D3B3] bg-[var(--veda-surface)] inline-flex items-center justify-center text-[var(--veda-red-800)] disabled:opacity-40 hover:border-[var(--veda-gold-500)] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </nav>
            )}
          </div>
        </div>

        {/* BOTTOM CTA BANNER */}
        <div className="mt-10 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-cream-150)] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_2px_10px_rgba(120,60,10,0.06)]">
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 rounded-full bg-[#FFE9B0] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] inline-flex items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-serif text-[19px] sm:text-[21px] font-bold text-[var(--veda-red-800)]">
                {L("Explore More Sacred Knowledge", "अधिक वैदिक ज्ञान खोजें")}
              </h3>
              <p className="text-[13.5px] sm:text-[14px] text-[#5A4636]">
                {L(
                  "Dive deeper into Vedic wisdom with our extensive library of Vedas, Upanishads and Suktas.",
                  "वेद, उपनिषद और सूक्तों के हमारे विस्तृत संग्रह के साथ वैदिक ज्ञान में गहरे उतरें।"
                )}
              </p>
            </div>
          </div>
          <Link
            to="/library/veda"
            className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold transition-colors shrink-0"
          >
            {L("Browse Library", "पुस्तकालय देखें")}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
