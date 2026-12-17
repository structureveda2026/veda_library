import React, { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, ArrowRight, BookOpen, Sparkles, Scroll } from "lucide-react";
import heroVedaSage from "../../assets/images/library/banners/hero-veda-sage-wide.jpg";
import VedicLibraryService from "../../services/vedicLibraryService.js";
import { MASTER_CATEGORIES } from "../../data/megaMenuData.js";
import { GRANTHA_ARCHIVE } from "../../data/libraryHomeData.js";

const QUICK_INDEX = [
  { id: "rigveda", title: "Rigveda (ऋग्वेद)", subtitle: "Four Vedas • 10 Mandalas", type: "Veda", path: "/library/veda/rigveda" },
  { id: "yajurveda", title: "Yajurveda (यजुर्वेद)", subtitle: "Four Vedas • Sacred Rituals", type: "Veda", path: "/library/veda/yajurveda" },
  { id: "samaveda", title: "Samaveda (सामवेद)", subtitle: "Four Vedas • Melodies of Chant", type: "Veda", path: "/library/veda/samaveda" },
  { id: "atharvaveda", title: "Atharvaveda (अथर्ववेद)", subtitle: "Four Vedas • Knowledge for Life", type: "Veda", path: "/library/veda/atharvaveda" },
  { id: "gayatri", title: "Gayatri Mahamantra (गायत्री महामंत्र)", subtitle: "Rigveda 3.62.10 • Rishi Vishwamitra • Savitur", type: "Mantra", path: "/library/mantra/gayatri-maha-mantra" },
  { id: "agni-sukta", title: "Agni Sukta (अग्नि सूक्त)", subtitle: "Rigveda 1.1 • Rishi Madhuchhanda • Agni", type: "Sukta", path: "/library/veda/rigveda" },
  { id: "purusha-sukta", title: "Purusha Suktam (पुरुष सूक्तम्)", subtitle: "Rigveda 10.90 • Cosmic Purusha", type: "Sukta", path: "/library/sukti" },
  { id: "sri-suktam", title: "Sri Suktam (श्री सूक्तम्)", subtitle: "Rigveda Mandala 10 • Goddess Lakshmi", type: "Sukta", path: "/library/sukti" },
  { id: "upanishad", title: "Upanishads (उपनिषद)", subtitle: "Principal Upanishads & Vedanta", type: "Literature", path: "/library/upanishad" },
  { id: "vishwamitra", title: "Maharishi Vishwamitra (विश्वामित्र)", subtitle: "Vedic Rishi • Mandala 3", type: "Rishi", path: "/scholars" },
  { id: "vashishtha", title: "Maharishi Vashishtha (वशिष्ठ)", subtitle: "Vedic Rishi • Mandala 7", type: "Rishi", path: "/scholars" },
  { id: "agni-devata", title: "Agni Devata (अग्नि)", subtitle: "Vedic Deity • Presiding Fire", type: "Devata", path: "/library/mantra" },
  { id: "indra-devata", title: "Indra Devata (इन्द्र)", subtitle: "Vedic Deity • King of Devas", type: "Devata", path: "/library/mantra" },
  { id: "surya-devata", title: "Surya Devata (सूर्य)", subtitle: "Vedic Deity • Solar Radiance", type: "Devata", path: "/library/mantra" },
  { id: "varuna-devata", title: "Varuna Devata (वरुण)", subtitle: "Vedic Deity • Cosmic Order", type: "Devata", path: "/library/mantra" },
];

