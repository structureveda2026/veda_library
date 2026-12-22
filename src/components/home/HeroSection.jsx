import React, { useState, useRef, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, X, ArrowRight, BookOpen, Sparkles, Scroll } from "lucide-react";
import heroVedaSage from "../../assets/images/library/banners/hero-veda-sage-wide.jpg";
import heroVedaSageCompact from "../../assets/images/library/banners/hero-veda-sage.jpg";
import VedicLibraryService from "../../services/vedicLibraryService.js";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { QUICK_INDEX } from "../../data/searchIndex.js";

const QUICK_CHIPS = [
  { id: "gayatri", hi: "गायत्री मंत्र", en: "Gayatri Mantra", path: "/mantra/gayatri" },
  { id: "mahamrityunjaya", hi: "महामृत्युंजय", en: "Mahamrityunjaya", path: "/mantra/mahamrityunjaya" },
  { id: "shri-sukta", hi: "श्री सूक्त", en: "Sri Suktam", path: "/mantra/shri-sukta" },
  { id: "rigveda", hi: "ऋग्वेद", en: "Rigveda", path: "/library/veda/rigveda" },
  { id: "gita", hi: "भगवद्गीता", en: "Bhagavad Gita", path: "/texts/bhagavad-gita" },
  { id: "upanishad", hi: "उपनिषद", en: "Upanishads", path: "/library/upanishad" },
];



