import React, { useState, useMemo, useEffect, useRef } from "react";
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
} from "lucide-react";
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

  const TYPE_CARDS = [
    { id: "all", en: "All Texts", hi: "सम्पूर्ण संग्रह", sub: L("Everything in one place", "सभी पाठ एक साथ"), Icon: Sparkles },
    { id: "mantra", en: "Mantras", hi: "मंत्र", sub: L("Japa & Vedic mantras", "जप एवं वैदिक मंत्र"), Icon: Flame },
    { id: "stotra", en: "Stotras", hi: "स्तोत्र", sub: L("Hymns of praise", "स्तुति एवं स्तोत्र"), Icon: BookOpen },
    { id: "sukti", en: "Suktas", hi: "सूक्त", sub: L("From the Samhitas", "संहिताओं से"), Icon: Compass },
  ];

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
          className="group flex gap-4 rounded-[14px] border border-[#E3D3B3] bg-[#FFF9EF] p-3 sm:p-4 hover:border-[#D9A441] hover:shadow-[0_6px_18px_rgba(120,60,10,0.10)] transition-all"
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
              <h3 className="mt-0.5 font-serif text-[17px] sm:text-[18px] font-bold text-[#7E0F15] leading-snug! line-clamp-1 group-hover:underline underline-offset-4">
                {title}
              </h3>
            </Link>
            {line && (
              <p className="mt-1 font-shloka text-[14.5px] text-[#3A2A1E] line-clamp-1">{line}</p>
            )}
            <div className="mt-2 flex items-center justify-between gap-3 text-[13px] text-[#6B5A4A]">
              <span className="truncate">
                {verseCount > 1 ? `${verseCount} ${L("verses", "श्लोक")}` : m.sourceRef || ""}
              </span>
              <Link to={detailHref(m)} className="shrink-0 inline-flex items-center gap-1 font-semibold text-[#7E0F15]">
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
        className="group flex flex-col rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] overflow-hidden shadow-[0_1px_2px_rgba(60,30,10,0.06)] hover:border-[#D9A441] hover:shadow-[0_10px_24px_rgba(120,60,10,0.12)] hover:-translate-y-0.5 transition-all duration-300"
      >
        <Link to={detailHref(m)} className="relative block h-44 overflow-hidden bg-[#2A1A12]">
          <img
            src={itemImage(m)}
            onError={handleImageError(DEFAULT_ALTAR_FALLBACK)}
            alt={title || "Mantra"}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2A1A12]/70 via-transparent to-transparent" />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFF6E0] border border-[#D9A441] text-[#7E0F15] text-[12px] font-bold">
            {typeBadge(m)}
          </span>
          {verseCount > 1 && (
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#2A1A12]/70 text-[#FFF6E0] text-[12px] font-semibold">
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
            <h3 className="font-serif text-[18px] font-bold text-[#7E0F15] leading-snug! line-clamp-2 group-hover:underline underline-offset-4">
              {title}
            </h3>
          </Link>
          {showAlt && <p className="mt-0.5 text-[13.5px] text-[#6B5A4A] line-clamp-1">{altTitle}</p>}
          {line && (
            <p className="mt-3 rounded-[10px] bg-[#FFF1D6] border border-[#F0DDB4] px-3 py-2 font-shloka text-[15px] leading-relaxed text-[#3A2A1E] line-clamp-2">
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
                  ? "bg-[#7E0F15] border-[#7E0F15] text-white"
                  : "bg-[#FFF6E0] border-[#E3D3B3] text-[#7E0F15] hover:border-[#D9A441]"
              }`}
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              {isPlaying ? L("Stop", "रोकें") : L("Listen", "सुनें")}
            </button>
            <Link
              to={detailHref(m)}
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-4 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[13.5px] font-semibold transition-colors"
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
    <span className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full bg-[#FFF6E0] border border-[#D9A441] text-[13px] font-semibold text-[#7E0F15]">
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
    <div className="bg-[#FEF7E7] min-h-screen text-[#2A1A12]">
      <SEO
        title={`${heroHeading} | Veda Library`}
        description={tagline}
        canonical={isAllType ? "/library/mantra-stotra" : `/library/${currentType}`}
      />

      {toastMessage && (
        <div className="fixed top-[calc(var(--site-header-height,4rem)+0.75rem)] left-1/2 -translate-x-1/2 z-50" role="status">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFF9EF] text-[#2A1A12] border border-[#D9A441] shadow-xl text-[13.5px] font-semibold">
            <Sparkles className="w-4 h-4 text-[#D9A441]" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* HERO — same visual language as the home & Veda pages */}
      <section className="relative overflow-hidden border-b border-[#E3D3B3]">
        <div className="absolute inset-0 bg-[#FEF7E7]" aria-hidden="true">
          <img
            src={bannerAltar}
            alt=""
            className="absolute inset-y-0 right-0 w-full md:w-[60%] h-full object-cover object-right md:[mask-image:linear-gradient(90deg,transparent_0%,#000_38%)] md:[-webkit-mask-image:linear-gradient(90deg,transparent_0%,#000_38%)]"
          />
          <div className="md:hidden absolute inset-0 bg-gradient-to-b from-[#FEF7E7]/75 via-[#FEF7E7]/55 to-[#FEF7E7]/35" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-5 pb-14 sm:pb-20">
          <Breadcrumb items={breadcrumbItems} />
          <div className="mt-6 max-w-[640px]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE9B0] border border-[#D9A441] text-[#7E0F15] text-[12.5px] font-bold">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              {L("Sacred Sound Library", "पावन ध्वनि संग्रह")}
            </span>
            <h1 className="mt-3 font-serif text-[34px] sm:text-[48px] font-bold text-[#7E0F15] leading-[1.1]!">
              {heroHeading}
            </h1>
            <div className="mt-3 flex items-center gap-3 text-[#B8893A]" aria-hidden="true">
              <span className="h-px w-12 bg-[#D9A441]" />
              <span>❦</span>
              <span className="h-px w-12 bg-[#D9A441]" />
            </div>
            <p className="mt-3 text-[15px] sm:text-[16.5px] text-[#3A2A1E] leading-relaxed">{tagline}</p>

            <form onSubmit={handleSearchSubmit} role="search" className="mt-6 relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-[#B8893A] pointer-events-none" aria-hidden="true" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                aria-label={L("Search mantras and stotras", "मंत्र एवं स्तोत्र खोजें")}
                placeholder={L("Search by name, deity or a line of the text…", "नाम, देवता या पाठ की पंक्ति से खोजें…")}
                className="w-full min-h-[52px] pl-12 pr-[118px] rounded-full bg-white border border-[#E3D3B3] text-[15px] text-[#2A1A12] placeholder:text-[#8B7A68] shadow-[0_4px_14px_rgba(120,60,10,0.10)] focus:outline-none focus:ring-2 focus:ring-[#D9A441] font-devanagari"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label={L("Clear search", "खोज साफ़ करें")}
                  className="absolute right-[104px] w-8 h-8 inline-flex items-center justify-center rounded-full text-[#8B7A68] hover:text-[#2A1A12] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-1.5 min-h-[42px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[14px] font-semibold cursor-pointer"
              >
                {L("Search", "खोजें")}
              </button>
            </form>

            {!loading && isAllType && items.length > 0 && (
              <p className="mt-4 text-[14px] font-semibold text-[#6B5A4A]">
                {typeCounts.mantra} {L("Mantras", "मंत्र")} · {typeCounts.stotra} {L("Stotras", "स्तोत्र")}
                {typeCounts.sukti > 0 && ` · ${typeCounts.sukti} ${L("Suktas", "सूक्त")}`}
                {deityOptions.length > 1 && ` · ${deityOptions.length - 1} ${L("deities", "देवता")}`}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* TYPE CARDS */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {TYPE_CARDS.map(({ id, en, hi, sub, Icon }) => {
            const active = id === "all" ? isAllType : currentType === id;
            const count = isAllType ? typeCounts[id] : active ? filteredMantras.length : null;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => updateParams({ type: id, category: "all", deity: "all" })}
                className={`text-left rounded-[14px] border p-3.5 sm:p-4 transition-all cursor-pointer ${
                  active
                    ? "bg-[#7E0F15] border-[#7E0F15] text-white shadow-[0_8px_20px_rgba(126,15,21,0.25)]"
                    : "bg-[#FFF9EF] border-[#E3D3B3] text-[#2A1A12] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(120,60,10,0.06)]"
                }`}
              >
                <span className="flex items-center justify-between">
                  <span className={`w-9 h-9 rounded-full inline-flex items-center justify-center ${active ? "bg-white/15" : "bg-[#FFE9B0]"}`}>
                    <Icon className={`w-4.5 h-4.5 ${active ? "text-[#F4C95D]" : "text-[#7E0F15]"}`} aria-hidden="true" />
                  </span>
                  {count !== null && count !== undefined && !loading && (
                    <span className={`text-[13px] font-bold ${active ? "text-[#F4C95D]" : "text-[#8A5A00]"}`}>{count}</span>
                  )}
                </span>
                <span className="mt-2 block font-serif text-[17px] sm:text-[18px] font-bold leading-tight!">{isHindi ? hi : en}</span>
                <span className={`mt-0.5 block text-[12.5px] ${active ? "text-white/80" : "text-[#6B5A4A]"}`}>{sub}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* BROWSE BY DEITY */}
      {deityOptions.length > 1 && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 sm:pt-12">
          <OrnateHeading
            title={L("Browse by Deity", "देवता के अनुसार")}
            subtitle={L("Pick a deity to see the mantras and stotras dedicated to them.", "देवता चुनें और उनके मंत्र व स्तोत्र देखें।")}
          />
          <div
            ref={deityScrollRef}
            className="flex items-start gap-4 sm:gap-6 overflow-x-auto pb-2 snap-x [scrollbar-width:none] sm:justify-center sm:flex-wrap"
          >
            {deityOptions.map((deity) => {
              const active = currentDeity.toLowerCase() === String(deity.id).toLowerCase();
              return (
                <button
                  key={deity.id}
                  type="button"
                  data-active-deity={active ? "true" : "false"}
                  aria-pressed={active}
                  onClick={() => updateParams({ deity: deity.id })}
                  className="group shrink-0 snap-start w-[92px] sm:w-[104px] text-center cursor-pointer"
                >
                  <span
                    className={`block w-[72px] h-[72px] sm:w-[80px] sm:h-[80px] mx-auto rounded-full p-[3px] transition-all ${
                      active
                        ? "bg-[#7E0F15] shadow-[0_0_0_3px_#F4C95D]"
                        : "bg-[#D9A441] group-hover:bg-[#B8893A] group-hover:shadow-[0_6px_14px_rgba(120,60,10,0.18)]"
                    }`}
                  >
                    {deity.imageUrl ? (
                      <img
                        src={deity.imageUrl}
                        onError={handleImageError(DEFAULT_ALTAR_FALLBACK)}
                        alt=""
                        loading="lazy"
                        className="w-full h-full rounded-full object-cover bg-[#F1E6CF] border-2 border-[#FFF9EF]"
                      />
                    ) : (
                      <span className="w-full h-full rounded-full bg-[#FFF6E0] border-2 border-[#FFF9EF] flex items-center justify-center font-serif text-[26px] text-[#7E0F15]">
                        ॐ
                      </span>
                    )}
                  </span>
                  <span className={`mt-2 block text-[13px] leading-snug line-clamp-2 ${active ? "font-bold text-[#7E0F15]" : "font-semibold text-[#2A1A12]"}`}>
                    {isHindi ? deity.labelHi : deity.labelEn}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* FEATURED (only on the unfiltered view) */}
      {featuredItems.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 sm:pt-12">
          <OrnateHeading
            title={L("Most Chanted", "सर्वाधिक पठित")}
            subtitle={L("Start with the texts readers return to most.", "पाठकों द्वारा सबसे अधिक पढ़े जाने वाले पाठ।")}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {featuredItems.map((m) => (
              <Link
                key={m.id}
                to={detailHref(m)}
                className="group flex flex-col rounded-[16px] overflow-hidden border border-[#D9A441]/60 bg-[#FFF9EF] shadow-[0_6px_18px_rgba(120,60,10,0.10)] hover:border-[#D9A441]"
              >
                <img
                  src={itemImage(m)}
                  onError={handleImageError(DEFAULT_ALTAR_FALLBACK)}
                  alt=""
                  loading="lazy"
                  className="w-full h-[170px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="relative p-5 border-t-2 border-[#D9A441] bg-[#FFF9EF]">
                  <span className="text-[12px] font-bold uppercase tracking-wider text-[#8A5A00]">
                    {typeBadge(m)} · {pick(m.deity)}
                  </span>
                  <h3 className="mt-1 font-serif text-[20px] font-bold text-[#7E0F15] leading-snug! line-clamp-2 group-hover:underline underline-offset-4">
                    {isHindi ? m.title?.hi || m.title?.en : m.title?.en || m.title?.hi}
                  </h3>
                  {firstLine(m) && (
                    <p className="mt-1 font-shloka text-[14.5px] text-[#3A2A1E] line-clamp-1">{firstLine(m)}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* LIBRARY — filters + results */}
      <section id="collection" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 sm:pt-12 pb-14 scroll-mt-24">
        <OrnateHeading
          title={isAllType ? L("The Collection", "सम्पूर्ण संग्रह") : typeDisplayLabel}
          subtitle={L("Filter by category, or switch to list view for a quicker scan.", "श्रेणी से छाँटें, या जल्दी देखने के लिए सूची दृश्य चुनें।")}
        />

        <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8 lg:items-start">
        <aside className="hidden lg:block sticky top-[88px] rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] p-4" aria-label={L("Filter by category", "श्रेणी से छाँटें")}>
          <h3 className="px-2 pb-2 mb-2 border-b border-[#E3D3B3] font-serif text-[17px] font-bold text-[#7E0F15]">{L("Categories", "श्रेणियाँ")}</h3>
          <ul className="space-y-1">
            {visibleCategories.map((cat) => {
              const active = currentCategory === cat.id;
              return (
                <li key={cat.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateParams({ category: cat.id })}
                    className={`w-full text-left min-h-[38px] px-3 rounded-[10px] text-[14px] font-semibold transition-colors cursor-pointer ${
                      active ? "bg-[#7E0F15] text-white" : "text-[#3A2A1E] hover:bg-[#FFF1D6] hover:text-[#7E0F15]"
                    }`}
                  >
                    {isHindi ? cat.nameHi : cat.nameEn}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
        <div className="min-w-0">
        <div className="sticky top-[56px] lg:top-[64px] z-20 -mx-4 sm:mx-0 px-4 sm:px-0 py-2.5 bg-[#FEF7E7]/95 backdrop-blur border-b border-[#E3D3B3] sm:border sm:rounded-[14px] sm:px-3 lg:static lg:border-0 lg:bg-transparent lg:backdrop-blur-none lg:p-0 lg:-mt-2">
          <div className="flex items-center gap-3">
            <div
              ref={categoryScrollRef}
              className="flex-1 min-w-0 flex items-center gap-2 overflow-x-auto [scrollbar-width:none] lg:hidden"
            >
              {visibleCategories.map((cat) => {
                const active = currentCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    data-active-category={active ? "true" : "false"}
                    aria-pressed={active}
                    onClick={() => updateParams({ category: cat.id })}
                    className={`shrink-0 min-h-[44px] sm:min-h-[36px] px-4 rounded-full text-[13.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? "bg-[#7E0F15] border-[#7E0F15] text-white"
                        : "bg-[#FFF9EF] border-[#E3D3B3] text-[#7E0F15] hover:border-[#B8893A] hover:bg-[#FFF1D6]"
                    }`}
                  >
                    {isHindi ? cat.nameHi : cat.nameEn}
                  </button>
                );
              })}
            </div>
            <div className="shrink-0 ml-auto inline-flex items-center p-1 rounded-full bg-[#FFF6E0] border border-[#E3D3B3]">
              {[
                { id: "grid", Icon: LayoutGrid, label: L("Grid view", "ग्रिड दृश्य") },
                { id: "list", Icon: List, label: L("List view", "सूची दृश्य") },
              ].map(({ id, Icon, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-label={label}
                  aria-pressed={viewMode === id}
                  onClick={() => setViewMode(id)}
                  className={`w-11 h-11 sm:w-8 sm:h-8 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                    viewMode === id ? "bg-[#7E0F15] text-white" : "text-[#7E0F15] hover:bg-[#F7E5B7]"
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 min-h-[32px]">
          <p className="text-[14px] text-[#6B5A4A] mr-1">
            {loading ? (
              L("Loading…", "लोड हो रहा है…")
            ) : (
              <>
                <strong className="text-[#2A1A12]">{filteredMantras.length}</strong>{" "}
                {L(filteredMantras.length === 1 ? "text" : "texts", "पाठ")}
              </>
            )}
          </p>
          {currentCategory !== "all" && (
            <FilterChip onClear={() => updateParams({ category: "all" })}>{activeCategoryLabel}</FilterChip>
          )}
          {currentDeity !== "all" && (
            <FilterChip onClear={() => updateParams({ deity: "all" })}>{activeDeityLabel}</FilterChip>
          )}
          {currentTag && <FilterChip onClear={() => updateParams({ tag: "" })}>#{currentTag}</FilterChip>}
          {currentSearch && <FilterChip onClear={handleClearSearch}>“{currentSearch}”</FilterChip>}
          {(currentCategory !== "all" || currentDeity !== "all" || currentTag || currentSearch) && (
            <button
              type="button"
              onClick={() => setSearchParams(isAllType ? {} : defaultType === currentType ? {} : { type: currentType })}
              className="min-h-[44px] sm:min-h-0 inline-flex items-center text-[13.5px] font-semibold text-[#7E0F15] underline underline-offset-4 cursor-pointer ml-1"
            >
              {L("Clear all", "सब हटाएँ")}
            </button>
          )}
        </div>

        <div className="mt-5">
          {loading && items.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((k) => (
                <div key={k} className="rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] overflow-hidden animate-pulse">
                  <div className="h-44 bg-[#F1E6CF]" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 w-3/4 rounded bg-[#F1E6CF]" />
                    <div className="h-12 rounded bg-[#FFF1D6]" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredMantras.length === 0 ? (
            <div className="rounded-[16px] border border-dashed border-[#D9A441] bg-[#FFF9EF] px-6 py-12 text-center">
              <span className="font-serif text-[34px] text-[#D9A441]" aria-hidden="true">ॐ</span>
              <h3 className="mt-2 font-serif text-[22px] font-bold text-[#7E0F15]">
                {currentType === "sukti" && !hasActiveFilters
                  ? L("Suktas are being added", "सूक्त शीघ्र जोड़े जा रहे हैं")
                  : L("Nothing matches these filters", "इन फ़िल्टर से कोई पाठ नहीं मिला")}
              </h3>
              <p className="mt-2 text-[14.5px] text-[#6B5A4A] max-w-md mx-auto">
                {currentType === "sukti"
                  ? L("Meanwhile, read the Suktas directly inside the Vedas.", "तब तक वेदों में सीधे सूक्त पढ़ें।")
                  : L("Try another word, deity or category.", "कोई दूसरा शब्द, देवता या श्रेणी चुनें।")}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                {currentType === "sukti" && <PrimaryButton to="/library/veda/rigveda">{L("Open Rigveda", "ऋग्वेद खोलें")}</PrimaryButton>}
                <SecondaryButton to="/library/mantra-stotra">{L("View all texts", "सम्पूर्ण संग्रह देखें")}</SecondaryButton>
              </div>
            </div>
          ) : viewMode === "grid" ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredMantras.map((m, idx) => (
                  <div key={m.id || m.slug || idx} className={idx >= 6 && !showAllMobile ? "hidden sm:block" : "block"}>
                    {renderCard(m, "grid")}
                  </div>
                ))}
              </div>
              {filteredMantras.length > 6 && (
                <div className="sm:hidden flex justify-center mt-6">
                  <button
                    type="button"
                    onClick={() => setShowAllMobile((prev) => !prev)}
                    className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    {showAllMobile
                      ? L("Show less", "कम दिखाएँ")
                      : L(`Show more (${filteredMantras.length - 6} more)`, `और दिखाएँ (${filteredMantras.length - 6} शेष)`)}
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {filteredMantras.map((m, idx) => (
                  <div key={m.id || m.slug || idx} className={idx >= 6 && !showAllMobile ? "hidden sm:block" : "block"}>
                    {renderCard(m, "list")}
                  </div>
                ))}
              </div>
              {filteredMantras.length > 6 && (
                <div className="sm:hidden flex justify-center mt-6">
                  <button
                    type="button"
                    onClick={() => setShowAllMobile((prev) => !prev)}
                    className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    {showAllMobile
                      ? L("Show less", "कम दिखाएँ")
                      : L(`Show more (${filteredMantras.length - 6} more)`, `और दिखाएँ (${filteredMantras.length - 6} शेष)`)}
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {popularTags.length > 0 && (
          <div className="mt-10 rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] p-5 sm:p-6">
            <h3 className="flex items-center gap-2 font-serif text-[18px] font-bold text-[#7E0F15]">
              <Tag className="w-4 h-4 text-[#B8893A]" aria-hidden="true" />
              {L("Popular topics", "लोकप्रिय विषय")}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {popularTags.map((t) => {
                const active = currentTag.toLowerCase() === t.toLowerCase();
                return (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      updateParams({ tag: active ? "" : t });
                      document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`min-h-[44px] sm:min-h-[34px] px-3.5 rounded-full border text-[13px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#7E0F15] border-[#7E0F15] text-white"
                        : "bg-[#FFF6E0] border-[#E3D3B3] text-[#6B5A4A] hover:text-[#7E0F15] hover:border-[#D9A441]"
                    }`}
                  >
                    #{t}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
        </div>
      </section>

      {/* CONTINUE EXPLORING */}
      <section className="border-t border-[#E3D3B3] bg-[#FFF6E0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-14">
          <OrnateHeading title={L("Continue Exploring", "आगे पढ़ें")} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { to: "/library/veda", t: L("The Four Vedas", "चार वेद"), d: L("Read mantras in their original Samhita context.", "मंत्रों को उनकी मूल संहिता में पढ़ें।") },
              { to: "/library/upanishad", t: L("Upanishads", "उपनिषद"), d: L("The philosophy behind the mantras.", "मंत्रों के पीछे का दर्शन।") },
              { to: "/library/articles", t: L("Articles", "आलेख"), d: L("Guides on japa, puja and their meaning.", "जप, पूजा और उनके अर्थ पर लेख।") },
            ].map((c) => (
              <Link
                key={c.to}
                to={c.to}
                className="group rounded-[14px] border border-[#E3D3B3] bg-[#FFF9EF] p-5 hover:border-[#D9A441] hover:shadow-[0_6px_18px_rgba(120,60,10,0.10)] transition-all"
              >
                <h3 className="font-serif text-[19px] font-bold text-[#7E0F15]">{c.t}</h3>
                <p className="mt-1 text-[14px] text-[#6B5A4A]">{c.d}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-[#7E0F15]">
                  {L("Explore", "देखें")} <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