export default function HeroSection() {
  const [localQuery, setLocalQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [apiMantras, setApiMantras] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const searchInputRef = useRef(null);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown on outside click or Escape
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

  // Live debounced API mantra search as user types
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

  // Local instant matches across Vedas, Rishis, Devatas, Categories, and Granthas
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

    (MASTER_CATEGORIES || []).forEach((cat) => {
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

    (GRANTHA_ARCHIVE || []).forEach((g) => {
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
  }, [localQuery]);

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
    <section className="relative bg-[#FEF7E7] border-b border-[#F1DDBB] overflow-visible">
      {/* Background Sage & Kashi Ghat Illustration — full-bleed 100% width */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={heroVedaSage}
          alt="Vedic Sage Reading Sacred Manuscripts on the Ganga Ghats"
          className="w-full h-full object-cover object-[78%_center] md:object-center"
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "radial-gradient(ellipse 32% 75% at 28% 50%, rgba(254, 247, 231, 0.35) 0%, rgba(254, 247, 231, 0) 100%)",
          }}
        />
        <div className="absolute inset-0 md:hidden bg-gradient-to-b from-[#FEF7E7]/90 via-[#FEF7E7]/80 to-[#FEF7E7]/55" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-20 max-w-[1200px] mx-auto px-4 sm:px-6 min-h-[290px] sm:min-h-[320px] lg:min-h-[340px] flex items-center py-6 sm:py-8">
        <div className="w-full max-w-[440px] mx-auto md:mx-0 md:ml-[6%] lg:ml-[8%] flex flex-col items-center text-center">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#7E0F15] tracking-tight leading-[1.06]">
            Veda Library
          </h1>

          <p className="font-serif text-xl sm:text-2xl lg:text-[28px] font-bold text-[#3A2A1E] mt-1 leading-snug">
            Digital Vedic Knowledge
          </p>

          {/* Sanskrit Motto with Gold Ornamental Divider */}
          <div className="flex items-center justify-center gap-2.5 my-2 w-full max-w-[350px]">
            <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#D9A441]" />
            <span className="text-[#D9A441] text-xs select-none">❦</span>
            <span className="font-serif text-[16px] sm:text-[20px] font-semibold text-[#7E0F15] whitespace-nowrap">
              वेदाः सर्वज्ञानस्य आधारः ॥
            </span>
            <span className="text-[#D9A441] text-xs select-none scale-x-[-1]">❦</span>
            <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#D9A441]" />
          </div>

          <p className="text-[14px] font-medium text-[#3A2A1E] leading-relaxed max-w-[380px]">
            Explore the timeless wisdom of the Vedas, mantras and ancient knowledge.
          </p>

          {/* Inline Live Search Bar + Instant Results Dropdown */}
          <div ref={containerRef} className="relative mt-4 w-full max-w-[430px] text-left">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center bg-white rounded-full border border-[#D9A441]/70 shadow-[0_2px_8px_rgba(120,60,10,0.08)] p-1.5 pl-4 gap-2 focus-within:border-[#7E0F15] transition-colors"
            >
              <Search className="w-4 h-4 text-[#8C735B] shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={localQuery}
                onFocus={() => setIsDropdownOpen(true)}
                onChange={(e) => {
                  setLocalQuery(e.target.value);
                  setIsDropdownOpen(true);
                }}
                placeholder="Search mantra, sukta, rishi…"
                className="flex-1 min-w-0 bg-transparent text-sm text-[#2D1C11] placeholder:text-[#8C7762] focus:outline-none py-1.5"
                aria-label="Search Mantra, Sukta, Rishi, Devata"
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
                  className="p-1 text-[#8C735B] hover:text-[#5C1412] transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="submit"
                className="px-5 sm:px-6 py-2 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Instant Search Results Dropdown */}
            {isDropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl border border-[#DFC48C] bg-[#FFFDF7] shadow-[0_16px_36px_-10px_rgba(92,20,18,0.28)] overflow-hidden">
                <div className="max-h-[340px] overflow-y-auto divide-y divide-[#EFE1C0]">
                  {/* Header label */}
                  <div className="px-4 py-2 bg-[#FAF2DE] flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6D1B18]">
                    <span>
                      {localQuery.trim()
                        ? isSearching
                          ? "Searching..."
                          : "Instant Matches"
                        : "Popular Searches"}
                    </span>
                    {localQuery.trim() && (
                      <button
                        type="button"
                        onClick={() => handleSelectResult(`/search?q=${encodeURIComponent(localQuery.trim())}`)}
                        className="inline-flex items-center gap-1 text-[#6D1B18] hover:underline cursor-pointer normal-case font-semibold"
                      >
                        <span>View all results</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  {/* API Mantra Matches */}
                  {apiMantras.map((m) => (
                    <button
                      key={`api-${m.id}`}
                      type="button"
                      onClick={() => handleSelectResult(`/library/mantra/${m.id}`)}
                      className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAF0D6] transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Sparkles className="w-4 h-4 text-[#9A6700] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#5C1412] truncate">
                            {m.textName || m.mantraNumber || "Vedic Mantra"}
                          </p>
                          <p className="text-[11.5px] text-[#6B543E] truncate">
                            {m.sanskritText || m.hindiMeaning || "Vedic Mantra Corpus"}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#F7E5B7] text-[#6D1B18] shrink-0">
                        Mantra
                      </span>
                    </button>
                  ))}

                  {/* Local Matches */}
                  {localMatches.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectResult(item.path)}
                      className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAF0D6] transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {item.type === "Grantha" ? (
                          <Scroll className="w-4 h-4 text-[#7A1F1B] shrink-0" />
                        ) : (
                          <BookOpen className="w-4 h-4 text-[#7A1F1B] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#3D2516] truncate">
                            {item.title}
                          </p>
                          <p className="text-[11.5px] text-[#6B543E] truncate">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#FAF0D6] border border-[#DFC48C] text-[#5C1412] shrink-0">
                        {item.type}
                      </span>
                    </button>
                  ))}

                  {/* Empty state */}
                  {localQuery.trim() && !isSearching && apiMantras.length === 0 && localMatches.length === 0 && (
                    <div className="px-4 py-5 text-center">
                      <p className="text-xs text-[#6B543E]">
                        No instant matches for "{localQuery}". Press Enter or click Search to browse all scriptures.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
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