export default function HeroSection() {
  const { isHindi, t } = useLanguage();
  const [localQuery, setLocalQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [apiMantras, setApiMantras] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [extraSearchData, setExtraSearchData] = useState({ categories: [], granthas: [] });
  const searchInputRef = useRef(null);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleOutside = (e) => {
      if (!containerRef.current?.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsDropdownOpen(false);
    };
    document.addEventListener("pointerdown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  useEffect(() => {
    const q = localQuery.trim();
    if (!q) {
      setApiMantras([]);
      setIsSearching(false);
      return undefined;
    }

    let active = true;
    setIsSearching(true);
    const timer = setTimeout(() => {
      VedicLibraryService.searchMantras({ query: q, page: 1, limit: 6, apiOnly: true })
        .then((res) => {
          if (active) {
            setApiMantras(res?.isLive && Array.isArray(res.mantras) ? res.mantras : []);
          }
        })
        .catch(() => {
          if (active) setApiMantras([]);
        })
        .finally(() => {
          if (active) setIsSearching(false);
        });
    }, 150);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [localQuery]);

  // Lazy-load extended search datasets only when user opens search or types
  useEffect(() => {
    if ((!isDropdownOpen && !localQuery.trim()) || extraSearchData.categories.length > 0) {
      return undefined;
    }
    let active = true;
    Promise.all([
      import("../../data/megaMenuData.js"),
      import("../../data/libraryHomeData.js"),
    ])
      .then(([megaMod, homeMod]) => {
        if (active) {
          setExtraSearchData({
            categories: megaMod.MASTER_CATEGORIES || [],
            granthas: homeMod.GRANTHA_ARCHIVE || [],
          });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isDropdownOpen, localQuery, extraSearchData.categories.length]);

  const localMatches = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    if (!q) return QUICK_INDEX.slice(0, 6);

    const results = [];
    const seen = new Set();

    QUICK_INDEX.forEach((item) => {
      if (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
      ) {
        seen.add(item.id);
        results.push(item);
      }
    });

    (extraSearchData.categories || []).forEach((cat) => {
      const title = `${cat.enTitle || ""} ${cat.title || ""}`.trim();
      if (
        title.toLowerCase().includes(q) ||
        (cat.tagline || "").toLowerCase().includes(q)
      ) {
        const key = `cat-${cat.slug || cat.id}`;
        if (!seen.has(key)) {
          seen.add(key);
          results.push({
            id: key,
            title: cat.enTitle ? `${cat.enTitle} (${cat.title})` : cat.title,
            subtitle: cat.tagline || "Vedic Category",
            type: "Category",
            path: `/category/${cat.slug || cat.id}`,
          });
        }
      }
    });

    (extraSearchData.granthas || []).forEach((g) => {
      const name = `${g.enTitle || g.title || ""} ${g.title || ""}`;
      if (name.toLowerCase().includes(q)) {
        const key = `grantha-${g.id || g.slug}`;
        if (!seen.has(key)) {
          seen.add(key);
          results.push({
            id: key,
            title: g.enTitle ? `${g.enTitle} (${g.title})` : g.title,
            subtitle: g.category || "Sacred Grantha",
            type: "Grantha",
            path: g.route || "/library/collections",
          });
        }
      }
    });

    return results.slice(0, 6);
  }, [localQuery, extraSearchData]);

  const handleSelectResult = (path) => {
    setIsDropdownOpen(false);
    navigate(path);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = localQuery.trim();
    if (!q) {
      setIsDropdownOpen(true);
      searchInputRef.current?.focus();
      return;
    }
    setIsDropdownOpen(false);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <section
      id="hero-section"
      className="relative bg-[#FEF7E7] border-b border-[#F1DDBB] overflow-visible"
    >
      {/* Background Sage & Kashi Ghat Illustration */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[#F5E8CE]">
        <img
          src={heroVedaSage}
          srcSet={`${heroVedaSageCompact} 900w, ${heroVedaSage} 1600w`}
          sizes="100vw"
          alt={
            isHindi
              ? "गंगा घाट पर पांडुलिपियों का अध्ययन करते वैदिक ऋषि"
              : "Vedic Sage Reading Sacred Manuscripts on the Ganga Ghats"
          }
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="w-full h-full object-cover object-[80%_center] md:object-[82%_center] lg:object-center"
        />
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "radial-gradient(ellipse 30% 70% at 39% 44%, rgba(254, 247, 231, 0.42) 0%, rgba(254, 247, 231, 0) 100%)",
          }}
        />
        <div
          className="absolute inset-0 hidden md:block lg:hidden"
          style={{
            background:
              "linear-gradient(90deg, rgba(254, 247, 231, 0.78) 0%, rgba(254, 247, 231, 0.45) 45%, rgba(254, 247, 231, 0) 72%)",
          }}
        />
        <div className="absolute inset-0 md:hidden bg-gradient-to-b from-[#FEF7E7]/94 via-[#FEF7E7]/86 to-[#FEF7E7]/72" />
      </div>

      {/* Hero Foreground Content — <=70vh on mobile so search + chips stay above the fold */}
      <div className="relative z-20 max-w-[1200px] mx-auto px-4 sm:px-6 min-h-[260px] max-h-[70vh] sm:max-h-none sm:min-h-[320px] lg:min-h-[360px] flex items-center py-4 sm:py-7">
        <div className="w-full max-w-[460px] mx-auto md:mx-0 md:max-w-[400px] lg:max-w-[480px] lg:ml-[12%] flex flex-col items-center md:items-start lg:items-center text-center md:text-left lg:text-center">
          <h1 className="font-serif text-[30px] sm:text-[42px] lg:text-[48px] font-bold text-[#7E0F15] tracking-tight leading-[1.08]">
            {t("home.heroTitle")}
          </h1>

          <p className="font-serif text-lg sm:text-2xl lg:text-[26px] font-bold text-[#3A2A1E] mt-1 leading-snug">
            {t("home.heroSubtitle")}
          </p>

          {/* Sanskrit Motto with Gold Ornamental Divider */}
          <div className="flex items-center justify-center md:justify-start lg:justify-center gap-2.5 my-1.5 w-full max-w-[360px]">
            <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#D9A441]" />
            <span className="text-[#9A6B16] text-xs select-none" aria-hidden="true">❦</span>
            <span className="font-serif text-[15px] sm:text-[18px] font-semibold text-[#7E0F15] whitespace-nowrap">
              {t("home.heroMotto")}
            </span>
            <span className="text-[#9A6B16] text-xs select-none scale-x-[-1]" aria-hidden="true">❦</span>
            <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#D9A441]" />
          </div>

          <p className="text-[13.5px] sm:text-[14px] font-medium text-[#3A2A1E] leading-relaxed max-w-[420px]">
            {t("home.heroDesc")}
          </p>

          {/* Inline Live Search Bar + Instant Results Dropdown */}
          <div ref={containerRef} className="relative mt-3 w-full max-w-[460px] text-left">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center bg-white rounded-full border border-[#D9A441]/80 shadow-[0_2px_8px_rgba(120,60,10,0.08)] p-1 pl-3.5 gap-2 focus-within:border-[#7E0F15] focus-within:ring-2 focus-within:ring-[#7E0F15]/20 transition-all"
            >
              <Search className="w-4 h-4 text-[#7A634C] shrink-0" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="text"
                value={localQuery}
                onFocus={() => setIsDropdownOpen(true)}
                onChange={(e) => {
                  setLocalQuery(e.target.value);
                  setIsDropdownOpen(true);
                }}
                placeholder={t("home.heroSearchPlaceholder")}
                className="flex-1 min-w-0 bg-transparent text-[13.5px] sm:text-sm text-[#2D1C11] placeholder:text-[#7A6550] focus:outline-none py-2 min-h-[40px]"
                aria-label={t("home.heroSearchPlaceholder")}
                autoComplete="off"
              />
              {localQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setLocalQuery("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-[#7A634C] hover:text-[#5C1412] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="min-h-[40px] px-4 sm:px-5 py-2 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[13px] sm:text-sm font-semibold shadow-sm transition-colors shrink-0 cursor-pointer"
              >
                {t("home.searchBtn")}
              </button>
            </form>

            {/* Instant Search Results Dropdown */}
            {isDropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl border border-[#DFC48C] bg-[#FFFDF7] shadow-[0_16px_36px_-10px_rgba(92,20,18,0.28)] overflow-hidden">
                <div className="max-h-[320px] overflow-y-auto divide-y divide-[#EFE1C0]">
                  <div className="px-4 py-2 bg-[#FAF2DE] flex items-center justify-between text-[13px] font-bold text-[#6D1B18]">
                    <span>
                      {localQuery.trim()
                        ? isSearching
                          ? t("home.searching")
                          : t("home.instantMatches")
                        : t("home.popularSearches")}
                    </span>
                    {localQuery.trim() && (
                      <button
                        type="button"
                        onClick={() => handleSelectResult(`/search?q=${encodeURIComponent(localQuery.trim())}`)}
                        className="inline-flex items-center gap-1 text-[#6D1B18] hover:underline cursor-pointer font-semibold"
                      >
                        <span>{t("home.viewAllResults")}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {apiMantras.map((m) => (
                    <button
                      key={`api-${m.id}`}
                      type="button"
                      onClick={() => handleSelectResult(`/library/mantra/${m.id}`)}
                      className="w-full px-4 py-2.5 min-h-[44px] flex items-center justify-between gap-3 text-left hover:bg-[#FAF0D6] transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Sparkles className="w-4 h-4 text-[#8A5A00] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold text-[#5C1412] truncate">
                            {m.textName || m.mantraNumber || "Vedic Mantra"}
                          </p>
                          <p className="text-[13px] text-[#6B543E] truncate">
                            {m.sanskritText || m.hindiMeaning || "Vedic Mantra Corpus"}
                          </p>
                        </div>
                      </div>
                      <span className="text-[13px] font-bold px-2 py-0.5 rounded-full bg-[#F7E5B7] text-[#6D1B18] shrink-0">
                        Mantra
                      </span>
                    </button>
                  ))}

                  {localMatches.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectResult(item.path)}
                      className="w-full px-4 py-2.5 min-h-[44px] flex items-center justify-between gap-3 text-left hover:bg-[#FAF0D6] transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {item.type === "Grantha" ? (
                          <Scroll className="w-4 h-4 text-[#7A1F1B] shrink-0" />
                        ) : (
                          <BookOpen className="w-4 h-4 text-[#7A1F1B] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold text-[#3D2516] truncate">
                            {item.title}
                          </p>
                          <p className="text-[13px] text-[#6B543E] truncate">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="text-[13px] font-bold px-2 py-0.5 rounded-full bg-[#FAF0D6] border border-[#DFC48C] text-[#5C1412] shrink-0">
                        {item.type}
                      </span>
                    </button>
                  ))}

                  {localQuery.trim() && !isSearching && apiMantras.length === 0 && localMatches.length === 0 && (
                    <div className="px-4 py-4 text-center">
                      <p className="text-[13px] text-[#6B543E]">
                        {t("home.noInstantMatches")}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 6 Quick Search Chips */}
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
            {QUICK_CHIPS.map((chip) => (
              <Link
                key={chip.id}
                to={chip.path}
                className="inline-flex items-center min-h-[32px] px-2.5 py-1 rounded-full bg-[#FFF9EF]/95 hover:bg-[#7E0F15] text-[#5C1412] hover:text-white border border-[#D9A441]/80 text-[13px] font-medium transition-colors"
              >
                {isHindi ? chip.hi : chip.en}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Small Gold Lotus Icon Centred on Hero Bottom Edge */}
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-2.5 z-30 bg-[#FEF7E7] px-2 rounded-full">
        <svg viewBox="0 0 28 18" className="w-6 h-3.5 text-[#D9A441]" fill="currentColor" aria-hidden="true">
          <path d="M14 2c-2 4-3.5 7.5-3.5 10.5 0 2 1.5 3.5 3.5 3.5s3.5-1.5 3.5-3.5C17.5 9.5 16 6 14 2zm-6.5 4.5c-2.5 2-4.5 4.5-4.5 7 2.5 0 5-1 6.5-3-1-1.5-1.5-2.8-2-4zm13 0c-.5 1.2-1 2.5-2 4 1.5 2 4 3 6.5 3 0-2.5-2-5-4.5-7z" />
        </svg>
      </div>
    </section>
  );
}
