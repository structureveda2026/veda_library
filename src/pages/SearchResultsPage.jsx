import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Search, X, ArrowRight, BookOpen, Sparkles, Home, Loader2, ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import SEO from "../components/common/SEO.jsx";
import Breadcrumb from "../components/library/Breadcrumb.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import VedicLibraryService from "../services/vedicLibraryService.js";
import { QUICK_INDEX } from "../data/searchIndex.js";
import { MASTER_CATEGORIES } from "../data/megaMenuData.js";
import { GRANTHA_ARCHIVE } from "../data/libraryHomeData.js";
import { ALL_SCRIPTURE_READER_LIBRARY } from "../data/scriptures/index.js";
import bannerSacredScroll from "../assets/images/library/banners/banner-sacred-scroll.jpg";

const SUGGESTIONS = ["Agni", "Gayatri", "Rigveda", "Bhagavad Gita", "Upanishad", "Purana"];

const titleFromSlug = (slug) =>
  slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

function buildLocalIndex() {
  const out = [];
  const seen = new Set();
  const push = (item) => {
    if (!item.path || seen.has(item.path)) return;
    seen.add(item.path);
    out.push(item);
  };

  QUICK_INDEX.forEach((i) => push({ ...i, haystack: `${i.title} ${i.subtitle} ${i.type}` }));

  GRANTHA_ARCHIVE.forEach((g) =>
    push({
      title: g.enName ? `${g.enName} (${g.name})` : g.name,
      subtitle: g.enSummary || g.summary || "",
      type: "Text",
      path: g.route || "/library/collections",
      haystack: `${g.name} ${g.enName} ${g.author} ${g.enAuthor} ${g.category} ${g.enCategory} ${g.summary} ${g.enSummary}`,
    }),
  );

  Object.entries(ALL_SCRIPTURE_READER_LIBRARY).forEach(([slug, data]) => {
    if (!data || slug.includes("/")) return;
    const label = data.title || data.label || "";
    const en = data.enTitle || titleFromSlug(slug);
    push({
      title: `${en} (${label.replace(/\s*\(.*\)\s*$/, "")})`,
      subtitle: data.sourceTotal || "Read the text",
      type: "Reader",
      path: `/read/${slug}`,
      haystack: `${slug.replace(/-/g, " ")} ${en} ${label}`,
    });
  });

  MASTER_CATEGORIES.forEach((cat) =>
    push({
      title: cat.enTitle ? `${cat.enTitle} (${cat.title})` : cat.title,
      subtitle: cat.tagline || "",
      type: "Section",
      path: `/category/${cat.slug || cat.id}`,
      haystack: `${cat.enTitle} ${cat.title} ${cat.tagline} ${(cat.subgroups || [])
        .map((s) => `${s.name} ${s.enName || ""}`)
        .join(" ")}`,
    }),
  );

  return out;
}

