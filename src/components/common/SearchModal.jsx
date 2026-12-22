import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  X,
  BookOpen,
  Layers,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Flame,
  Scroll,
  Sun,
  Filter
} from "lucide-react";
import { MASTER_CATEGORIES } from "../../data/megaMenuData.js";
import { TOPIC_CHIPS, GRANTHA_ARCHIVE } from "../../data/libraryHomeData.js";
import VedicLibraryService from "../../services/vedicLibraryService.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

const RECENT_SEARCHES_KEY = "veda_recent_searches";

function highlightMatch(text, q) {
  const str = String(text || "");
  const needle = String(q || "").trim();
  if (!needle || !str) return str;
  const idx = str.toLowerCase().indexOf(needle.toLowerCase());
  if (idx === -1) return str;
  return (
    <>
      {str.slice(0, idx)}
      <mark className="bg-[#FFE9B0] text-[#7E0F15] rounded px-0.5 font-semibold">
        {str.slice(idx, idx + needle.length)}
      </mark>
      {str.slice(idx + needle.length)}
    </>
  );
}

export default function SearchModal({ isOpen, onClose, initialQuery = "" }) {
  const { isHindi, isEnglish } = useLanguage();
  const [query, setQuery] = useState(initialQuery);
  const [selectedFilter, setSelectedFilter] = useState("all"); // 'all', 'mantras', 'vedas', 'granthas', 'categories'
  const [matchedMantras, setMatchedMantras] = useState([]);
  const [vedaNodes, setVedaNodes] = useState([]);
  const [popularMantras, setPopularMantras] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      const saved = localStorage.getItem(RECENT_SEARCHES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    setActiveIndex(-1);
  }, [query, selectedFilter, isOpen]);

  useEffect(() => {
    if (isOpen) setQuery(initialQuery || "");
  }, [isOpen, initialQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const trigger = document.activeElement;
    inputRef.current?.focus();
    return () => {
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    let active = true;
    Promise.all([
      VedicLibraryService.getVedas(),
      VedicLibraryService.searchMantras({ page: 1, limit: 8, apiOnly: true }),
    ]).then(async ([vedaResult, mantraResult]) => {
      const roots = vedaResult?.isLive ? vedaResult.vedas || [] : [];
      const detailed = await Promise.all(roots.map(async (root) => {
        const result = await VedicLibraryService.getVedaBySlug(root.slug || root.id);
        return result?.isLive ? { root, tree: result.treeNode } : { root, tree: null };
      }));
      const flattened = [];
      const visit = (node, rootSlug, isRoot = false) => {
        if (!node) return;
        flattened.push({ ...node, rootSlug, isRoot });
        (node.children || []).forEach((child) => visit(child, rootSlug));
      };
      detailed.forEach(({ root, tree }) => visit(tree || root, root.slug || root.id, true));
      if (active) {
        setVedaNodes(flattened);
        setPopularMantras(mantraResult?.isLive ? mantraResult.mantras || [] : []);
      }
    }).catch(() => {
      if (active) {
        setVedaNodes([]);
        setPopularMantras([]);
      }
    });
    return () => { active = false; };
  }, [isOpen]);

  useEffect(() => {
    const normalizedQuery = query.trim();
    if (!isOpen || !normalizedQuery) {
      setMatchedMantras([]);
      return undefined;
    }
    let active = true;
    const timeout = setTimeout(() => {
      VedicLibraryService.searchMantras({ query: normalizedQuery, page: 1, limit: 20, apiOnly: true })
        .then((result) => {
          if (active) setMatchedMantras(result?.isLive ? result.mantras || [] : []);
        })
        .catch(() => { if (active) setMatchedMantras([]); });
    }, 180);
    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [isOpen, query]);

  if (!isOpen) return null;

  const normalized = query.trim().toLowerCase();

  // Search matches
  const matchedCategories = MASTER_CATEGORIES.filter(
    (c) =>
      c.title.toLowerCase().includes(normalized) ||
      c.enTitle.toLowerCase().includes(normalized) ||
      c.tagline.toLowerCase().includes(normalized)
  );

  const matchedVedas = normalized ? vedaNodes.filter((v) =>
    [v.name, v.enName, v.desc, v.enDesc].some((value) => String(value || "").toLowerCase().includes(normalized))
  ) : [];

  const popularSuggestions = [
    ...vedaNodes.filter((node) => node.isRoot).slice(0, 4).map((node) => ({
      name: { hi: node.name || node.enName, en: node.enName || node.name },
      path: `/library/veda/${node.rootSlug}`,
    })),
    ...popularMantras.slice(0, 6).map((mantra) => ({
      name: { hi: mantra.textName || mantra.mantraNumber, en: mantra.textName || mantra.mantraNumber },
      path: `/library/mantra/${mantra.id}`,
    })),
  ].slice(0, 8);

  const matchedTopics = TOPIC_CHIPS.filter((t) =>
    t.name.toLowerCase().includes(normalized)
  );

  const matchedGranthas = GRANTHA_ARCHIVE.filter(
    (g) =>
      g.name.toLowerCase().includes(normalized) ||
      g.enName.toLowerCase().includes(normalized) ||
      g.author.toLowerCase().includes(normalized) ||
      g.summary.toLowerCase().includes(normalized)
  );

  const hasResults =
    matchedMantras.length > 0 ||
    matchedCategories.length > 0 ||
    matchedVedas.length > 0 ||
    matchedTopics.length > 0 ||
    matchedGranthas.length > 0;

  const saveRecentSearch = (term) => {
    const clean = String(term || "").trim();
    if (!clean) return;
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(0, 5);
      try {
        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleSelectResult = (path, label) => {
    if (query.trim()) saveRecentSearch(query.trim());
    else if (label) saveRecentSearch(label);
    onClose();
    if (path) navigate(path);
  };

  const visibleMantras = (selectedFilter === "all" || selectedFilter === "mantras") ? matchedMantras : [];
  const visibleVedas = (selectedFilter === "all" || selectedFilter === "vedas") ? matchedVedas : [];
  const visibleGranthas = (selectedFilter === "all" || selectedFilter === "granthas") ? matchedGranthas : [];
  const visibleCategories = (selectedFilter === "all" || selectedFilter === "categories") ? matchedCategories : [];

  const flatNavigable = normalized
    ? [
        ...visibleMantras.map((m) => ({
          path: `/library/veda/${m.vedaId}/${m.nodeId || m.id}`,
          label: `${m.textName} ${m.mantraNumber}`,
        })),
        ...visibleVedas.map((v) => ({
          path: v.isRoot ? `/library/veda/${v.rootSlug}` : `/library/veda/${v.rootSlug}/${v.slug || v.id}`,
          label: isHindi ? v.name : (v.enName || v.name),
        })),
        ...visibleGranthas.map((g) => ({
          path: g.route || "/library/collections",
          label: isHindi ? g.name : (g.enName || g.name),
        })),
        ...visibleCategories.map((c) => ({
          path: c.route || "/library/knowledge",
          label: isHindi ? c.title : c.enTitle,
        })),
      ]
    : [];

  const openFullResults = () => {
    const term = query.trim();
    if (term) handleSelectResult(`/search?q=${encodeURIComponent(term)}`, term);
  };

  const handleModalKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === "Tab") {
      const controls = [...dialogRef.current.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), a[href], [tabindex="0"]',
      )].filter((control) => control.getClientRects().length > 0);
      const first = controls[0];
      const last = controls.at(-1);
      if (e.shiftKey ? document.activeElement === first : document.activeElement === last) {
        e.preventDefault();
        (e.shiftKey ? last : first)?.focus();
      }
      return;
    }
    if (e.target !== inputRef.current || e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown") {
      if (flatNavigable.length === 0) return;
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatNavigable.length);
    } else if (e.key === "ArrowUp") {
      if (flatNavigable.length === 0) return;
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? flatNavigable.length - 1 : prev - 1));
    } else if (e.key === "Enter" && normalized) {
      e.preventDefault();
      const target = flatNavigable[activeIndex];
      if (target) handleSelectResult(target.path, target.label);
      else openFullResults();
    }
  };

  return (
    <div
      onKeyDown={handleModalKeyDown}
      className="fixed inset-0 z-[200] flex items-stretch sm:items-center justify-center p-0 sm:p-6 bg-black/60 backdrop-blur-sm animate-fadeIn"
    >
      {/* Click outside backdrop */}
      <div aria-hidden="true" className="fixed inset-0" onClick={onClose} />

      {/* Modal Card: Full screen on mobile, centered card on sm+ */}
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={isHindi ? "त्वरित खोज" : "Quick search"} className="relative w-full sm:max-w-2xl bg-[#FFF9EF] rounded-none sm:rounded-2xl shadow-2xl border-0 sm:border sm:border-[#E3D3B3] overflow-hidden z-10 flex flex-col h-full sm:h-auto sm:max-h-[85vh]">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#E3D3B3] bg-[#FFF9EF] focus-within:border-[#7E0F15] transition-colors">
          <Search className="w-5 h-5 text-[#5A4634] mr-3 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            aria-label={isHindi ? "खोज शब्द" : "Search query"}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isHindi
                ? "वेद, शाखा, ग्रंथ, मंत्र संख्या (१.१.१), श्लोक खोजें..."
                : "Search Veda, Shakha, Grantha, Mantra No. (1.1.1), Shloka..."
            }
            className="w-full bg-transparent text-[#2A1A12] placeholder:text-[#888888] focus:outline-none text-sm sm:text-base font-medium"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={isHindi ? "खोज साफ़ करें" : "Clear search"}
              className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center p-1 text-[#5A4634] hover:text-[#2A1A12] rounded-full mr-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={isHindi ? "खोज बंद करें" : "Close search"}
            className="min-h-[44px] sm:min-h-0 px-3 sm:px-2.5 py-1 text-xs font-semibold text-[#5A4634] hover:text-[#2A1A12] bg-stone-100 hover:bg-stone-200 rounded-md transition-colors cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Filter Chips Bar */}
        <div className="px-4 py-2 border-b border-[#E3D3B3] bg-[#FFF9EF] flex items-center gap-1.5 overflow-x-auto text-xs font-medium scrollbar-none">
          <span className="text-[#888888] mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3 text-[#5A4634]" />
            <span>{isHindi ? "फ़िल्टर:" : "Filter:"}</span>
          </span>
          {[
            { id: "all", label: isHindi ? "सभी" : "All" },
            { id: "mantras", label: isHindi ? `वेदमंत्र (${matchedMantras.length})` : `Mantras (${matchedMantras.length})` },
            { id: "vedas", label: isHindi ? "वेद व शाखाएँ" : "Vedas & Shakhas" },
            { id: "granthas", label: isHindi ? "ग्रंथ व संग्रह" : "Granthas & Archives" }
          ].map((flt) => {
            const isActive = selectedFilter === flt.id;
            return (
              <button
                key={flt.id}
                type="button"
                onClick={() => setSelectedFilter(flt.id)}
                className={`min-h-[44px] sm:min-h-0 px-3 py-1 rounded-full text-xs sm:text-[12px] transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-[#7E0F15] text-white font-bold border border-[#D9A441] shadow-xs"
                    : "bg-[#FFF9EF] text-[#5A4634] hover:text-[#2A1A12] border border-[#E3D3B3] hover:border-[#D9A441]"
                }`}
              >
                {flt.label}
              </button>
            );
          })}
        </div>

        {/* Results Container */}
        <div className="p-4 overflow-y-auto space-y-4 text-left">
          {!query ? (
            <div className="space-y-4">
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#5A4634] flex items-center gap-1.5">
                      <Search className="w-3.5 h-3.5 text-[#7E0F15]" />
                      <span>{isHindi ? "हाल की खोज" : "Recent Searches"}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setRecentSearches([]);
                        try { localStorage.removeItem(RECENT_SEARCHES_KEY); } catch {}
                      }}
                      className="text-xs font-semibold text-[#7E0F15] hover:underline cursor-pointer"
                    >
                      {isHindi ? "साफ़ करें" : "Clear"}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="min-h-[44px] sm:min-h-0 px-3 py-1.5 rounded-full text-xs font-medium bg-[#FFF6E0] text-[#2A1A12] border border-[#E3D3B3] hover:border-[#7E0F15] transition-all cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#5A4634] mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#8A5A00]" />
                  <span>{isHindi ? "त्वरित सुझाव" : "Quick Suggestions"}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {popularSuggestions.map((sug) => {
                    const sugName = isHindi ? sug.name.hi : sug.name.en;
                    return (
                      <button
                        key={sug.name.en}
                        type="button"
                        onClick={() => handleSelectResult(sug.path, sugName)}
                        className="min-h-[44px] sm:min-h-0 px-3 py-1.5 rounded-full text-xs font-medium bg-[#FFF9EF] text-[#2A1A12] border border-[#E3D3B3] hover:border-[#7E0F15] hover:bg-[#FFF6E0] transition-all cursor-pointer shadow-xs"
                      >
                        {sugName}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : !hasResults ? (
            <div className="py-8 text-center text-[#5A4634] space-y-4">
              <div>
                <p className="text-sm font-semibold text-[#2A1A12]">
                  {isHindi
                    ? `"${query}" के लिए कोई परिणाम नहीं मिला।`
                    : `No results found for "${query}".`}
                </p>
                <p className="text-xs text-[#5A4634] mt-1">
                  {isHindi
                    ? "कृपया अन्य कीवर्ड, वेद, सूक्त, मंत्र संख्या (उदा. 1.1.1, Agni, Rudra, Gayatri) खोजें।"
                    : "Please try other keywords, Veda, Sukta, or mantra numbers (e.g. 1.1.1, Agni, Rudra, Gayatri)."}
                </p>
              </div>

              {/* Zero-Results Helpful Recommendations */}
              <div className="pt-3 border-t border-[#E3D3B3] text-left">
                <p className="text-xs font-bold text-[#2A1A12] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
                  <span>{isHindi ? "सुझाए गए प्रमुख ग्रंथ एवं मंत्र:" : "Suggested Scriptures & Mantras:"}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {popularSuggestions.slice(0, 6).map((rec) => {
                    const recName = isHindi ? rec.name.hi : rec.name.en;
                    return (
                      <button
                        type="button" key={rec.name.en}
                        onClick={() => handleSelectResult(rec.path)}
                        className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#FFF9EF] text-[#2A1A12] border border-[#E3D3B3] hover:border-[#D9A441] hover:bg-[#FFF6E0] transition-all cursor-pointer"
                      >
                        {recName}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* 1. Verified Vedic Mantras Matches */}
              {(selectedFilter === "all" || selectedFilter === "mantras") &&
                matchedMantras.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#2A1A12] mb-2 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-[#7E0F15]" />
                        <span>{isHindi ? "प्रामाणिक वेदमंत्र" : "Authentic Vedic Mantras"}</span>
                      </span>
                      <span className="text-[12px] bg-[#7E0F15] text-white font-bold px-2 py-0.5 rounded-full">
                        {matchedMantras.length} {isHindi ? "मिले" : "found"}
                      </span>
                    </h4>
                    <div className="space-y-2">
                      {matchedMantras.map((m, idx) => (
                        <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                          key={m.id}
                          onClick={() => handleSelectResult(`/library/veda/${m.vedaId}/${m.nodeId || m.id}`, `${m.textName} ${m.mantraNumber}`)}
                          className={`p-3.5 rounded-xl bg-[#FFF9EF] border hover:border-[#7E0F15] hover:bg-[#FFF6E0]/50 transition-all cursor-pointer group shadow-xs ${
                            activeIndex === idx ? "border-[#7E0F15] ring-2 ring-[#7E0F15]/40 bg-[#FFF1D6]" : "border-[#E3D3B3]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-xs font-bold text-[#2A1A12] bg-[#F9F9F9] px-2 py-0.5 rounded border border-[#E3D3B3]">
                              {highlightMatch(m.textName, query)} • {isHindi ? `मंत्र ${m.mantraNumber}` : `Mantra ${m.mantraNumber}`}
                            </span>
                            <span className="text-[12px] text-[#5A4634]">
                              {m.shakha} • {m.rishi}
                            </span>
                          </div>
                          <p className="font-devanagari text-sm font-bold text-[#2A1A12] group-hover:text-[#7E0F15] line-clamp-1">
                            {highlightMatch(m.sanskrit, query)}
                          </p>
                          <p className="text-xs text-[#5A4634] font-devanagari mt-1 line-clamp-1">
                            {highlightMatch(isHindi ? m.hindiTranslation : (m.englishTranslation || m.hindiTranslation), query)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* 2. Veda Matches */}
              {(selectedFilter === "all" || selectedFilter === "vedas") &&
                matchedVedas.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#2A1A12] mb-2 flex items-center gap-1.5">
                      <Scroll className="w-3.5 h-3.5 text-[#D9A441]" />
                      <span>{isHindi ? "वेद एवं शाखाएँ" : "The Vedas & Shakhas"}</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {matchedVedas.map((v, idx) => {
                        const navIdx = visibleMantras.length + idx;
                        return (
                        <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                          key={v.id}
                          onClick={() => handleSelectResult(
                            v.isRoot
                              ? `/library/veda/${v.rootSlug}`
                              : `/library/veda/${v.rootSlug}/${v.slug || v.id}`,
                            isHindi ? v.name : (v.enName || v.name)
                          )}
                          className={`p-3 rounded-xl bg-[#FFF9EF] border hover:border-[#7E0F15] hover:bg-[#FFF6E0]/50 transition-all flex items-start gap-2.5 cursor-pointer group shadow-xs ${
                            activeIndex === navIdx ? "border-[#7E0F15] ring-2 ring-[#7E0F15]/40 bg-[#FFF1D6]" : "border-[#E3D3B3]"
                          }`}
                        >
                          <BookOpen className="w-4 h-4 text-[#8A5A00] mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-bold text-[#2A1A12] group-hover:text-[#7E0F15]">
                              {highlightMatch(isHindi ? v.name : (v.enName || v.name), query)}
                            </p>
                            <p className="text-xs text-[#5A4634] line-clamp-1">
                              {highlightMatch(isHindi ? v.desc : (v.enDesc || v.desc), query)}
                            </p>
                          </div>
                        </div>
                      ); })}
                    </div>
                  </div>
                )}

              {/* 3. Granthas Matches */}
              {(selectedFilter === "all" || selectedFilter === "granthas") &&
                matchedGranthas.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#2A1A12] mb-2 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#D9A441]" />
                      <span>{isHindi ? "ग्रंथ संग्रह" : "Grantha Archive"}</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {matchedGranthas.map((g, idx) => {
                        const navIdx = visibleMantras.length + visibleVedas.length + idx;
                        return (
                        <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                          key={g.name}
                          onClick={() => handleSelectResult(g.route || "/library/collections", isHindi ? g.name : (g.enName || g.name))}
                          className={`p-3 rounded-xl bg-[#FFF9EF] border hover:border-[#7E0F15] hover:bg-[#FFF6E0]/50 transition-all flex items-start gap-2.5 cursor-pointer group shadow-xs ${
                            activeIndex === navIdx ? "border-[#7E0F15] ring-2 ring-[#7E0F15]/40 bg-[#FFF1D6]" : "border-[#E3D3B3]"
                          }`}
                        >
                          <BookOpen className="w-4 h-4 text-[#8A5A00] mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-bold text-[#2A1A12] group-hover:text-[#7E0F15]">
                              {highlightMatch(isHindi ? g.name : (g.enName || g.name), query)}
                            </p>
                            <p className="text-xs text-[#5A4634] line-clamp-1">
                              {highlightMatch(isHindi ? `${g.author} • ${g.summary}` : `${g.enAuthor || g.author} • ${g.enSummary || g.summary}`, query)}
                            </p>
                          </div>
                        </div>
                      ); })}
                    </div>
                  </div>
                )}

              {/* 4. Master Categories */}
              {(selectedFilter === "all" || selectedFilter === "categories") &&
                matchedCategories.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#2A1A12] mb-2 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#D9A441]" />
                      <span>{isHindi ? "ज्ञान श्रेणियाँ" : "Knowledge Taxonomy"}</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {matchedCategories.map((c, idx) => {
                        const navIdx = visibleMantras.length + visibleVedas.length + visibleGranthas.length + idx;
                        return (
                        <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                          key={c.id}
                          onClick={() => handleSelectResult(c.route || "/library/knowledge", isHindi ? c.title : c.enTitle)}
                          className={`p-3 rounded-xl bg-[#FFF9EF] border hover:border-[#7E0F15] hover:bg-[#FFF6E0]/50 transition-all flex items-start gap-2.5 cursor-pointer group shadow-xs ${
                            activeIndex === navIdx ? "border-[#7E0F15] ring-2 ring-[#7E0F15]/40 bg-[#FFF1D6]" : "border-[#E3D3B3]"
                          }`}
                        >
                          <Layers className="w-4 h-4 text-[#8A5A00] mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-bold text-[#2A1A12] group-hover:text-[#7E0F15]">
                              {highlightMatch(isHindi ? c.title : c.enTitle, query)}
                            </p>
                            <p className="text-xs text-[#5A4634] line-clamp-1">
                              {highlightMatch(isHindi ? c.tagline : (c.enTagline || c.tagline), query)}
                            </p>
                          </div>
                        </div>
                      ); })}
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>

        {/* Footer Quick Info */}
        <div className="p-3 bg-[#FFF9EF] border-t border-[#E3D3B3] text-center text-[12px] text-[#5A4634] flex items-center justify-between px-4">
          {normalized ? (
            <button type="button" onClick={openFullResults} className="font-semibold text-[#7E0F15] underline underline-offset-4 cursor-pointer">
              {isHindi ? "सभी खोज परिणाम देखें" : "View all search results"}
            </button>
          ) : <span>
            {isHindi
              ? "वेदों के मूल मंत्रों, शाखाओं और ग्रंथों को खोजने के लिए कीवर्ड टाइप करें"
              : "Type keywords to search root Vedic mantras, shakhas, and scriptures"}
          </span>}
          <span className="font-mono text-[12px] text-[#888888] bg-stone-100 px-2 py-0.5 rounded border border-[#E3D3B3]">Ctrl+K / ⌘K</span>
        </div>
      </div>
    </div>
  );
}
