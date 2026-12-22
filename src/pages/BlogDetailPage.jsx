import React, { useState, useEffect, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Calendar,
  Clock,
  Eye,
  User,
  Share2,
  Bookmark,
  BookmarkCheck,
  Printer,
  Check,
  Copy,
  MessageCircle,
  Tag,
  ArrowRight,
  ArrowLeft,
  ListTree,
  ChevronDown,
  Search,
  Quote,
} from "lucide-react";
import SEO from "../components/common/SEO.jsx";
import Breadcrumb from "../components/library/Breadcrumb.jsx";
import { OrnateHeading, PrimaryButton, SecondaryButton } from "../components/library/vedaSubjectShared.jsx";
import BlogService from "../services/blogService.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import {
  makeL,
  normalizeBlog,
  pickField,
  plainExcerpt,
  availableLanguages,
  prepareArticleContent,
  formatArticleDate,
  formatReadTime,
  topicLabel,
  topicImage,
  articleHref,
  getSavedArticles,
  toggleSavedArticle,
} from "../components/blog/articleShared.js";

const LANG_LABEL = { en: "English", hi: "हिन्दी", hinglish: "Hinglish" };
const FONT_STEPS = ["text-[16px] sm:text-[17px]", "text-[17.5px] sm:text-[18.5px]", "text-[19px] sm:text-[20.5px]"];