export default function SearchResultsPage() {
  const { isHindi } = useLanguage();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const query = (params.get("q") || "").trim();
  const [input, setInput] = useState(query);
  const [mantras, setMantras] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCats, setSelectedCats] = useState([]);
  const [sortBy, setSortBy] = useState("relevant");
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;

  useEffect(() => {
    setInput(query);
    setPage(1);
  }, [query]);

  useEffect(() => {
    if (!query) {
      setMantras([]);
      return undefined;
    }
    let active = true;
    setLoading(true);
    VedicLibraryService.searchMantras({ query, page: 1, limit: 20, apiOnly: true })
      .then((res) => active && setMantras(res?.isLive && Array.isArray(res.mantras) ? res.mantras : []))
      .catch(() => active && setMantras([]))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [query]);

  const localIndex = useMemo(buildLocalIndex, []);
  const pageResults = useMemo(() => {
    if (!query) return [];
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    return localIndex.filter((i) => {
      const h = i.haystack.toLowerCase();
      return terms.every((t) => h.includes(t));
    });
  }, [query, localIndex]);

  const submit = (e) => {
    e.preventDefault();
    const q = input.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  const mantraPath = (m) =>
    m.vedaId ? `/library/veda/${m.vedaId}/mantra/${m.slug || m.id}` : `/library/mantra/${m.slug || m.id}`;

  const combinedResults = useMemo(() => {
    const mItems = mantras.map((m) => ({
      key: `m-${m.id}`,
      title: m.textName || m.sanskrit?.slice(0, 60) || "Mantra",
      subtitle: m.sanskrit || "",
      meta: [m.vedaName, m.mantraNumber].filter(Boolean).join(" · ") || (isHindi ? "मंत्र" : "Mantra"),
      category: "Mantras",
      path: mantraPath(m),
      isMantra: true,
    }));
    const pItems = pageResults.map((r) => ({
      key: `p-${r.path}`,
      title: r.title,
      subtitle: r.subtitle || "",
      meta: r.type,
      category: r.type === "Mantra" || r.type === "Sukta" ? "Mantras" : r.type === "Section" ? "Sections" : "Texts",
      path: r.path,
      isMantra: r.type === "Mantra" || r.type === "Sukta",
    }));
    let all = [...mItems, ...pItems];
    if (selectedCats.length > 0) {
      all = all.filter((item) => selectedCats.includes(item.category));
    }
    if (sortBy === "az") {
      all = [...all].sort((a, b) => String(a.title).localeCompare(String(b.title)));
    }
    return all;
  }, [mantras, pageResults, selectedCats, sortBy, isHindi]);

  const categoryCounts = useMemo(() => {
    const counts = { Mantras: mantras.length, Texts: 0, Sections: 0 };
    pageResults.forEach((r) => {
      const cat = r.type === "Mantra" || r.type === "Sukta" ? "Mantras" : r.type === "Section" ? "Sections" : "Texts";
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [mantras.length, pageResults]);

  const totalPages = Math.max(1, Math.ceil(combinedResults.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pagedResults = combinedResults.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const toggleCat = (cat) => {
    setPage(1);
    setSelectedCats((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  };

  return (
    <div className="min-h-screen bg-[#FEF7E7] text-[#2A1A12] pb-16">
      <SEO
        title={query ? `Search results for "${query}" | Veda Library` : "Search | Veda Library"}
        description="Search Veda Library for mantras, suktas, Vedas, Upanishads, Puranas and other texts."
        canonical="/search"
        robots="noindex, follow"
      />

      {/* HERO (matching Reference Image 4 bottom-right) */}
      <section className="relative overflow-hidden bg-[#FBEFD5] border-b border-[#E3D3B3]">
        <div className="absolute inset-y-0 right-0 w-full md:w-[58%]" aria-hidden="true">
          <img src={bannerSacredScroll} alt="" className="w-full h-full object-cover object-center" />
          <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,#FBEFD5_0%,rgba(251,239,213,0.85)_18%,rgba(251,239,213,0)_42%)]" />
          <div className="md:hidden absolute inset-0 bg-[linear-gradient(180deg,rgba(251,239,213,0.92)_0%,rgba(251,239,213,0.78)_60%,rgba(251,239,213,0.58)_100%)]" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-5 pb-10 sm:pb-12">
          <Breadcrumb
            items={[
              { label: isHindi ? "होम" : "Home", path: "/" },
              { label: isHindi ? "खोज परिणाम" : "Search Results" },
            ]}
          />
          <div className="mt-5 max-w-[680px]">
            <h1 className="font-serif text-[32px] sm:text-[44px] font-bold text-[#7E0F15] leading-[1.1]!">
              {isHindi ? "खोज परिणाम" : "Search Results"}
            </h1>
            <p className="mt-2 text-[15px] text-[#3A2A1E]">
              {isHindi ? "अपनी रुचि के वैदिक मंत्र, सूक्त, ग्रंथ और लेख खोजें।" : "Find the wisdom you are looking for across Vedas, Mantras and Articles."}
            </p>

            <form onSubmit={submit} role="search" className="mt-5 flex items-center gap-2.5">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#8B7A68] pointer-events-none" aria-hidden="true" />
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isHindi ? "जैसे: गायत्री, अग्नि, उपनिषद" : "e.g. Gayatri, Agni, Upanishad"}
                  aria-label={isHindi ? "खोजें" : "Search"}
                  className="w-full min-h-[46px] pl-11 pr-10 rounded-[10px] bg-[#FFFDF8] border border-[#E3D3B3] text-[15px] text-[#2A1A12] placeholder:text-[#8B7A68] shadow-[0_2px_6px_rgba(120,60,10,0.06)] focus:outline-none focus:ring-2 focus:ring-[#D9A441]"
                />
                {input && (
                  <button
                    type="button"
                    onClick={() => setInput("")}
                    aria-label="Clear"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center text-[#8B7A68] hover:text-[#7E0F15] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="min-h-[46px] px-6 rounded-[10px] bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[14px] font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
              >
                {isHindi ? "खोजें" : "Search"}
              </button>
            </form>

            <div className="mt-4 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <Link
                  key={s}
                  to={`/search?q=${encodeURIComponent(s)}`}
                  className="min-h-[32px] inline-flex items-center px-3.5 rounded-full border border-[#E3D3B3] bg-[#FFF9EF]/90 text-[12.5px] font-semibold text-[#7E0F15] hover:border-[#D9A441] hover:bg-[#FFF6E0]"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {query && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT FILTERS SIDEBAR */}
            <aside className="lg:col-span-3 rounded-[14px] border border-[#E3D3B3] bg-[#FFF9EF] p-5 shadow-[0_2px_8px_rgba(120,60,10,0.06)] space-y-5">
              <div className="flex items-center justify-between border-b border-[#EFE3CB] pb-3">
                <h2 className="font-serif text-[19px] font-bold text-[#7E0F15] flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#B8893A]" aria-hidden="true" />
                  {isHindi ? "फ़िल्टर" : "Filters"}
                </h2>
                {selectedCats.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedCats([])}
                    className="text-[12.5px] font-semibold text-[#7E0F15] underline cursor-pointer"
                  >
                    {isHindi ? "रीसेट" : "Reset"}
                  </button>
                )}
              </div>

              <div>
                <p className="text-[13.5px] font-bold text-[#2A1A12] mb-2.5">{isHindi ? "श्रेणी" : "Category"}</p>
                <div className="space-y-2">
                  {[
                    { id: "Mantras", label: isHindi ? "मंत्र और सूक्त" : "Mantras & Suktas" },
                    { id: "Texts", label: isHindi ? "ग्रंथ और पाठ" : "Texts & Readers" },
                    { id: "Sections", label: isHindi ? "विभाग" : "Sections" },
                  ].map((c) => (
                    <label key={c.id} className="flex items-center justify-between gap-2 text-[14px] text-[#3A2A1E] cursor-pointer">
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedCats.includes(c.id)}
                          onChange={() => toggleCat(c.id)}
                          className="w-4 h-4 accent-[#7E0F15] rounded cursor-pointer"
                        />
                        <span>{c.label}</span>
                      </span>
                      <span className="text-[12.5px] text-[#8A5A00] font-semibold">({categoryCounts[c.id] || 0})</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#EFE3CB]">
                <label htmlFor="search-sort" className="block text-[13.5px] font-bold text-[#2A1A12] mb-2">
                  {isHindi ? "क्रम" : "Sort By"}
                </label>
                <select
                  id="search-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full min-h-[40px] px-3 rounded-[8px] border border-[#E3D3B3] bg-[#FFFDF8] text-[13.5px] text-[#2A1A12] focus:outline-none focus:ring-2 focus:ring-[#D9A441]"
                >
                  <option value="relevant">{isHindi ? "सर्वाधिक उपयुक्त" : "Most Relevant"}</option>
                  <option value="az">{isHindi ? "नाम के अनुसार (A–Z)" : "Alphabetical (A–Z)"}</option>
                </select>
              </div>
            </aside>

            {/* RIGHT RESULTS LIST */}
            <div className="lg:col-span-9 min-w-0 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#E3D3B3]">
                <p className="text-[14px] text-[#6B5A4A]">
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-[#D9A441]" />
                      {isHindi ? "खोज रहे हैं…" : "Searching…"}
                    </span>
                  ) : (
                    <>
                      {isHindi ? "परिणाम:" : "Showing"}{" "}
                      <strong className="text-[#2A1A12]">
                        {combinedResults.length === 0 ? 0 : (safePage - 1) * PER_PAGE + 1}–{Math.min(safePage * PER_PAGE, combinedResults.length)}
                      </strong>{" "}
                      {isHindi ? "कुल" : "of"} <strong className="text-[#2A1A12]">{combinedResults.length}</strong>{" "}
                      {isHindi ? `("${query}")` : `results for "${query}"`}
                    </>
                  )}
                </p>

                {totalPages > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="w-8 h-8 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] inline-flex items-center justify-center text-[#7E0F15] disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-2 text-[13px] font-semibold text-[#7E0F15]">
                      {safePage} / {totalPages}
                    </span>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="w-8 h-8 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] inline-flex items-center justify-center text-[#7E0F15] disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {!loading && combinedResults.length === 0 ? (
                <div className="rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] p-8 text-center">
                  <p className="font-serif text-[22px] font-bold text-[#7E0F15]">
                    {isHindi ? "कुछ नहीं मिला" : "Nothing found"}
                  </p>
                  <p className="mt-2 text-[14.5px] text-[#6B5A4A] max-w-md mx-auto">
                    {isHindi
                      ? "दूसरी वर्तनी आज़माएँ (जैसे Shiva / Shiv) या ऊपर दिए सुझावों में से कोई चुनें।"
                      : "Try another spelling (for example Shiva or Shiv), or pick one of the suggestions above."}
                  </p>
                  <Link
                    to="/library/knowledge"
                    className="mt-5 inline-flex items-center gap-2 min-h-[42px] px-5 rounded-[10px] bg-[#7E0F15] text-white text-[14px] font-semibold hover:bg-[#5A0A0F]"
                  >
                    {isHindi ? "सभी विभाग देखें" : "Browse all sections"}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {pagedResults.map((r) => (
                    <div
                      key={r.key}
                      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[14px] border border-[#E3D3B3] bg-[#FFF9EF] p-4 hover:border-[#D9A441] hover:bg-[#FFFDF8] hover:shadow-[0_4px_14px_rgba(120,60,10,0.08)] transition-all"
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <span className="w-11 h-11 rounded-[10px] bg-[#FFE9B0] border border-[#D9A441]/60 inline-flex items-center justify-center shrink-0 mt-0.5">
                          {r.isMantra ? (
                            <Sparkles className="w-5 h-5 text-[#7E0F15]" aria-hidden="true" />
                          ) : (
                            <BookOpen className="w-5 h-5 text-[#7E0F15]" aria-hidden="true" />
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <Link to={r.path}>
                            <h3 className="font-serif text-[18px] font-bold text-[#7E0F15] leading-snug group-hover:underline underline-offset-4">
                              {r.title}
                            </h3>
                          </Link>
                          {r.subtitle && (
                            <p className="mt-1 text-[13.5px] text-[#3A2A1E] line-clamp-2 font-devanagari">
                              {r.subtitle}
                            </p>
                          )}
                          <p className="mt-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#8A5A00]">
                            {r.meta}
                          </p>
                        </div>
                      </div>
                      <Link
                        to={r.path}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 rounded-[8px] border border-[#E3D3B3] bg-[#FFF6E0] hover:bg-[#7E0F15] hover:border-[#7E0F15] hover:text-white text-[13px] font-semibold text-[#7E0F15] transition-colors shrink-0"
                      >
                        {isHindi ? "पढ़ें" : "Read More"}
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
