import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Search, X, ArrowRight, BookOpen, Sparkles, Home, Loader2 } from "lucide-react";
import SEO from "../components/common/SEO.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import VedicLibraryService from "../services/vedicLibraryService.js";
import { QUICK_INDEX } from "../data/searchIndex.js";
import { MASTER_CATEGORIES } from "../data/megaMenuData.js";
import { GRANTHA_ARCHIVE } from "../data/libraryHomeData.js";
import { ALL_SCRIPTURE_READER_LIBRARY } from "../data/scriptures/index.js";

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

  useEffect(() => setInput(query), [query]);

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

  const total = pageResults.length + mantras.length;

  const submit = (e) => {
    e.preventDefault();
    const q = input.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  const mantraPath = (m) =>
    m.vedaId ? `/library/veda/${m.vedaId}/mantra/${m.slug || m.id}` : `/library/mantra/${m.slug || m.id}`;

  return (
    <div className="min-h-[70vh] bg-[#FEF7E7] text-[#2A1A12] pb-20">
      <SEO
        title={query ? `Search results for "${query}" | Veda Library` : "Search | Veda Library"}
        description="Search Veda Library for mantras, suktas, Vedas, Upanishads, Puranas and other texts."
        canonical="/search"
        robots="noindex, follow"
      />

      <nav aria-label="Breadcrumb" className="bg-[#FFF9EF] border-b border-[#E3D3B3] py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto flex items-center gap-2 text-[13px] text-[#6B5A4A]">
          <Link to="/" className="flex items-center gap-1 hover:text-[#7E0F15] min-h-[32px]">
            <Home className="w-3.5 h-3.5 text-[#D9A441]" />
            {isHindi ? "होम" : "Home"}
          </Link>
          <span className="text-[#D9A441]">›</span>
          <span className="text-[#7E0F15] font-semibold">{isHindi ? "खोज" : "Search"}</span>
        </div>
      </nav>

      <section className="px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#7E0F15]">
            {query
              ? isHindi
                ? `"${query}" के परिणाम`
                : `Results for "${query}"`
              : isHindi
                ? "लाइब्रेरी में खोजें"
                : "Search the library"}
          </h1>
          <p className="mt-2 text-sm text-[#6B5A4A]">
            {query
              ? loading
                ? isHindi
                  ? "खोज रहे हैं…"
                  : "Searching…"
                : isHindi
                  ? `${total} परिणाम मिले`
                  : `${total} ${total === 1 ? "result" : "results"}`
              : isHindi
                ? "मंत्र, सूक्त, ग्रंथ या ऋषि का नाम लिखें।"
                : "Type a mantra, sukta, text or rishi name."}
          </p>

          <form
            onSubmit={submit}
            role="search"
            className="mt-5 flex items-center bg-white rounded-full border border-[#D9A441]/80 p-1 pl-4 gap-2 focus-within:border-[#7E0F15] focus-within:ring-2 focus-within:ring-[#7E0F15]/20"
          >
            <Search className="w-4 h-4 text-[#7A634C] shrink-0" aria-hidden="true" />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isHindi ? "जैसे: गायत्री, अग्नि, उपनिषद" : "e.g. Gayatri, Agni, Upanishad"}
              aria-label={isHindi ? "खोजें" : "Search"}
              className="flex-1 min-w-0 bg-transparent text-[15px] focus:outline-none min-h-[44px]"
            />
            {input && (
              <button
                type="button"
                onClick={() => setInput("")}
                aria-label="Clear"
                className="w-10 h-10 inline-flex items-center justify-center text-[#7A634C] hover:text-[#7E0F15]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="min-h-[44px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-sm font-semibold"
            >
              {isHindi ? "खोजें" : "Search"}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <Link
                key={s}
                to={`/search?q=${encodeURIComponent(s)}`}
                className="min-h-[36px] inline-flex items-center px-3.5 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] text-[13px] font-medium text-[#5A4634] hover:border-[#D9A441] hover:text-[#7E0F15]"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {query && (
        <section className="px-4 sm:px-6 lg:px-8 mt-8">
          <div className="max-w-4xl mx-auto space-y-8">
            {loading && (
              <div className="flex items-center gap-2 text-sm text-[#6B5A4A]">
                <Loader2 className="w-4 h-4 animate-spin text-[#D9A441]" />
                {isHindi ? "मंत्र खोज रहे हैं…" : "Looking through mantras…"}
              </div>
            )}

            {mantras.length > 0 && (
              <div>
                <h2 className="font-serif text-xl font-bold text-[#2A1A12] mb-3">
                  {isHindi ? "मंत्र और सूक्त" : "Mantras & suktas"}
                </h2>
                <ul className="divide-y divide-[#E3D3B3] rounded-2xl border border-[#E3D3B3] bg-[#FFF9EF] overflow-hidden">
                  {mantras.map((m) => (
                    <li key={m.id}>
                      <Link
                        to={mantraPath(m)}
                        className="flex items-start justify-between gap-4 px-4 sm:px-5 py-4 hover:bg-[#FAF0D6] transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#8A5A00]">
                            {[m.vedaName, m.mantraNumber].filter(Boolean).join(" · ")}
                          </p>
                          <p className="mt-1 font-devanagari text-[17px] leading-relaxed text-[#5C1412] line-clamp-2">
                            {m.sanskrit || m.textName}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 mt-1 text-[#D9A441] shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {pageResults.length > 0 && (
              <div>
                <h2 className="font-serif text-xl font-bold text-[#2A1A12] mb-3">
                  {isHindi ? "ग्रंथ और विभाग" : "Texts & sections"}
                </h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {pageResults.slice(0, 30).map((r) => (
                    <li key={r.path}>
                      <Link
                        to={r.path}
                        className="h-full flex items-start gap-3 p-4 rounded-2xl border border-[#E3D3B3] bg-[#FFF9EF] hover:border-[#D9A441] hover:shadow-sm transition-all"
                      >
                        <span className="mt-0.5 w-9 h-9 shrink-0 rounded-full bg-[#FFF1D0] border border-[#E9CF95] inline-flex items-center justify-center">
                          {r.type === "Mantra" || r.type === "Sukta" ? (
                            <Sparkles className="w-4 h-4 text-[#8A5A00]" />
                          ) : (
                            <BookOpen className="w-4 h-4 text-[#8A5A00]" />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[12px] font-semibold uppercase tracking-wider text-[#8A5A00]">
                            {r.type}
                          </span>
                          <span className="block font-semibold text-[15px] text-[#2A1A12] leading-snug">{r.title}</span>
                          {r.subtitle && (
                            <span className="block mt-0.5 text-[13px] text-[#6B5A4A] line-clamp-2">{r.subtitle}</span>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {!loading && total === 0 && (
              <div className="rounded-2xl border border-[#E3D3B3] bg-[#FFF9EF] p-6 sm:p-8 text-center">
                <p className="font-serif text-xl font-bold text-[#2A1A12]">
                  {isHindi ? "कुछ नहीं मिला" : "Nothing found"}
                </p>
                <p className="mt-2 text-sm text-[#6B5A4A] max-w-md mx-auto">
                  {isHindi
                    ? "दूसरी वर्तनी आज़माएँ (जैसे Shiva / Shiv) या ऊपर दिए सुझावों में से कोई चुनें।"
                    : "Try another spelling (for example Shiva or Shiv), or pick one of the suggestions above."}
                </p>
                <Link
                  to="/library/knowledge"
                  className="mt-5 inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#7E0F15] text-white text-sm font-semibold hover:bg-[#5A0A0F]"
                >
                  {isHindi ? "सभी विभाग देखें" : "Browse all sections"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
