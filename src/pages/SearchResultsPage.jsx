import { ReadingIntro } from "../components/common/ResponsiveReading.jsx";
import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Search, X, ArrowRight, BookOpen, Sparkles, Home, ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import { VedaSpinner } from "../components/common/GlobalLoading.jsx";
import SEO from "../components/common/SEO.jsx";
import Breadcrumb from "../components/library/Breadcrumb.jsx";
import { scrollFocusedInputIntoView } from "../utils/mobileScroll.js";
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
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);
  const activeFilterCount = selectedCats.length + (sortBy !== "relevant" ? 1 : 0);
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
    <div className="min-h-screen bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)] pb-16">
      <SEO
        title={query ? `Search results for "${query}" | Veda Library` : "Search | Veda Library"}
        description="Search Veda Library for mantras, suktas, Vedas, Upanishads, Puranas and other texts."
        canonical="/search"
        robots="noindex, follow"
      />

      {/* HERO (matching Reference Image 4 bottom-right) */}
      <section className="reading-hero relative overflow-hidden bg-[linear-gradient(90deg,#FAF0D9_0%,#F4E4C3_48%,#EAD3A8_100%)] border-b border-[#E3D3B3]">
        <div
          className="hidden md:block absolute inset-y-0 right-0 md:w-[62%] lg:w-[68%] pointer-events-none"
          style={{
            maskImage:
              "linear-gradient(to left, rgba(0,0,0,1) 44%, rgba(0,0,0,0.82) 58%, rgba(0,0,0,0.5) 72%, rgba(0,0,0,0.2) 86%, rgba(0,0,0,0) 100%)",
            WebkitMaskImage:
              "linear-gradient(to left, rgba(0,0,0,1) 44%, rgba(0,0,0,0.82) 58%, rgba(0,0,0,0.5) 72%, rgba(0,0,0,0.2) 86%, rgba(0,0,0,0) 100%)",
          }}
          aria-hidden="true"
        >
          <img src={bannerSacredScroll} alt="" loading="eager" fetchPriority="high" decoding="sync" className="w-full h-full object-cover object-center" />
        </div>
        {/* Mobile full-bleed artwork with light dark scrim matching Home hero */}
        <div className="md:hidden absolute inset-0 pointer-events-none" aria-hidden="true">
          <img src={bannerSacredScroll} alt="" loading="eager" fetchPriority="high" decoding="sync" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/52 via-black/42 to-black/58" />
        </div>
        <div className={`relative max-w-[1200px] mx-auto px-4 sm:px-6 min-h-[135px] md:min-h-0 flex flex-col justify-center ${query ? "pt-3 pb-4 md:pb-6" : "pt-3 pb-5 md:pt-4 md:pb-9"}`}>
          <Breadcrumb
            onDarkMobile
            items={[
              { label: isHindi ? "होम" : "Home", path: "/" },
              { label: isHindi ? "खोज परिणाम" : "Search Results" },
            ]}
          />
          <div className="mt-2 md:mt-3.5">
            <div className="max-w-full md:max-w-[460px] lg:max-w-[620px]">
              <h1 className="font-serif text-[26px] sm:text-[36px] font-bold text-[var(--veda-cream-50)] md:text-[var(--veda-red-800)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] md:drop-shadow-none leading-[1.2]">
                {isHindi ? "खोज परिणाम" : "Search Results"}
              </h1>
              <ReadingIntro className={`mt-1 md:mt-1.5 text-[13.5px] sm:text-[15px] text-white/95 md:text-[var(--veda-ink-700)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] md:drop-shadow-none ${query ? "hidden sm:block" : ""}`}>
                {isHindi ? "वैदिक ग्रंथ, मंत्र, सूक्त और लेख खोजें।" : "Search Vedic texts, mantras, suktas, and articles."}
              </ReadingIntro>
            </div>

            <form onSubmit={submit} role="search" className="hidden md:flex mt-5 items-center gap-2 max-w-[640px]">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#8B7A68] pointer-events-none" aria-hidden="true" />
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isHindi ? "जैसे: गायत्री, अग्नि, उपनिषद" : "e.g. Gayatri, Agni, Upanishad"}
                  aria-label={isHindi ? "खोजें" : "Search"}
                  className="w-full min-h-[44px] pl-10 pr-9 rounded-[10px] bg-[#FFFDF8] border border-[#E3D3B3] text-[15px] text-[var(--veda-ink-900)] placeholder:text-[#8B7A68] shadow-[0_2px_6px_rgba(120,60,10,0.06)] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)]"
                />
                {input && (
                  <button
                    type="button"
                    onClick={() => setInput("")}
                    aria-label="Clear"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center text-[#8B7A68] hover:text-[var(--veda-red-800)] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="min-h-[44px] px-4 sm:px-6 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
              >
                {isHindi ? "खोजें" : "Search"}
              </button>
            </form>

            <div className={`mt-3.5 hidden md:flex flex-wrap gap-2`}>
              {SUGGESTIONS.map((s) => (
                <Link
                  key={s}
                  to={`/search?q=${encodeURIComponent(s)}`}
                  className="min-h-[32px] inline-flex items-center px-3.5 rounded-full border border-[#E3D3B3] bg-[var(--veda-surface)]/90 text-[12.5px] font-semibold text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)]"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile-only Search bar placed below the hero banner */}
      <div className="md:hidden bg-[var(--veda-surface)] border-b border-[#E3D3B3] px-4 py-3">
        <form onSubmit={submit} role="search" className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#8B7A68] pointer-events-none" aria-hidden="true" />
            <input
              value={input}
              onFocus={scrollFocusedInputIntoView}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isHindi ? "जैसे: गायत्री, अग्नि, उपनिषद" : "e.g. Gayatri, Agni, Upanishad"}
              aria-label={isHindi ? "खोजें" : "Search"}
              className="w-full min-h-[44px] pl-10 pr-9 rounded-[10px] bg-[#FFFDF8] border border-[#E3D3B3] text-[15px] text-[var(--veda-ink-900)] placeholder:text-[#8B7A68] shadow-[0_2px_6px_rgba(120,60,10,0.06)] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)]"
            />
            {input && (
              <button
                type="button"
                onClick={() => setInput("")}
                aria-label="Clear"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center text-[#8B7A68] hover:text-[var(--veda-red-800)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="min-h-[44px] px-4 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
          >
            {isHindi ? "खोजें" : "Search"}
          </button>
        </form>
        {!query && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <Link
                key={s}
                to={`/search?q=${encodeURIComponent(s)}`}
                className="min-h-[32px] inline-flex items-center px-3 rounded-full border border-[#E3D3B3] bg-[#FFFDF8] text-[12.5px] font-semibold text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)]"
              >
                {s}
              </Link>
            ))}
          </div>
        )}
      </div>

      {query && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-5 sm:pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
            {/* LEFT FILTERS SIDEBAR (desktop always visible; mobile collapsible via Filters button) */}
            <aside
              id="search-filters-panel"
              className={`${mobileFiltersOpen ? "block" : "hidden"} lg:block lg:col-span-3 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 shadow-[0_2px_8px_rgba(120,60,10,0.06)] space-y-5`}
            >
              <div className="flex items-center justify-between border-b border-[#EFE3CB] pb-3">
                <h2 className="font-serif text-[19px] font-bold text-[var(--veda-red-800)] flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#B8893A]" aria-hidden="true" />
                  {isHindi ? "फ़िल्टर" : "Filters"}
                </h2>
                {selectedCats.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedCats([])}
                    className="text-[12.5px] font-semibold text-[var(--veda-red-800)] underline cursor-pointer"
                  >
                    {isHindi ? "रीसेट" : "Reset"}
                  </button>
                )}
              </div>

              <div>
                <p className="text-[13.5px] font-bold text-[var(--veda-ink-900)] mb-2.5">{isHindi ? "श्रेणी" : "Category"}</p>
                <div className="space-y-2">
                  {[
                    { id: "Mantras", label: isHindi ? "मंत्र और सूक्त" : "Mantras & Suktas" },
                    { id: "Texts", label: isHindi ? "ग्रंथ और पाठ" : "Texts & Readers" },
                    { id: "Sections", label: isHindi ? "विभाग" : "Sections" },
                  ].map((c) => (
                    <label key={c.id} className="flex items-center justify-between gap-2 text-[14px] text-[var(--veda-ink-700)] cursor-pointer">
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
                <label htmlFor="search-sort" className="block text-[13.5px] font-bold text-[var(--veda-ink-900)] mb-2">
                  {isHindi ? "क्रम" : "Sort By"}
                </label>
                <select
                  id="search-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full min-h-[40px] px-3 rounded-[8px] border border-[#E3D3B3] bg-[#FFFDF8] text-[13.5px] text-[var(--veda-ink-900)] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)]"
                >
                  <option value="relevant">{isHindi ? "सर्वाधिक उपयुक्त" : "Most Relevant"}</option>
                  <option value="az">{isHindi ? "नाम के अनुसार (A–Z)" : "Alphabetical (A–Z)"}</option>
                </select>
              </div>
            </aside>

            {/* RIGHT RESULTS LIST */}
            <div className="lg:col-span-9 min-w-0 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5 border-b border-[#E3D3B3]">
                <p className="text-[14px] text-[#6B5A4A]">
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <VedaSpinner size="xs" />
                      {isHindi ? "खोज रहे हैं…" : "Searching…"}
                    </span>
                  ) : (
                    <>
                      {isHindi ? "परिणाम:" : "Showing"}{" "}
                      <strong className="text-[var(--veda-ink-900)]">
                        {combinedResults.length === 0 ? 0 : (safePage - 1) * PER_PAGE + 1}–{Math.min(safePage * PER_PAGE, combinedResults.length)}
                      </strong>{" "}
                      {isHindi ? "कुल" : "of"} <strong className="text-[var(--veda-ink-900)]">{combinedResults.length}</strong>{" "}
                      {isHindi ? `("${query}")` : `results for "${query}"`}
                    </>
                  )}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-expanded={mobileFiltersOpen}
                    aria-controls="search-filters-panel"
                    onClick={() => setMobileFiltersOpen((v) => !v)}
                    className={`lg:hidden inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-[10px] border text-[13px] font-semibold transition-colors cursor-pointer ${
                      mobileFiltersOpen || activeFilterCount > 0
                        ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white"
                        : "bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]"
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isHindi ? "फ़िल्टर" : "Filters"}</span>
                    {activeFilterCount > 0 && (
                      <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-white text-[var(--veda-red-800)] text-[12px] font-bold">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>

                  {totalPages > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="w-8 h-8 rounded-full border border-[#E3D3B3] bg-[var(--veda-surface)] inline-flex items-center justify-center text-[var(--veda-red-800)] disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-2 text-[13px] font-semibold text-[var(--veda-red-800)]">
                      {safePage} / {totalPages}
                    </span>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="w-8 h-8 rounded-full border border-[#E3D3B3] bg-[var(--veda-surface)] inline-flex items-center justify-center text-[var(--veda-red-800)] disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
                </div>
              </div>

              {!loading && combinedResults.length === 0 ? (
                <div className="rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-8 text-center">
                  <p className="font-serif text-[22px] font-bold text-[var(--veda-red-800)]">
                    {isHindi ? "कुछ नहीं मिला" : "Nothing found"}
                  </p>
                  <p className="mt-2 text-[14.5px] text-[#6B5A4A] max-w-md mx-auto">
                    {isHindi
                      ? "दूसरी वर्तनी आज़माएँ (जैसे Shiva / Shiv) या ऊपर दिए सुझावों में से कोई चुनें।"
                      : "Try another spelling (for example Shiva or Shiv), or pick one of the suggestions above."}
                  </p>
                  <Link
                    to="/library/knowledge"
                    className="mt-5 inline-flex items-center gap-2 min-h-[42px] px-5 rounded-[10px] bg-[var(--veda-red-800)] text-white text-[14px] font-semibold hover:bg-[var(--veda-red-900)]"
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
                      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 hover:border-[var(--veda-gold-500)] hover:bg-[#FFFDF8] hover:shadow-[0_4px_14px_rgba(120,60,10,0.08)] transition-[color,background-color,border-color,box-shadow,transform]"
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <span className="w-11 h-11 rounded-[10px] bg-[#FFE9B0] border border-[var(--veda-gold-500)]/60 inline-flex items-center justify-center shrink-0 mt-0.5">
                          {r.isMantra ? (
                            <Sparkles className="w-5 h-5 text-[var(--veda-red-800)]" aria-hidden="true" />
                          ) : (
                            <BookOpen className="w-5 h-5 text-[var(--veda-red-800)]" aria-hidden="true" />
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <Link to={r.path}>
                            <h3 className="font-serif text-[18px] font-bold text-[var(--veda-red-800)] leading-snug group-hover:underline underline-offset-4">
                              {r.title}
                            </h3>
                          </Link>
                          {r.subtitle && (
                            <p className="mt-1 text-[13.5px] text-[var(--veda-ink-700)] line-clamp-2 font-devanagari">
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
                        className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 rounded-[8px] border border-[#E3D3B3] bg-[var(--veda-cream-150)] hover:bg-[var(--veda-red-800)] hover:border-[var(--veda-red-800)] hover:text-white text-[13px] font-semibold text-[var(--veda-red-800)] transition-colors shrink-0"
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
