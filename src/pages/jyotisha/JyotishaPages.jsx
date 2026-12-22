import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, Copy, Search, Sparkles, X } from "lucide-react";
import SEO from "../../components/common/SEO.jsx";
import Breadcrumb from "../../components/library/Breadcrumb.jsx";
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
} from "../../data/jyotishaData.js";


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
    <section className="relative overflow-hidden border-b border-[#E3D3B3]">
      <div className="absolute inset-y-0 right-0 w-full md:w-[58%]" aria-hidden="true">
        <img src={bannerJyotisha} alt="" className="w-full h-full object-cover object-center" />
        <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,#FEF7E7_0%,rgba(254,247,231,0.88)_18%,rgba(254,247,231,0)_42%)]" />
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-[#FEF7E7]/90 via-[#FEF7E7]/78 to-[#FEF7E7]/60" />
      </div>
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-5 pb-12 sm:pb-16">
        <Breadcrumb items={crumbs} />
        <div className="mt-6 flex flex-col md:flex-row md:items-end gap-6">
          <div className="max-w-[480px] flex-1">
            {eyebrow && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE9B0] border border-[#D9A441] text-[#7E0F15] text-[12.5px] font-bold">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {eyebrow}
              </span>
            )}
            <h1 className="mt-3 font-serif text-[34px] sm:text-[48px] font-bold text-[#7E0F15] leading-[1.1]!">{title}</h1>
            <div className="mt-3 flex items-center gap-3 text-[#B8893A]" aria-hidden="true">
              <span className="h-px w-12 bg-[#D9A441]" />
              <span>❦</span>
              <span className="h-px w-12 bg-[#D9A441]" />
            </div>
            {subtitle && <p className="mt-3 text-[15px] sm:text-[16.5px] text-[#3A2A1E] leading-relaxed">{subtitle}</p>}
            {children}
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
      className="inline-flex items-center justify-center rounded-full text-white shadow-[0_3px_10px_rgba(120,60,10,0.2)] ring-2 ring-[#FFF9EF] shrink-0"
      style={{ width: size, height: size, background: `radial-gradient(circle at 30% 30%, ${graha.color}cc, ${graha.color})`, fontSize: size * 0.48 }}
      aria-hidden="true"
    >
      {glyph(graha.glyph)}
    </span>
  );
}

function Card({ children, className = "", to }) {
  const cls = `block rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] shadow-[0_2px_10px_rgba(120,60,10,0.06)] ${
    to ? "hover:border-[#D9A441] hover:shadow-[0_8px_22px_rgba(120,60,10,0.12)] transition-all" : ""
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
        active ? "bg-[#7E0F15] border-[#7E0F15] text-white" : "bg-[#FFF9EF] border-[#E3D3B3] text-[#7E0F15] hover:border-[#D9A441]"
      }`}
    >
      {children}
    </button>
  );
}

function Note({ children }) {
  return (
    <p className="mt-6 text-[13.5px] text-[#6B5A4A] leading-relaxed border-l-2 border-[#D9A441] pl-3">{children}</p>
  );
}

