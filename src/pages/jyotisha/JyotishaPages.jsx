import { ReadingIntro, ReadingSection, usePhone } from "../../components/common/ResponsiveReading.jsx";
import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Copy, Search, Sparkles, Sunrise, X } from "lucide-react";
import SEO from "../../components/common/SEO.jsx";
import Breadcrumb from "../../components/library/Breadcrumb.jsx";
import { scrollFocusedInputIntoView } from "../../utils/mobileScroll.js";
import { InPageNav, OrnateHeading, PrimaryButton, SecondaryButton } from "../../components/library/vedaSubjectShared.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import BlogService from "../../services/blogService.js";
import { articleHref, makeL, normalizeBlog, pickField, topicImage } from "../../components/blog/articleShared.js";
import bannerJyotisha from "../../assets/images/library/banners/banner-jyotisha-hero.jpg";
import cardVastu from "../../assets/images/library/cards/card-vastu.jpg";
import cardPratishakhya from "../../assets/images/library/cards/card-pratishakhya.jpg";
import cardMantra from "../../assets/images/library/cards/cat-mantra-stotrams.jpg";
import cardArticles from "../../assets/images/library/cards/cat-vedic-astrology.jpg";
import {
  BHAVAS, ELEMENTS, GRAHAS, JYOTISHA_FAQS, JYOTISHA_TOPICS, NAKSHATRAS, RASHIS, SKANDHAS, findGraha, grahaName,
  RASHI_SLUGS, rashiProfile, findRashi, PANCHANGA_ANGAS, TITHIS, VARAS, YOGAS_27, KARANAS, DAY_PERIODS, MUHURTAS,
  EVENT_MUHURTA, YOGAS_CHART, DOSHAS,
} from "../../data/jyotishaData.js";
import imgNavagraha from "../../assets/images/library/deities/deity-navagraha.jpg";
import imgAstrology from "../../assets/images/library/cards/card-astrology.jpg";
import imgYagya from "../../assets/images/library/cards/card-yagya-fire.jpg";
import imgDiya from "../../assets/images/library/cards/featured-mantra-diya.jpg";


const BASE = "/library/jyotisha";
/** Force text (not emoji) rendering of astrological symbols. */
const glyph = (g) => `${g}\uFE0E`;

function useJ() {
  const { language } = useLanguage();
  const lang = language === "hi" ? "hi" : language === "hinglish" ? "hinglish" : "en";
  const L = makeL(lang);
  const t = (o) => (o ? (lang === "hi" ? o.hi ?? o.en : o.en ?? o.hi) : "");
  return { lang, L, t };
}

/* ------------------------------ shared bits ------------------------------ */

function Hero({ crumbs, eyebrow, title, subtitle, children, side }) {
  return (
    <section className="reading-hero relative overflow-hidden bg-[linear-gradient(90deg,#FAF0D9_0%,#F4E4C3_48%,#EAD3A8_100%)] border-b border-[#E3D3B3]">
      {/* Desktop/Tablet right-side artwork with seamless multi-stop alpha blend */}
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
        <img src={bannerJyotisha} alt="" loading="eager" fetchPriority="high" decoding="sync" className="w-full h-full object-cover object-center" />
      </div>
      {/* Mobile full-bleed artwork with light dark scrim matching Home hero */}
      <div className="md:hidden absolute inset-0 pointer-events-none" aria-hidden="true">
        <img src={bannerJyotisha} alt="" loading="eager" fetchPriority="high" decoding="sync" className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/52 via-black/42 to-black/58" />
      </div>
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-3 pb-4 md:pt-5 md:pb-8 min-h-[195px] md:min-h-0 flex flex-col justify-center">
        <Breadcrumb items={crumbs} onDarkMobile />
        <div className="mt-2 md:mt-3.5 flex flex-col md:flex-row md:items-end gap-5">
          <div className="flex-1 min-w-0">
            <div className="max-w-full md:max-w-[440px] lg:max-w-[500px]">
              {eyebrow && (
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 mb-2 rounded-full bg-[#FFE9B0]/90 border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[12px] font-bold">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  {eyebrow}
                </span>
              )}
              <h1 className="font-serif text-[26px] sm:text-[38px] font-bold text-[var(--veda-cream-50)] md:text-[var(--veda-red-800)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] md:drop-shadow-none leading-[1.2]">{title}</h1>
              {subtitle && <ReadingIntro className="mt-1.5 md:mt-2 text-[13.5px] sm:text-[15.5px] text-white/95 md:text-[var(--veda-ink-700)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] md:drop-shadow-none leading-snug md:leading-relaxed">{subtitle}</ReadingIntro>}
            </div>
            <div className="mt-3 md:mt-4 max-w-[500px]">{children}</div>
          </div>
          {side}
        </div>
      </div>
    </section>
  );
}

function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 scroll-mt-32 ${className}`}>
      {children}
    </section>
  );
}

function GrahaToken({ graha, size = 48 }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-full text-white shadow-[0_3px_10px_rgba(120,60,10,0.2)] ring-2 ring-[var(--veda-surface)] shrink-0"
      style={{ width: size, height: size, background: `radial-gradient(circle at 30% 30%, ${graha.color}cc, ${graha.color})`, fontSize: size * 0.48 }}
      aria-hidden="true"
    >
      {glyph(graha.glyph)}
    </span>
  );
}

function Card({ children, className = "", to }) {
  const cls = `block rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] shadow-[0_2px_10px_rgba(120,60,10,0.06)] ${
    to ? "hover:border-[var(--veda-gold-500)] hover:shadow-[0_8px_22px_rgba(120,60,10,0.12)] transition-[color,background-color,border-color,box-shadow,transform]" : ""
  } ${className}`;
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  return <div className={cls}>{children}</div>;
}

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full border text-[13.5px] font-semibold transition-colors cursor-pointer ${
        active ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white" : "bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]"
      }`}
    >
      {children}
    </button>
  );
}

function Note({ children }) {
  return (
    <p className="mt-6 text-[13.5px] text-[#6B5A4A] leading-relaxed border-l-2 border-[var(--veda-gold-500)] pl-3">{children}</p>
  );
}

function RelatedArticles({ compact = false }) {
  const { lang, L } = useJ();
  const [blogs, setBlogs] = useState(null);
  useEffect(() => {
    let alive = true;
    BlogService.getBlogPosts({ category: "Vedic Astrology", limit: 3 })
      .then((r) => alive && setBlogs((r?.blogs || []).map(normalizeBlog)))
      .catch(() => alive && setBlogs([]));
    return () => { alive = false; };
  }, []);
  if (!blogs || blogs.length === 0) return null;
  const articles = (
    <>
      <OrnateHeading
        title={L("Articles on Jyotisha", "ज्योतिष पर लेख", "Jyotish par lekh")}
        subtitle={L("Longer reads from our Articles section.", "हमारे आलेख खंड से विस्तृत लेख।", "Hamare Articles section se vistrit lekh.")}
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((b) => (
          <Link key={b.slug || b.id} to={articleHref(b)} className="group rounded-[16px] overflow-hidden border border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)] hover:shadow-[0_8px_22px_rgba(120,60,10,0.12)] transition-[color,background-color,border-color,box-shadow,transform]">
            <span className="block h-[170px] overflow-hidden bg-[var(--veda-ink-900)]">
              <img
                src={b.featuredImage || topicImage(b.category)}
                onError={(e) => { e.currentTarget.src = topicImage(b.category); }}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </span>
            <span className="block p-5">
              <span className="block font-serif text-[18px] font-bold text-[var(--veda-red-800)] leading-snug line-clamp-2">{pickField(b, "title", lang)}</span>
              <span className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--veda-red-800)]">
                {L("Read", "पढ़ें", "Padhen")} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-6 flex justify-center">
        <SecondaryButton to="/library/articles?category=Vedic%20Astrology">{L("All Jyotisha articles", "सभी ज्योतिष लेख", "Sabhi Jyotish lekh")}</SecondaryButton>
      </div>
    </>
  );
  return (
    <Section id="articles">
      {compact ? (
        <ReadingSection id="jyotisha-reads" label={L("Articles on Jyotisha", "ज्योतिष पर लेख")}>
          {articles}
        </ReadingSection>
      ) : articles}
    </Section>
  );
}

