import React, { useState, useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { scrollFocusedInputIntoView } from "../utils/mobileScroll.js";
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
  Flower2,
  Flame,
  Compass,
  Sun,
} from "lucide-react";
import SEO from "../components/common/SEO.jsx";
import Breadcrumb from "../components/library/Breadcrumb.jsx";
import {
  OrnateHeading,
  PrimaryButton,
  SecondaryButton,
} from "../components/library/vedaSubjectShared.jsx";
import BlogService from "../services/blogService.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import bannerArticlesHero from "../assets/images/library/banners/banner-sage-writing.jpg";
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
  const currentPage = Math.max(
    1,
    parseInt(searchParams.get("page") || "1", 10) || 1,
  );
  const currentSort = searchParams.get("sort") || "createdAt";

  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: PAGE_SIZE,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(currentSearch);
  const [viewMode, setViewMode] = useState("grid");

  useEffect(() => setSearchInput(currentSearch), [currentSearch]);

  // Categories with counts (existing API, with offline fallback inside the service)
  useEffect(() => {
    let cancelled = false;
    BlogService.getCategories()
      .then(
        (list) => !cancelled && setCategories(Array.isArray(list) ? list : []),
      )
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
      if (v === null || v === undefined || v === "" || v === "All")
        next.delete(k);
      else next.set(k, String(v));
    });
    if (!("page" in patch)) next.delete("page");
    setSearchParams(next);
    if (scroll) {
      requestAnimationFrame(() =>
        document
          .getElementById("articles")
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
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
    const rows = categories.map((c) =>
      typeof c === "string" ? { category: c } : c,
    );
    if (key === "All") {
      const all = rows.find((r) => r.category === "All");
      if (all?.count != null) return Number(all.count);
      const sum = rows.reduce((n, r) => n + (Number(r.count) || 0), 0);
      return sum || null;
    }
    const row = rows.find(
      (r) => String(r.category).toLowerCase() === key.toLowerCase(),
    );
    if (!row) return categories.length ? 0 : null;
    return row.count != null ? Number(row.count) : null;
  };

  // Show the known topics plus any new category the CMS sends
  const topics = useMemo(() => {
    const known = new Set(ARTICLE_TOPICS.map((t) => t.key.toLowerCase()));
    const extra = categories
      .map((c) => (typeof c === "string" ? c : c.category))
      .filter((c) => c && c !== "All" && !known.has(String(c).toLowerCase()))
      .map((c) => ({
        key: c,
        en: c,
        hi: c,
        hinglish: c,
        image: DEFAULT_ARTICLE_IMAGE,
      }));
    return [...ARTICLE_TOPICS, ...extra];
  }, [categories]);

  const hasFilters =
    currentCategory !== "All" || !!currentTag || !!currentSearch;
  const showFeatured = currentPage === 1 && !hasFilters && blogs.length > 0;
  const featured = showFeatured
    ? blogs.find((b) => b.isFeatured) || blogs[0]
    : null;
  const gridBlogs = featured ? blogs.filter((b) => b !== featured) : blogs;
  const totalArticles = countFor("All");
  const showToolbar = loading || hasFilters || gridBlogs.length > 0;

  const tagChips = useMemo(() => {
    const fromData = [];
    blogs.forEach((b) =>
      b.tags?.forEach((t) => !fromData.includes(t) && fromData.push(t)),
    );
    const base = POPULAR_TAGS.map((t) => ({
      key: t.key,
      label: language === "hi" ? t.hi : t.key,
    }));
    fromData.forEach((t) => {
      if (!base.some((x) => x.key.toLowerCase() === t.toLowerCase()))
        base.push({ key: t, label: t });
    });
    return base.slice(0, 16);
  }, [blogs, language]);

  const sortOptions = [
    { id: "createdAt", label: L("Newest first", "नवीनतम पहले", "Naye pehle") },
    {
      id: "viewsCount",
      label: L("Most read", "सर्वाधिक पठित", "Sabse zyada padhe gaye"),
    },
    { id: "title", label: L("A – Z", "अकारादि (A–Z)", "A – Z") },
  ];

  const MetaRow = ({ blog, light = false }) => {
    const date = formatArticleDate(
      blog.publishedAt || blog.createdAt,
      language,
    );
    return (
      <div
        className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] ${light ? "text-white/85" : "text-[#6B5A4A]"}`}
      >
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
          className="group flex gap-4 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-3 sm:p-4 hover:border-[var(--veda-gold-500)] hover:shadow-[0_6px_18px_rgba(120,60,10,0.10)] transition-[color,background-color,border-color,box-shadow,transform]"
        >
          <Link
            to={articleHref(b)}
            className="shrink-0 w-[96px] h-[96px] sm:w-[140px] sm:h-[104px] rounded-[10px] overflow-hidden bg-[var(--veda-ink-900)]"
          >
            <img
              src={cardImage(b)}
              onError={onImgError(b)}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-bold uppercase tracking-wider text-[#8A5A00]">
              {topicLabel(b.category, language)}
            </p>
            <Link to={articleHref(b)}>
              <h3 className="mt-0.5 font-serif text-[17px] sm:text-[18px] font-bold text-[var(--veda-red-800)] leading-snug! line-clamp-2 group-hover:underline underline-offset-4">
                {title}
              </h3>
            </Link>
            {excerpt && (
              <p className="hidden sm:block mt-1 text-[14px] text-[var(--veda-ink-700)] line-clamp-1">
                {excerpt}
              </p>
            )}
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
        className="group flex flex-col rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-hidden shadow-[0_1px_2px_rgba(60,30,10,0.06)] hover:border-[var(--veda-gold-500)] hover:shadow-[0_10px_24px_rgba(120,60,10,0.12)] hover:-translate-y-0.5 transition-[color,background-color,border-color,box-shadow,transform] duration-300"
      >
        <Link
          to={articleHref(b)}
          className="relative block aspect-[16/10] overflow-hidden bg-[var(--veda-ink-900)]"
        >
          <img
            src={cardImage(b)}
            onError={onImgError(b)}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[var(--veda-cream-150)] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[12px] font-bold">
            {topicLabel(b.category, language)}
          </span>
        </Link>
        <div className="flex flex-col flex-1 p-4 sm:p-5">
          <Link to={articleHref(b)}>
            <h3 className="font-serif text-[19px] font-bold text-[var(--veda-red-800)] leading-snug! line-clamp-2 group-hover:underline underline-offset-4">
              {title}
            </h3>
          </Link>
          {excerpt && (
            <p className="mt-2 text-[14.5px] text-[var(--veda-ink-700)] leading-relaxed line-clamp-3">
              {excerpt}
            </p>
          )}
          <div className="mt-auto pt-4 flex items-end justify-between gap-3">
            <MetaRow blog={b} />
            <Link
              to={articleHref(b)}
              className="shrink-0 inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--veda-red-800)]"
            >
              {L("Read", "पढ़ें", "Padhen")}{" "}
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </article>
    );
  };

  const FilterChip = ({ children, onClear }) => (
    <span className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full bg-[var(--veda-cream-150)] border border-[var(--veda-gold-500)] text-[13px] font-semibold text-[var(--veda-red-800)]">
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
    const sorted = [...pages]
      .filter((p) => p >= 1 && p <= total)
      .sort((a, b) => a - b);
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
    <div className="bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)]">
      <SEO
        title={`${heroTitle} | Veda Library`}
        description={heroText}
        canonical="/library/articles"
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#FBEFD5] border-b border-[#E3D3B3]">
        <div
          className="absolute inset-y-0 right-0 w-full md:w-[58%]"
          aria-hidden="true"
        >
          <img
            src={bannerArticlesHero}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,#FBEFD5_0%,rgba(251,239,213,0.85)_18%,rgba(251,239,213,0)_42%)]" />
          <div className="md:hidden absolute inset-0 bg-gradient-to-b from-black/52 via-black/42 to-black/58" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-3 pb-4 md:pt-5 md:pb-20 min-h-[195px] md:min-h-0 flex flex-col justify-center">
          <Breadcrumb
            onDarkMobile
            items={
              currentCategory !== "All"
                ? [
                    {
                      label: L("Library", "पुस्तकालय", "Library"),
                      path: "/library",
                    },
                    {
                      label: L("Articles", "आलेख", "Lekh"),
                      path: "/library/articles",
                    },
                    { label: topicLabel(currentCategory, language) },
                  ]
                : [
                    {
                      label: L("Library", "पुस्तकालय", "Library"),
                      path: "/library",
                    },
                    { label: L("Articles", "आलेख", "Lekh") },
                  ]
            }
          />
          <div className="mt-2.5 md:mt-5 max-w-[600px]">
            <h1 className="font-serif text-[26px] sm:text-[42px] font-bold text-[var(--veda-cream-50)] md:text-[var(--veda-red-800)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] md:drop-shadow-none leading-[1.2] md:leading-[1.08] tracking-[-0.01em]">
              {currentCategory !== "All"
                ? `${topicLabel(currentCategory, language)}`
                : heroTitle}
            </h1>
            <div
              className="hidden md:flex mt-3 items-center gap-3 text-[#B8893A]"
              aria-hidden="true"
            >
              <span className="h-px w-12 bg-[var(--veda-gold-500)]" />
              <span>❦</span>
              <span className="h-px w-12 bg-[var(--veda-gold-500)]" />
            </div>
            <p className="mt-1.5 md:mt-3 text-[13.5px] sm:text-[16.5px] text-white/95 md:text-[var(--veda-ink-700)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] md:drop-shadow-none leading-snug md:leading-relaxed">
              {heroText}
            </p>
            <p className="mt-1.5 md:mt-2 font-devanagari text-[15px] md:text-[16px] font-semibold text-[#FCE8B8] md:text-[var(--veda-red-800)] drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] md:drop-shadow-none">
              ॥ स्वाध्यायान्मा प्रमदः ॥
            </p>

            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="hidden md:flex mt-5 items-center gap-2.5"
            >
              <div className="relative flex-1">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#8B7A68] pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  aria-label={L("Search articles", "लेख खोजें", "Lekh khojen")}
                  placeholder={L(
                    "Search articles...",
                    "लेख खोजें...",
                    "Lekh khojen...",
                  )}
                  className="w-full min-h-[46px] pl-11 pr-10 rounded-[10px] bg-[#FFFDF8] border border-[#E3D3B3] text-[15px] text-[var(--veda-ink-900)] placeholder:text-[#8B7A68] shadow-[0_2px_6px_rgba(120,60,10,0.06)] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)] font-devanagari [&::-webkit-search-cancel-button]:hidden"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    aria-label={L(
                      "Clear search",
                      "खोज साफ़ करें",
                      "Search saaf karen",
                    )}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-full text-[#8B7A68] hover:text-[var(--veda-ink-900)] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="min-h-[46px] px-6 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
              >
                {L("Search", "खोजें", "Khojen")}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Mobile-only Articles search bar placed below the hero banner */}
      <div className="md:hidden bg-[var(--veda-surface)] border-b border-[#E3D3B3] px-4 py-3">
        <form onSubmit={handleSearchSubmit} role="search" className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#8B7A68] pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchInput}
              onFocus={scrollFocusedInputIntoView}
              onChange={(e) => setSearchInput(e.target.value)}
              aria-label={L("Search articles", "लेख खोजें", "Lekh khojen")}
              placeholder={L(
                "Search articles...",
                "लेख खोजें...",
                "Lekh khojen...",
              )}
              className="w-full min-h-[44px] pl-10 pr-9 rounded-[10px] bg-[#FFFDF8] border border-[#E3D3B3] text-[15px] text-[var(--veda-ink-900)] placeholder:text-[#8B7A68] shadow-[0_2px_6px_rgba(120,60,10,0.06)] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)] font-devanagari [&::-webkit-search-cancel-button]:hidden"
            />
            {searchInput && (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label={L(
                  "Clear search",
                  "खोज साफ़ करें",
                  "Search saaf karen",
                )}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-full text-[#8B7A68] hover:text-[var(--veda-ink-900)] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="min-h-[44px] px-4 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
          >
            {L("Search", "खोजें", "Khojen")}
          </button>
        </form>
      </div>

      {currentCategory === "All" &&
      !currentSearch &&
      !currentTag &&
      currentPage === 1 &&
      searchParams.get("view") !== "all" ? (
        /* ==================== HUB VIEW (Reference Image 4 Top-Left) ==================== */
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-10 sm:pb-12 space-y-10 sm:space-y-12">
          {/* FEATURED ARTICLE — lifts over the hero edge like the reference */}
          {featured && (
            <div className="relative z-10 mt-5 md:-mt-10 rounded-[16px] border border-[var(--veda-gold-500)]/60 bg-[var(--veda-surface)] p-4 sm:p-5 shadow-[0_4px_16px_rgba(120,60,10,0.08)]">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <Link
                  to={articleHref(featured)}
                  className="md:col-span-5 block aspect-[16/10] rounded-[12px] overflow-hidden bg-[var(--veda-ink-900)]"
                >
                  <img
                    src={cardImage(featured)}
                    onError={onImgError(featured)}
                    alt=""
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </Link>
                <div className="md:col-span-7 flex flex-col">
                  <span className="text-[12.5px] font-bold uppercase tracking-wider text-[#8A5A00]">
                    {L("Featured Article", "विशेष आलेख", "Khaas Lekh")}
                  </span>
                  <Link to={articleHref(featured)}>
                    <h2 className="mt-1.5 font-serif text-[22px] sm:text-[26px] font-bold text-[var(--veda-red-800)] leading-snug! hover:underline underline-offset-4">
                      {pickField(featured, "title", language)}
                    </h2>
                  </Link>
                  {plainExcerpt(featured, language, 180) && (
                    <p className="mt-2 text-[14.5px] text-[var(--veda-ink-700)] leading-relaxed line-clamp-3">
                      {plainExcerpt(featured, language, 180)}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 text-[13px] text-[#6B5A4A]">
                      <span>{formatReadTime(featured.readTime, language)}</span>
                      <span>•</span>
                      <span className="font-semibold text-[#8A5A00]">
                        {topicLabel(featured.category, language)}
                      </span>
                    </div>
                    <Link
                      to={articleHref(featured)}
                      className="inline-flex items-center gap-2 min-h-[40px] px-5 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[13.5px] font-semibold transition-colors"
                    >
                      {L("Read Article", "लेख पढ़ें", "Lekh padhen")}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* EXPLORE TOPICS — 6 clean icon cards */}
          <section>
            <div className="flex items-center justify-center gap-3 mb-5">
              <span
                className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-[var(--veda-gold-500)]"
                aria-hidden="true"
              />
              <h2 className="font-serif text-[24px] sm:text-[26px] font-bold text-[var(--veda-red-800)] text-center">
                {L("Explore Topics", "विषय खोजें", "Vishay Khojen")}
              </h2>
              <span
                className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-[var(--veda-gold-500)]"
                aria-hidden="true"
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {topics
                .filter((t) => t.key !== "All")
                .slice(0, 6)
                .map((t) => {
                  const count = countFor(t.key);
                  return (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => updateParams({ category: t.key })}
                      className="group flex flex-col items-center text-center rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)] hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(120,60,10,0.12)] p-3 pb-4 shadow-[0_1px_4px_rgba(120,60,10,0.05)] transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer"
                    >
                      <span className="block w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] rounded-full overflow-hidden ring-2 ring-[#E8C877] ring-offset-2 ring-offset-[#FFF9EF] bg-[var(--veda-ink-900)]">
                        <img
                          src={t.image || DEFAULT_ARTICLE_IMAGE}
                          alt=""
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </span>
                      <span className="mt-3 font-serif text-[14.5px] sm:text-[15px] font-bold text-[var(--veda-red-800)] leading-snug line-clamp-2">
                        {t[language] || t.en}
                      </span>
                      {count > 0 && (
                        <span className="mt-0.5 text-[12px] text-[#8A5A00] font-medium">
                          {count}{" "}
                          {count === 1
                            ? L("article", "लेख", "lekh")
                            : L("articles", "लेख", "lekh")}
                        </span>
                      )}
                    </button>
                  );
                })}
            </div>
          </section>

          {/* LATEST ARTICLES & POPULAR ARTICLES (2 columns) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Latest Articles */}
            <section>
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#E3D3B3]">
                <h2 className="font-serif text-[21px] font-bold text-[var(--veda-red-800)]">
                  {L("Latest Articles", "नवीनतम आलेख", "Naye Lekh")}
                </h2>
                <button
                  type="button"
                  onClick={() => updateParams({ view: "all" })}
                  className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[var(--veda-red-800)] hover:underline cursor-pointer"
                >
                  {L("View All", "सभी देखें", "Sabhi dekhen")}{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="space-y-3">
                {blogs.slice(0, 4).map((b) => (
                  <Link
                    key={b.id || b.slug}
                    to={articleHref(b)}
                    className="group flex items-center gap-3.5 rounded-[12px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-2.5 hover:border-[var(--veda-gold-500)] hover:bg-[#FFFDF8] transition-[color,background-color,border-color,box-shadow,transform]"
                  >
                    <img
                      src={cardImage(b)}
                      onError={onImgError(b)}
                      alt=""
                      loading="lazy"
                      className="w-20 h-14 rounded-[8px] object-cover shrink-0 bg-[#F1E6CF]"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-[15.5px] font-bold text-[var(--veda-red-800)] leading-snug line-clamp-1 group-hover:underline">
                        {pickField(b, "title", language)}
                      </h3>
                      <p className="mt-0.5 text-[12.5px] text-[#6B5A4A]">
                        {topicLabel(b.category, language)} •{" "}
                        {formatReadTime(b.readTime, language)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Popular Articles */}
            <section>
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#E3D3B3]">
                <h2 className="font-serif text-[21px] font-bold text-[var(--veda-red-800)]">
                  {L("Popular Articles", "लोकप्रिय आलेख", "Lokpriya Lekh")}
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateParams({ view: "all", sort: "viewsCount" })
                  }
                  className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[var(--veda-red-800)] hover:underline cursor-pointer"
                >
                  {L("View All", "सभी देखें", "Sabhi dekhen")}{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="space-y-3">
                {[...blogs]
                  .sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0))
                  .slice(0, 4)
                  .map((b) => (
                    <Link
                      key={b.id || b.slug}
                      to={articleHref(b)}
                      className="group flex items-center gap-3.5 rounded-[12px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-2.5 hover:border-[var(--veda-gold-500)] hover:bg-[#FFFDF8] transition-[color,background-color,border-color,box-shadow,transform]"
                    >
                      <img
                        src={cardImage(b)}
                        onError={onImgError(b)}
                        alt=""
                        loading="lazy"
                        className="w-20 h-14 rounded-[8px] object-cover shrink-0 bg-[#F1E6CF]"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif text-[15.5px] font-bold text-[var(--veda-red-800)] leading-snug line-clamp-1 group-hover:underline">
                          {pickField(b, "title", language)}
                        </h3>
                        <p className="mt-0.5 text-[12.5px] text-[#6B5A4A]">
                          {topicLabel(b.category, language)} •{" "}
                          {formatReadTime(b.readTime, language)}
                        </p>
                      </div>
                    </Link>
                  ))}
              </div>
            </section>
          </div>

          {/* EXPLORE MORE — same band used across the library */}
          <section className="relative overflow-hidden rounded-[16px] border border-[var(--veda-gold-500)]/60 bg-[linear-gradient(100deg,#FFF1D6_0%,#FFF9EF_55%,#FBE7BE_100%)] p-5 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 shadow-[0_4px_16px_rgba(120,60,10,0.08)]">
            <span className="w-14 h-14 rounded-full bg-[#FFE9B0] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] inline-flex items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6" aria-hidden="true" />
            </span>
            <div className="flex-1 min-w-0">
              <h2 className="font-serif text-[21px] sm:text-[24px] font-bold text-[var(--veda-red-800)] leading-snug">
                {L(
                  "Explore More Sacred Knowledge",
                  "और शास्त्रीय ज्ञान खोजें",
                  "Aur Shastriya Gyan Khojen",
                )}
              </h2>
              <p className="mt-1 text-[14px] sm:text-[15px] text-[#5A4636]">
                {L(
                  "Go from articles to the source — Vedas, Upanishads, mantras and stotras.",
                  "लेख से मूल ग्रंथ तक — वेद, उपनिषद, मंत्र और स्तोत्र।",
                  "Lekh se mool granth tak — Ved, Upanishad, mantra aur stotra.",
                )}
              </p>
            </div>
            <Link
              to="/library/vedas"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold transition-colors shrink-0"
            >
              {L("Browse Library", "पुस्तकालय देखें", "Library dekhen")}{" "}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </div>
      ) : (
        /* ==================== CATEGORY / ALL VIEW (Reference Image 4 Top-Right) ==================== */
        <section
          id="articles"
          className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 scroll-mt-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT SIDEBAR: Categories + Elevate CTA */}
            <aside className="lg:col-span-3 space-y-5">
              <div className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-hidden shadow-[0_2px_8px_rgba(120,60,10,0.06)]">
                <div className="bg-[var(--veda-red-800)] px-4 py-3 text-white font-serif text-[17px] font-bold">
                  {L("Categories", "श्रेणियाँ", "Categories")}
                </div>
                <ul className="divide-y divide-[#F0DDB4]">
                  {topics.map((t) => {
                    const active =
                      t.key === "All"
                        ? currentCategory === "All"
                        : currentCategory.toLowerCase() === t.key.toLowerCase();
                    const count = countFor(t.key);
                    return (
                      <li key={t.key}>
                        <button
                          type="button"
                          onClick={() =>
                            updateParams({
                              category: t.key,
                              view: t.key === "All" ? "all" : "",
                            })
                          }
                          className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 text-left text-[14px] transition-colors cursor-pointer ${
                            active
                              ? "bg-[#FFF1D6] text-[var(--veda-red-800)] font-bold"
                              : "text-[var(--veda-ink-700)] hover:bg-[var(--veda-cream-150)] hover:text-[var(--veda-red-800)] font-medium"
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <img
                              src={t.image || DEFAULT_ARTICLE_IMAGE}
                              alt=""
                              loading="lazy"
                              className="w-7 h-7 rounded-full object-cover ring-1 ring-[#E8C877] shrink-0"
                            />
                            <span className="truncate">
                              {t[language] || t.en}
                            </span>
                          </span>
                          {count != null && (
                            <span className="text-[12px] text-[#8A5A00] font-semibold">
                              {count}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-cream-150)] p-5 text-center shadow-[0_1px_4px_rgba(120,60,10,0.05)]">
                <span className="w-10 h-10 mx-auto rounded-full bg-[#FFE9B0] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] inline-flex items-center justify-center">
                  <Flower2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-serif text-[18px] font-bold text-[var(--veda-red-800)] leading-snug">
                  {L(
                    "Elevate Your Spiritual Journey",
                    "अपनी आध्यात्मिक यात्रा को आगे बढ़ाएँ",
                    "Apni Adhyatmik Yatra Aage Badhayen",
                  )}
                </h3>
                <p className="mt-1.5 text-[13px] text-[#5A4636] leading-relaxed">
                  {L(
                    "Explore mantras, stotras and timeless Vedic texts.",
                    "मंत्र, स्तोत्र और शाश्वत वैदिक ग्रंथों का अध्ययन करें।",
                    "Mantra, stotra aur Vedic granthon ka adhyayan karen.",
                  )}
                </p>
                <Link
                  to="/library/mantra-stotra"
                  className="mt-4 inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-[8px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[13px] font-semibold transition-colors"
                >
                  {L("Explore Now", "अभी देखें", "Abhi Dekhen")}{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>

            {/* RIGHT MAIN AREA: Toolbar + Cards Grid + Pagination */}
            <div className="lg:col-span-9 min-w-0">
              <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[#E3D3B3]">
                <label className="inline-flex items-center gap-2 min-h-[38px] px-3 rounded-[8px] bg-[var(--veda-surface)] border border-[#E3D3B3] text-[13.5px]">
                  <span className="text-[#6B5A4A]">
                    {L("Sort by:", "क्रम:", "Sort by:")}
                  </span>
                  <select
                    value={currentSort}
                    onChange={(e) =>
                      updateParams(
                        {
                          sort:
                            e.target.value === "createdAt"
                              ? ""
                              : e.target.value,
                        },
                        { scroll: false },
                      )
                    }
                    className="bg-transparent font-semibold text-[var(--veda-red-800)] focus:outline-none cursor-pointer"
                  >
                    {sortOptions.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>

                {currentCategory !== "All" && (
                  <FilterChip
                    onClear={() =>
                      updateParams({ category: "All" }, { scroll: false })
                    }
                  >
                    {topicLabel(currentCategory, language)}
                  </FilterChip>
                )}
                {currentTag && (
                  <FilterChip
                    onClear={() => updateParams({ tag: "" }, { scroll: false })}
                  >
                    #{currentTag}
                  </FilterChip>
                )}
                {currentSearch && (
                  <FilterChip onClear={handleClearSearch}>
                    “{currentSearch}”
                  </FilterChip>
                )}

                <div className="ml-auto inline-flex items-center p-1 rounded-[8px] bg-[var(--veda-cream-150)] border border-[#E3D3B3]">
                  {[
                    {
                      id: "grid",
                      Icon: LayoutGrid,
                      label: L("Grid view", "ग्रिड दृश्य", "Grid view"),
                    },
                    {
                      id: "list",
                      Icon: List,
                      label: L("List view", "सूची दृश्य", "List view"),
                    },
                  ].map(({ id, Icon, label }) => (
                    <button
                      key={id}
                      type="button"
                      aria-label={label}
                      aria-pressed={viewMode === id}
                      onClick={() => setViewMode(id)}
                      className={`w-8 h-8 inline-flex items-center justify-center rounded-[6px] transition-colors cursor-pointer ${
                        viewMode === id
                          ? "bg-[var(--veda-red-800)] text-white"
                          : "text-[var(--veda-red-800)] hover:bg-[#F7E5B7]"
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                {loading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3, 4, 5, 6].map((k) => (
                      <div
                        key={k}
                        className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-hidden animate-pulse"
                      >
                        <div className="aspect-[16/10] bg-[#F1E6CF]" />
                        <div className="p-4 space-y-2.5">
                          <div className="h-4 w-3/4 rounded bg-[#F1E6CF]" />
                          <div className="h-3 w-1/2 rounded bg-[#FFF1D6]" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : blogs.length === 0 ? (
                  <div className="rounded-[16px] border border-dashed border-[var(--veda-gold-500)] bg-[var(--veda-surface)] px-6 py-12 text-center">
                    <span
                      className="font-serif text-[34px] text-[var(--veda-gold-500)]"
                      aria-hidden="true"
                    >
                      ॐ
                    </span>
                    <h3 className="mt-2 font-serif text-[22px] font-bold text-[var(--veda-red-800)]">
                      {L(
                        "No articles match your search",
                        "आपकी खोज से कोई लेख नहीं मिला",
                        "Aapki search se koi lekh nahi mila",
                      )}
                    </h3>
                    <div className="mt-5">
                      <PrimaryButton onClick={clearAll}>
                        {L(
                          "Show all articles",
                          "सभी लेख देखें",
                          "Sabhi lekh dekhen",
                        )}
                      </PrimaryButton>
                    </div>
                  </div>
                ) : viewMode === "grid" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {blogs.map(renderCard)}
                  </div>
                ) : (
                  <div className="space-y-3">{blogs.map(renderCard)}</div>
                )}
              </div>

              {pagination.totalPages > 1 && !loading && (
                <nav
                  aria-label={L("Pagination", "पृष्ठ", "Page")}
                  className="mt-8 flex items-center justify-center gap-1.5 flex-wrap"
                >
                  <button
                    type="button"
                    disabled={pagination.page <= 1}
                    onClick={() => updateParams({ page: pagination.page - 1 })}
                    className="w-9 h-9 rounded-full bg-[var(--veda-surface)] border border-[#E3D3B3] inline-flex items-center justify-center text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)] disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  {pageList.map((p) =>
                    typeof p === "string" ? (
                      <span key={p} className="px-1 text-[#8B7A68]">
                        …
                      </span>
                    ) : (
                      <button
                        key={p}
                        type="button"
                        aria-current={
                          pagination.page === p ? "page" : undefined
                        }
                        onClick={() => updateParams({ page: p })}
                        className={`w-9 h-9 rounded-full text-[13.5px] font-semibold border cursor-pointer ${
                          pagination.page === p
                            ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white"
                            : "bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]"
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
                    className="w-9 h-9 rounded-full bg-[var(--veda-surface)] border border-[#E3D3B3] inline-flex items-center justify-center text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)] disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </nav>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