function RelatedArticles() {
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
  return (
    <Section id="articles">
      <OrnateHeading
        title={L("Articles on Jyotisha", "ज्योतिष पर लेख", "Jyotish par lekh")}
        subtitle={L("Longer reads from our Articles section.", "हमारे आलेख खंड से विस्तृत लेख।", "Hamare Articles section se vistrit lekh.")}
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((b) => (
          <Link key={b.slug || b.id} to={articleHref(b)} className="group rounded-[16px] overflow-hidden border border-[#E3D3B3] bg-[#FFF9EF] hover:border-[#D9A441] hover:shadow-[0_8px_22px_rgba(120,60,10,0.12)] transition-all">
            <span className="block h-[170px] overflow-hidden bg-[#2A1A12]">
              <img
                src={b.featuredImage || topicImage(b.category)}
                onError={(e) => { e.currentTarget.src = topicImage(b.category); }}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </span>
            <span className="block p-5">
              <span className="block font-serif text-[18px] font-bold text-[#7E0F15] leading-snug line-clamp-2">{pickField(b, "title", lang)}</span>
              <span className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-[#7E0F15]">
                {L("Read", "पढ़ें", "Padhen")} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-6 flex justify-center">
        <SecondaryButton to="/library/articles?category=Vedic%20Astrology">{L("All Jyotisha articles", "सभी ज्योतिष लेख", "Sabhi Jyotish lekh")}</SecondaryButton>
      </div>
    </Section>
  );
}

function TopicSwitcher({ current }) {
  const { t } = useJ();
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 -mt-7 relative z-10">
      <div className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] sm:grid sm:grid-cols-4 sm:overflow-visible">
        {JYOTISHA_TOPICS.map((tp) => {
          const active = tp.slug === current;
          return (
            <Link
              key={tp.slug}
              to={`${BASE}/${tp.slug}`}
              aria-current={active ? "page" : undefined}
              className={`shrink-0 w-[150px] sm:w-auto flex items-center gap-3 px-4 py-3 rounded-[14px] border bg-[#FFF9EF] transition-all ${
                active ? "border-[#7E0F15] ring-2 ring-[#7E0F15] shadow-[0_8px_20px_rgba(126,15,21,0.18)]" : "border-[#E3D3B3] hover:border-[#D9A441] shadow-[0_2px_8px_rgba(120,60,10,0.08)]"
              }`}
            >
              <span className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#FFE9B0] text-[#7E0F15] text-[18px]" aria-hidden="true">{glyph(tp.glyph)}</span>
              <span className="min-w-0">
                <span className={`block text-[14px] font-bold leading-tight ${active ? "text-[#7E0F15]" : "text-[#2A1A12]"}`}>{t(tp.name)}</span>
                <span className="block text-[12px] text-[#6B5A4A]">{tp.count}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function FactRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4 py-2.5 border-b border-[#EFE3CB] last:border-0">
      <dt className="text-[13.5px] text-[#6B5A4A]">{label}</dt>
      <dd className="text-[14px] font-semibold text-[#2A1A12] text-right">{value}</dd>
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
      out.push({ key: `r-${r.n}`, to: `${BASE}/rashi#rashi-${r.n}`, label: lang === "hi" ? r.name.hi : `${r.name.en} (${r.english})`, kind: lang === "hi" ? "राशि" : "Rashi" }));
    NAKSHATRAS.forEach((n) => has(n.name.en, n.name.hi) &&
      out.push({ key: `n-${n.n}`, to: `${BASE}/nakshatra#nakshatra-${n.n}`, label: lang === "hi" ? n.name.hi : n.name.en, kind: lang === "hi" ? "नक्षत्र" : "Nakshatra" }));
    BHAVAS.forEach((b) => has(b.name.en, b.name.hi, b.about.en, b.about.hi) &&
      out.push({ key: `b-${b.n}`, to: `${BASE}/bhava#bhava-${b.n}`, label: lang === "hi" ? `${b.n}. ${b.name.hi}` : `${b.n}. ${b.name.en}`, kind: lang === "hi" ? "भाव" : "Bhava" }));
    return out.slice(0, 8);
  }, [q, lang]);
}

export function JyotishaHubPage() {
  const { lang, L, t } = useJ();
  const [q, setQ] = useState("");
  const results = useJyotishaSearch(q, lang);
  const title = L("Jyotisha", "ज्योतिष शास्त्र", "Jyotish Shastra");
  const subtitle = L(
    "The Vedanga of time — the nine grahas, twelve rashis, 27 nakshatras and twelve bhavas, explained clearly.",
    "काल का वेदाङ्ग — नवग्रह, बारह राशियाँ, सत्ताईस नक्षत्र और बारह भाव, सरल भाषा में।",
    "Kaal ka Vedanga — 9 graha, 12 rashi, 27 nakshatra aur 12 bhava, saral bhasha mein.",
  );

  return (
    <div className="bg-[#FEF7E7] min-h-screen text-[#2A1A12]">
      <SEO title={`${title} | Veda Library`} description={subtitle} canonical={BASE} />
      <Hero
        crumbs={[{ label: L("Library", "पुस्तकालय", "Library"), path: "/library" }, { label: title }]}
        eyebrow={L("Vedanga · The eye of the Veda", "वेदाङ्ग · वेद का नेत्र", "Vedanga · Ved ka netra")}
        title={title}
        subtitle={subtitle}
      >
        <p className="mt-4 font-devanagari text-[17px] text-[#7E0F15] font-semibold">ज्योतिषामयनं चक्षुः</p>
        <div className="mt-5 relative flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#B8893A] pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label={L("Search grahas, rashis, nakshatras", "ग्रह, राशि, नक्षत्र खोजें", "Graha, rashi, nakshatra khojen")}
              placeholder={L("Search Jyotisha topics…", "ज्योतिष विषय खोजें…", "Jyotish vishay khojen…")}
              className="w-full min-h-[48px] pl-12 pr-10 rounded-[10px] bg-[#FFFDF8] border border-[#E3D3B3] text-[15px] placeholder:text-[#8B7A68] shadow-[0_4px_14px_rgba(120,60,10,0.08)] focus:outline-none focus:ring-2 focus:ring-[#D9A441] font-devanagari [&::-webkit-search-cancel-button]:hidden"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label={L("Clear", "साफ़ करें", "Saaf karen")} className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-full text-[#8B7A68] hover:text-[#2A1A12] cursor-pointer">
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => { if (results[0]) window.location.href = results[0].to; }}
            className="min-h-[48px] px-6 rounded-[10px] bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[14.5px] font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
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
                      <Link to={r.to} className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-[#FFF6E0] border-b border-[#F3E8D3] last:border-0">
                        <span className="text-[15px] font-semibold text-[#2A1A12]">{r.label}</span>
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

      <TopicSwitcher current={null} />

      <InPageNav
        label={L("On this page", "इस पृष्ठ पर", "Is page par")}
        items={[
          { href: "#branches", label: L("Three branches", "तीन स्कन्ध", "Teen skandha") },
          { href: "#navagraha", label: L("Navagraha", "नवग्रह", "Navagraha") },
          { href: "#rashi", label: L("Rashi", "राशि", "Rashi") },
          { href: "#faq", label: L("FAQ", "प्रश्नोत्तर", "FAQ") },
          { href: "#related", label: L("Related", "संबंधित", "Related") },
        ]}
      />

      <Section id="branches">
        <OrnateHeading
          title={L("The three branches of Jyotisha", "ज्योतिष के तीन स्कन्ध", "Jyotish ke teen skandha")}
          subtitle={L("Classical Jyotisha is traditionally divided into three skandhas.", "शास्त्रीय ज्योतिष परंपरागत रूप से तीन स्कन्धों में विभक्त है।", "Shastriya Jyotish teen skandhon mein bata hai.")}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {SKANDHAS.map((s, i) => (
            <Card key={s.key} className="p-6">
              <span className="inline-flex w-9 h-9 items-center justify-center rounded-full bg-[#7E0F15] text-white font-bold">{i + 1}</span>
              <h3 className="mt-4 font-serif text-[22px] font-bold text-[#7E0F15]">{t(s.name)}</h3>
              <p className="mt-2 text-[14.5px] text-[#3A2A1E] leading-relaxed">{t(s.about)}</p>
              <p className="mt-4 pt-3 border-t border-[#EFE3CB] text-[13px] text-[#6B5A4A]">
                <BookOpen className="inline w-4 h-4 mr-1.5 -mt-0.5 text-[#B8893A]" aria-hidden="true" />
                {L("Key text", "प्रमुख ग्रंथ", "Pramukh granth")}: <span className="font-semibold text-[#2A1A12]">{t(s.text)}</span>
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <div className="bg-[#FFF6E0] border-y border-[#E3D3B3]">
        <Section id="navagraha">
          <OrnateHeading
            title={L("Navagraha", "नवग्रह", "Navagraha")}
            subtitle={L("Select a graha to see its signs, nakshatras, dasha and significations.", "किसी ग्रह को चुनें — उसकी राशि, नक्षत्र, दशा और कारकत्व देखें।", "Kisi graha ko chunen — uski rashi, nakshatra, dasha aur karakatva dekhen.")}
          />
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
            {GRAHAS.map((g) => (
              <Link key={g.slug} to={`${BASE}/graha/${g.slug}`} className="group flex flex-col items-center text-center p-3 rounded-[14px] hover:bg-[#FFF9EF] transition-colors">
                <GrahaToken graha={g} size={56} />
                <span className="mt-2 text-[14.5px] font-bold text-[#2A1A12] group-hover:text-[#7E0F15] leading-tight">{lang === "hi" ? g.name.hi : g.name.en.split(" ")[0]}</span>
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
          {RASHIS.map((r) => (
            <Link key={r.n} to={`${BASE}/rashi#rashi-${r.n}`} className="flex items-center gap-3 p-3 rounded-[14px] border border-[#E3D3B3] bg-[#FFF9EF] hover:border-[#D9A441] transition-colors">
              <span className="text-[26px] text-[#7E0F15] w-8 text-center" aria-hidden="true">{glyph(r.glyph)}</span>
              <span className="min-w-0">
                <span className="block text-[14.5px] font-bold text-[#2A1A12] leading-tight">{lang === "hi" ? r.name.hi : r.name.en}</span>
                <span className="block text-[12px] text-[#6B5A4A] truncate">{lang === "hi" ? `स्वामी: ${grahaName(r.lord, "hi")}` : r.english}</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <SecondaryButton to={`${BASE}/nakshatra`}>{L("27 nakshatras", "२७ नक्षत्र", "27 nakshatra")}</SecondaryButton>
          <SecondaryButton to={`${BASE}/bhava`}>{L("12 bhavas", "१२ भाव", "12 bhava")}</SecondaryButton>
        </div>
      </Section>

      {/* Popular Searches (matching Reference Image 2) */}
      <Section className="pt-0">
        <OrnateHeading title={L("Popular Searches", "लोकप्रिय खोज")} />
        <div className="flex flex-wrap justify-center gap-2.5">
          {[
            { label: L("Aries (Mesha)", "मेष राशि"), to: `${BASE}/rashi#rashi-1` },
            { label: L("Taurus (Vrishabha)", "वृषभ राशि"), to: `${BASE}/rashi#rashi-2` },
            { label: L("Gemini (Mithuna)", "मिथुन राशि"), to: `${BASE}/rashi#rashi-3` },
            { label: L("Shani (Saturn)", "शनि ग्रह"), to: `${BASE}/graha/shani` },
            { label: L("Rohini Nakshatra", "रोहिणी नक्षत्र"), to: `${BASE}/nakshatra#nakshatra-4` },
            { label: L("Kendra Bhavas", "केन्द्र भाव"), to: `${BASE}/bhava` },
          ].map((chip) => (
            <Link
              key={chip.to}
              to={chip.to}
              className="inline-flex items-center px-4 py-2 rounded-full border border-[#E3D3B3] bg-[#FFF9EF] text-[13.5px] font-semibold text-[#7E0F15] hover:border-[#D9A441] hover:bg-[#FFF6E0] transition-colors"
            >
              {chip.label}
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-[16px] border border-[#E3D3B3] bg-[#FFF6E0] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_2px_10px_rgba(120,60,10,0.06)]">
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 rounded-full bg-[#FFE9B0] border border-[#D9A441] text-[#7E0F15] inline-flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-serif text-[19px] sm:text-[21px] font-bold text-[#7E0F15]">
                {L("Ancient Knowledge for a Harmonious Life", "सामंजस्यपूर्ण जीवन के लिए प्राचीन ज्ञान")}
              </h3>
              <p className="text-[13.5px] sm:text-[14px] text-[#5A4636]">
                {L("Explore Jyotisha and align with cosmic rhythms.", "ज्योतिष शास्त्र को जानें और ब्रह्माण्डीय लय से जुड़ें।")}
              </p>
            </div>
          </div>
          <Link
            to="/library"
            className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-[10px] bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[14px] font-semibold transition-colors shrink-0"
          >
            {L("Explore Library", "पुस्तकालय देखें")}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      <RelatedArticles />

      <Section id="faq">
        <OrnateHeading title={L("Common questions", "सामान्य प्रश्न", "Aam sawal")} />
        <div className="max-w-[820px] mx-auto space-y-3">
          {JYOTISHA_FAQS.map((f, i) => (
            <details key={i} className="group rounded-[14px] border border-[#E3D3B3] bg-[#FFF9EF] open:border-[#D9A441]">
              <summary className="list-none cursor-pointer flex items-center justify-between gap-4 px-5 py-4 font-semibold text-[15.5px] text-[#2A1A12] [&::-webkit-details-marker]:hidden">
                {t(f.q)}
                <ChevronDown className="w-5 h-5 text-[#B8893A] shrink-0 group-open:rotate-180 transition-transform" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 text-[14.5px] text-[#3A2A1E] leading-relaxed">{t(f.a)}</p>
            </details>
          ))}
        </div>
      </Section>

      <div className="border-t border-[#E3D3B3] bg-[#FFF6E0]">
        <Section id="related">
          <OrnateHeading title={L("Continue exploring", "आगे पढ़ें", "Aage padhen")} />
          <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
            {[
              { to: "/library/vedanga", img: cardPratishakhya, label: L("The six Vedangas", "षड् वेदाङ्ग", "Chhah Vedanga") },
              { to: "/library/vastu", img: cardVastu, label: L("Vastu Shastra", "वास्तु शास्त्र", "Vastu Shastra") },
              { to: "/library/mantra-stotra/all?q=navagraha", img: cardMantra, label: L("Mantras & Stotras", "मंत्र व स्तोत्र", "Mantra aur Stotra") },
              { to: "/library/articles?category=Vedic%20Astrology", img: cardArticles, label: L("Astrology articles", "ज्योतिष लेख", "Jyotish lekh") },
            ].map((c) => (
              <Link key={c.to} to={c.to} className="group rounded-[14px] overflow-hidden border border-[#E3D3B3] bg-[#FFF9EF] hover:border-[#D9A441] transition-colors">
                <span className="block h-[110px] overflow-hidden bg-[#2A1A12]">
                  <img src={c.img} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </span>
                <span className="flex items-center justify-between gap-2 px-4 py-3 text-[14px] font-semibold text-[#7E0F15]">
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
      box.classList.add("ring-2", "ring-[#D9A441]");
      setTimeout(() => box.classList.remove("ring-2", "ring-[#D9A441]"), 2400);
    }, 350);
    return () => clearTimeout(timer);
  }, [hash]);
}

function TopicShell({ slug, title, subtitle, children }) {
  const { L } = useJ();
  useHashScroll();
  return (
    <div className="bg-[#FEF7E7] min-h-screen text-[#2A1A12]">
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
                  <h2 className="font-serif text-[20px] font-bold text-[#7E0F15] leading-tight">{t(g.name)}</h2>
                  <p className="text-[13px] text-[#6B5A4A]">{g.english}</p>
                </div>
              </div>
              <p className="mt-3 text-[14px] text-[#3A2A1E] leading-relaxed line-clamp-2">{t(g.karaka)}</p>
              <dl className="mt-3">
                <FactRow label={L("Own sign", "स्वराशि", "Swarashi")} value={t(g.own)} />
                <FactRow label={L("Exalted in", "उच्च", "Uchcha")} value={t(g.exalted)} />
                <FactRow label={L("Mahadasha", "महादशा", "Mahadasha")} value={`${g.dasha} ${L("years", "वर्ष", "varsh")}`} />
              </dl>
              <span className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-[#7E0F15]">
                {L("Full profile", "पूरा परिचय", "Poora parichay")} <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </span>
            </Card>
          ))}
        </div>
      </Section>

      <div className="bg-[#FFF6E0] border-y border-[#E3D3B3]">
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
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((r) => {
            const lord = findGraha(r.lord);
            const naks = NAKSHATRAS.filter((n) => n.startSign === r.n - 1 || n.endSign === r.n - 1);
            return (
              <Card key={r.n} className="p-5 scroll-mt-36">
                <div id={`rashi-${r.n}`} className="scroll-mt-36 flex items-center gap-4">
                  <span className="w-14 h-14 inline-flex items-center justify-center rounded-full bg-[#FFE9B0] text-[#7E0F15] text-[28px]" aria-hidden="true">{glyph(r.glyph)}</span>
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-wide text-[#B8893A]">{L("Sign", "राशि", "Rashi")} {r.n}</p>
                    <h2 className="font-serif text-[21px] font-bold text-[#7E0F15] leading-tight">{t(r.name)}</h2>
                    <p className="text-[13px] text-[#6B5A4A]">{r.english} · {(r.n - 1) * 30}°–{r.n * 30}°</p>
                  </div>
                </div>
                <dl className="mt-3">
                  <FactRow
                    label={L("Ruling graha", "स्वामी", "Swami")}
                    value={<Link to={`${BASE}/graha/${lord.slug}`} className="text-[#7E0F15] hover:underline">{t(lord.name)}</Link>}
                  />
                  <FactRow label={L("Element", "तत्व", "Tattva")} value={t(ELEMENTS[r.element])} />
                  <FactRow label={L("Nakshatras", "नक्षत्र", "Nakshatra")} value={naks.map((n) => t(n.name)).join(", ")} />
                </dl>
              </Card>
            );
          })}
        </div>
        <Note>{L("Western zodiac names are given for orientation only; the sidereal signs fall about 24° earlier than the tropical ones.", "पाश्चात्य नाम केवल पहचान के लिए हैं; निरयण राशियाँ सायन राशियों से लगभग २४° पीछे हैं।", "Western naam sirf pehchaan ke liye hain; nirayana rashiyan tropical se lagbhag 24° peeche hain.")}</Note>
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
              className="w-full min-h-[42px] pl-10 pr-4 rounded-full bg-white border border-[#E3D3B3] text-[14.5px] focus:outline-none focus:ring-2 focus:ring-[#D9A441] font-devanagari"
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
            <button type="button" onClick={() => { setQ(""); setLord("all"); }} className="mt-3 text-[14px] font-semibold text-[#7E0F15] underline cursor-pointer">{L("Clear filters", "फ़िल्टर हटाएँ", "Filter hataen")}</button>
          </Card>
        ) : (
          <>
            <div className="hidden md:block rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] overflow-hidden">
              <table className="w-full text-left text-[14.5px]">
                <thead className="bg-[#FFF1D6] text-[12.5px] uppercase tracking-wide text-[#7E0F15]">
                  <tr>
                    <th className="px-5 py-3 w-14">#</th>
                    <th className="px-5 py-3">{L("Nakshatra", "नक्षत्र", "Nakshatra")}</th>
                    <th className="px-5 py-3">{L("Lord", "स्वामी", "Swami")}</th>
                    <th className="px-5 py-3">{L("Span", "विस्तार", "Vistar")}</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((n) => {
                    const g = findGraha(n.lord);
                    return (
                      <tr id={`nakshatra-${n.n}`} key={n.n} className="border-t border-[#EFE3CB] scroll-mt-36 target:bg-[#FFF1D6]">
                        <td className="px-5 py-3 text-[#6B5A4A]">{n.n}</td>
                        <td className="px-5 py-3 font-semibold text-[#2A1A12]">{t(n.name)}{lang !== "hi" && <span className="ml-2 font-devanagari font-normal text-[#6B5A4A]">{n.name.hi}</span>}</td>
                        <td className="px-5 py-3">
                          <Link to={`${BASE}/graha/${g.slug}`} className="inline-flex items-center gap-2 text-[#7E0F15] font-semibold hover:underline">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ background: g.color }} aria-hidden="true" />
                            {t(g.name).split(" ")[0]}
                          </Link>
                        </td>
                        <td className="px-5 py-3 text-[#3A2A1E]">{sign(n.startSign)} {n.startDeg} – {sign(n.endSign)} {n.endDeg}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="md:hidden space-y-3">
              {list.map((n) => {
                const g = findGraha(n.lord);
                return (
                  <Card key={n.n} className="p-4">
                    <div id={`nakshatra-${n.n}`} className="scroll-mt-36 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[12px] font-bold text-[#B8893A]">{n.n}</p>
                        <p className="font-serif text-[18px] font-bold text-[#7E0F15]">{t(n.name)}</p>
                        <p className="text-[13px] text-[#6B5A4A]">{sign(n.startSign)} {n.startDeg} – {sign(n.endSign)} {n.endDeg}</p>
                      </div>
                      <Link to={`${BASE}/graha/${g.slug}`} className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E3D3B3] text-[13px] font-semibold text-[#7E0F15]">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ background: g.color }} aria-hidden="true" />
                        {t(g.name).split(" ")[0]}
                      </Link>
                    </div>
                  </Card>
                );
              })}
            </div>
          </>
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
                  <span className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-[#7E0F15] text-white font-serif text-[20px] font-bold">{b.n}</span>
                  <h2 className="font-serif text-[20px] font-bold text-[#7E0F15] leading-tight">{t(b.name)}</h2>
                </div>
                <p className="mt-3 text-[14.5px] text-[#3A2A1E] leading-relaxed">{t(b.about)}</p>
                {tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tags.map((x) => (
                      <span key={x.key} className="px-2.5 py-0.5 rounded-full bg-[#FFF1D6] border border-[#E3D3B3] text-[12px] font-semibold text-[#7E0F15]">{x.name}</span>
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
    <div className="bg-[#FEF7E7] min-h-screen text-[#2A1A12]">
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
          <button type="button" onClick={copy} className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-white border border-[#E3D3B3] text-[#7E0F15] font-semibold hover:border-[#D9A441] cursor-pointer">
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
              <h2 className="font-serif text-[22px] font-bold text-[#7E0F15]">{L("Significations (karakatva)", "कारकत्व", "Karakatva")}</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {t(graha.karaka).split(/,\s*/).map((k) => k.charAt(0).toUpperCase() + k.slice(1)).map((k) => (
                  <span key={k} className="px-3 py-1 rounded-full bg-[#FFF1D6] border border-[#E3D3B3] text-[14px] font-semibold text-[#2A1A12]">{k}</span>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-serif text-[22px] font-bold text-[#7E0F15]">{L("Signs ruled", "स्वामित्व वाली राशियाँ", "Swamitva ki rashiyan")}</h2>
              {ruled.length ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {ruled.map((r) => (
                    <Link key={r.n} to={`${BASE}/rashi#rashi-${r.n}`} className="flex items-center gap-3 p-3 rounded-[12px] border border-[#E3D3B3] hover:border-[#D9A441] bg-white/60">
                      <span className="text-[26px] text-[#7E0F15]" aria-hidden="true">{glyph(r.glyph)}</span>
                      <span>
                        <span className="block font-bold">{t(r.name)}</span>
                        <span className="block text-[12.5px] text-[#6B5A4A]">{r.english} · {t(ELEMENTS[r.element])}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-[14.5px] text-[#3A2A1E]">{L("As a shadow graha it has no sign of its own in most Parashari texts; some authorities assign co-rulership.", "छाया ग्रह होने से अधिकांश पाराशरी ग्रंथों में इसकी अपनी राशि नहीं है; कुछ आचार्य सह-स्वामित्व मानते हैं।", "Chhaya graha hone se iski apni rashi nahi maani jaati; kuch acharya sah-swamitva maante hain.")}</p>
              )}
            </Card>

            <Card className="p-6">
              <h2 className="font-serif text-[22px] font-bold text-[#7E0F15]">{L("Nakshatras ruled", "स्वामित्व वाले नक्षत्र", "Swamitva ke nakshatra")}</h2>
              <p className="mt-1 text-[13.5px] text-[#6B5A4A]">{L("A birth Moon in one of these starts life in this graha's mahadasha.", "जन्म चन्द्र इनमें से किसी में हो तो जीवन इसी ग्रह की महादशा से आरंभ होता है।", "Janm chandra inmein ho to pehli mahadasha isi graha ki hoti hai.")}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {naks.map((n) => (
                  <Link key={n.n} to={`${BASE}/nakshatra#nakshatra-${n.n}`} className="p-3 rounded-[12px] border border-[#E3D3B3] hover:border-[#D9A441] bg-white/60">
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
              <h2 className="font-serif text-[20px] font-bold text-[#7E0F15]">{L("At a glance", "संक्षेप में", "Ek nazar mein")}</h2>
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
          <Link to={`${BASE}/graha/${prev.slug}`} className="flex items-center gap-3 p-4 rounded-[14px] border border-[#E3D3B3] bg-[#FFF9EF] hover:border-[#D9A441]">
            <ArrowLeft className="w-5 h-5 text-[#7E0F15] shrink-0" aria-hidden="true" />
            <GrahaToken graha={prev} size={36} />
            <span className="min-w-0">
              <span className="block text-[12px] text-[#6B5A4A]">{L("Previous", "पिछला", "Pichhla")}</span>
              <span className="block font-bold text-[#2A1A12] truncate">{t(prev.name)}</span>
            </span>
          </Link>
          <Link to={`${BASE}/graha/${next.slug}`} className="flex items-center justify-end gap-3 p-4 rounded-[14px] border border-[#E3D3B3] bg-[#FFF9EF] hover:border-[#D9A441] text-right">
            <span className="min-w-0">
              <span className="block text-[12px] text-[#6B5A4A]">{L("Next", "अगला", "Agla")}</span>
              <span className="block font-bold text-[#2A1A12] truncate">{t(next.name)}</span>
            </span>
            <GrahaToken graha={next} size={36} />
            <ArrowRight className="w-5 h-5 text-[#7E0F15] shrink-0" aria-hidden="true" />
          </Link>
        </nav>
      </Section>

      <RelatedArticles />
    </div>
  );
}

/* --------------------------------- routes -------------------------------- */

const TOPIC_PAGES = { graha: GrahaListPage, rashi: RashiListPage, nakshatra: NakshatraListPage, bhava: BhavaListPage };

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
    <div className="bg-[#FEF7E7] min-h-[70vh] text-[#2A1A12]">
      <Section>
        <Card className="p-8 sm:p-10 text-center max-w-[720px] mx-auto">
          <h1 className="font-serif text-[28px] font-bold text-[#7E0F15]">{L("Graha not found", "ग्रह नहीं मिला", "Graha nahi mila")}</h1>
          <p className="mt-2 text-[15px] text-[#6B5A4A]">{L("Choose one of the nine:", "नौ में से कोई चुनें:", "Nau mein se koi chunen:")}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {GRAHAS.map((g) => (
              <Link key={g.slug} to={`${BASE}/graha/${g.slug}`} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E3D3B3] bg-white hover:border-[#D9A441] text-[14px] font-semibold text-[#7E0F15]">
                <span style={{ color: g.color }} aria-hidden="true">{glyph(g.glyph)}</span>{t(g.name).split(" ")[0]}
              </Link>
            ))}
          </div>
        </Card>
      </Section>
    </div>
  );
}

export default JyotishaHubPage;
