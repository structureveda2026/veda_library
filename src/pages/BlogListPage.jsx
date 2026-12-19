import React, { useState, useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  Sparkles,
  ArrowRight,
  X,
  Tag,
  Clock,
  Eye,
  Calendar,
  LayoutGrid,
  List,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  User,
  SlidersHorizontal,
} from "lucide-react";
import SEO from "../components/common/SEO.jsx";
import Breadcrumb from "../components/library/Breadcrumb.jsx";
import { OrnateHeading, PrimaryButton, SecondaryButton } from "../components/library/vedaSubjectShared.jsx";
import BlogService from "../services/blogService.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import bannerArticlesHero from "../assets/images/library/banners/banner-articles-hero.jpg";
import {
  ARTICLE_TOPICS,
  POPULAR_TAGS,
  DEFAULT_ARTICLE_IMAGE,
  makeL,
  topicLabel,
  topicImage,
  normalizeBlog,
  pickField,
  plainExcerpt,
  formatArticleDate,
  formatReadTime,
  articleHref,
} from "../components/blog/articleShared.js";

const PAGE_SIZE = 9;

export default function BlogListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { language = "en" } = useLanguage();
  const L = makeL(language);

  const currentCategory = searchParams.get("category") || "All";
  const currentTag = searchParams.get("tag") || "";
  const currentSearch = searchParams.get("search") || "";
  const currentPage = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
  const currentSort = searchParams.get("sort") || "createdAt";

  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: PAGE_SIZE, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(currentSearch);
  const [viewMode, setViewMode] = useState("grid");

  useEffect(() => setSearchInput(currentSearch), [currentSearch]);

  // Categories with counts (existing API, with offline fallback inside the service)
  useEffect(() => {
    let cancelled = false;
    BlogService.getCategories()
      .then((list) => !cancelled && setCategories(Array.isArray(list) ? list : []))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Articles for the current filters (existing API)
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    BlogService.getBlogPosts({
      page: currentPage,
      limit: PAGE_SIZE,
      category: currentCategory === "All" ? "" : currentCategory,
      tag: currentTag,
      search: currentSearch,
      sort: currentSort,
      order: currentSort === "title" ? "ASC" : "DESC",
    })
      .then((res) => {
        if (cancelled || !res) return;
        setBlogs((res.blogs || []).map(normalizeBlog));
        setPagination(res.pagination || { total: 0, page: 1, totalPages: 1 });
      })
      .catch((err) => console.error("Error fetching articles:", err))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [currentCategory, currentTag, currentSearch, currentPage, currentSort]);

  const updateParams = (patch, { scroll = true } = {}) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([k, v]) => {
      if (v === null || v === undefined || v === "" || v === "All") next.delete(k);
      else next.set(k, String(v));
    });
    if (!("page" in patch)) next.delete("page");
    setSearchParams(next);
    if (scroll) {
      requestAnimationFrame(() =>
        document.getElementById("articles")?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParams({ search: searchInput.trim() });
  };
  const handleClearSearch = () => {
    setSearchInput("");
    updateParams({ search: "" }, { scroll: false });
  };
  const clearAll = () => {
    setSearchInput("");
    setSearchParams({});
  };

  // Category counts from the API (no invented numbers)
  const countFor = (key) => {
    const rows = categories.map((c) => (typeof c === "string" ? { category: c } : c));
    if (key === "All") {
      const all = rows.find((r) => r.category === "All");
      if (all?.count != null) return Number(all.count);
      const sum = rows.reduce((n, r) => n + (Number(r.count) || 0), 0);
      return sum || null;
    }
    const row = rows.find((r) => String(r.category).toLowerCase() === key.toLowerCase());
    if (!row) return categories.length ? 0 : null;
    return row.count != null ? Number(row.count) : null;
  };

  // Show the known topics plus any new category the CMS sends
  const topics = useMemo(() => {
    const known = new Set(ARTICLE_TOPICS.map((t) => t.key.toLowerCase()));
    const extra = categories
      .map((c) => (typeof c === "string" ? c : c.category))
      .filter((c) => c && c !== "All" && !known.has(String(c).toLowerCase()))
      .map((c) => ({ key: c, en: c, hi: c, hinglish: c, image: DEFAULT_ARTICLE_IMAGE }));
    return [...ARTICLE_TOPICS, ...extra];
  }, [categories]);

  const hasFilters = currentCategory !== "All" || !!currentTag || !!currentSearch;
  const showFeatured = currentPage === 1 && !hasFilters && blogs.length > 0;
  const featured = showFeatured ? blogs.find((b) => b.isFeatured) || blogs[0] : null;
  const gridBlogs = featured ? blogs.filter((b) => b !== featured) : blogs;
  const totalArticles = countFor("All");
  const showToolbar = loading || hasFilters || gridBlogs.length > 0;

  const tagChips = useMemo(() => {
    const fromData = [];
    blogs.forEach((b) => b.tags?.forEach((t) => !fromData.includes(t) && fromData.push(t)));
    const base = POPULAR_TAGS.map((t) => ({ key: t.key, label: language === "hi" ? t.hi : t.key }));
    fromData.forEach((t) => {
      if (!base.some((x) => x.key.toLowerCase() === t.toLowerCase())) base.push({ key: t, label: t });
    });
    return base.slice(0, 16);
  }, [blogs, language]);

  const sortOptions = [
    { id: "createdAt", label: L("Newest first", "नवीनतम पहले", "Naye pehle") },
    { id: "viewsCount", label: L("Most read", "सर्वाधिक पठित", "Sabse zyada padhe gaye") },
    { id: "title", label: L("A – Z", "अकारादि (A–Z)", "A – Z") },
  ];

  const MetaRow = ({ blog, light = false }) => {
    const date = formatArticleDate(blog.publishedAt || blog.createdAt, language);
    return (
      <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] ${light ? "text-white/85" : "text-[#6B5A4A]"}`}>
        {date && (
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            {date}
          </span>
        )}
        <span className="inline-flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          {formatReadTime(blog.readTime, language)}
        </span>
        {blog.viewsCount > 0 && (
          <span className="inline-flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            {blog.viewsCount.toLocaleString("en-IN")}
          </span>
        )}
      </div>
    );
  };

  const cardImage = (b) => b.featuredImage || topicImage(b.category);
  const onImgError = (b) => (e) => {
    const fb = topicImage(b.category);
    if (e.currentTarget.src !== fb) e.currentTarget.src = fb;
  };

  const renderCard = (b) => {
    const title = pickField(b, "title", language);
    const excerpt = plainExcerpt(b, language, 150);
    if (viewMode === "list") {
      return (
        <article
          key={b.id || b.slug}
          className="group flex gap-4 rounded-[14px] border border-[#E3D3B3] bg-[#FFF9EF] p-3 sm:p-4 hover:border-[#D9A441] hover:shadow-[0_6px_18px_rgba(120,60,10,0.10)] transition-all"
        >
          <Link to={articleHref(b)} className="shrink-0 w-[96px] h-[96px] sm:w-[140px] sm:h-[104px] rounded-[10px] overflow-hidden bg-[#2A1A12]">
            <img src={cardImage(b)} onError={onImgError(b)} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-bold uppercase tracking-wider text-[#8A5A00]">{topicLabel(b.category, language)}</p>
            <Link to={articleHref(b)}>
              <h3 className="mt-0.5 font-serif text-[17px] sm:text-[18px] font-bold text-[#7E0F15] leading-snug! line-clamp-2 group-hover:underline underline-offset-4">
                {title}
              </h3>
            </Link>
            {excerpt && <p className="hidden sm:block mt-1 text-[14px] text-[#3A2A1E] line-clamp-1">{excerpt}</p>}
            <div className="mt-2">
              <MetaRow blog={b} />
            </div>
          </div>
        </article>
      );
    }
    return (
      <article
        key={b.id || b.slug}
        className="group flex flex-col rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] overflow-hidden shadow-[0_1px_2px_rgba(60,30,10,0.06)] hover:border-[#D9A441] hover:shadow-[0_10px_24px_rgba(120,60,10,0.12)] hover:-translate-y-0.5 transition-all duration-300"
      >
        <Link to={articleHref(b)} className="relative block aspect-[16/10] overflow-hidden bg-[#2A1A12]">
          <img src={cardImage(b)} onError={onImgError(b)} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFF6E0] border border-[#D9A441] text-[#7E0F15] text-[12px] font-bold">
            {topicLabel(b.category, language)}
          </span>
        </Link>
        <div className="flex flex-col flex-1 p-4 sm:p-5">
          <Link to={articleHref(b)}>
            <h3 className="font-serif text-[19px] font-bold text-[#7E0F15] leading-snug! line-clamp-2 group-hover:underline underline-offset-4">
              {title}
            </h3>
          </Link>
          {excerpt && <p className="mt-2 text-[14.5px] text-[#3A2A1E] leading-relaxed line-clamp-3">{excerpt}</p>}
          <div className="mt-auto pt-4 flex items-end justify-between gap-3">
            <MetaRow blog={b} />
            <Link to={articleHref(b)} className="shrink-0 inline-flex items-center gap-1 text-[14px] font-semibold text-[#7E0F15]">
              {L("Read", "पढ़ें", "Padhen")} <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  };

  const FilterChip = ({ children, onClear }) => (
    <span className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full bg-[#FFF6E0] border border-[#D9A441] text-[13px] font-semibold text-[#7E0F15]">
      {children}
      <button
        type="button"
        onClick={onClear}
        aria-label={L("Remove filter", "फ़िल्टर हटाएँ", "Filter hatayen")}
        className="w-6 h-6 inline-flex items-center justify-center rounded-full hover:bg-[#F7E5B7] cursor-pointer"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </span>
  );

  // Compact page list: 1 … 4 5 6 … 12
  const pageList = useMemo(() => {
    const total = pagination.totalPages || 1;
    const cur = pagination.page || currentPage;
    const pages = new Set([1, total, cur - 1, cur, cur + 1]);
    const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
    const out = [];
    sorted.forEach((p, i) => {
      if (i && p - sorted[i - 1] > 1) out.push("…" + p);
      out.push(p);
    });
    return out;
  }, [pagination, currentPage]);

  const heroTitle = L("Articles & Insights", "शास्त्रीय आलेख", "Lekh aur Gyan");
  const heroText = L(
    "Clear, source-aware guides on puja, mantra, jyotisha, vastu and everyday Vedic practice.",
    "पूजा, मंत्र, ज्योतिष, वास्तु और दैनिक वैदिक साधना पर सरल व प्रामाणिक लेख।",
    "Puja, mantra, jyotish, vastu aur daily Vedic sadhana par saral aur pramanik lekh.",
  );

  return (
    <div className="bg-[#FEF7E7] min-h-screen text-[#2A1A12]">
      <SEO
        title={`${heroTitle} | Veda Library`}
        description={heroText}
        canonical="/library/articles"
      />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#E3D3B3]">
        <div className="absolute inset-0" aria-hidden="true">
          <img src={bannerArticlesHero} alt="" className="w-full h-full object-cover object-right" />
          <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,rgba(254,247,231,0.9)_0%,rgba(254,247,231,0.66)_32%,rgba(254,247,231,0.18)_55%,rgba(254,247,231,0)_70%)]" />
          <div className="md:hidden absolute inset-0 bg-gradient-to-b from-[#FEF7E7]/80 via-[#FEF7E7]/60 to-[#FEF7E7]/40" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-5 pb-14 sm:pb-20">
          <Breadcrumb
            items={[
              { label: L("Library", "पुस्तकालय", "Library"), path: "/library" },
              { label: L("Articles", "आलेख", "Lekh") },
            ]}
          />
          <div className="mt-6 max-w-[640px]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE9B0] border border-[#D9A441] text-[#7E0F15] text-[12.5px] font-bold">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              {L("Vedic Insights & Commentary", "वैदिक व्याख्या एवं आलेख", "Vedic Vyakhya aur Lekh")}
            </span>
            <h1 className="mt-3 font-serif text-[34px] sm:text-[48px] font-bold text-[#7E0F15] leading-[1.1]!">{heroTitle}</h1>
            <div className="mt-3 flex items-center gap-3 text-[#B8893A]" aria-hidden="true">
              <span className="h-px w-12 bg-[#D9A441]" />
              <span>❦</span>
              <span className="h-px w-12 bg-[#D9A441]" />
            </div>
            <p className="mt-3 text-[15px] sm:text-[16.5px] text-[#3A2A1E] leading-relaxed">{heroText}</p>

            <form onSubmit={handleSearchSubmit} role="search" className="mt-6 relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-[#B8893A] pointer-events-none" aria-hidden="true" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                aria-label={L("Search articles", "लेख खोजें", "Lekh khojen")}
                placeholder={L("Search articles, rituals, mantras…", "लेख, पूजा, मंत्र खोजें…", "Lekh, puja, mantra khojen…")}
                className="w-full min-h-[52px] pl-12 pr-[118px] rounded-full bg-white border border-[#E3D3B3] text-[15px] text-[#2A1A12] placeholder:text-[#8B7A68] shadow-[0_4px_14px_rgba(120,60,10,0.10)] focus:outline-none focus:ring-2 focus:ring-[#D9A441] font-devanagari [&::-webkit-search-cancel-button]:hidden"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label={L("Clear search", "खोज साफ़ करें", "Search saaf karen")}
                  className="absolute right-[104px] w-8 h-8 inline-flex items-center justify-center rounded-full text-[#8B7A68] hover:text-[#2A1A12] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button type="submit" className="absolute right-1.5 min-h-[42px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[14px] font-semibold cursor-pointer">
                {L("Search", "खोजें", "Khojen")}
              </button>
            </form>

            {totalArticles != null && totalArticles > 0 && (
              <p className="mt-4 text-[14px] font-semibold text-[#6B5A4A]">
                {totalArticles} {L(totalArticles === 1 ? "article" : "articles", "लेख", "lekh")}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* TOPICS */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 -mt-8 relative z-10">
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x [scrollbar-width:none] lg:grid lg:grid-cols-8 lg:overflow-visible">
          {topics.map((t) => {
            const active = t.key === "All" ? currentCategory === "All" : currentCategory.toLowerCase() === t.key.toLowerCase();
            const count = countFor(t.key);
            const empty = count === 0;
            return (
              <button
                key={t.key}
                type="button"
                aria-pressed={active}
                onClick={() => updateParams({ category: t.key })}
                className={`group shrink-0 snap-start w-[132px] lg:w-auto text-left rounded-[14px] border overflow-hidden transition-all cursor-pointer ${
                  active
                    ? "border-[#7E0F15] ring-2 ring-[#7E0F15] shadow-[0_8px_20px_rgba(126,15,21,0.22)]"
                    : "border-[#E3D3B3] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(120,60,10,0.08)]"
                } bg-[#FFF9EF]`}
              >
                <span className="relative block h-[72px] overflow-hidden bg-[#2A1A12]">
                  <img
                    src={t.image}
                    alt=""
                    loading="lazy"
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${empty && !active ? "opacity-60" : ""}`}
                  />
                  {count != null && (
                    <span className={`absolute top-1.5 right-1.5 min-w-[24px] h-6 px-1.5 inline-flex items-center justify-center rounded-full text-[12px] font-bold ${
                      active ? "bg-[#7E0F15] text-white" : "bg-[#FFF6E0] text-[#7E0F15] border border-[#D9A441]"
                    }`}>
                      {count}
                    </span>
                  )}
                </span>
                <span className={`block px-2.5 py-2 text-[13px] font-semibold leading-snug line-clamp-2 min-h-[44px] ${active ? "text-[#7E0F15]" : "text-[#2A1A12]"}`}>
                  {t[language] || t.en}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* FEATURED */}
      {featured && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 sm:pt-12">
          <OrnateHeading
            title={L("Featured Article", "विशेष आलेख", "Khaas Lekh")}
            subtitle={L("A good place to begin.", "पढ़ना यहीं से शुरू करें।", "Padhna yahin se shuru karen.")}
          />
          <Link
            to={articleHref(featured)}
            className="group grid grid-cols-1 md:grid-cols-2 rounded-[18px] overflow-hidden border border-[#D9A441]/60 bg-[#FFF9EF] shadow-[0_6px_18px_rgba(120,60,10,0.12)] hover:shadow-[0_14px_30px_rgba(120,60,10,0.16)] transition-shadow"
          >
            <span className="relative block aspect-[16/10] md:aspect-auto md:min-h-[320px] overflow-hidden bg-[#2A1A12]">
              <img src={cardImage(featured)} onError={onImgError(featured)} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </span>
            <span className="flex flex-col justify-center p-5 sm:p-8">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[#8A5A00]">{topicLabel(featured.category, language)}</span>
              <span className="mt-2 font-serif text-[24px] sm:text-[30px] font-bold text-[#7E0F15] leading-tight! group-hover:underline underline-offset-4">
                {pickField(featured, "title", language)}
              </span>
              {plainExcerpt(featured, language, 220) && (
                <span className="mt-3 text-[15px] text-[#3A2A1E] leading-relaxed line-clamp-4">{plainExcerpt(featured, language, 220)}</span>
              )}
              <span className="mt-4 flex items-center gap-2 text-[13.5px] text-[#2A1A12] font-semibold">
                <User className="w-4 h-4 text-[#B8893A]" aria-hidden="true" />
                {featured.author || "Veda Structure Team"}
              </span>
              <span className="mt-2"><MetaRow blog={featured} /></span>
              <span className="mt-5 inline-flex self-start items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#7E0F15] group-hover:bg-[#5A0A0F] text-white text-[14px] font-semibold transition-colors">
                {L("Read article", "लेख पढ़ें", "Lekh padhen")} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </section>
      )}

      {/* ARTICLES */}
      <section id="articles" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 sm:pt-12 pb-14 scroll-mt-24">
        {showToolbar && (
          <>
        <OrnateHeading
          title={
            currentCategory !== "All"
              ? topicLabel(currentCategory, language)
              : featured
              ? L("More Articles", "अन्य आलेख", "Aur Lekh")
              : L("All Articles", "समस्त लेख", "Sabhi Lekh")
          }
        />

        <div className="sticky top-[56px] lg:top-[64px] z-20 -mx-4 sm:mx-0 px-4 sm:px-3 py-2.5 bg-[#FEF7E7]/95 backdrop-blur border-b border-[#E3D3B3] sm:border sm:rounded-[14px]">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[14px] text-[#6B5A4A] mr-1">
              {loading ? (
                L("Loading…", "लोड हो रहा है…", "Load ho raha hai…")
              ) : (
                <>
                  <strong className="text-[#2A1A12]">{pagination.total ?? blogs.length}</strong>{" "}
                  {L((pagination.total ?? blogs.length) === 1 ? "article" : "articles", "लेख", "lekh")}
                </>
              )}
            </p>
            {currentCategory !== "All" && (
              <FilterChip onClear={() => updateParams({ category: "All" }, { scroll: false })}>{topicLabel(currentCategory, language)}</FilterChip>
            )}
            {currentTag && <FilterChip onClear={() => updateParams({ tag: "" }, { scroll: false })}>#{currentTag}</FilterChip>}
            {currentSearch && <FilterChip onClear={handleClearSearch}>“{currentSearch}”</FilterChip>}
            {hasFilters && (
              <button type="button" onClick={clearAll} className="text-[13.5px] font-semibold text-[#7E0F15] underline underline-offset-4 cursor-pointer">
                {L("Clear all", "सब हटाएँ", "Sab hatayen")}
              </button>
            )}
            <div className="ml-auto flex items-center gap-2">
              <label className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full bg-[#FFF9EF] border border-[#E3D3B3]">
                <SlidersHorizontal className="w-4 h-4 text-[#B8893A]" aria-hidden="true" />
                <span className="sr-only">{L("Sort by", "क्रम", "Kram")}</span>
                <select
                  value={currentSort}
                  onChange={(e) => updateParams({ sort: e.target.value === "createdAt" ? "" : e.target.value }, { scroll: false })}
                  className="bg-transparent text-[13.5px] font-semibold text-[#7E0F15] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7E0F15]/60 cursor-pointer"
                >
                  {sortOptions.map((o) => (
                    <option key={o.id} value={o.id}>{o.label}</option>
                  ))}
                </select>
              </label>
              <div className="inline-flex items-center p-1 rounded-full bg-[#FFF6E0] border border-[#E3D3B3]">
                {[
                  { id: "grid", Icon: LayoutGrid, label: L("Grid view", "ग्रिड दृश्य", "Grid view") },
                  { id: "list", Icon: List, label: L("List view", "सूची दृश्य", "List view") },
                ].map(({ id, Icon, label }) => (
                  <button
                    key={id}
                    type="button"
                    aria-label={label}
                    aria-pressed={viewMode === id}
                    onClick={() => setViewMode(id)}
                    className={`w-8 h-8 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                      viewMode === id ? "bg-[#7E0F15] text-white" : "text-[#7E0F15] hover:bg-[#F7E5B7]"
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

          </>
        )}

        <div className="mt-5">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((k) => (
                <div key={k} className="rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] overflow-hidden animate-pulse">
                  <div className="aspect-[16/10] bg-[#F1E6CF]" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 w-3/4 rounded bg-[#F1E6CF]" />
                    <div className="h-12 rounded bg-[#FFF1D6]" />
                  </div>
                </div>
              ))}
            </div>
          ) : blogs.length === 0 ? (
            <div className="rounded-[16px] border border-dashed border-[#D9A441] bg-[#FFF9EF] px-6 py-12 text-center">
              <span className="font-serif text-[34px] text-[#D9A441]" aria-hidden="true">ॐ</span>
              <h3 className="mt-2 font-serif text-[22px] font-bold text-[#7E0F15]">
                {currentCategory !== "All" && !currentSearch && !currentTag
                  ? L("Articles on this topic are coming soon", "इस विषय पर लेख शीघ्र आ रहे हैं", "Is vishay par lekh jaldi aa rahe hain")
                  : L("No articles match your search", "आपकी खोज से कोई लेख नहीं मिला", "Aapki search se koi lekh nahi mila")}
              </h3>
              <p className="mt-2 text-[14.5px] text-[#6B5A4A] max-w-md mx-auto">
                {L("Try another word or topic, or browse everything.", "कोई दूसरा शब्द या विषय चुनें, या सभी लेख देखें।", "Koi doosra shabd ya vishay chunen, ya sabhi lekh dekhen.")}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <PrimaryButton onClick={clearAll}>{L("Show all articles", "सभी लेख देखें", "Sabhi lekh dekhen")}</PrimaryButton>
                <SecondaryButton to="/library/mantra-stotra">{L("Browse Mantras & Stotras", "मंत्र एवं स्तोत्र देखें", "Mantra aur Stotra dekhen")}</SecondaryButton>
              </div>
            </div>
          ) : gridBlogs.length === 0 ? (
            <div className="rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] px-6 py-8 text-center">
              <BookOpen className="w-7 h-7 mx-auto text-[#B8893A]" aria-hidden="true" />
              <p className="mt-2 font-serif text-[19px] font-bold text-[#7E0F15]">
                {L("More articles are on the way", "और लेख शीघ्र जुड़ेंगे", "Aur lekh jaldi judenge")}
              </p>
              <p className="mt-1 text-[14.5px] text-[#6B5A4A]">
                {L("Meanwhile, read the texts themselves.", "तब तक मूल ग्रंथ पढ़ें।", "Tab tak mool granth padhen.")}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <SecondaryButton to="/library/veda">{L("The Four Vedas", "चार वेद", "Chaar Ved")}</SecondaryButton>
                <SecondaryButton to="/library/mantra-stotra">{L("Mantras & Stotras", "मंत्र एवं स्तोत्र", "Mantra aur Stotra")}</SecondaryButton>
              </div>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{gridBlogs.map(renderCard)}</div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">{gridBlogs.map(renderCard)}</div>
          )}
        </div>

        {pagination.totalPages > 1 && !loading && (
          <nav aria-label={L("Pagination", "पृष्ठ", "Page")} className="mt-8 flex items-center justify-center gap-1.5 flex-wrap">
            <button
              type="button"
              disabled={pagination.page <= 1}
              onClick={() => updateParams({ page: pagination.page - 1 })}
              className="inline-flex items-center gap-1 min-h-[40px] px-4 rounded-full bg-[#FFF9EF] border border-[#E3D3B3] text-[14px] font-semibold text-[#7E0F15] hover:border-[#D9A441] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" /> {L("Previous", "पिछला", "Pichhla")}
            </button>
            {pageList.map((p) =>
              typeof p === "string" ? (
                <span key={p} className="px-1 text-[#8B7A68]">…</span>
              ) : (
                <button
                  key={p}
                  type="button"
                  aria-current={pagination.page === p ? "page" : undefined}
                  onClick={() => updateParams({ page: p })}
                  className={`w-10 h-10 rounded-full text-[14px] font-semibold border cursor-pointer ${
                    pagination.page === p ? "bg-[#7E0F15] border-[#7E0F15] text-white" : "bg-[#FFF9EF] border-[#E3D3B3] text-[#7E0F15] hover:border-[#D9A441]"
                  }`}
                >
                  {p}
                </button>
              ),
            )}
            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => updateParams({ page: pagination.page + 1 })}
              className="inline-flex items-center gap-1 min-h-[40px] px-4 rounded-full bg-[#FFF9EF] border border-[#E3D3B3] text-[14px] font-semibold text-[#7E0F15] hover:border-[#D9A441] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              {L("Next", "अगला", "Agla")} <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}

        {/* Popular topics */}
        <div className="mt-10 rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] p-5 sm:p-6">
          <h3 className="flex items-center gap-2 font-serif text-[18px] font-bold text-[#7E0F15]">
            <Tag className="w-4 h-4 text-[#B8893A]" aria-hidden="true" />
            {L("Popular topics", "लोकप्रिय विषय", "Lokpriya vishay")}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {tagChips.map((t) => {
              const active = currentTag.toLowerCase() === t.key.toLowerCase();
              return (
                <button
                  key={t.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateParams({ tag: active ? "" : t.key })}
                  className={`min-h-[34px] px-3.5 rounded-full border text-[13px] font-semibold transition-colors cursor-pointer ${
                    active ? "bg-[#7E0F15] border-[#7E0F15] text-white" : "bg-[#FFF6E0] border-[#E3D3B3] text-[#6B5A4A] hover:text-[#7E0F15] hover:border-[#D9A441]"
                  }`}
                >
                  #{t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTINUE EXPLORING */}
      <section className="border-t border-[#E3D3B3] bg-[#FFF6E0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-14">
          <OrnateHeading title={L("Continue Exploring", "आगे पढ़ें", "Aage padhen")} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { to: "/library/veda", t: L("The Four Vedas", "चार वेद", "Chaar Ved"), d: L("Read the Samhitas in their original order.", "संहिताएँ उनके मूल क्रम में पढ़ें।", "Samhitayen unke mool kram mein padhen.") },
              { to: "/library/mantra-stotra", t: L("Mantras & Stotras", "मंत्र एवं स्तोत्र", "Mantra aur Stotra"), d: L("Texts for daily chanting, with meaning.", "दैनिक पाठ के लिए अर्थ सहित पाठ।", "Daily paath ke liye arth sahit paath.") },
              { to: "/library/upanishad", t: L("Upanishads", "उपनिषद", "Upanishad"), d: L("The philosophy at the heart of the Vedas.", "वेदों के मूल का दर्शन।", "Vedon ke mool ka darshan.") },
            ].map((c) => (
              <Link key={c.to} to={c.to} className="group rounded-[14px] border border-[#E3D3B3] bg-[#FFF9EF] p-5 hover:border-[#D9A441] hover:shadow-[0_6px_18px_rgba(120,60,10,0.10)] transition-all">
                <h3 className="font-serif text-[19px] font-bold text-[#7E0F15]">{c.t}</h3>
                <p className="mt-1 text-[14px] text-[#6B5A4A]">{c.d}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-[#7E0F15]">
                  {L("Explore", "देखें", "Dekhen")} <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
