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
import {
  FALLBACK_BLOG_CATEGORIES,
  FALLBACK_BLOGS,
} from "../data/blogFallbackData.js";
import AstromantraSidebar from "../components/blog/AstromantraSidebar.jsx";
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
      return isHindi ? "मंत्र एवं स्तोत्र साधना" : "Mantra & Stotra Sanctuary";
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

  return (
    <div className="bg-white min-h-screen pb-20 text-[#111111]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#111111] text-white border border-[#D9A441] shadow-2xl text-xs font-bold">
            <Sparkles className="w-4 h-4 text-[#FFD21F]" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* 1. Sacred Vedic Ribbon & Breadcrumb */}
      <div className="bg-white border-b border-[#E5E5E5] py-3.5 px-4 sm:px-6 lg:px-8 shadow-2xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <nav className="flex items-center gap-2 text-[#555555] font-medium">
            <Link
              to="/library"
              className="hover:text-[#D9A441] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-[#D9A441]" />
              <span>{isHindi ? "पुस्तकालय" : "Library"}</span>
            </Link>
            <span className="text-[#D9A441]">›</span>
            <span className="text-[#111111] font-bold">
              {isHindi
                ? "मंत्र एवं स्तोत्र साधना"
                : "Mantra & Stotra Sanctuary"}
            </span>
          </nav>
        </div>
      </div>

      {/* 2. Astromantra-Grade Hero Header (Mobile-First Compact Design) */}
      <section className="relative overflow-hidden bg-[#111111] text-white border-b border-[#E5E5E5] py-5 sm:py-10 lg:py-12 px-3.5 sm:px-6 lg:px-8 shadow-sm">
        <div className="absolute inset-0 z-0">
          <img
            src={bannerAltar}
            alt="Vedic Mantra Altar"
            className="w-full h-full object-cover object-center opacity-85 scale-102 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/45 to-[#111111]/60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D9A441]/15 via-transparent to-[#111111]/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center space-y-3 sm:space-y-4">
          <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
            {heroHeading}
          </h1>

          <p className="max-w-2xl mx-auto text-xs sm:text-sm md:text-base text-white/90 leading-relaxed font-sans drop-shadow-xs">
            {isHindi ? (
              <>
                शुद्ध देवनागरी संस्कृत मन्त्र, षडङ्ग विधान एवं सस्वर जप पाठ।
                <span className="hidden sm:inline">
                  {" "}
                  (ऋषि, छन्द, देवता, बीज, शक्ति, कीलकम्) एवं प्रमाणिक साधना
                  विधि।
                </span>
              </>
            ) : (
              <>
                Pristine Devanagari Sanskrit mantras with authentic chanting.
                <span className="hidden sm:inline">
                  {" "}
                  Includes 6-fold Shadanga canon, audio pronunciation, and
                  traditional Japa rules.
                </span>
              </>
            )}
          </p>

          {/* Search Box */}
          <div className="max-w-2xl mx-auto pt-1 sm:pt-3">
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex items-center shadow-lg rounded-2xl"
            >
              <div className="absolute left-4 text-[#D9A441] pointer-events-none">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder={
                  isHindi
                    ? "मंत्र या स्तोत्र खोजें..."
                    : "Search mantras or stotras..."
                }
                className="w-full pl-12 pr-24 sm:pr-28 py-3 sm:py-3.5 rounded-2xl bg-white/95 backdrop-blur-sm border border-[#E5E5E5] text-xs sm:text-sm text-[#111111] placeholder:text-[#555555] focus:outline-none focus:ring-2 focus:ring-[#FFD21F] focus:border-[#D9A441] transition-all shadow-md font-devanagari"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-20 sm:right-24 p-1.5 rounded-full text-stone-400 hover:text-stone-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-1.5 sm:right-2 px-4 sm:px-5 py-2 rounded-xl bg-[#FFD21F] hover:bg-[#ffe052] text-[#111111] font-bold text-xs shadow-md transition-all cursor-pointer border border-[#FFD21F]"
              >
                {isHindi ? "खोजें" : "Search"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 3. Main 70/30 Astromantra Layout */}
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 68-70% on LG, 75% on 2XL */}
          <main className="lg:col-span-8 2xl:col-span-9 space-y-6">
            {/* Type Tabs (All / Mantras / Stotras) + Category Filter Pills & Counter Bar */}
            <div className="space-y-3 pb-3 border-b border-[#E5E5E5]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-stone-50 border border-[#E5E5E5] text-xs">
                  {[
                    { id: "all", labelHi: "सभी (All)", labelEn: "All" },
                    {
                      id: "mantra",
                      labelHi: "मंत्र (Mantras)",
                      labelEn: "Mantras",
                    },
                    {
                      id: "stotra",
                      labelHi: "स्तोत्र (Stotras)",
                      labelEn: "Stotras",
                    },
                    {
                      id: "sukti",
                      labelHi: "सूक्त (Suktis)",
                      labelEn: "Suktis",
                    },
                  ].map((tab) => {
                    const isActive = currentType === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() =>
                          updateParams({ type: tab.id, category: "all" })
                        }
                        className={`px-3.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                          isActive
                            ? "bg-[#FFD21F] text-[#111111] shadow-2xs border border-[#FFD21F]"
                            : "text-[#555555] hover:text-[#111111] hover:bg-white"
                        }`}
                      >
                        {isHindi ? tab.labelHi : tab.labelEn}
                      </button>
                    );
                  })}
                </div>

                {/* Count Indicator & View Toggle */}
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-xs font-semibold text-[#555555]">
                    <span>{isHindi ? "उपलब्ध: " : "Available: "}</span>
                    <strong className="text-[#111111] font-bold">
                      {filteredMantras.length}
                    </strong>
                    <span>
                      {isHindi ? " पावन मंत्र व स्तोत्र" : " Mantras & Stotras"}
                    </span>
                  </div>

                  {/* Grid / List Switcher */}
                  <div className="inline-flex items-center p-0.5 rounded-lg bg-stone-100 border border-[#E5E5E5]">
                    <button
                      type="button"
                      onClick={() => setViewMode("grid")}
                      className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                        viewMode === "grid"
                          ? "bg-white text-[#111111] shadow-2xs font-bold"
                          : "text-[#555555] hover:text-[#111111]"
                      }`}
                      title={isHindi ? "ग्रिड व्यू (कार्ड)" : "Grid View"}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("list")}
                      className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                        viewMode === "list"
                          ? "bg-white text-[#111111] shadow-2xs font-bold"
                          : "text-[#555555] hover:text-[#111111]"
                      }`}
                      title={isHindi ? "लिस्ट व्यू" : "List View"}
                    >
                      <List className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Category Pills (Filtered by Active Type, Auto-Centers Active Pill on Click) */}
              <div
                ref={categoryScrollRef}
                className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none scroll-smooth text-xs"
              >
                {visibleCategories.map((cat) => {
                  const isActive = currentCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      data-active-category={isActive ? "true" : "false"}
                      onClick={() => updateParams({ category: cat.id })}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer border shrink-0 ${
                        isActive
                          ? "bg-[#FFD21F] text-[#111111] border-[#FFD21F] shadow-2xs font-bold ring-2 ring-[#FFD21F]/30"
                          : "bg-white text-[#555555] hover:text-[#111111] hover:border-[#D9A441] border-[#E5E5E5]"
                      }`}
                    >
                      <span>{isHindi ? cat.nameHi : cat.nameEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* In-Stream Deity Filter Chips (Auto-Centers Active Chip on Click) */}
            <div
              ref={deityScrollRef}
              className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none scroll-smooth text-xs"
            >
              <span className="text-[#555555] font-bold mr-1 shrink-0 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#C62828]" />
                <span>{isHindi ? "देवता:" : "Deity:"}</span>
              </span>
              {deityOptions.map((deity) => {
                const isActive =
                  currentDeity.toLowerCase() === String(deity.id).toLowerCase();
                return (
                  <button
                    key={deity.id}
                    type="button"
                    data-active-deity={isActive ? "true" : "false"}
                    onClick={() => updateParams({ deity: deity.id })}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer border shrink-0 ${
                      isActive
                        ? "bg-[#FFD21F] text-[#111111] border-[#FFD21F] shadow-2xs font-bold ring-2 ring-[#FFD21F]/30"
                        : "bg-white text-[#555555] hover:text-[#111111] hover:border-[#D9A441] border-[#E5E5E5]"
                    }`}
                  >
                    {deity.imageUrl && (
                      <img
                        src={deity.imageUrl}
                        alt=""
                        className="w-4 h-4 sm:w-5 sm:h-5 rounded-full object-cover shrink-0 border border-[#D9A441]"
                        loading="lazy"
                      />
                    )}
                    <span>{isHindi ? deity.labelHi : deity.labelEn}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Filters Bar (if active) */}
            {(currentSearch ||
              currentTag ||
              currentType !== "all" ||
              currentCategory !== "all" ||
              currentDeity !== "all") && (
              <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-stone-50 border border-[#E5E5E5] text-xs">
                <span className="font-bold text-[#111111] flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5 text-[#D9A441]" />
                  {isHindi ? "सक्रिय फ़िल्टर:" : "Active Filters:"}
                </span>

                {currentType !== "all" && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E5E5E5] font-semibold text-[#111111]">
                    {isHindi ? "प्रकार: " : "Type: "}
                    {currentType === "stotra"
                      ? isHindi
                        ? "स्तोत्र"
                        : "Stotra"
                      : currentType === "sukti"
                        ? isHindi
                          ? "सूक्त"
                          : "Sukti"
                        : isHindi
                          ? "मंत्र"
                          : "Mantra"}
                    <button
                      onClick={() => updateParams({ type: "all" })}
                      className="text-stone-400 hover:text-stone-800 ml-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}

                {currentCategory !== "all" && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E5E5E5] font-semibold text-[#111111]">
                    {isHindi ? "श्रेणी: " : "Category: "}
                    {(() => {
                      const cat =
                        visibleCategories.find(
                          (c) => c.id === currentCategory,
                        ) ||
                        MANTRA_CATEGORIES.find((c) => c.id === currentCategory);
                      return isHindi
                        ? cat?.nameHi || currentCategory
                        : cat?.nameEn || cat?.nameHi || currentCategory;
                    })()}
                    <button
                      onClick={() => updateParams({ category: "all" })}
                      className="text-stone-400 hover:text-stone-800 ml-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}

                {currentDeity !== "all" && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E5E5E5] font-semibold text-[#111111]">
                    {isHindi ? "देवता: " : "Deity: "}
                    {(() => {
                      const deity = deityOptions.find(
                        (d) =>
                          String(d.id).toLowerCase() ===
                          currentDeity.toLowerCase(),
                      );
                      return isHindi
                        ? deity?.labelHi || currentDeity
                        : deity?.labelEn || deity?.labelHi || currentDeity;
                    })()}
                    <button
                      onClick={() => updateParams({ deity: "all" })}
                      className="text-stone-400 hover:text-stone-800 ml-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}

                {currentSearch && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E5E5E5] font-semibold text-[#111111]">
                    {isHindi ? "खोज: " : "Search: "} "{currentSearch}"
                    <button
                      onClick={handleClearSearch}
                      className="text-stone-400 hover:text-stone-800 ml-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}

                <button
                  onClick={() => setSearchParams({})}
                  className="text-xs font-bold text-[#111111] hover:text-[#D9A441] underline ml-auto cursor-pointer"
                >
                  {isHindi ? "सभी फ़िल्टर रीसेट करें" : "Reset All Filters"}
                </button>
              </div>
            )}

            {/* Mantras & Stotras Stream Cards */}
            {loading && items.length === 0 ? (
              <div className="space-y-6">
                {[1, 2, 3].map((sk) => (
                  <div
                    key={sk}
                    className="bg-white rounded-2xl border border-[#E5E5E5] p-6 animate-pulse space-y-4"
                  >
                    <div className="h-44 rounded-xl bg-stone-100" />
                    <div className="h-5 w-2/3 rounded bg-stone-100" />
                    <div className="h-24 rounded-xl bg-stone-50" />
                  </div>
                ))}
              </div>
            ) : filteredMantras.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E5E5E5] p-6 sm:p-8 text-center space-y-3">
                <BookOpen className="w-10 h-10 text-[#D9A441] mx-auto opacity-70" />
                <h3 className="font-serif text-lg font-bold text-[#111111]">
                  {isHindi
                    ? "कोई मंत्र या स्तोत्र नहीं मिला"
                    : "No Mantras or Stotras Found"}
                </h3>
                <p className="text-xs text-[#555555] max-w-sm mx-auto">
                  {isHindi
                    ? "कृपया भिन्न कीवर्ड अथवा श्रेणी का चयन करें।"
                    : "Please select a different keyword or category."}
                </p>
                <button
                  onClick={() => setSearchParams({})}
                  className="px-4 py-2 rounded-xl bg-[#FFD21F] hover:bg-[#ffe052] text-[#111111] font-bold text-xs shadow-xs cursor-pointer transition-colors border border-[#FFD21F]"
                >
                  {isHindi ? "सभी मंत्र देखें" : "View All Mantras"}
                </button>
              </div>
            ) : viewMode === "grid" ? (
              /* Responsive Grid: 3-cols on Laptop (XL), 4-cols on Large Screens / Desktop (2XL) */
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-4.5">
                {filteredMantras.map((mantra) => {
                  const cardImg = resolveLibraryImage(
                    [
                      mantra.resolvedFeaturedImage,
                      mantra.featuredImage,
                      mantra.branch?.resolvedImageUrl,
                      mantra.branch?.imageKey,
                    ],
                    `${mantra.deity?.en || ""} ${mantra.slug || ""}`,
                    mantra.categoryLabel?.en || mantra.type,
                    DEFAULT_ALTAR_FALLBACK,
                  );
                  const primaryTitle = isHindi
                    ? mantra.title?.hi || mantra.title?.en
                    : mantra.title?.en || mantra.title?.hi;
                  const secondaryTitle = isHindi
                    ? mantra.title?.en
                    : mantra.title?.hi;
                  const showSecondaryTitle =
                    secondaryTitle &&
                    secondaryTitle.trim().toLowerCase() !==
                      String(primaryTitle || "")
                        .trim()
                        .toLowerCase();

                  return (
                    <article
                      key={mantra.id}
                      className="bg-white rounded-2xl border border-[#E5E5E5] hover:border-[#D9A441] shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col group overflow-hidden"
                    >
                      {/* Compact Image Thumbnail (Height 140px-150px) */}
                      <Link
                        to={`/library/mantra-stotra/${mantra.slug}`}
                        className="relative h-36 sm:h-40 w-full overflow-hidden bg-stone-900 block shrink-0"
                      >
                        <img
                          src={cardImg}
                          onError={handleImageError(DEFAULT_ALTAR_FALLBACK)}
                          alt={primaryTitle || "Vedic Mantra"}
                          loading="lazy"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                        {/* Top Badges */}
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
                          <span className="px-2 py-0.5 rounded-md bg-[#FFD21F] text-[#111111] font-bold text-[10px] uppercase tracking-wider shadow-xs">
                            {isHindi
                              ? mantra.categoryLabel?.hi || mantra.category
                              : mantra.categoryLabel?.en ||
                                mantra.categoryLabel?.hi ||
                                mantra.category}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-white text-[10px] font-semibold">
                            {mantra.verses?.length > 1
                              ? `${mantra.verses.length} ${isHindi ? "श्लोक" : "Verses"}`
                              : mantra.readTime}
                          </span>
                        </div>

                        {/* Bottom Deity Badge on Image */}
                        <span className="absolute bottom-2 left-2.5 text-[11px] font-bold text-white flex items-center gap-1 drop-shadow-md">
                          <Flame className="w-3.5 h-3.5 text-[#FFD21F]" />
                          {isHindi
                            ? mantra.deity?.hi || mantra.deity?.en
                            : mantra.deity?.en || mantra.deity?.hi}
                        </span>
                      </Link>

                      {/* Compact Content Body */}
                      <div className="p-3.5 sm:p-4 flex flex-col flex-grow justify-between space-y-2.5">
                        <div className="space-y-1">
                          <Link
                            to={`/library/mantra-stotra/${mantra.slug}`}
                            className="group-hover:text-[#D9A441] transition-colors block"
                          >
                            <h3 className="font-serif text-base font-bold text-[#111111] leading-snug line-clamp-1 group-hover:text-[#D9A441] transition-colors">
                              {primaryTitle}
                            </h3>
                          </Link>
                        </div>

                        {/* Source Scripture Pill */}
                        {mantra.sourceRef && (
                          <div className="flex items-center gap-1 text-[10px] font-semibold text-[#888888] pt-1">
                            <BookOpen className="w-3 h-3 text-[#D9A441] shrink-0" />
                            <span className="truncate">{mantra.sourceRef}</span>
                          </div>
                        )}

                        {/* Card Action Footer */}
                        <div className="pt-2.5 border-t border-[#E5E5E5] flex items-center justify-between text-xs">
                          <span className="text-[11px] font-medium text-[#777777] flex items-center gap-1">
                            <Eye className="w-3 h-3 text-[#D9A441]" />
                            {mantra.viewsCount?.toLocaleString()}{" "}
                            {isHindi ? "पाठ" : "chants"}
                          </span>

                          <Link
                            to={`/library/mantra-stotra/${mantra.slug}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FFD21F] hover:bg-[#ffe052] text-[#111111] shadow-2xs transition-all group-hover:translate-x-0.5 cursor-pointer border border-[#FFD21F]"
                          >
                            <span>{isHindi ? "पाठ पढ़ें" : "Read Text"}</span>
                            <ArrowRight className="w-3 h-3 text-[#111111]" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              /* Compact Horizontal List View */
              <div className="space-y-3.5">
                {filteredMantras.map((mantra) => {
                  const cardImg = resolveLibraryImage(
                    [
                      mantra.resolvedFeaturedImage,
                      mantra.featuredImage,
                      mantra.branch?.resolvedImageUrl,
                      mantra.branch?.imageKey,
                    ],
                    `${mantra.deity?.en || ""} ${mantra.slug || ""}`,
                    mantra.categoryLabel?.en || mantra.type,
                    DEFAULT_ALTAR_FALLBACK,
                  );
                  const primaryTitle = isHindi
                    ? mantra.title?.hi || mantra.title?.en
                    : mantra.title?.en || mantra.title?.hi;
                  const secondaryTitle = isHindi
                    ? mantra.title?.en
                    : mantra.title?.hi;
                  const showSecondaryTitle =
                    secondaryTitle &&
                    secondaryTitle.trim().toLowerCase() !==
                      String(primaryTitle || "")
                        .trim()
                        .toLowerCase();

                  return (
                    <article
                      key={mantra.id}
                      className="bg-white rounded-2xl border border-[#E5E5E5] hover:border-[#D9A441] shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row group overflow-hidden"
                    >
                      {/* Left Thumbnail */}
                      <Link
                        to={`/library/mantra-stotra/${mantra.slug}`}
                        className="relative w-full sm:w-44 h-36 sm:h-auto shrink-0 overflow-hidden bg-stone-900 block"
                      >
                        <img
                          src={cardImg}
                          onError={handleImageError(DEFAULT_ALTAR_FALLBACK)}
                          alt={primaryTitle || "Vedic Mantra"}
                          loading="lazy"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#FFD21F] text-[#111111] font-bold text-[10px] uppercase tracking-wider">
                          {isHindi
                            ? mantra.categoryLabel?.hi || mantra.category
                            : mantra.categoryLabel?.en ||
                              mantra.categoryLabel?.hi ||
                              mantra.category}
                        </span>
                      </Link>

                      {/* Right Details */}
                      <div className="p-4 flex flex-col justify-between flex-grow space-y-2">
                        <div>
                          <div className="flex items-center gap-2 text-xs mb-1">
                            <span className="font-bold text-[#C62828] flex items-center gap-1 text-[11px]">
                              <Flame className="w-3.5 h-3.5 text-[#C62828]" />
                              {isHindi
                                ? mantra.deity?.hi || mantra.deity?.en
                                : mantra.deity?.en || mantra.deity?.hi}
                            </span>
                            {mantra.verses?.length > 1 && (
                              <>
                                <span className="text-[#E5E5E5]">•</span>
                                <span className="text-[10px] text-[#777777] font-semibold">
                                  {mantra.verses.length}{" "}
                                  {isHindi ? "श्लोक" : "Verses"}
                                </span>
                              </>
                            )}
                            <span className="text-[#E5E5E5]">•</span>
                            <span className="text-[10px] text-[#777777] font-semibold">
                              {mantra.readTime}
                            </span>
                          </div>

                          <Link
                            to={`/library/mantra-stotra/${mantra.slug}`}
                            className="group-hover:text-[#D9A441] transition-colors"
                          >
                            <h3 className="font-serif text-base sm:text-lg font-bold text-[#111111] leading-snug line-clamp-1">
                              {primaryTitle}
                            </h3>
                          </Link>
                        </div>

                        <div className="pt-2 border-t border-[#E5E5E5] flex items-center justify-between text-xs">
                          {mantra.sourceRef ? (
                            <span className="text-[10px] font-semibold text-[#888888] flex items-center gap-1">
                              <BookOpen className="w-3 h-3 text-[#D9A441]" />
                              <span className="truncate max-w-[200px]">
                                {mantra.sourceRef}
                              </span>
                            </span>
                          ) : (
                            <span className="text-[11px] text-[#777777] flex items-center gap-1">
                              <Eye className="w-3 h-3 text-[#D9A441]" />
                              {mantra.viewsCount?.toLocaleString()}{" "}
                              {isHindi ? "पाठ" : "chants"}
                            </span>
                          )}

                          <Link
                            to={`/library/mantra-stotra/${mantra.slug}`}
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#FFD21F] hover:bg-[#ffe052] text-[#111111] shadow-2xs transition-all group-hover:translate-x-0.5 cursor-pointer border border-[#FFD21F]"
                          >
                            <span>{isHindi ? "पाठ पढ़ें" : "Read More"}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#111111]" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </main>

          {/* Right Column: 30-32% on LG, 25% on 2XL */}
          <aside className="lg:col-span-4 2xl:col-span-3 sticky top-20 space-y-6">
            <AstromantraSidebar
              categories={FALLBACK_BLOG_CATEGORIES}
              trendingArticles={FALLBACK_BLOGS}
              currentTag={currentTag}
              onSelectTag={(tag) => updateParams({ tag })}
            />
          </aside>
        </div>
      </div>
    </div>
  );
}