export default function BlogDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { language = "en" } = useLanguage();
  const L = makeL(language);

  const [blog, setBlog] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [readLang, setReadLang] = useState(language);
  const [fontStep, setFontStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [activeToc, setActiveToc] = useState("");
  const [tocOpen, setTocOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [toast, setToast] = useState("");
  const [citeStyle, setCiteStyle] = useState("apa");
  const [searchText, setSearchText] = useState("");

  useEffect(() => setReadLang(language), [language]);

  // Load the article and related reading (existing API calls)
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    setRelated([]);
    window.scrollTo({ top: 0, behavior: "instant" });

    (async () => {
      try {
        const result = await BlogService.getBlogPostBySlug(slug);
        if (cancelled) return;
        if (!result?.blog) {
          setBlog(null);
          setNotFound(true);
          const latest = await BlogService.getBlogPosts({ limit: 3 });
          if (!cancelled) setRelated((latest?.blogs || []).map(normalizeBlog));
          return;
        }
        const b = normalizeBlog(result.blog);
        setBlog(b);
        setSaved(getSavedArticles().includes(b.slug || slug));

        const same = await BlogService.getBlogPosts({ category: b.category, limit: 4 });
        let list = (same?.blogs || []).map(normalizeBlog).filter((x) => x.slug !== b.slug && x.id !== b.id);
        if (list.length < 3) {
          const latest = await BlogService.getBlogPosts({ limit: 6 });
          (latest?.blogs || []).map(normalizeBlog).forEach((x) => {
            if (x.slug !== b.slug && x.id !== b.id && !list.some((y) => y.slug === x.slug)) list.push(x);
          });
        }
        if (!cancelled) setRelated(list.slice(0, 3));
      } catch (err) {
        console.error("Error loading article:", err);
        if (!cancelled) setNotFound(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Reading progress
  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("article-body");
      if (!el) return setProgress(0);
      const start = el.offsetTop - 120;
      const end = el.offsetTop + el.offsetHeight - window.innerHeight * 0.6;
      const p = ((window.scrollY - start) / Math.max(1, end - start)) * 100;
      setProgress(Math.max(0, Math.min(100, p)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [blog]);

  const langs = useMemo(() => availableLanguages(blog), [blog]);
  const effectiveLang = langs.includes(readLang) ? readLang : langs[0] || "en";
  const content = useMemo(() => {
    if (!blog) return { html: "", toc: [], words: 0 };
    const raw = effectiveLang === "hi" ? blog.contentHi : effectiveLang === "hinglish" ? blog.contentHinglish : blog.content;
    return prepareArticleContent(raw || blog.content || blog.contentHi || blog.contentHinglish || "");
  }, [blog, effectiveLang]);

  // Active heading tracking for the table of contents
  useEffect(() => {
    if (!content.toc.length) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveToc(e.target.id)),
      { rootMargin: "-120px 0px -65% 0px", threshold: 0 },
    );
    const t = setTimeout(() => content.toc.forEach((i) => document.getElementById(i.id) && obs.observe(document.getElementById(i.id))), 50);
    return () => {
      clearTimeout(t);
      obs.disconnect();
    };
  }, [content]);

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  const pageUrl = typeof window !== "undefined" ? window.location.href : `https://library.vedastructure.com/library/articles/${slug}`;
  const title = blog ? pickField(blog, "title", effectiveLang) || pickField(blog, "title", language) : "";
  const subtitle = blog ? pickField(blog, "subtitle", effectiveLang) : "";

  const copyText = async (text, msg) => {
    try {
      await navigator.clipboard.writeText(text);
      flash(msg);
    } catch {
      flash(L("Could not copy", "कॉपी नहीं हो सका", "Copy nahi ho saka"));
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url: pageUrl });
        return;
      } catch {
        /* cancelled */
      }
    }
    copyText(pageUrl, L("Link copied", "लिंक कॉपी हो गया", "Link copy ho gaya"));
  };

  const handleSave = () => {
    const now = toggleSavedArticle(blog.slug || slug);
    setSaved(now);
    flash(now ? L("Saved on this device", "इस डिवाइस पर सहेजा गया", "Is device par save ho gaya") : L("Removed from saved", "सहेजे गए से हटाया", "Saved se hata diya"));
  };

  const scrollToHeading = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 130;
    window.scrollTo({ top: y, behavior: "smooth" });
    setTocOpen(false);
  };

  const citation = useMemo(() => {
    if (!blog) return "";
    const year = new Date(blog.publishedAt || blog.createdAt || Date.now()).getFullYear();
    const author = blog.author || "Veda Library Editorial Team";
    const t = blog.title || blog.titleHi;
    if (citeStyle === "chicago") return `${author}. "${t}." Veda Library, ${year}. ${pageUrl}.`;
    if (citeStyle === "shastric")
      return `वेद पुस्तकालय आलेख: "${blog.titleHi || t}", लेखक: ${author}, विषय: ${topicLabel(blog.category, "hi")}, वर्ष ${year}। ${pageUrl}`;
    return `${author}. (${year}). ${t}. Veda Library. ${pageUrl}`;
  }, [blog, citeStyle, pageUrl]);

  /* ---------------- Loading ---------------- */
  if (loading) {
    return (
      <div className="bg-[var(--veda-cream-100)] min-h-screen">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 animate-pulse grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="h-4 w-40 rounded bg-[#F1E6CF]" />
            <div className="h-10 w-5/6 rounded bg-[#F1E6CF]" />
            <div className="h-10 w-2/3 rounded bg-[#F1E6CF]" />
            <div className="h-5 w-3/4 rounded bg-[#FFF1D6]" />
          </div>
          <div className="aspect-[16/10] rounded-[18px] bg-[#F1E6CF]" />
        </div>
        <div className="max-w-[720px] mx-auto px-4 space-y-3 pb-16">
          {[1, 2, 3, 4, 5].map((k) => (
            <div key={k} className="h-4 rounded bg-[#F1E6CF]" />
          ))}
        </div>
      </div>
    );
  }

  /* ---------------- Not found ---------------- */
  if (notFound || !blog) {
    return (
      <div className="bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)]">
        <SEO title="Article not found | Veda Library" description="This article could not be found." canonical="/library/articles" />
        <div className="max-w-[720px] mx-auto px-4 sm:px-6 py-14 text-center">
          <span className="font-serif text-[40px] text-[var(--veda-gold-500)]" aria-hidden="true">ॐ</span>
          <h1 className="mt-2 font-serif text-[28px] sm:text-[34px] font-bold text-[var(--veda-red-800)]">
            {L("We couldn't find this article", "यह लेख नहीं मिला", "Yeh lekh nahi mila")}
          </h1>
          <p className="mt-2 text-[15px] text-[#6B5A4A]">
            {L("It may have moved or been unpublished. Search for it, or browse all articles.", "यह स्थानांतरित या अप्रकाशित हो सकता है। खोजें या सभी लेख देखें।", "Yeh move ya unpublish ho sakta hai. Khojen ya sabhi lekh dekhen.")}
          </p>
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              navigate(`/library/articles${searchText.trim() ? `?search=${encodeURIComponent(searchText.trim())}` : ""}`);
            }}
            className="mt-6 relative flex items-center max-w-[520px] mx-auto"
          >
            <Search className="absolute left-4 w-5 h-5 text-[#B8893A] pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              aria-label={L("Search articles", "लेख खोजें", "Lekh khojen")}
              placeholder={L("Search articles…", "लेख खोजें…", "Lekh khojen…")}
              className="w-full min-h-[50px] pl-12 pr-[110px] rounded-full bg-white border border-[#E3D3B3] text-[15px] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)]"
            />
            <button type="submit" className="absolute right-1.5 min-h-[40px] px-5 rounded-full bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold cursor-pointer">
              {L("Search", "खोजें", "Khojen")}
            </button>
          </form>
          <div className="mt-5">
            <SecondaryButton to="/library/articles">{L("All articles", "सभी लेख", "Sabhi lekh")}</SecondaryButton>
          </div>
        </div>
        {related.length > 0 && <RelatedGrid items={related} language={language} L={L} title={L("Latest articles", "नवीनतम लेख", "Naye lekh")} />}
      </div>
    );
  }

  /* ---------------- Article ---------------- */
  const heroImage = blog.featuredImage || topicImage(blog.category);
  const date = formatArticleDate(blog.publishedAt || blog.createdAt, language);
  const updated = blog.updatedAt && blog.updatedAt !== blog.createdAt ? formatArticleDate(blog.updatedAt, language) : "";
  const readTime = blog.readTime ? formatReadTime(blog.readTime, language) : formatReadTime(`${Math.max(1, Math.round(content.words / 200))}`, language);
  const description = (blog.metaDescription || plainExcerpt(blog, "en", 160) || "").slice(0, 160);
  const canonical = `/library/articles/${blog.slug || slug}`;
  const langMissing = readLang !== effectiveLang;
  const isDevanagari = effectiveLang === "hi";

  const schema = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Library", item: "https://library.vedastructure.com/library" },
        { "@type": "ListItem", position: 2, name: "Articles", item: "https://library.vedastructure.com/library/articles" },
        { "@type": "ListItem", position: 3, name: blog.title || title, item: `https://library.vedastructure.com${canonical}` },
      ],
    },
    {
      "@type": "Article",
      headline: blog.title || title,
      description,
      image: typeof heroImage === "string" && heroImage.startsWith("http") ? heroImage : undefined,
      url: `https://library.vedastructure.com${canonical}`,
      datePublished: blog.publishedAt || blog.createdAt,
      dateModified: blog.updatedAt || blog.createdAt,
      author: { "@type": "Person", name: blog.author || "Veda Library Editorial Team" },
      publisher: {
        "@type": "Organization",
        name: "Veda Library",
        url: "https://library.vedastructure.com/",
        logo: { "@type": "ImageObject", url: "https://library.vedastructure.com/veda-structure-icon.jpeg" },
      },
    },
  ];

  const ActionButton = ({ onClick, label, children, active = false, className = "" }) => (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`${className.includes("hidden") ? "" : "inline-flex"} items-center justify-center gap-1.5 min-h-[40px] px-3.5 rounded-full border text-[13.5px] font-semibold transition-colors cursor-pointer ${
        active ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white" : "bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]"
      } ${className}`}
    >
      {children}
    </button>
  );

  const ReaderControls = () => (
    <div className="space-y-3">
      {langs.length > 1 && (
        <div>
          <p className="text-[12px] font-bold uppercase tracking-wider text-[#8A5A00]">{L("Read in", "भाषा", "Bhasha")}</p>
          <div className="mt-1.5 inline-flex p-1 rounded-full bg-[var(--veda-cream-150)] border border-[#E3D3B3]">
            {langs.map((lg) => (
              <button
                key={lg}
                type="button"
                aria-pressed={effectiveLang === lg}
                onClick={() => setReadLang(lg)}
                className={`min-h-[32px] px-3 rounded-full text-[13px] font-semibold cursor-pointer ${
                  effectiveLang === lg ? "bg-[var(--veda-red-800)] text-white" : "text-[var(--veda-red-800)] hover:bg-[#F7E5B7]"
                }`}
              >
                {LANG_LABEL[lg]}
              </button>
            ))}
          </div>
        </div>
      )}
      <div>
        <p className="text-[12px] font-bold uppercase tracking-wider text-[#8A5A00]">{L("Text size", "अक्षर आकार", "Text size")}</p>
        <div className="mt-1.5 inline-flex p-1 rounded-full bg-[var(--veda-cream-150)] border border-[#E3D3B3]">
          {["A", "A+", "A++"].map((lbl, i) => (
            <button
              key={lbl}
              type="button"
              aria-pressed={fontStep === i}
              aria-label={`${L("Text size", "अक्षर आकार", "Text size")} ${lbl}`}
              onClick={() => setFontStep(i)}
              className={`min-h-[32px] min-w-[40px] px-2 rounded-full text-[13px] font-bold cursor-pointer ${
                fontStep === i ? "bg-[var(--veda-red-800)] text-white" : "text-[var(--veda-red-800)] hover:bg-[#F7E5B7]"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const TocList = () => (
    <ol className="space-y-0.5">
      {content.toc.map((item) => (
        <li key={item.id} className={item.level === 3 ? "pl-3" : ""}>
          <button
            type="button"
            onClick={() => scrollToHeading(item.id)}
            className={`w-full text-left py-1.5 pl-3 border-l-2 text-[14px] leading-snug transition-colors cursor-pointer ${
              activeToc === item.id
                ? "border-[var(--veda-red-800)] text-[var(--veda-red-800)] font-semibold"
                : "border-[#E3D3B3] text-[#6B5A4A] hover:text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]"
            }`}
          >
            {item.text}
          </button>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)] print:bg-white">
      <SEO
        title={`${blog.metaTitle || blog.title || title} | Veda Library`}
        description={description}
        canonical={canonical}
        schema={schema}
        keywords={[blog.title, blog.category, ...(blog.tags || []), "Veda Library"].filter(Boolean)}
      />

      {/* Reading progress */}
      <div className="fixed top-0 inset-x-0 h-[3px] z-[60] pointer-events-none print:hidden" aria-hidden="true">
        <div className="h-full bg-[var(--veda-red-800)] transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>

      {toast && (
        <div className="fixed top-[calc(var(--site-header-height,4rem)+0.75rem)] left-1/2 -translate-x-1/2 z-50 print:hidden" role="status">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--veda-surface)] border border-[var(--veda-gold-500)] shadow-xl text-[13.5px] font-semibold">
            <Check className="w-4 h-4 text-[var(--veda-red-800)]" aria-hidden="true" />
            {toast}
          </div>
        </div>
      )}

      {/* HERO (matching Reference Image 4 middle-left) */}
      <header className="relative overflow-hidden bg-[#FBEFD5] border-b border-[#E3D3B3]">
        <div className="absolute inset-y-0 right-0 w-full md:w-[58%]" aria-hidden="true">
          <img
            src={heroImage}
            alt=""
            className="w-full h-full object-cover object-right"
            onError={(e) => {
              const fb = topicImage(blog.category);
              if (e.currentTarget.src !== fb) e.currentTarget.src = fb;
            }}
          />
          <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,#FBEFD5_0%,rgba(251,239,213,0.85)_18%,rgba(251,239,213,0)_42%)]" />
          <div className="md:hidden absolute inset-0 bg-gradient-to-b from-black/52 via-black/42 to-black/58" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-3 pb-4 md:pt-5 md:pb-12 min-h-[175px] md:min-h-0 flex flex-col justify-center">
          <div className="print:hidden">
            <Breadcrumb
              onDarkMobile
              items={[
                { label: L("Library", "पुस्तकालय", "Library"), path: "/library" },
                { label: L("Articles", "आलेख", "Lekh"), path: "/library/articles" },
                { label: topicLabel(blog.category, language), path: `/library/articles?category=${encodeURIComponent(blog.category || "")}` },
              ]}
            />
          </div>
          <div className="mt-3 md:mt-5 max-w-[660px]">
            <Link
              to={`/library/articles?category=${encodeURIComponent(blog.category || "")}`}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE9B0] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[12.5px] font-bold hover:bg-[#F7E5B7]"
            >
              {topicLabel(blog.category, language)}
            </Link>
            <h1 className={`mt-2.5 md:mt-3 font-serif text-[24px] sm:text-[34px] lg:text-[38px] font-bold text-[var(--veda-cream-50)] md:text-[var(--veda-red-800)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] md:drop-shadow-none leading-[1.2] md:leading-[1.12] ${isDevanagari ? "font-shloka" : ""}`}>
              {title}
            </h1>
            {subtitle && <p className="hidden md:block mt-2.5 text-[17px] text-[var(--veda-ink-700)] leading-relaxed">{subtitle}</p>}

            <div className="mt-2 md:mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[12.5px] md:text-[13.5px] text-white/90 md:text-[#5A4636] drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] md:drop-shadow-none font-medium">
              <span className="inline-flex items-center gap-1.5 text-[var(--veda-cream-50)] md:text-[var(--veda-ink-900)] font-semibold">
                <User className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#FCE8B8] md:text-[#B8893A]" aria-hidden="true" />
                {blog.author || "Veda Library"}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#FCE8B8] md:text-[#B8893A]" aria-hidden="true" />
                {readTime}
              </span>
              {date && (
                <span className="hidden md:inline-flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-[#B8893A]" aria-hidden="true" />
                  {date}
                </span>
              )}
            </div>

            <div className="hidden md:flex mt-5 flex-wrap items-center gap-2 print:hidden">
              <PrimaryButton onClick={() => document.getElementById("article-body")?.scrollIntoView({ behavior: "smooth" })}>
                {L("Start reading", "पढ़ना शुरू करें", "Padhna shuru karen")}
              </PrimaryButton>
              <ActionButton onClick={handleShare} label={L("Share", "साझा करें", "Share karen")}>
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">{L("Share", "साझा करें", "Share")}</span>
              </ActionButton>
              <ActionButton onClick={handleSave} active={saved} label={saved ? L("Saved", "सहेजा गया", "Saved") : L("Save", "सहेजें", "Save")}>
                {saved ? <BookmarkCheck className="w-4 h-4" aria-hidden="true" /> : <Bookmark className="w-4 h-4" aria-hidden="true" />}
              </ActionButton>
              <ActionButton onClick={() => window.print()} label={L("Print", "प्रिंट करें", "Print")} className="hidden sm:inline-flex">
                <Printer className="w-4 h-4" aria-hidden="true" />
              </ActionButton>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile-only compact action bar placed cleanly below hero banner */}
      <div className="md:hidden bg-[var(--veda-surface)] border-b border-[#E3D3B3] px-4 py-3 print:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <PrimaryButton onClick={() => document.getElementById("article-body")?.scrollIntoView({ behavior: "smooth" })}>
            {L("Start reading", "पढ़ना शुरू करें", "Padhna shuru karen")}
          </PrimaryButton>
          <ActionButton onClick={handleShare} label={L("Share", "साझा करें", "Share karen")}>
            <Share2 className="w-4 h-4" aria-hidden="true" />
            <span>{L("Share", "साझा करें", "Share")}</span>
          </ActionButton>
          <ActionButton onClick={handleSave} active={saved} label={saved ? L("Saved", "सहेजा गया", "Saved") : L("Save", "सहेजें", "Save")}>
            {saved ? <BookmarkCheck className="w-4 h-4" aria-hidden="true" /> : <Bookmark className="w-4 h-4" aria-hidden="true" />}
          </ActionButton>
        </div>
      </div>

      {/* BODY: Left article + Right Table of Contents & Share (matching Reference Image 4) */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-8 min-w-0">
            {/* Mobile: contents + controls */}
            <div className="lg:hidden mb-6 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] print:hidden">
              <button
                type="button"
                aria-expanded={tocOpen}
                onClick={() => setTocOpen((v) => !v)}
                className="w-full flex items-center justify-between gap-3 min-h-[48px] px-4 text-[14.5px] font-semibold text-[var(--veda-red-800)] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <ListTree className="w-4 h-4" aria-hidden="true" />
                  {content.toc.length > 1
                    ? `${L("Contents", "विषय सूची", "Vishay suchi")} · ${content.toc.length}`
                    : L("Reading options", "पठन विकल्प", "Reading options")}
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform ${tocOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {tocOpen && (
                <div className="px-4 pb-4 space-y-4 border-t border-[#E3D3B3] pt-3">
                  {content.toc.length > 1 && <TocList />}
                  <ReaderControls />
                </div>
              )}
            </div>

            <article id="article-body" className="max-w-[720px] scroll-mt-24">
              {langMissing && (
                <p className="mb-5 rounded-[12px] border border-[#E3D3B3] bg-[var(--veda-cream-150)] px-4 py-3 text-[14px] text-[#6B5A4A]">
                  {L(
                    `This article isn't available in ${LANG_LABEL[readLang] || readLang} yet — showing ${LANG_LABEL[effectiveLang]}.`,
                    `यह लेख अभी ${LANG_LABEL[readLang] || readLang} में उपलब्ध नहीं है — ${LANG_LABEL[effectiveLang]} में दिखाया जा रहा है।`,
                    `Yeh lekh abhi ${LANG_LABEL[readLang] || readLang} mein nahi hai — ${LANG_LABEL[effectiveLang]} mein dikha rahe hain.`,
                  )}
                </p>
              )}
              {content.html ? (
                <div
                  className={`article-prose ${FONT_STEPS[fontStep]} ${isDevanagari ? "font-devanagari" : ""}`}
                  dangerouslySetInnerHTML={{ __html: content.html }}
                />
              ) : (
                <p className="text-[16px] text-[#6B5A4A]">{plainExcerpt(blog, effectiveLang, 600)}</p>
              )}

              {/* Tags */}
              {blog.tags?.length > 0 && (
                <div className="mt-10 flex flex-wrap items-center gap-2 print:hidden">
                  <span className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#6B5A4A] mr-1">
                    <Tag className="w-4 h-4 text-[#B8893A]" aria-hidden="true" />
                    {L("Topics", "विषय", "Vishay")}
                  </span>
                  {blog.tags.map((t) => (
                    <Link
                      key={t}
                      to={`/library/articles?tag=${encodeURIComponent(t)}`}
                      className="min-h-[34px] inline-flex items-center px-3.5 rounded-full border border-[#E3D3B3] bg-[var(--veda-cream-150)] text-[13px] font-semibold text-[#6B5A4A] hover:text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]"
                    >
                      #{t}
                    </Link>
                  ))}
                </div>
              )}

              {/* Author */}
              <div className="mt-8 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 flex items-start gap-4">
                {blog.authorAvatar ? (
                  <img src={blog.authorAvatar} alt="" className="w-14 h-14 rounded-full object-cover ring-2 ring-[var(--veda-gold-500)] shrink-0" />
                ) : (
                  <span className="w-14 h-14 rounded-full bg-[#FFE9B0] border border-[var(--veda-gold-500)] inline-flex items-center justify-center shrink-0">
                    <User className="w-6 h-6 text-[var(--veda-red-800)]" aria-hidden="true" />
                  </span>
                )}
                <div className="min-w-0">
                  <p className="text-[12px] font-bold uppercase tracking-wider text-[#8A5A00]">{L("Written by", "लेखक", "Lekhak")}</p>
                  <p className="font-serif text-[19px] font-bold text-[var(--veda-red-800)]">{blog.author || "Veda Structure Team"}</p>
                  <p className="mt-1 text-[14px] text-[#6B5A4A]">
                    {date && `${L("Published", "प्रकाशित", "Published")} ${date}`}
                    {updated && ` · ${L("Updated", "अद्यतन", "Updated")} ${updated}`}
                  </p>
                  <Link to="/library/scholars" className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--veda-red-800)] hover:underline underline-offset-4 print:hidden">
                    {L("Meet our scholars", "हमारे विद्वान", "Hamare vidvan")} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Cite */}
              <details className="group mt-4 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] print:hidden">
                <summary className="list-none flex items-center justify-between gap-3 min-h-[52px] px-5 cursor-pointer text-[15px] font-semibold text-[var(--veda-red-800)]">
                  <span className="inline-flex items-center gap-2">
                    <Quote className="w-4 h-4 text-[#B8893A]" aria-hidden="true" />
                    {L("Cite this article", "इस लेख का संदर्भ दें", "Is lekh ka reference den")}
                  </span>
                  <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="px-5 pb-5">
                  <div className="inline-flex p-1 rounded-full bg-[var(--veda-cream-150)] border border-[#E3D3B3]">
                    {[
                      { id: "apa", l: "APA" },
                      { id: "chicago", l: "Chicago" },
                      { id: "shastric", l: "शास्त्रीय" },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-pressed={citeStyle === s.id}
                        onClick={() => setCiteStyle(s.id)}
                        className={`min-h-[32px] px-3 rounded-full text-[13px] font-semibold cursor-pointer ${citeStyle === s.id ? "bg-[var(--veda-red-800)] text-white" : "text-[var(--veda-red-800)] hover:bg-[#F7E5B7]"}`}
                      >
                        {s.l}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 rounded-[10px] bg-[#FFF1D6] border border-[#F0DDB4] px-3.5 py-3 text-[14px] leading-relaxed break-words select-all">{citation}</p>
                  <button
                    type="button"
                    onClick={() => copyText(citation, L("Citation copied", "संदर्भ कॉपी हुआ", "Citation copy ho gaya"))}
                    className="mt-3 inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[13.5px] font-semibold cursor-pointer"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" /> {L("Copy citation", "संदर्भ कॉपी करें", "Citation copy karen")}
                  </button>
                </div>
              </details>

              <div className="mt-8 print:hidden">
                <Link to="/library/articles" className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[var(--veda-red-800)] hover:underline underline-offset-4">
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" /> {L("Back to all articles", "सभी लेखों पर वापस", "Sabhi lekhon par wapas")}
                </Link>
              </div>
            </article>
          </div>

          {/* RIGHT SIDEBAR: Table of Contents + Share (matching Reference Image 4) */}
          <aside className="hidden lg:block lg:col-span-4 print:hidden">
            <div className="sticky top-[88px] space-y-5">
              {content.toc.length > 1 && (
                <nav aria-label={L("Table of Contents", "विषय-सूची", "Vishay Suchi")} className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-hidden shadow-[0_2px_8px_rgba(120,60,10,0.06)]">
                  <div className="bg-[var(--veda-red-800)] px-4 py-3 text-white font-serif text-[17px] font-bold">
                    {L("Table of Contents", "विषय-सूची", "Vishay Suchi")}
                  </div>
                  <div className="p-3">
                    <TocList />
                  </div>
                </nav>
              )}

              <div className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 shadow-[0_2px_8px_rgba(120,60,10,0.06)]">
                <p className="text-[13.5px] font-bold text-[var(--veda-red-800)] mb-3">{L("Share this article", "यह लेख साझा करें", "Yeh lekh share karen")}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(`${title} ${pageUrl}`)}`, "_blank", "noopener")}
                    aria-label="Share on WhatsApp"
                    className="w-9 h-9 rounded-full border border-[#E3D3B3] bg-[var(--veda-cream-150)] hover:border-[var(--veda-gold-500)] text-[var(--veda-red-800)] inline-flex items-center justify-center cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Share"
                    className="w-9 h-9 rounded-full border border-[#E3D3B3] bg-[var(--veda-cream-150)] hover:border-[var(--veda-gold-500)] text-[var(--veda-red-800)] inline-flex items-center justify-center cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText(pageUrl, L("Link copied", "लिंक कॉपी हुआ", "Link copy ho gaya"))}
                    aria-label="Copy link"
                    className="w-9 h-9 rounded-full border border-[#E3D3B3] bg-[var(--veda-cream-150)] hover:border-[var(--veda-gold-500)] text-[var(--veda-red-800)] inline-flex items-center justify-center cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <ReaderControls />
            </div>
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <div className="print:hidden">
          <RelatedGrid
            items={related}
            language={language}
            L={L}
            title={L("Keep reading", "आगे पढ़ें", "Aage padhen")}
            subtitle={L(`More on ${topicLabel(blog.category, "en")} and related practice.`, `${topicLabel(blog.category, "hi")} एवं संबंधित विषयों पर और लेख।`, `${topicLabel(blog.category, "hinglish")} aur related vishayon par aur lekh.`)}
          />
        </div>
      )}
    </div>
  );
}

function RelatedGrid({ items, language, L, title, subtitle }) {
  return (
    <section className="border-t border-[#E3D3B3] bg-[var(--veda-cream-150)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <OrnateHeading title={title} subtitle={subtitle} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((b) => (
            <Link
              key={b.id || b.slug}
              to={articleHref(b)}
              className="group flex flex-col rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-hidden hover:border-[var(--veda-gold-500)] hover:shadow-[0_10px_24px_rgba(120,60,10,0.12)] transition-[color,background-color,border-color,box-shadow,transform]"
            >
              <span className="block aspect-[16/10] overflow-hidden bg-[var(--veda-ink-900)]">
                <img
                  src={b.featuredImage || topicImage(b.category)}
                  onError={(e) => {
                    const fb = topicImage(b.category);
                    if (e.currentTarget.src !== fb) e.currentTarget.src = fb;
                  }}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </span>
              <span className="flex flex-col flex-1 p-4 sm:p-5">
                <span className="text-[12px] font-bold uppercase tracking-wider text-[#8A5A00]">{topicLabel(b.category, language)}</span>
                <span className="mt-1 font-serif text-[18px] font-bold text-[var(--veda-red-800)] leading-snug! line-clamp-2 group-hover:underline underline-offset-4">
                  {pickField(b, "title", language)}
                </span>
                <span className="mt-auto pt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--veda-red-800)]">
                  {L("Read", "पढ़ें", "Padhen")} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <PrimaryButton to="/library/articles">{L("All articles", "सभी लेख", "Sabhi lekh")}</PrimaryButton>
        </div>
      </div>
    </section>
  );
}