function TopicSwitcher({ current }) {
  const { L, t } = useJ();
  return (
    <div id="jyotisha-topics" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-6">
      <div className="flex items-center justify-between gap-3 mb-3">
        <h2 className="font-serif text-[18px] sm:text-[20px] font-bold text-[var(--veda-red-800)]">
          {L("Jyotisha Topics", "ज्योतिष विषय", "Jyotish Vishay")}
        </h2>
        {current && (
          <Link to={BASE} className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--veda-red-800)] hover:underline">
            {L("All Topics", "सभी विषय", "Sabhi Vishay")} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
      <nav aria-label="Jyotisha topics" className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
        {JYOTISHA_TOPICS.map((tp) => {
          const active = tp.slug === current;
          return (
            <Link
              key={tp.slug}
              to={`${BASE}/${tp.slug}`}
              aria-current={active ? "page" : undefined}
              className={`group w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[12px] border transition-[color,background-color,border-color,box-shadow,transform] ${
                active
                  ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white shadow-[0_8px_18px_rgba(126,15,21,0.22)]"
                  : "bg-[#FFFDF8] border-[#E3D3B3] hover:border-[var(--veda-gold-500)] hover:-translate-y-0.5 shadow-[0_2px_10px_rgba(120,60,10,0.06)]"
              }`}
            >
              <span
                className={`w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-full text-[17px] ${active ? "bg-white/15 text-[#FFD88A]" : "bg-[#FFE9B0] text-[var(--veda-red-800)]"}`}
                aria-hidden="true"
              >
                {glyph(tp.glyph)}
              </span>
              <span className="min-w-0 text-left">
                <span className={`block font-serif text-[13.5px] font-bold leading-tight max-sm:[overflow-wrap:anywhere] sm:truncate ${active ? "text-white" : "text-[var(--veda-red-800)]"}`}>{t(tp.name)}</span>
                <span className={`${current ? "block" : "hidden md:block"} text-[12px] leading-tight max-sm:[overflow-wrap:anywhere] sm:truncate ${active ? "text-white/80" : "text-[#6B5A4A]"}`}>{t(tp.sub)}</span>
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function FactRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4 py-2.5 border-b border-[#EFE3CB] last:border-0">
      <dt className="text-[13.5px] text-[#6B5A4A]">{label}</dt>
      <dd className="text-[14px] font-semibold text-[var(--veda-ink-900)] text-right">{value}</dd>
    </div>
  );
}

/* --------------------------------- hub ----------------------------------- */

function useJyotishaSearch(q, lang) {
  return useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    const has = (...xs) => xs.some((x) => String(x || "").toLowerCase().includes(s));
    const out = [];
    GRAHAS.forEach((g) => has(g.name.en, g.name.hi, g.english, g.slug) &&
      out.push({ key: `g-${g.slug}`, to: `${BASE}/graha/${g.slug}`, label: lang === "hi" ? g.name.hi : g.name.en, kind: lang === "hi" ? "ग्रह" : "Graha" }));
    RASHIS.forEach((r) => has(r.name.en, r.name.hi, r.english) &&
      out.push({ key: `r-${r.n}`, to: `${BASE}/rashi/${RASHI_SLUGS[r.n - 1]}`, label: lang === "hi" ? r.name.hi : `${r.name.en} (${r.english})`, kind: lang === "hi" ? "राशि" : "Rashi" }));
    NAKSHATRAS.forEach((n) => has(n.name.en, n.name.hi) &&
      out.push({ key: `n-${n.n}`, to: `${BASE}/nakshatra#nakshatra-${n.n}`, label: lang === "hi" ? n.name.hi : n.name.en, kind: lang === "hi" ? "नक्षत्र" : "Nakshatra" }));
    BHAVAS.forEach((b) => has(b.name.en, b.name.hi, b.about.en, b.about.hi) &&
      out.push({ key: `b-${b.n}`, to: `${BASE}/bhava#bhava-${b.n}`, label: lang === "hi" ? `${b.n}. ${b.name.hi}` : `${b.n}. ${b.name.en}`, kind: lang === "hi" ? "भाव" : "Bhava" }));
    return out.slice(0, 8);
  }, [q, lang]);
}

export function JyotishaHubPage() {
  const { lang, L, t } = useJ();
  const phone = usePhone();
  const [showAllRashis, setShowAllRashis] = useState(false);
  const [q, setQ] = useState("");
  const results = useJyotishaSearch(q, lang);
  const navigate = useNavigate();
  const title = L("Jyotisha", "ज्योतिष शास्त्र", "Jyotish Shastra");
  const subtitle = L(
    "The Vedanga of time — the nine grahas, twelve rashis, 27 nakshatras and twelve bhavas, explained clearly.",
    "काल का वेदाङ्ग — नवग्रह, बारह राशियाँ, सत्ताईस नक्षत्र और बारह भाव, सरल भाषा में।",
    "Kaal ka Vedanga — 9 graha, 12 rashi, 27 nakshatra aur 12 bhava, saral bhasha mein.",
  );

  return (
    <div className="bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)]">
      <SEO title={`${title} | Veda Library`} description={subtitle} canonical={BASE} />
      <Hero
        crumbs={[{ label: L("Library", "पुस्तकालय", "Library"), path: "/library" }, { label: title }]}
        title={title}
        subtitle={subtitle}
      >
        <p className="mt-2.5 md:mt-4 font-devanagari text-[16px] md:text-[17px] text-[#FCE8B8] md:text-[var(--veda-red-800)] drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] md:drop-shadow-none font-semibold">ज्योतिषामयनं चक्षुः</p>
        <div className="hidden md:flex mt-5 relative items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#B8893A] pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label={L("Search grahas, rashis, nakshatras", "ग्रह, राशि, नक्षत्र खोजें", "Graha, rashi, nakshatra khojen")}
              placeholder={L("Search Jyotisha topics…", "ज्योतिष विषय खोजें…", "Jyotish vishay khojen…")}
              className="w-full min-h-[48px] pl-12 pr-10 rounded-[10px] bg-[#FFFDF8] border border-[#E3D3B3] text-[15px] placeholder:text-[#8B7A68] shadow-[0_4px_14px_rgba(120,60,10,0.08)] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)] font-devanagari [&::-webkit-search-cancel-button]:hidden"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label={L("Clear", "साफ़ करें", "Saaf karen")} className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-full text-[#8B7A68] hover:text-[var(--veda-ink-900)] cursor-pointer">
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => { if (results[0]) navigate(results[0].to); }}
            className="min-h-[48px] px-6 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14.5px] font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
          >
            {L("Search", "खोजें", "Khojen")}
          </button>
          {q.trim() && (
            <div className="absolute z-20 left-0 right-0 mt-2 rounded-[16px] border border-[#E3D3B3] bg-white shadow-[0_12px_30px_rgba(120,60,10,0.16)] overflow-hidden">
              {results.length === 0 ? (
                <p className="px-5 py-4 text-[14px] text-[#6B5A4A]">{L("No match. Try “Shani”, “Rohini” or “Mesha”.", "कोई परिणाम नहीं। “शनि”, “रोहिणी” या “मेष” खोजें।", "Koi result nahi. “Shani”, “Rohini” ya “Mesha” try karen.")}</p>
              ) : (
                <ul>
                  {results.map((r) => (
                    <li key={r.key}>
                      <Link to={r.to} className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-[var(--veda-cream-150)] border-b border-[#F3E8D3] last:border-0">
                        <span className="text-[15px] font-semibold text-[var(--veda-ink-900)]">{r.label}</span>
                        <span className="text-[12px] font-bold uppercase tracking-wide text-[#B8893A]">{r.kind}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </Hero>

      {/* Mobile-only Jyotisha search bar placed below the hero banner */}
      <div className="md:hidden bg-[var(--veda-surface)] border-b border-[#E3D3B3] px-4 py-3">
        <div className="relative flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#B8893A] pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onFocus={scrollFocusedInputIntoView}
              onChange={(e) => setQ(e.target.value)}
              aria-label={L("Search grahas, rashis, nakshatras", "ग्रह, राशि, नक्षत्र खोजें", "Graha, rashi, nakshatra khojen")}
              placeholder={L("Search Jyotisha topics…", "ज्योतिष विषय खोजें…", "Jyotish vishay khojen…")}
              className="w-full min-h-[44px] pl-10 pr-9 rounded-[10px] bg-[#FFFDF8] border border-[#E3D3B3] text-[14.5px] placeholder:text-[#8B7A68] shadow-[0_2px_8px_rgba(120,60,10,0.06)] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)] font-devanagari [&::-webkit-search-cancel-button]:hidden"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label={L("Clear", "साफ़ करें", "Saaf karen")} className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-full text-[#8B7A68] hover:text-[var(--veda-ink-900)] cursor-pointer">
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => { if (results[0]) navigate(results[0].to); }}
            className="min-h-[44px] px-4 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
          >
            {L("Search", "खोजें", "Khojen")}
          </button>
          {q.trim() && (
            <div className="absolute z-20 left-0 right-0 top-full mt-2 rounded-[16px] border border-[#E3D3B3] bg-white shadow-[0_12px_30px_rgba(120,60,10,0.16)] overflow-hidden">
              {results.length === 0 ? (
                <p className="px-4 py-3 text-[13.5px] text-[#6B5A4A]">{L("No match. Try “Shani”, “Rohini” or “Mesha”.", "कोई परिणाम नहीं। “शनि”, “रोहिणी” या “मेष” खोजें।", "Koi result nahi. “Shani”, “Rohini” ya “Mesha” try karen.")}</p>
              ) : (
                <ul>
                  {results.map((r) => (
                    <li key={r.key}>
                      <Link to={r.to} className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[var(--veda-cream-150)] border-b border-[#F3E8D3] last:border-0">
                        <span className="text-[14px] font-semibold text-[var(--veda-ink-900)]">{r.label}</span>
                        <span className="text-[12px] font-bold uppercase tracking-wide text-[#B8893A]">{r.kind}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      <TopicSwitcher current={null} />

      <Section id="featured" className="pt-12">
        <OrnateHeading
          title={L("Featured Topics", "विशेष विषय", "Khaas vishay")}
          subtitle={L("Start with the building blocks every Jyotisha reading uses.", "उन मूल तत्वों से शुरू करें जिन पर हर ज्योतिष विचार आधारित है।", "Un mool tattvon se shuru karen jin par har Jyotish vichar tika hai.")}
        />
        <div className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-4">
          {[
            { to: `${BASE}/graha`, img: imgNavagraha, title: L("Navagraha", "नवग्रह", "Navagraha"), text: L("The nine grahas, their signs, gems and dashas.", "नौ ग्रह — राशि, रत्न और दशा।", "Nau graha — rashi, ratna aur dasha.") },
            { to: `${BASE}/rashi`, img: imgAstrology, title: L("The 12 Rashis", "बारह राशियाँ", "Baarah rashiyan"), text: L("Element, lord and nature of each sign.", "हर राशि का तत्व, स्वामी और स्वभाव।", "Har rashi ka tattva, swami aur swabhav.") },
            { to: `${BASE}/panchang`, img: imgDiya, title: L("Panchang", "पञ्चांग", "Panchang"), text: L("Tithi, vara, nakshatra, yoga and karana.", "तिथि, वार, नक्षत्र, योग और करण।", "Tithi, vaar, nakshatra, yoga aur karan.") },
            { to: `${BASE}/muhurta`, img: imgYagya, title: L("Muhurta", "मुहूर्त", "Muhurta"), text: L("Choosing the right time for samskaras and new work.", "संस्कार और शुभ कार्य के लिए सही समय।", "Sanskar aur shubh karya ke liye sahi samay.") },
          ].map((c) => (
            <Link key={c.to} to={c.to} className="group flex flex-col rounded-[16px] overflow-hidden border border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(120,60,10,0.14)] transition-[color,background-color,border-color,box-shadow,transform]">
              <span className="block aspect-[16/10] overflow-hidden bg-[var(--veda-ink-900)]">
                <img src={c.img} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </span>
              <span className="flex flex-col flex-1 p-4">
                <span className="font-serif text-[18px] font-bold text-[var(--veda-red-800)] leading-snug">{c.title}</span>
                <span className="mt-1 text-[13.5px] text-[var(--veda-ink-700)] leading-relaxed">{c.text}</span>
                <span className="mt-auto pt-3 inline-flex items-center gap-1 text-[13.5px] font-semibold text-[var(--veda-red-800)]">
                  {L("Explore", "देखें", "Dekhen")} <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <div className="bg-[var(--veda-cream-150)] border-y border-[#E3D3B3]">
        <Section id="navagraha">
          <OrnateHeading
            title={L("Navagraha", "नवग्रह", "Navagraha")}
            subtitle={L("Select a graha to see its signs, nakshatras, dasha and significations.", "किसी ग्रह को चुनें — उसकी राशि, नक्षत्र, दशा और कारकत्व देखें।", "Kisi graha ko chunen — uski rashi, nakshatra, dasha aur karakatva dekhen.")}
          />
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
            {GRAHAS.map((g) => (
              <Link key={g.slug} to={`${BASE}/graha/${g.slug}`} className="group flex flex-col items-center text-center p-3 rounded-[14px] hover:bg-[var(--veda-surface)] transition-colors">
                <GrahaToken graha={g} size={56} />
                <span className="mt-2 text-[14.5px] font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] leading-tight">{lang === "hi" ? g.name.hi : g.name.en.split(" ")[0]}</span>
                <span className="text-[12px] text-[#6B5A4A]">{lang === "hi" ? g.weekday.hi.replace(/^—.*/, "छाया ग्रह") : g.english}</span>
              </Link>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <PrimaryButton to={`${BASE}/graha`}>{L("Compare all nine", "नौ ग्रहों की तुलना", "Naukon grahon ki tulna")}</PrimaryButton>
          </div>
        </Section>
      </div>

      <Section id="rashi">
        <OrnateHeading
          title={L("The twelve rashis", "बारह राशियाँ", "Baarah rashiyan")}
          subtitle={L("Each sign spans 30° of the sidereal zodiac and has a ruling graha.", "प्रत्येक राशि निरयण राशिचक्र के ३०° में फैली है और उसका एक स्वामी ग्रह है।", "Har rashi 30° ki hoti hai aur uska ek swami graha hota hai.")}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {(phone && !showAllRashis ? RASHIS.slice(0, 4) : RASHIS).map((r) => (
            <Link key={r.n} to={`${BASE}/rashi/${RASHI_SLUGS[r.n - 1]}`} className="flex items-center gap-3 p-3 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)] transition-colors">
              <span className="text-[26px] text-[var(--veda-red-800)] w-8 text-center" aria-hidden="true">{glyph(r.glyph)}</span>
              <span className="min-w-0">
                <span className="block text-[14.5px] font-bold text-[var(--veda-ink-900)] leading-tight">{lang === "hi" ? r.name.hi : r.name.en}</span>
                <span className="block text-[12px] text-[#6B5A4A] truncate">{lang === "hi" ? `स्वामी: ${grahaName(r.lord, "hi")}` : r.english}</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {phone && (
            <button
              type="button"
              onClick={() => setShowAllRashis((v) => !v)}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full border border-[var(--veda-red-800)] text-[14px] font-semibold text-[var(--veda-red-800)] hover:bg-[var(--veda-red-800)] hover:text-white transition-colors cursor-pointer"
            >
              {showAllRashis
                ? L("Show fewer", "कम दिखाएँ", "Kam dikhayen")
                : L("View all 12 rashis", "सभी १२ राशियाँ देखें", "Sabhi 12 rashiyan dekhen")}
            </button>
          )}
          <SecondaryButton to={`${BASE}/nakshatra`}>{L("27 nakshatras", "२७ नक्षत्र", "27 nakshatra")}</SecondaryButton>
          <SecondaryButton to={`${BASE}/bhava`}>{L("12 bhavas", "१२ भाव", "12 bhava")}</SecondaryButton>
        </div>
      </Section>

      {/* Popular Searches (matching Reference Image 2) */}
      <Section className="pt-0">
        <OrnateHeading title={L("Popular Searches", "लोकप्रिय खोज")} />
        <div className="flex flex-wrap justify-center gap-2.5">
          {[
            { label: L("Aries (Mesha)", "मेष राशि"), to: `${BASE}/rashi/mesha` },
            { label: L("Panchang", "पञ्चांग"), to: `${BASE}/panchang` },
            { label: L("Rahu Kaal", "राहुकाल"), to: `${BASE}/muhurta#day-periods` },
            { label: L("Shani (Saturn)", "शनि ग्रह"), to: `${BASE}/graha/shani` },
            { label: L("Rohini Nakshatra", "रोहिणी नक्षत्र"), to: `${BASE}/nakshatra#nakshatra-4` },
            { label: L("Mangal Dosha", "मंगल दोष"), to: `${BASE}/yoga-dosha#mangal` }, { label: L("Sade Sati", "साढ़ेसाती"), to: `${BASE}/yoga-dosha#sadesati` }, { label: L("Kendra Bhavas", "केन्द्र भाव"), to: `${BASE}/bhava` },
          ].map((chip) => (
            <Link
              key={chip.to}
              to={chip.to}
              className="inline-flex items-center px-4 py-2 rounded-full border border-[#E3D3B3] bg-[var(--veda-surface)] text-[13.5px] font-semibold text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)] transition-colors"
            >
              {chip.label}
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-cream-150)] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_2px_10px_rgba(120,60,10,0.06)]">
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 rounded-full bg-[#FFE9B0] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] inline-flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-serif text-[19px] sm:text-[21px] font-bold text-[var(--veda-red-800)]">
                {L("Ancient Knowledge for a Harmonious Life", "सामंजस्यपूर्ण जीवन के लिए प्राचीन ज्ञान")}
              </h3>
              <p className="text-[13.5px] sm:text-[14px] text-[#5A4636]">
                {L("Explore Jyotisha and align with cosmic rhythms.", "ज्योतिष शास्त्र को जानें और ब्रह्माण्डीय लय से जुड़ें।")}
              </p>
            </div>
          </div>
          <Link
            to="/library"
            className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold transition-colors shrink-0"
          >
            {L("Explore Library", "पुस्तकालय देखें")}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      <div className="bg-[var(--veda-cream-150)] border-y border-[#E3D3B3]">
      <Section id="branches">
        <OrnateHeading
          title={L("The three branches of Jyotisha", "ज्योतिष के तीन स्कन्ध", "Jyotish ke teen skandha")}
          subtitle={L("Classical Jyotisha is traditionally divided into three skandhas.", "शास्त्रीय ज्योतिष परंपरागत रूप से तीन स्कन्धों में विभक्त है।", "Shastriya Jyotish teen skandhon mein bata hai.")}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {SKANDHAS.map((s, i) => (
            <Card key={s.key} className="p-6">
              <span className="inline-flex w-9 h-9 items-center justify-center rounded-full bg-[var(--veda-red-800)] text-white font-bold">{i + 1}</span>
              <h3 className="mt-4 font-serif text-[22px] font-bold text-[var(--veda-red-800)]">{t(s.name)}</h3>
              <p className="mt-2 text-[14.5px] text-[var(--veda-ink-700)] leading-relaxed">{t(s.about)}</p>
              <p className="mt-4 pt-3 border-t border-[#EFE3CB] text-[13px] text-[#6B5A4A]">
                <BookOpen className="inline w-4 h-4 mr-1.5 -mt-0.5 text-[#B8893A]" aria-hidden="true" />
                {L("Key text", "प्रमुख ग्रंथ", "Pramukh granth")}: <span className="font-semibold text-[var(--veda-ink-900)]">{t(s.text)}</span>
              </p>
            </Card>
          ))}
        </div>
      </Section>

      </div>

      <RelatedArticles compact />

      <Section id="faq">
        <OrnateHeading title={L("Common questions", "सामान्य प्रश्न", "Aam sawal")} />
        <div className="max-w-[820px] mx-auto space-y-3">
          {JYOTISHA_FAQS.map((f, i) => (
            <details key={i} className="group rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] open:border-[var(--veda-gold-500)]">
              <summary className="list-none cursor-pointer flex items-center justify-between gap-4 px-5 py-4 font-semibold text-[15.5px] text-[var(--veda-ink-900)] [&::-webkit-details-marker]:hidden">
                {t(f.q)}
                <ChevronDown className="w-5 h-5 text-[#B8893A] shrink-0 group-open:rotate-180 transition-transform" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 text-[14.5px] text-[var(--veda-ink-700)] leading-relaxed">{t(f.a)}</p>
            </details>
          ))}
        </div>
      </Section>

      <div className="border-t border-[#E3D3B3] bg-[var(--veda-cream-150)]">
        <Section id="related">
          <OrnateHeading title={L("Continue exploring", "आगे पढ़ें", "Aage padhen")} />
          <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
            {[
              { to: "/library/vedanga", img: cardPratishakhya, label: L("The six Vedangas", "षड् वेदाङ्ग", "Chhah Vedanga") },
              { to: "/library/vastu", img: cardVastu, label: L("Vastu Shastra", "वास्तु शास्त्र", "Vastu Shastra") },
              { to: "/library/mantra-stotra/all?q=navagraha", img: cardMantra, label: L("Mantras & Stotras", "मंत्र व स्तोत्र", "Mantra aur Stotra") },
              { to: "/library/articles?category=Vedic%20Astrology", img: cardArticles, label: L("Astrology articles", "ज्योतिष लेख", "Jyotish lekh") },
            ].map((c) => (
              <Link key={c.to} to={c.to} className="group rounded-[14px] overflow-hidden border border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)] transition-colors">
                <span className="block h-[110px] overflow-hidden bg-[var(--veda-ink-900)]">
                  <img src={c.img} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </span>
                <span className="flex items-center justify-between gap-2 px-4 py-3 text-[14px] font-semibold text-[var(--veda-red-800)]">
                  {c.label} <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

/* ------------------------------ topic pages ------------------------------ */

function useHashScroll() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return undefined;
    const id = decodeURIComponent(hash.slice(1));
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      const box = el.closest("tr, .rounded-\\[16px\\]") || el;
      box.classList.add("ring-2", "ring-[var(--veda-gold-500)]");
      setTimeout(() => box.classList.remove("ring-2", "ring-[var(--veda-gold-500)]"), 2400);
    }, 350);
    return () => clearTimeout(timer);
  }, [hash]);
}

function TopicShell({ slug, title, subtitle, children }) {
  const { L } = useJ();
  useHashScroll();
  return (
    <div className="bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)]">
      <SEO title={`${title} | ${L("Jyotisha", "ज्योतिष", "Jyotish")} | Veda Library`} description={subtitle} canonical={`${BASE}/${slug}`} />
      <Hero
        crumbs={[
          { label: L("Library", "पुस्तकालय", "Library"), path: "/library" },
          { label: L("Jyotisha", "ज्योतिष", "Jyotish"), path: BASE },
          { label: title },
        ]}
        eyebrow={L("Jyotisha reference", "ज्योतिष संदर्भ", "Jyotish reference")}
        title={title}
        subtitle={subtitle}
      />
      <TopicSwitcher current={slug} />
      {children}
    </div>
  );
}

function GrahaListPage() {
  const { lang, L, t } = useJ();
  return (
    <TopicShell
      slug="graha"
      title={L("Navagraha — the nine grahas", "नवग्रह", "Navagraha — nau graha")}
      subtitle={L(
        "Seven visible planets and the two lunar nodes, Rahu and Ketu. Open any graha for its full profile.",
        "सात दृश्य ग्रह और दो छाया ग्रह — राहु व केतु। विस्तृत परिचय के लिए किसी भी ग्रह को खोलें।",
        "Saat drishya graha aur do chhaya graha — Rahu aur Ketu. Kisi bhi graha ko kholen.",
      )}
    >
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GRAHAS.map((g) => (
            <Card key={g.slug} to={`${BASE}/graha/${g.slug}`} className="p-5 group">
              <div className="flex items-center gap-4">
                <GrahaToken graha={g} size={52} />
                <div className="min-w-0">
                  <h2 className="font-serif text-[20px] font-bold text-[var(--veda-red-800)] leading-tight">{t(g.name)}</h2>
                  <p className="text-[13px] text-[#6B5A4A]">{g.english}</p>
                </div>
              </div>
              <p className="mt-3 text-[14px] text-[var(--veda-ink-700)] leading-relaxed line-clamp-2">{t(g.karaka)}</p>
              <dl className="mt-3">
                <FactRow label={L("Own sign", "स्वराशि", "Swarashi")} value={t(g.own)} />
                <FactRow label={L("Exalted in", "उच्च", "Uchcha")} value={t(g.exalted)} />
                <FactRow label={L("Mahadasha", "महादशा", "Mahadasha")} value={`${g.dasha} ${L("years", "वर्ष", "varsh")}`} />
              </dl>
              <span className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--veda-red-800)]">
                {L("Full profile", "पूरा परिचय", "Poora parichay")} <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </span>
            </Card>
          ))}
        </div>
      </Section>

      <div className="bg-[var(--veda-cream-150)] border-y border-[#E3D3B3]">
        <Section>
          <OrnateHeading
            title={L("Vimshottari dasha — 120 years", "विंशोत्तरी दशा — १२० वर्ष", "Vimshottari dasha — 120 varsh")}
            subtitle={L("Each graha's mahadasha length, in the order the cycle runs.", "प्रत्येक ग्रह की महादशा अवधि, चक्र के क्रम में।", "Har graha ki mahadasha avadhi, chakra ke kram mein.")}
          />
          <div className="flex w-full h-12 rounded-full overflow-hidden border border-[#E3D3B3]" role="img" aria-label={L("Dasha lengths bar", "दशा अवधि", "Dasha avadhi")}>
            {["ketu", "shukra", "surya", "chandra", "mangala", "rahu", "guru", "shani", "budha"].map((s) => {
              const g = findGraha(s);
              return (
                <span key={s} title={`${t(g.name)} · ${g.dasha}`} className="h-full flex items-center justify-center text-white text-[13px] font-bold" style={{ width: `${(g.dasha / 120) * 100}%`, background: g.color }}>
                  <span className="hidden sm:inline">{glyph(g.glyph)}</span>
                </span>
              );
            })}
          </div>
          <div className="mt-4 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
            {["ketu", "shukra", "surya", "chandra", "mangala", "rahu", "guru", "shani", "budha"].map((s, i) => {
              const g = findGraha(s);
              return (
                <div key={s} className="text-center text-[13px]">
                  <span className="inline-block w-2.5 h-2.5 rounded-full mr-1.5" style={{ background: g.color }} aria-hidden="true" />
                  <span className="font-semibold">{i + 1}. {lang === "hi" ? g.name.hi.split(" ")[0] : g.name.en.split(" ")[0]}</span>
                  <span className="block text-[#6B5A4A]">{g.dasha} {L("yrs", "वर्ष", "varsh")}</span>
                </div>
              );
            })}
          </div>
        </Section>
      </div>
    </TopicShell>
  );
}

function RashiListPage() {
  const { lang, L, t } = useJ();
  const [el, setEl] = useState("all");
  const list = RASHIS.filter((r) => el === "all" || r.element === el);
  return (
    <TopicShell
      slug="rashi"
      title={L("The twelve rashis", "बारह राशियाँ", "Baarah rashiyan")}
      subtitle={L(
        "The sidereal zodiac divided into twelve 30° signs, each with a ruling graha and an element.",
        "निरयण राशिचक्र के बारह ३०° विभाग — प्रत्येक का स्वामी ग्रह और तत्व।",
        "Nirayana rashichakra ke 12 bhaag — har ek ka swami graha aur tattva.",
      )}
    >
      <Section>
        <div className="flex gap-2 overflow-x-auto pb-1 mb-6 [scrollbar-width:none]">
          <Chip active={el === "all"} onClick={() => setEl("all")}>{L("All", "सभी", "Sabhi")}</Chip>
          {Object.entries(ELEMENTS).map(([k, v]) => (
            <Chip key={k} active={el === k} onClick={() => setEl(k)}>{t(v)}</Chip>
          ))}
        </div>
        <div className="grid gap-2.5 sm:gap-4 grid-cols-2 lg:grid-cols-4">
          {list.map((r) => {
            const lord = findGraha(r.lord);
            const p = rashiProfile(r.n);
            return (
              <Link
                key={r.n}
                id={`rashi-${r.n}`}
                to={`${BASE}/rashi/${p.slug}`}
                className="group scroll-mt-36 flex flex-col items-center text-center rounded-[14px] sm:rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] px-2.5 py-3 sm:p-6 shadow-[0_2px_10px_rgba(120,60,10,0.06)] hover:border-[var(--veda-gold-500)] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(120,60,10,0.14)] transition-[color,background-color,border-color,box-shadow,transform]"
              >
                <span className="w-11 h-11 sm:w-20 sm:h-20 inline-flex items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFF3D1,#F5D488)] ring-1 ring-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[22px] sm:text-[40px] shadow-[inset_0_-4px_10px_rgba(184,137,58,0.25)]" aria-hidden="true">
                  {glyph(r.glyph)}
                </span>
                <h2 className="mt-2 sm:mt-3 font-serif text-[17px] sm:text-[21px] font-bold text-[var(--veda-red-800)] leading-tight">{t(r.name)}</h2>
                <p className="text-[12px] sm:text-[13px] text-[#6B5A4A]">{lang === "hi" ? r.english : `${r.name.hi} · ${r.english}`}</p>
                <p className="mt-1 sm:mt-2 text-[12px] sm:text-[12.5px] font-semibold text-[#8A5A00] leading-tight">{t(p.sunTransit)}</p>
                <div className="mt-2 pt-2 sm:mt-3 sm:pt-3 w-full border-t border-[#EFE3CB] flex items-center justify-center gap-1.5 sm:gap-2 text-[12px] sm:text-[12.5px] text-[var(--veda-ink-700)]">
                  <span>{t(lord.name).split(" ")[0]}</span>
                  <span className="text-[var(--veda-gold-500)]" aria-hidden="true">•</span>
                  <span>{t(ELEMENTS[r.element]).split(" ")[0]}</span>
                </div>
              </Link>
            );
          })}
        </div>
        <Note>{L("Dates show when the Sun transits each sidereal sign and can shift by a day. Western zodiac names are given for orientation only; the sidereal signs fall about 24° earlier than the tropical ones.", "तिथियाँ निरयण राशि में सूर्य के गोचर की हैं और एक दिन आगे-पीछे हो सकती हैं। पाश्चात्य नाम केवल पहचान के लिए हैं; निरयण राशियाँ सायन राशियों से लगभग २४° पीछे हैं।", "Western naam sirf pehchaan ke liye hain; nirayana rashiyan tropical se lagbhag 24° peeche hain.")}</Note>
      </Section>
    </TopicShell>
  );
}

function NakshatraListPage() {
  const { lang, L, t } = useJ();
  const [q, setQ] = useState("");
  const [lord, setLord] = useState("all");
  const list = NAKSHATRAS.filter((n) => {
    if (lord !== "all" && n.lord !== lord) return false;
    const s = q.trim().toLowerCase();
    return !s || n.name.en.toLowerCase().includes(s) || n.name.hi.includes(s);
  });
  const sign = (i) => t(RASHIS[i].name);
  return (
    <TopicShell
      slug="nakshatra"
      title={L("The 27 nakshatras", "२७ नक्षत्र", "27 nakshatra")}
      subtitle={L(
        "Lunar mansions of 13°20′ each. Their lords repeat in the Vimshottari order, which is why the Moon's nakshatra sets the first dasha.",
        "प्रत्येक १३°२०′ के चान्द्र नक्षत्र। इनके स्वामी विंशोत्तरी क्रम में दोहराते हैं, इसलिए जन्म नक्षत्र से पहली दशा तय होती है।",
        "Har ek 13°20′ ke nakshatra. Inke swami Vimshottari kram mein dohrate hain.",
      )}
    >
      <Section>
        <div className="flex flex-col lg:flex-row gap-3 mb-6">
          <div className="relative lg:w-[300px] shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B8893A]" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label={L("Search nakshatras", "नक्षत्र खोजें", "Nakshatra khojen")}
              placeholder={L("Search nakshatra…", "नक्षत्र खोजें…", "Nakshatra khojen…")}
              className="w-full min-h-[42px] pl-10 pr-4 rounded-full bg-white border border-[#E3D3B3] text-[14.5px] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)] font-devanagari"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            <Chip active={lord === "all"} onClick={() => setLord("all")}>{L("All lords", "सभी स्वामी", "Sabhi swami")}</Chip>
            {["ketu", "shukra", "surya", "chandra", "mangala", "rahu", "guru", "shani", "budha"].map((s) => (
              <Chip key={s} active={lord === s} onClick={() => setLord(s)}>{glyph(findGraha(s).glyph)} {grahaName(s, lang === "hi" ? "hi" : "en").split(" ")[0]}</Chip>
            ))}
          </div>
        </div>

        {list.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-[15px] text-[#6B5A4A]">{L("No nakshatra matches.", "कोई नक्षत्र नहीं मिला।", "Koi nakshatra nahi mila.")}</p>
            <button type="button" onClick={() => { setQ(""); setLord("all"); }} className="mt-3 text-[14px] font-semibold text-[var(--veda-red-800)] underline cursor-pointer">{L("Clear filters", "फ़िल्टर हटाएँ", "Filter hataen")}</button>
          </Card>
        ) : (
          <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {list.map((n) => {
              const g = findGraha(n.lord);
              return (
                <div
                  id={`nakshatra-${n.n}`}
                  key={n.n}
                  className="scroll-mt-36 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 shadow-[0_2px_10px_rgba(120,60,10,0.05)] flex flex-col"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex w-8 h-8 items-center justify-center rounded-full bg-[var(--veda-red-800)] text-white text-[13px] font-bold">{n.n}</span>
                    <span className="text-[var(--veda-gold-500)] text-[18px]" aria-hidden="true">✦</span>
                  </div>
                  <h2 className="mt-3 font-serif text-[18px] font-bold text-[var(--veda-red-800)] leading-tight">{t(n.name)}</h2>
                  {lang !== "hi" && <p className="font-devanagari text-[14px] text-[#6B5A4A]">{n.name.hi}</p>}
                  <p className="mt-2 text-[12.5px] text-[var(--veda-ink-700)] leading-snug">{sign(n.startSign)} {n.startDeg} – {sign(n.endSign)} {n.endDeg}</p>
                  <Link
                    to={`${BASE}/graha/${g.slug}`}
                    className="mt-auto pt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--veda-red-800)] hover:underline"
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: g.color }} aria-hidden="true" />
                    {L("Lord", "स्वामी", "Swami")}: {t(g.name).split(" ")[0]}
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </Section>
    </TopicShell>
  );
}

function BhavaListPage() {
  const { L, t } = useJ();
  const groups = [
    { key: "kendra", n: [1, 4, 7, 10], name: L("Kendra (angular)", "केन्द्र", "Kendra") },
    { key: "trikona", n: [1, 5, 9], name: L("Trikona (trine)", "त्रिकोण", "Trikona") },
    { key: "dusthana", n: [6, 8, 12], name: L("Dusthana (difficult)", "दुःस्थान", "Dusthana") },
    { key: "upachaya", n: [3, 6, 10, 11], name: L("Upachaya (growth)", "उपचय", "Upachaya") },
  ];
  const [grp, setGrp] = useState("all");
  const active = groups.find((x) => x.key === grp);
  return (
    <TopicShell
      slug="bhava"
      title={L("The twelve bhavas", "बारह भाव", "Baarah bhava")}
      subtitle={L(
        "The houses of the birth chart, counted from the lagna (ascendant). Each covers a set of life areas.",
        "जन्म कुंडली के भाव, लग्न से गिने जाते हैं। प्रत्येक भाव जीवन के कुछ क्षेत्रों को दर्शाता है।",
        "Kundali ke bhava, lagna se gine jaate hain. Har bhava jeevan ke kuch kshetra dikhata hai.",
      )}
    >
      <Section>
        <div className="flex gap-2 overflow-x-auto pb-1 mb-6 [scrollbar-width:none]">
          <Chip active={grp === "all"} onClick={() => setGrp("all")}>{L("All houses", "सभी भाव", "Sabhi bhava")}</Chip>
          {groups.map((x) => (
            <Chip key={x.key} active={grp === x.key} onClick={() => setGrp(x.key)}>{x.name}</Chip>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BHAVAS.map((b) => {
            const dim = active && !active.n.includes(b.n);
            const tags = groups.filter((x) => x.n.includes(b.n));
            return (
              <Card key={b.n} className={`p-5 transition-opacity ${dim ? "opacity-35" : ""}`}>
                <div id={`bhava-${b.n}`} className="scroll-mt-36 flex items-center gap-4">
                  <span className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-[var(--veda-red-800)] text-white font-serif text-[20px] font-bold">{b.n}</span>
                  <h2 className="font-serif text-[20px] font-bold text-[var(--veda-red-800)] leading-tight">{t(b.name)}</h2>
                </div>
                <p className="mt-3 text-[14.5px] text-[var(--veda-ink-700)] leading-relaxed">{t(b.about)}</p>
                {tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tags.map((x) => (
                      <span key={x.key} className="px-2.5 py-0.5 rounded-full bg-[#FFF1D6] border border-[#E3D3B3] text-[12px] font-semibold text-[var(--veda-red-800)]">{x.name}</span>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </Section>
    </TopicShell>
  );
}

/* ------------------------------ graha detail ----------------------------- */

function GrahaDetailPage({ graha }) {
  const { lang, L, t } = useJ();
  const [copied, setCopied] = useState(false);
  const idx = GRAHAS.findIndex((x) => x.slug === graha.slug);
  const prev = GRAHAS[(idx + GRAHAS.length - 1) % GRAHAS.length];
  const next = GRAHAS[(idx + 1) % GRAHAS.length];
  const ruled = RASHIS.filter((r) => r.lord === graha.slug);
  const naks = NAKSHATRAS.filter((n) => n.lord === graha.slug);
  const title = t(graha.name);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(graha.mantra);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard unavailable */ }
  };

  return (
    <div className="bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)]">
      <SEO title={`${title} (${graha.english}) | ${L("Jyotisha", "ज्योतिष", "Jyotish")} | Veda Library`} description={t(graha.about)} canonical={`${BASE}/graha/${graha.slug}`} />
      <Hero
        crumbs={[
          { label: L("Library", "पुस्तकालय", "Library"), path: "/library" },
          { label: L("Jyotisha", "ज्योतिष", "Jyotish"), path: BASE },
          { label: L("Navagraha", "नवग्रह", "Navagraha"), path: `${BASE}/graha` },
          { label: title },
        ]}
        eyebrow={`${L("Graha", "ग्रह", "Graha")} ${idx + 1} / 9 · ${graha.english}`}
        title={title}
        subtitle={t(graha.about)}
      >
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <GrahaToken graha={graha} size={52} />
          <button type="button" onClick={copy} className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-white border border-[#E3D3B3] text-[var(--veda-red-800)] font-semibold hover:border-[var(--veda-gold-500)] cursor-pointer">
            <span className="font-devanagari text-[16px]">{graha.mantra}</span>
            {copied ? <Check className="w-4 h-4 text-green-700" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
            <span className="sr-only">{L("Copy mantra", "मंत्र कॉपी करें", "Mantra copy karen")}</span>
          </button>
          {copied && <span role="status" className="text-[13px] text-green-800">{L("Copied", "कॉपी हुआ", "Copy ho gaya")}</span>}
        </div>
      </Hero>

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="font-serif text-[22px] font-bold text-[var(--veda-red-800)]">{L("Significations (karakatva)", "कारकत्व", "Karakatva")}</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {t(graha.karaka).split(/,\s*/).map((k) => k.charAt(0).toUpperCase() + k.slice(1)).map((k) => (
                  <span key={k} className="px-3 py-1 rounded-full bg-[#FFF1D6] border border-[#E3D3B3] text-[14px] font-semibold text-[var(--veda-ink-900)]">{k}</span>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-serif text-[22px] font-bold text-[var(--veda-red-800)]">{L("Signs ruled", "स्वामित्व वाली राशियाँ", "Swamitva ki rashiyan")}</h2>
              {ruled.length ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {ruled.map((r) => (
                    <Link key={r.n} to={`${BASE}/rashi/${RASHI_SLUGS[r.n - 1]}`} className="flex items-center gap-3 p-3 rounded-[12px] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] bg-white/60">
                      <span className="text-[26px] text-[var(--veda-red-800)]" aria-hidden="true">{glyph(r.glyph)}</span>
                      <span>
                        <span className="block font-bold">{t(r.name)}</span>
                        <span className="block text-[12.5px] text-[#6B5A4A]">{r.english} · {t(ELEMENTS[r.element])}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-[14.5px] text-[var(--veda-ink-700)]">{L("As a shadow graha it has no sign of its own in most Parashari texts; some authorities assign co-rulership.", "छाया ग्रह होने से अधिकांश पाराशरी ग्रंथों में इसकी अपनी राशि नहीं है; कुछ आचार्य सह-स्वामित्व मानते हैं।", "Chhaya graha hone se iski apni rashi nahi maani jaati; kuch acharya sah-swamitva maante hain.")}</p>
              )}
            </Card>

            <Card className="p-6">
              <h2 className="font-serif text-[22px] font-bold text-[var(--veda-red-800)]">{L("Nakshatras ruled", "स्वामित्व वाले नक्षत्र", "Swamitva ke nakshatra")}</h2>
              <p className="mt-1 text-[13.5px] text-[#6B5A4A]">{L("A birth Moon in one of these starts life in this graha's mahadasha.", "जन्म चन्द्र इनमें से किसी में हो तो जीवन इसी ग्रह की महादशा से आरंभ होता है।", "Janm chandra inmein ho to pehli mahadasha isi graha ki hoti hai.")}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {naks.map((n) => (
                  <Link key={n.n} to={`${BASE}/nakshatra#nakshatra-${n.n}`} className="p-3 rounded-[12px] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] bg-white/60">
                    <span className="block text-[12px] font-bold text-[#B8893A]">{n.n}</span>
                    <span className="block font-bold">{t(n.name)}</span>
                    <span className="block text-[12.5px] text-[#6B5A4A]">{t(RASHIS[n.startSign].name)} {n.startDeg}</span>
                  </Link>
                ))}
              </div>
            </Card>
          </div>

          <aside className="lg:sticky lg:top-[88px] self-start">
            <Card className="p-6">
              <h2 className="font-serif text-[20px] font-bold text-[var(--veda-red-800)]">{L("At a glance", "संक्षेप में", "Ek nazar mein")}</h2>
              <dl className="mt-2">
                <FactRow label={L("Weekday", "वार", "Vaar")} value={t(graha.weekday)} />
                <FactRow label={L("Own sign", "स्वराशि", "Swarashi")} value={t(graha.own)} />
                <FactRow label={L("Exalted", "उच्च", "Uchcha")} value={t(graha.exalted)} />
                <FactRow label={L("Debilitated", "नीच", "Neech")} value={t(graha.debilitated)} />
                <FactRow label={L("Mahadasha", "महादशा", "Mahadasha")} value={`${graha.dasha} ${L("years", "वर्ष", "varsh")}`} />
                <FactRow label={L("Direction", "दिशा", "Disha")} value={t(graha.direction)} />
                <FactRow label={L("Gemstone", "रत्न", "Ratna")} value={t(graha.gem)} />
                <FactRow label={L("Nature", "स्वभाव", "Swabhav")} value={t(graha.nature)} />
              </dl>
            </Card>
          </aside>
        </div>

        <Note>{L(
          "Reference values follow the Parashari tradition; individual texts and teachers sometimes differ. Gemstones are traditional associations, not a recommendation — consult a qualified jyotishi before wearing one.",
          "ये मान पाराशरी परंपरा के अनुसार हैं; कुछ ग्रंथों और आचार्यों में भेद हो सकता है। रत्न पारंपरिक संबंध हैं, सुझाव नहीं — धारण से पहले योग्य ज्योतिषी से परामर्श करें।",
          "Ye maan Parashari parampara ke anusaar hain; kuch granthon mein bhed ho sakta hai. Ratna paramparik sambandh hain, salah nahi — pehle yogya jyotishi se poochhen.",
        )}</Note>

        <nav aria-label={L("More grahas", "अन्य ग्रह", "Anya graha")} className="mt-8 grid grid-cols-2 gap-3">
          <Link to={`${BASE}/graha/${prev.slug}`} className="flex items-center gap-3 p-4 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)]">
            <ArrowLeft className="w-5 h-5 text-[var(--veda-red-800)] shrink-0" aria-hidden="true" />
            <GrahaToken graha={prev} size={36} />
            <span className="min-w-0">
              <span className="block text-[12px] text-[#6B5A4A]">{L("Previous", "पिछला", "Pichhla")}</span>
              <span className="block font-bold text-[var(--veda-ink-900)] truncate">{t(prev.name)}</span>
            </span>
          </Link>
          <Link to={`${BASE}/graha/${next.slug}`} className="flex items-center justify-end gap-3 p-4 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)] text-right">
            <span className="min-w-0">
              <span className="block text-[12px] text-[#6B5A4A]">{L("Next", "अगला", "Agla")}</span>
              <span className="block font-bold text-[var(--veda-ink-900)] truncate">{t(next.name)}</span>
            </span>
            <GrahaToken graha={next} size={36} />
            <ArrowRight className="w-5 h-5 text-[var(--veda-red-800)] shrink-0" aria-hidden="true" />
          </Link>
        </nav>
      </Section>

      <RelatedArticles />
    </div>
  );
}


/* --------------------------- shared reference bits --------------------------- */

function MaroonPanel({ title, children, className = "" }) {
  return (
    <div className={`rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-hidden shadow-[0_2px_10px_rgba(120,60,10,0.06)] ${className}`}>
      <div className="bg-[var(--veda-red-800)] px-4 py-3 text-white font-serif text-[16.5px] font-bold">{title}</div>
      {children}
    </div>
  );
}

function ContentsPanel({ items, title }) {
  return (
    <MaroonPanel title={title}>
      <ol className="py-1.5">
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className="flex items-center gap-3 px-4 py-2 text-[14px] text-[var(--veda-ink-700)] hover:bg-[var(--veda-cream-150)] hover:text-[var(--veda-red-800)]">
              <span className="w-6 h-6 shrink-0 inline-flex items-center justify-center rounded-full bg-[#FFE9B0] text-[var(--veda-red-800)] text-[11.5px] font-bold">{i + 1}</span>
              {it.label}
            </a>
          </li>
        ))}
      </ol>
    </MaroonPanel>
  );
}

function NumberedBlock({ id, n, title, children }) {
  return (
    <section id={id} className="scroll-mt-32 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 sm:p-6 shadow-[0_2px_10px_rgba(120,60,10,0.05)]">
      <h2 className="flex items-center gap-3 font-serif text-[20px] sm:text-[22px] font-bold text-[var(--veda-red-800)]">
        <span className="w-8 h-8 shrink-0 inline-flex items-center justify-center rounded-full bg-[var(--veda-red-800)] text-white text-[14px] font-sans">{n}</span>
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function CtaBand({ title, text, to, label }) {
  return (
    <div className="rounded-[16px] border border-[var(--veda-gold-500)]/60 bg-[linear-gradient(100deg,#FFF1D6_0%,#FFF9EF_55%,#FBE7BE_100%)] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-[0_4px_16px_rgba(120,60,10,0.08)]">
      <span className="w-12 h-12 rounded-full bg-[#FFE9B0] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] inline-flex items-center justify-center shrink-0">
        <Sparkles className="w-6 h-6" aria-hidden="true" />
      </span>
      <div className="flex-1">
        <h3 className="font-serif text-[19px] sm:text-[21px] font-bold text-[var(--veda-red-800)]">{title}</h3>
        <p className="text-[13.5px] sm:text-[14px] text-[#5A4636]">{text}</p>
      </div>
      <Link to={to} className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold transition-colors shrink-0">
        {label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

const fmtTime = (mins) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const hh = ((h + 11) % 12) + 1;
  return `${hh}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
const periodRange = (part) => `${fmtTime(360 + (part - 1) * 90)} – ${fmtTime(360 + part * 90)}`;

/* ------------------------------- rashi detail ------------------------------- */

function RashiDetailPage({ rashi }) {
  const { lang, L, t } = useJ();
  const lord = findGraha(rashi.lord);
  const prev = rashiProfile(((rashi.n + 10) % 12) + 1);
  const next = rashiProfile((rashi.n % 12) + 1);
  const naks = NAKSHATRAS.filter((n) => n.startSign === rashi.n - 1 || n.endSign === rashi.n - 1);
  const ex = rashi.exaltedHere && findGraha(rashi.exaltedHere);
  const deb = rashi.debilitatedHere && findGraha(rashi.debilitatedHere);
  const title = t(rashi.name);
  useEffect(() => { window.scrollTo(0, 0); }, [rashi.n]);
  const contents = [
    { id: "overview", label: L("Overview", "परिचय", "Parichay") },
    { id: "nature", label: L("Nature & traits", "स्वभाव", "Swabhav") },
    { id: "lord", label: L("Ruling graha", "स्वामी ग्रह", "Swami graha") },
    { id: "nakshatras", label: L("Nakshatras", "नक्षत्र", "Nakshatra") },
    { id: "dignity", label: L("Exaltation & debility", "उच्च व नीच", "Uchcha aur neech") },
  ];

  return (
    <div className="bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)]">
      <SEO
        title={`${title} ${L("Rashi", "राशि", "Rashi")} (${rashi.english}) | ${L("Jyotisha", "ज्योतिष", "Jyotish")} | Veda Library`}
        description={t(rashi.nature)}
        canonical={`${BASE}/rashi/${rashi.slug}`}
      />
      <Hero
        crumbs={[
          { label: L("Library", "पुस्तकालय", "Library"), path: "/library" },
          { label: L("Jyotisha", "ज्योतिष", "Jyotish"), path: BASE },
          { label: L("Rashi", "राशि", "Rashi"), path: `${BASE}/rashi` },
          { label: title },
        ]}
        eyebrow={`${L("Rashi", "राशि", "Rashi")} ${rashi.n} / 12 · ${rashi.english}`}
        title={lang === "hi" ? `${title} राशि` : `${title} (${rashi.name.hi})`}
        subtitle={t(rashi.nature)}
        side={
          <span
            className="hidden md:inline-flex w-[150px] h-[150px] shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFF6DA,#F2CC74)] ring-4 ring-[var(--veda-surface)] shadow-[0_14px_34px_rgba(120,60,10,0.28)] text-[var(--veda-red-800)] text-[76px]"
            aria-hidden="true"
          >
            {glyph(rashi.glyph)}
          </span>
        }
      >
        <div className="mt-5 flex flex-wrap gap-2">
          {[t(rashi.sunTransit), rashi.degrees, t(ELEMENTS[rashi.element])].map((x) => (
            <span key={x} className="px-3 py-1.5 rounded-full bg-[var(--veda-surface)]/95 border border-[#E3D3B3] text-[13px] font-semibold text-[var(--veda-red-800)]">{x}</span>
          ))}
        </div>
      </Hero>

      <Section>
        <div className="grid gap-6 lg:grid-cols-[260px_1fr_300px] items-start">
          <aside className="hidden lg:block lg:sticky lg:top-[88px]">
            <ContentsPanel title={L("Contents", "विषय सूची", "Vishay suchi")} items={contents} />
          </aside>

          <div className="space-y-5 min-w-0">
            <NumberedBlock id="overview" n={1} title={L("Overview", "परिचय", "Parichay")}>
              <p className="text-[15px] text-[var(--veda-ink-700)] leading-relaxed">
                {L(
                  `${rashi.name.en} is the ${rashi.n}${["st", "nd", "rd"][rashi.n - 1] || "th"} sign of the sidereal zodiac, spanning ${rashi.degrees}. Its symbol is the ${rashi.symbol.en.toLowerCase()}, it is a ${rashi.modality.en.toLowerCase()} ${ELEMENTS[rashi.element].en.toLowerCase()} sign, and it is ruled by ${lord.name.en}.`,
                  `${rashi.name.hi} निरयण राशिचक्र की ${rashi.n}वीं राशि है, जिसका विस्तार ${rashi.degrees} है। इसका प्रतीक ${rashi.symbol.hi} है, यह ${rashi.modality.hi} स्वभाव की ${ELEMENTS[rashi.element].hi} राशि है और इसके स्वामी ${lord.name.hi} हैं।`,
                  `${rashi.name.en} nirayana rashichakra ki ${rashi.n}vi rashi hai (${rashi.degrees}). Iska prateek ${rashi.symbol.en} hai aur swami ${lord.name.en} hain.`,
                )}
              </p>
              <p className="mt-2 text-[14px] text-[#6B5A4A]">
                {L("In the Kalapurusha (cosmic body) it represents the", "कालपुरुष में यह इस अंग का प्रतिनिधित्व करती है:", "Kalapurusha mein yeh is ang ko darshati hai:")} <strong className="text-[var(--veda-ink-900)]">{t(rashi.body)}</strong>.
              </p>
            </NumberedBlock>

            <NumberedBlock id="nature" n={2} title={L("Nature & traits", "स्वभाव", "Swabhav")}>
              <p className="text-[15px] text-[var(--veda-ink-700)] leading-relaxed">{t(rashi.nature)}</p>
              <p className="mt-2 text-[13.5px] text-[#6B5A4A]">
                {L("A sign describes tendencies only. The full chart — lagna, Moon, aspects and dasha — decides how they show up.", "राशि केवल प्रवृत्ति बताती है। वास्तविक फल पूरी कुंडली — लग्न, चन्द्र, दृष्टि और दशा — से तय होता है।", "Rashi sirf pravritti batati hai; asli phal poori kundali se tay hota hai.")}
              </p>
            </NumberedBlock>

            <NumberedBlock id="lord" n={3} title={L("Ruling graha", "स्वामी ग्रह", "Swami graha")}>
              <Link to={`${BASE}/graha/${lord.slug}`} className="flex items-center gap-4 p-3 rounded-[12px] border border-[#E3D3B3] bg-white/60 hover:border-[var(--veda-gold-500)]">
                <GrahaToken graha={lord} size={48} />
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-[18px] font-bold text-[var(--veda-red-800)]">{t(lord.name)} · {lord.english}</span>
                  <span className="block text-[13.5px] text-[var(--veda-ink-700)] line-clamp-2">{t(lord.karaka)}</span>
                </span>
                <ArrowRight className="w-5 h-5 text-[var(--veda-red-800)] shrink-0" aria-hidden="true" />
              </Link>
            </NumberedBlock>

            <NumberedBlock id="nakshatras" n={4} title={L("Nakshatras in this sign", "इस राशि के नक्षत्र", "Is rashi ke nakshatra")}>
              <div className="grid gap-3 sm:grid-cols-3">
                {naks.map((n) => (
                  <Link key={n.n} to={`${BASE}/nakshatra#nakshatra-${n.n}`} className="p-3 rounded-[12px] border border-[#E3D3B3] bg-white/60 hover:border-[var(--veda-gold-500)]">
                    <span className="block text-[12px] font-bold text-[#B8893A]">{n.n}</span>
                    <span className="block font-bold text-[var(--veda-ink-900)]">{t(n.name)}</span>
                    <span className="block text-[12.5px] text-[#6B5A4A]">{t(RASHIS[n.startSign].name)} {n.startDeg} – {t(RASHIS[n.endSign].name)} {n.endDeg}</span>
                  </Link>
                ))}
              </div>
            </NumberedBlock>

            <NumberedBlock id="dignity" n={5} title={L("Exaltation & debility", "उच्च व नीच", "Uchcha aur neech")}>
              {ex || deb ? (
                <ul className="space-y-2 text-[15px] text-[var(--veda-ink-700)]">
                  {ex && <li><strong className="text-[var(--veda-red-800)]">{t(ex.name)}</strong> {L("is exalted (uchcha) here.", "यहाँ उच्च का होता है।", "yahan uchcha ka hota hai.")}</li>}
                  {deb && <li><strong className="text-[var(--veda-red-800)]">{t(deb.name)}</strong> {L("is debilitated (neecha) here.", "यहाँ नीच का होता है।", "yahan neech ka hota hai.")}</li>}
                </ul>
              ) : (
                <p className="text-[15px] text-[var(--veda-ink-700)]">{L("No graha is exalted or debilitated in this sign in the Parashari scheme (Rahu and Ketu are assigned differently by different texts).", "पाराशरी मत में इस राशि में कोई ग्रह उच्च या नीच नहीं होता (राहु-केतु के विषय में ग्रंथों में मतभेद है)।", "Parashari mat mein is rashi mein koi graha uchcha ya neech nahi hota.")}</p>
              )}
            </NumberedBlock>
          </div>

          <aside className="order-first lg:order-none space-y-5 lg:sticky lg:top-[88px]">
            <MaroonPanel title={L("Quick facts", "मुख्य तथ्य", "Mukhya tathya")}>
              <dl className="px-4 py-2">
                <FactRow label={L("Symbol", "प्रतीक", "Prateek")} value={t(rashi.symbol)} />
                <FactRow label={L("Lord", "स्वामी", "Swami")} value={t(lord.name)} />
                <FactRow label={L("Element", "तत्व", "Tattva")} value={t(ELEMENTS[rashi.element])} />
                <FactRow label={L("Quality", "स्वभाव", "Swabhav")} value={t(rashi.modality)} />
                <FactRow label={L("Gender", "लिंग", "Ling")} value={t(rashi.gender)} />
                <FactRow label={L("Direction", "दिशा", "Disha")} value={t(rashi.direction)} />
                <FactRow label={L("Sun transit", "सूर्य गोचर", "Surya gochar")} value={t(rashi.sunTransit)} />
              </dl>
            </MaroonPanel>
            <div className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-cream-150)] p-4 text-center">
              <p className="text-[12px] font-bold uppercase tracking-wide text-[#B8893A]">{L("Mantra of the lord", "स्वामी ग्रह मंत्र", "Swami graha mantra")}</p>
              <p className="mt-1 font-devanagari text-[18px] font-semibold text-[var(--veda-red-800)]">{lord.mantra}</p>
            </div>
          </aside>
        </div>

        <nav aria-label={L("More rashis", "अन्य राशियाँ", "Anya rashiyan")} className="mt-8 grid grid-cols-2 gap-3">
          <Link to={`${BASE}/rashi/${prev.slug}`} className="flex items-center gap-3 p-4 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)]">
            <ChevronLeft className="w-5 h-5 text-[var(--veda-red-800)] shrink-0" aria-hidden="true" />
            <span className="text-[26px] text-[var(--veda-red-800)]" aria-hidden="true">{glyph(prev.glyph)}</span>
            <span className="min-w-0">
              <span className="block text-[12px] text-[#6B5A4A]">{L("Previous", "पिछली", "Pichhli")}</span>
              <span className="block font-bold text-[var(--veda-ink-900)] truncate">{t(prev.name)}</span>
            </span>
          </Link>
          <Link to={`${BASE}/rashi/${next.slug}`} className="flex items-center justify-end gap-3 p-4 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)] text-right">
            <span className="min-w-0">
              <span className="block text-[12px] text-[#6B5A4A]">{L("Next", "अगली", "Agli")}</span>
              <span className="block font-bold text-[var(--veda-ink-900)] truncate">{t(next.name)}</span>
            </span>
            <span className="text-[26px] text-[var(--veda-red-800)]" aria-hidden="true">{glyph(next.glyph)}</span>
            <ChevronRight className="w-5 h-5 text-[var(--veda-red-800)] shrink-0" aria-hidden="true" />
          </Link>
        </nav>
      </Section>
    </div>
  );
}

/* --------------------------------- panchang --------------------------------- */

function PanchangPage() {
  const { lang, L, t } = useJ();
  const today = new Date();
  const vara = VARAS[today.getDay()];
  const varaLord = findGraha(vara.lord);
  const dateLabel = today.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return (
    <TopicShell
      slug="panchang"
      title={L("Panchang — the five limbs of time", "पञ्चांग — काल के पाँच अंग", "Panchang — kaal ke paanch ang")}
      subtitle={L(
        "Every Hindu calendar day is described by five elements: tithi, vara, nakshatra, yoga and karana.",
        "हर हिन्दू पंचांग दिवस पाँच तत्वों से जाना जाता है — तिथि, वार, नक्षत्र, योग और करण।",
        "Har din paanch tattvon se jaana jaata hai — tithi, vaar, nakshatra, yoga aur karan.",
      )}
    >
      <Section>
        <div className="grid gap-5 lg:grid-cols-[1fr_340px] items-start">
          <div className="rounded-[16px] border border-[var(--veda-gold-500)]/60 bg-[var(--veda-surface)] overflow-hidden shadow-[0_6px_20px_rgba(120,60,10,0.08)]">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[var(--veda-red-800)] text-white px-5 py-4">
              <div>
                <p className="text-[12px] uppercase tracking-wider text-[#FFD88A] font-bold">{L("Today", "आज", "Aaj")}</p>
                <p className="font-serif text-[19px] font-bold text-white">{dateLabel}</p>
              </div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-[13.5px] font-semibold">
                <Sunrise className="w-4 h-4" aria-hidden="true" /> {t(vara.name)} · {L("lord", "स्वामी", "swami")} {t(varaLord.name).split(" ")[0]}
              </span>
            </div>
            <div className="grid sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#EFE3CB]">
              {PANCHANGA_ANGAS.map((a) => (
                <a key={a.key} href={`#${a.key}`} className="flex sm:flex-col items-center gap-3 sm:gap-1.5 px-4 py-4 sm:text-center hover:bg-[var(--veda-cream-150)]">
                  <span className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-full bg-[#FFE9B0] text-[var(--veda-red-800)] text-[19px]" aria-hidden="true">{glyph(a.glyph)}</span>
                  <span className="font-serif text-[16px] font-bold text-[var(--veda-red-800)]">{t(a.name)}</span>
                  <span className="ml-auto sm:ml-0 text-[12.5px] text-[#6B5A4A]">{a.count}</span>
                </a>
              ))}
            </div>
            <p className="px-5 py-3 border-t border-[#EFE3CB] text-[13px] text-[#6B5A4A]">
              {L(
                "Tithi, nakshatra, yoga and karana change at different times of day and depend on your location, so check a local panchang for exact timings.",
                "तिथि, नक्षत्र, योग और करण दिन में अलग-अलग समय बदलते हैं और स्थान पर निर्भर हैं — सटीक समय के लिए स्थानीय पंचांग देखें।",
                "Tithi, nakshatra, yoga aur karan alag samay badalte hain aur sthaan par nirbhar hain — sahi samay ke liye sthaniya panchang dekhen.",
              )}
            </p>
          </div>
          <MaroonPanel title={L("Rahu Kaal today", "आज का राहुकाल", "Aaj ka Rahu Kaal")}>
            <dl className="px-4 py-2">
              <FactRow label={L("Rahu Kaal", "राहुकाल", "Rahu Kaal")} value={periodRange(DAY_PERIODS.rahu[today.getDay()])} />
              <FactRow label={L("Yamaganda", "यमगण्ड", "Yamaganda")} value={periodRange(DAY_PERIODS.yamaganda[today.getDay()])} />
              <FactRow label={L("Gulika", "गुलिक", "Gulika")} value={periodRange(DAY_PERIODS.gulika[today.getDay()])} />
            </dl>
            <p className="px-4 pb-3 text-[12px] text-[#6B5A4A]">{L("Assumes sunrise 6:00 and sunset 18:00. Shift by your local sunrise.", "सूर्योदय ६:०० व सूर्यास्त १८:०० मानकर। अपने स्थानीय सूर्योदय के अनुसार समायोजित करें।", "Suryoday 6:00 maan kar. Apne sthaniya suryoday ke hisaab se badlen.")}</p>
          </MaroonPanel>
        </div>

        <div className="mt-8 grid gap-5">
          {PANCHANGA_ANGAS.map((a, i) => (
            <NumberedBlock key={a.key} id={a.key} n={i + 1} title={`${t(a.name)}${lang === "hi" ? "" : ` · ${a.name.hi}`}`}>
              <p className="text-[15px] text-[var(--veda-ink-700)] leading-relaxed">{t(a.about)}</p>
              {a.key === "tithi" && (
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                  {TITHIS.map((x) => (
                    <span key={x.n} className="px-3 py-2 rounded-[10px] border border-[#E3D3B3] bg-white/60 text-[13px]"><span className="text-[#B8893A] font-bold mr-1">{x.n}</span>{t(x.name)}</span>
                  ))}
                  <span className="px-3 py-2 rounded-[10px] border border-[var(--veda-gold-500)] bg-[#FFF1D6] text-[13px] font-semibold">15 {L("Purnima", "पूर्णिमा", "Purnima")}</span>
                  <span className="px-3 py-2 rounded-[10px] border border-[var(--veda-gold-500)] bg-[#FFF1D6] text-[13px] font-semibold">30 {L("Amavasya", "अमावस्या", "Amavasya")}</span>
                </div>
              )}
              {a.key === "vara" && (
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                  {VARAS.map((v, vi) => {
                    const g = findGraha(v.lord);
                    return (
                      <Link key={v.english} to={`${BASE}/graha/${g.slug}`} className={`p-3 rounded-[12px] border text-center hover:border-[var(--veda-gold-500)] ${vi === today.getDay() ? "border-[var(--veda-red-800)] bg-[#FFF1D6]" : "border-[#E3D3B3] bg-white/60"}`}>
                        <GrahaToken graha={g} size={34} />
                        <span className="block mt-1.5 text-[13.5px] font-bold text-[var(--veda-ink-900)]">{t(v.name)}</span>
                        <span className="block text-[12px] text-[#6B5A4A]">{v.english}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
              {a.key === "nakshatra" && (
                <Link to={`${BASE}/nakshatra`} className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--veda-red-800)] hover:underline">
                  {L("See all 27 nakshatras", "सभी २७ नक्षत्र देखें", "Sabhi 27 nakshatra dekhen")} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
              {a.key === "yoga" && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {YOGAS_27.map((y) => (
                    <span key={y.n} className="px-3 py-1.5 rounded-full border border-[#E3D3B3] bg-white/60 text-[13px]"><span className="text-[#B8893A] font-bold mr-1">{y.n}</span>{t(y.name)}</span>
                  ))}
                </div>
              )}
              {a.key === "karana" && (
                <div className="mt-4 grid sm:grid-cols-2 gap-4">
                  {[["movable", L("Movable (chara) — 7", "चर करण — ७", "Chara karan — 7")], ["fixed", L("Fixed (sthira) — 4", "स्थिर करण — ४", "Sthira karan — 4")]].map(([k, lab]) => (
                    <div key={k}>
                      <p className="text-[12.5px] font-bold uppercase tracking-wide text-[#B8893A]">{lab}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {KARANAS[k].map(([en, hi]) => (
                          <span key={en} className="px-3 py-1.5 rounded-full border border-[#E3D3B3] bg-white/60 text-[13px]">{lang === "hi" ? hi : en}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </NumberedBlock>
          ))}
        </div>

        <div className="mt-8">
          <CtaBand
            title={L("Find the right time", "सही समय जानें", "Sahi samay jaanen")}
            text={L("See Brahma and Abhijit muhurta, Rahu Kaal by weekday and what to check for key samskaras.", "ब्रह्म व अभिजित मुहूर्त, वार अनुसार राहुकाल और प्रमुख संस्कारों के विचार देखें।", "Brahma aur Abhijit muhurta, Rahu Kaal aur sanskaron ke vichar dekhen.")}
            to={`${BASE}/muhurta`}
            label={L("Open Muhurta", "मुहूर्त देखें", "Muhurta dekhen")}
          />
        </div>
      </Section>
    </TopicShell>
  );
}

/* ---------------------------- muhurta / yoga-dosha ---------------------------- */

function TimingTabs({ current }) {
  const { L } = useJ();
  const tabs = [
    { slug: "muhurta", label: L("Muhurta", "मुहूर्त", "Muhurta") },
    { slug: "yoga-dosha", label: L("Yoga & Dosha", "योग व दोष", "Yoga aur Dosha") },
  ];
  return (
    <div role="tablist" className="inline-flex p-1 rounded-[12px] bg-[#FFF1D6] border border-[#E3D3B3] mb-6">
      {tabs.map((tb) => (
        <Link
          key={tb.slug}
          role="tab"
          aria-selected={tb.slug === current}
          to={`${BASE}/${tb.slug}`}
          className={`min-h-[40px] inline-flex items-center px-5 rounded-[9px] text-[14px] font-semibold transition-colors ${
            tb.slug === current ? "bg-[var(--veda-red-800)] text-white shadow-xs" : "text-[var(--veda-red-800)] hover:bg-[#FFE9B0]"
          }`}
        >
          {tb.label}
        </Link>
      ))}
    </div>
  );
}

function MuhurtaPage() {
  const { L, t } = useJ();
  const todayIdx = new Date().getDay();
  return (
    <TopicShell
      slug="muhurta"
      title={L("Muhurta — auspicious timing", "मुहूर्त — शुभ समय", "Muhurta — shubh samay")}
      subtitle={L(
        "A muhurta is 48 minutes — one thirtieth of a day. Muhurta shastra picks the right window to begin samskaras and new work.",
        "मुहूर्त ४८ मिनट का होता है — दिन का तीसवाँ भाग। मुहूर्त शास्त्र संस्कार और नए कार्य के लिए उचित समय चुनता है।",
        "Muhurta 48 minute ka hota hai — din ka teesvan bhaag. Sanskar aur naye kaam ke liye sahi samay chunta hai.",
      )}
    >
      <Section>
        <TimingTabs current="muhurta" />
        <div className="grid gap-4 sm:grid-cols-2">
          {MUHURTAS.map((m) => (
            <Card key={m.key} className="p-5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-[#FFE9B0] text-[var(--veda-red-800)]"><Clock className="w-5 h-5" aria-hidden="true" /></span>
                <h2 className="font-serif text-[19px] font-bold text-[var(--veda-red-800)]">{t(m.name)}</h2>
              </div>
              <p className="mt-3 text-[14.5px] text-[var(--veda-ink-900)] font-semibold">{t(m.when)}</p>
              <p className="mt-1 text-[14px] text-[var(--veda-ink-700)] leading-relaxed">{t(m.use)}</p>
            </Card>
          ))}
        </div>

        <div id="day-periods" className="scroll-mt-32 mt-10">
          <OrnateHeading
            title={L("Rahu Kaal, Yamaganda & Gulika", "राहुकाल, यमगण्ड व गुलिक", "Rahu Kaal, Yamaganda aur Gulika")}
            subtitle={L("Periods traditionally avoided for new beginnings. Times assume a 6:00 sunrise.", "नए कार्य के आरम्भ में परम्परागत रूप से वर्जित काल। समय ६:०० सूर्योदय मानकर।", "Naye kaam ke liye varjit kaal. Samay 6:00 suryoday maan kar.")}
          />
          <div className="rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-[14px]">
              <thead className="bg-[var(--veda-red-800)] text-white text-[13px]">
                <tr>
                  <th className="px-4 py-3">{L("Day", "वार", "Vaar")}</th>
                  <th className="px-4 py-3">{L("Rahu Kaal", "राहुकाल", "Rahu Kaal")}</th>
                  <th className="px-4 py-3">{L("Yamaganda", "यमगण्ड", "Yamaganda")}</th>
                  <th className="px-4 py-3">{L("Gulika", "गुलिक", "Gulika")}</th>
                </tr>
              </thead>
              <tbody>
                {VARAS.map((v, i) => (
                  <tr key={v.english} className={`border-t border-[#EFE3CB] ${i === todayIdx ? "bg-[#FFF1D6] font-semibold" : ""}`}>
                    <td className="px-4 py-3 text-[var(--veda-red-800)] font-semibold">{t(v.name)}{i === todayIdx && <span className="ml-2 text-[12px] uppercase tracking-wide text-[#B8893A]">{L("Today", "आज", "Aaj")}</span>}</td>
                    <td className="px-4 py-3">{periodRange(DAY_PERIODS.rahu[i])}</td>
                    <td className="px-4 py-3">{periodRange(DAY_PERIODS.yamaganda[i])}</td>
                    <td className="px-4 py-3">{periodRange(DAY_PERIODS.gulika[i])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10">
          <OrnateHeading
            title={L("What is checked for key samskaras", "प्रमुख संस्कारों में क्या देखा जाता है", "Pramukh sanskaron mein kya dekha jaata hai")}
            subtitle={L("General guidance only — an exact muhurta needs a jyotishi to read the panchang for your place and date.", "केवल सामान्य जानकारी — सटीक मुहूर्त के लिए ज्योतिषी आपके स्थान व तिथि का पंचांग देखते हैं।", "Sirf saamanya jaankari — sahi muhurta ke liye jyotishi se milen.")}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {EVENT_MUHURTA.map((e, i) => (
              <NumberedBlock key={e.key} id={`event-${e.key}`} n={i + 1} title={t(e.name)}>
                <p className="text-[14.5px] text-[var(--veda-ink-700)] leading-relaxed">{t(e.checks)}</p>
              </NumberedBlock>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <CtaBand
            title={L("Understand the panchang first", "पहले पंचांग समझें", "Pehle panchang samjhen")}
            text={L("Every muhurta is read from tithi, vara, nakshatra, yoga and karana.", "हर मुहूर्त तिथि, वार, नक्षत्र, योग और करण से देखा जाता है।", "Har muhurta tithi, vaar, nakshatra, yoga aur karan se dekha jaata hai.")}
            to={`${BASE}/panchang`}
            label={L("Open Panchang", "पंचांग देखें", "Panchang dekhen")}
          />
        </div>
      </Section>
    </TopicShell>
  );
}

function YogaDoshaPage() {
  const { L, t } = useJ();
  return (
    <TopicShell
      slug="yoga-dosha"
      title={L("Yoga & Dosha", "योग व दोष", "Yoga aur Dosha")}
      subtitle={L(
        "Yogas are planetary combinations that strengthen a chart; doshas are combinations read as obstacles. Both are judged in the context of the whole kundali.",
        "योग ग्रहों के वे संयोग हैं जो कुंडली को बल देते हैं; दोष बाधा माने जाने वाले संयोग हैं। दोनों का विचार पूरी कुंडली के संदर्भ में होता है।",
        "Yoga kundali ko bal dene wale sanyog hain; dosha baadha maane jaate hain. Dono poori kundali ke sandarbh mein dekhe jaate hain.",
      )}
    >
      <Section>
        <TimingTabs current="yoga-dosha" />
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-[24px] font-bold text-[var(--veda-red-800)] mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2F7D32]" aria-hidden="true" /> {L("Auspicious yogas", "शुभ योग", "Shubh yoga")}
            </h2>
            <div className="space-y-3">
              {YOGAS_CHART.map((y) => (
                <Card key={y.key} className="p-5">
                  <div id={y.key} className="scroll-mt-32">
                    <h3 className="font-serif text-[18px] font-bold text-[var(--veda-red-800)]">{t(y.name)}</h3>
                    <p className="mt-1.5 text-[14px] text-[var(--veda-ink-900)]"><span className="font-semibold">{L("Formed by", "निर्माण", "Nirmaan")}:</span> {t(y.rule)}</p>
                    <p className="mt-1 text-[14px] text-[var(--veda-ink-700)]"><span className="font-semibold">{L("Result", "फल", "Phal")}:</span> {t(y.effect)}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-serif text-[24px] font-bold text-[var(--veda-red-800)] mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B91C1C]" aria-hidden="true" /> {L("Common doshas", "प्रमुख दोष", "Pramukh dosha")}
            </h2>
            <div className="space-y-3">
              {DOSHAS.map((d) => (
                <Card key={d.key} className="p-5">
                  <div id={d.key} className="scroll-mt-32">
                    <h3 className="font-serif text-[18px] font-bold text-[var(--veda-red-800)]">{t(d.name)}</h3>
                    <p className="mt-1.5 text-[14px] text-[var(--veda-ink-900)]"><span className="font-semibold">{L("When", "कब", "Kab")}:</span> {t(d.rule)}</p>
                    <p className="mt-1 text-[14px] text-[var(--veda-ink-700)]">{t(d.note)}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
        <Note>{L(
          "This page explains how classical yogas and doshas are defined. It is not a reading — whether one applies, and how strongly, depends on the full chart.",
          "यह पृष्ठ बताता है कि शास्त्रीय योग और दोष कैसे परिभाषित होते हैं। यह फलादेश नहीं है — कोई योग या दोष लागू है या नहीं, यह पूरी कुंडली पर निर्भर है।",
          "Yeh page sirf paribhasha batata hai, phaladesh nahi — poori kundali dekhna zaroori hai.",
        )}</Note>
        <div className="mt-8">
          <CtaBand
            title={L("Learn the twelve bhavas", "बारह भाव जानें", "Baarah bhava jaanen")}
            text={L("Yogas and doshas are read by house — start with the kundli basics.", "योग और दोष भावों से देखे जाते हैं — कुंडली के मूल से शुरू करें।", "Yoga aur dosha bhavon se dekhe jaate hain — kundali basics se shuru karen.")}
            to={`${BASE}/bhava`}
            label={L("Kundli basics", "कुंडली भाव", "Kundli basics")}
          />
        </div>
      </Section>
    </TopicShell>
  );
}

/* --------------------------------- routes -------------------------------- */

export function JyotishaRashiRoute() {
  const { article } = useParams();
  const rashi = findRashi(article);
  return rashi ? <RashiDetailPage rashi={rashi} /> : <RashiNotFound />;
}

const TOPIC_PAGES = { graha: GrahaListPage, rashi: RashiListPage, nakshatra: NakshatraListPage, bhava: BhavaListPage, panchang: PanchangPage, muhurta: MuhurtaPage, "yoga-dosha": YogaDoshaPage };

/** Used for the four fixed topic routes (/library/jyotisha/graha|rashi|nakshatra|bhava). */
export function JyotishaTopicRoute({ topic }) {
  const Page = TOPIC_PAGES[topic] || GrahaListPage;
  return <Page />;
}

/** /library/jyotisha/graha/:article — one profile per graha. */
export function JyotishaGrahaRoute() {
  const { article = "" } = useParams();
  const graha = findGraha(article);
  return graha ? <GrahaDetailPage graha={graha} /> : <GrahaNotFound />;
}

function GrahaNotFound() {
  const { L, t } = useJ();
  return (
    <div className="bg-[var(--veda-cream-100)] min-h-[70vh] text-[var(--veda-ink-900)]">
      <Section>
        <Card className="p-8 sm:p-10 text-center max-w-[720px] mx-auto">
          <h1 className="font-serif text-[28px] font-bold text-[var(--veda-red-800)]">{L("Graha not found", "ग्रह नहीं मिला", "Graha nahi mila")}</h1>
          <p className="mt-2 text-[15px] text-[#6B5A4A]">{L("Choose one of the nine:", "नौ में से कोई चुनें:", "Nau mein se koi chunen:")}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {GRAHAS.map((g) => (
              <Link key={g.slug} to={`${BASE}/graha/${g.slug}`} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E3D3B3] bg-white hover:border-[var(--veda-gold-500)] text-[14px] font-semibold text-[var(--veda-red-800)]">
                <span style={{ color: g.color }} aria-hidden="true">{glyph(g.glyph)}</span>{t(g.name).split(" ")[0]}
              </Link>
            ))}
          </div>
        </Card>
      </Section>
    </div>
  );
}

function RashiNotFound() {
  const { L, t } = useJ();
  return (
    <div className="bg-[var(--veda-cream-100)] min-h-[70vh] text-[var(--veda-ink-900)]">
      <Section>
        <Card className="p-8 sm:p-10 text-center max-w-[720px] mx-auto">
          <h1 className="font-serif text-[28px] font-bold text-[var(--veda-red-800)]">{L("Rashi not found", "राशि नहीं मिली", "Rashi nahi mili")}</h1>
          <p className="mt-2 text-[15px] text-[#6B5A4A]">{L("Choose one of the twelve:", "बारह में से कोई चुनें:", "Baarah mein se koi chunen:")}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {RASHIS.map((r) => (
              <Link key={r.n} to={`${BASE}/rashi/${RASHI_SLUGS[r.n - 1]}`} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E3D3B3] bg-white hover:border-[var(--veda-gold-500)] text-[14px] font-semibold text-[var(--veda-red-800)]">
                <span aria-hidden="true">{glyph(r.glyph)}</span>{t(r.name)}
              </Link>
            ))}
          </div>
        </Card>
      </Section>
    </div>
  );
}

export default JyotishaHubPage;
