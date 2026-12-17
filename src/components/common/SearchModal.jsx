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

export default function SearchModal({ isOpen, onClose, initialQuery = "" }) {
  const { isHindi, isEnglish } = useLanguage();
  const [query, setQuery] = useState(initialQuery);
  const [selectedFilter, setSelectedFilter] = useState("all"); // 'all', 'mantras', 'vedas', 'granthas', 'categories'
  const [matchedMantras, setMatchedMantras] = useState([]);
  const [vedaNodes, setVedaNodes] = useState([]);
  const [popularMantras, setPopularMantras] = useState([]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery(initialQuery || "");
      setTimeout(() => inputRef.current?.focus(), 50);
      const handleKeyDown = (e) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, initialQuery, onClose]);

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

  const handleSelectResult = (path) => {
    onClose();
    if (path) navigate(path);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fadeIn">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Card: Pure White #FEF7E7, Clean 1px border #E3D3B3 */}
      <div className="relative w-full max-w-2xl bg-[#FFF9EF] rounded-2xl shadow-2xl border border-[#E3D3B3] overflow-hidden z-10 flex flex-col max-h-[85vh]">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#E3D3B3] bg-[#FFF9EF]">
          <Search className="w-5 h-5 text-[#5A4634] mr-3 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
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
              onClick={() => setQuery("")}
              className="p-1 text-[#888888] hover:text-[#2A1A12] rounded-full mr-2 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-semibold text-[#5A4634] hover:text-[#2A1A12] bg-stone-100 hover:bg-stone-200 rounded-md transition-colors cursor-pointer"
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
                className={`px-3 py-1 rounded-full text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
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
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5A4634] mb-2.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
                <span>{isHindi ? "लोकप्रिय खोज सुझाव" : "Popular Search Suggestions"}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSuggestions.map((sug) => {
                  const sugName = isHindi ? sug.name.hi : sug.name.en;
                  return (
                    <button
                      key={sug.name.en}
                      onClick={() => handleSelectResult(sug.path)}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#FFF9EF] text-[#2A1A12] border border-[#E3D3B3] hover:border-[#D9A441] hover:bg-[#FFF6E0] transition-all cursor-pointer shadow-xs"
                    >
                      {sugName}
                    </button>
                  );
                })}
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
                        key={rec.name.en}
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
                      <span className="text-[10px] text-[#2A1A12] bg-[#7E0F15] text-white font-bold px-2 py-0.5 rounded-full">
                        {matchedMantras.length} {isHindi ? "मिले" : "found"}
                      </span>
                    </h4>
                    <div className="space-y-2">
                      {matchedMantras.map((m) => (
                        <div
                          key={m.id}
                          onClick={() => handleSelectResult(`/library/veda/${m.vedaId}/${m.nodeId || m.id}`)}
                          className="p-3.5 rounded-xl bg-[#FFF9EF] border border-[#E3D3B3] hover:border-[#D9A441] hover:bg-[#FFF6E0]/50 transition-all cursor-pointer group shadow-xs"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-xs font-bold text-[#2A1A12] bg-[#F9F9F9] px-2 py-0.5 rounded border border-[#E3D3B3]">
                              {m.textName} • {isHindi ? `मंत्र ${m.mantraNumber}` : `Mantra ${m.mantraNumber}`}
                            </span>
                            <span className="text-[10px] text-[#5A4634]">
                              {m.shakha} • {m.rishi}
                            </span>
                          </div>
                          <p className="font-devanagari text-xs sm:text-sm font-bold text-[#2A1A12] group-hover:text-[#D9A441] line-clamp-1">
                            {m.sanskrit}
                          </p>
                          <p className="text-xs text-[#5A4634] font-devanagari mt-1 line-clamp-1">
                            {isHindi ? m.hindiTranslation : (m.englishTranslation || m.hindiTranslation)}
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
                      {matchedVedas.map((v) => (
                        <div
                          key={v.id}
                          onClick={() => handleSelectResult(
                            v.isRoot
                              ? `/library/veda/${v.rootSlug}`
                              : `/library/veda/${v.rootSlug}/${v.slug || v.id}`
                          )}
                          className="p-3 rounded-xl bg-[#FFF9EF] border border-[#E3D3B3] hover:border-[#D9A441] hover:bg-[#FFF6E0]/50 transition-all flex items-start gap-2.5 cursor-pointer group shadow-xs"
                        >
                          <BookOpen className="w-4 h-4 text-[#D9A441] mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-bold text-[#2A1A12] group-hover:text-[#D9A441]">
                              {isHindi ? v.name : (v.enName || v.name)}
                            </p>
                            <p className="text-xs text-[#5A4634] line-clamp-1">
                              {isHindi ? v.desc : (v.enDesc || v.desc)}
                            </p>
                          </div>
                        </div>
                      ))}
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
                      {matchedGranthas.map((g) => (
                        <div
                          key={g.name}
                          onClick={() => handleSelectResult("/library/collections")}
                          className="p-3 rounded-xl bg-[#FFF9EF] border border-[#E3D3B3] hover:border-[#D9A441] hover:bg-[#FFF6E0]/50 transition-all flex items-start gap-2.5 cursor-pointer group shadow-xs"
                        >
                          <BookOpen className="w-4 h-4 text-[#D9A441] mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-bold text-[#2A1A12] group-hover:text-[#D9A441]">
                              {isHindi ? g.name : (g.enName || g.name)}
                            </p>
                            <p className="text-xs text-[#5A4634] line-clamp-1">
                              {isHindi ? `${g.author} • ${g.summary}` : `${g.enAuthor || g.author} • ${g.enSummary || g.summary}`}
                            </p>
                          </div>
                        </div>
                      ))}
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
                      {matchedCategories.map((c) => (
                        <div
                          key={c.id}
                          onClick={() => handleSelectResult(c.route || "/library/knowledge")}
                          className="p-3 rounded-xl bg-[#FFF9EF] border border-[#E3D3B3] hover:border-[#D9A441] hover:bg-[#FFF6E0]/50 transition-all flex items-start gap-2.5 cursor-pointer group shadow-xs"
                        >
                          <Layers className="w-4 h-4 text-[#D9A441] mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-bold text-[#2A1A12] group-hover:text-[#D9A441]">
                              {isHindi ? c.title : c.enTitle}
                            </p>
                            <p className="text-xs text-[#5A4634] line-clamp-1">
                              {isHindi ? c.tagline : (c.enTagline || c.tagline)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>

        {/* Footer Quick Info */}
        <div className="p-3 bg-[#FFF9EF] border-t border-[#E3D3B3] text-center text-[11px] text-[#5A4634] flex items-center justify-between px-4">
          <span>
            {isHindi
              ? "वेदों के मूल मंत्रों, शाखाओं और ग्रंथों को खोजने के लिए कीवर्ड टाइप करें"
              : "Type keywords to search root Vedic mantras, shakhas, and scriptures"}
          </span>
          <span className="font-mono text-[10px] text-[#888888] bg-stone-100 px-2 py-0.5 rounded border border-[#E3D3B3]">Ctrl+K / ⌘K</span>
        </div>
      </div>
    </div>
  );
}
