import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Check, ChevronLeft, ChevronRight, Copy, Share2 } from "lucide-react";
import SEO from "../components/common/SEO.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { MUKHYA_UPANISHADS_DATA } from "../data/upanishadData.js";
import { EN_META } from "../components/library/UpanishadSubjectView.jsx";
import cardUpanishad from "../assets/images/library/cards/card-upanishad.jpg";

const FONT_SIZES = [
  { cls: "text-base sm:text-xl", line: "leading-[1.75]" },
  { cls: "text-lg sm:text-2xl", line: "leading-[1.75]" },
  { cls: "text-2xl sm:text-[1.7rem]", line: "leading-[1.8]" },
  { cls: "text-[1.7rem] sm:text-3xl", line: "leading-[1.85]" },
];

const toDeva = (n) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[d]);
// "प्रथम प्रश्न • कबंधी कात्यायन संवाद (…)" -> { name, topic }
function splitChapter(title = "") {
  const [name, ...rest] = String(title).split(" • ");
  return { name: name.trim(), topic: rest.join(" • ").replace(/\s*\([^)]*\)\s*$/, "").trim() };
}

const READING_THEMES = {
  cream: { labelEn: "Cream", labelHi: "क्रीम", page: "bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)]", card: "border-[#EADBC0] bg-white", text: "text-[var(--veda-ink-900)]", muted: "text-[#4A3828]" },
  sepia: { labelEn: "Sepia", labelHi: "सेपिया", page: "bg-[#F3E6CE] text-[#321A0C]", card: "border-[#D4B98A] bg-[#FBF1DD]", text: "text-[#321A0C]", muted: "text-[#5A3D24]" },
  dark: { labelEn: "Dark", labelHi: "डार्क", page: "bg-[#1A130D] text-[#FFEED4]", card: "border-[#4A3726] bg-[#261C14]", text: "text-[#FFEED4]", muted: "text-[#DFCBB0]" },
};

const iconButton =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E3D3B3] bg-white text-[var(--veda-ink-900)] transition-colors hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-gold-500)]";

export default function UpanishadReaderPage({ slug, scripture }) {
  const { isHindi } = useLanguage();
  const L = (en, hi) => (isHindi ? hi : en);
  const meta = MUKHYA_UPANISHADS_DATA.find((u) => u.slug === slug) || {};
  const en = EN_META[slug] || {};
  const chapters = scripture.chapters || [];
  const [params, setParams] = useSearchParams();
  const chapterIndex = Math.min(Math.max(Number(params.get("ch") || 1) - 1, 0), Math.max(chapters.length - 1, 0));
  const chapter = chapters[chapterIndex] || { items: [] };
  const [fontIndex, setFontIndex] = useState(1);
  const [readingTheme, setReadingThemeState] = useState(() => localStorage.getItem("veda_reader_theme") || "cream");
  const activeTheme = READING_THEMES[readingTheme] || READING_THEMES.cream;
  const setReadingTheme = (next) => {
    setReadingThemeState(next);
    try { localStorage.setItem("veda_reader_theme", next); } catch {}
  };
  const [showMeaning, setShowMeaningState] = useState(() => localStorage.getItem("veda_upanishad_meaning") === "1");
  const [copied, setCopied] = useState(false);
  const setShowMeaning = (v) => {
    setShowMeaningState(v);
    localStorage.setItem("veda_upanishad_meaning", v ? "1" : "0");
  };

  const titleHi = (meta.name || scripture.label || "").replace(/\s*\(.*\)\s*$/, "");
  const titleEn = meta.enName || slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const title = isHindi ? titleHi : titleEn;
  const vedaLine = isHindi ? (scripture.label?.match(/\(([^)]+)\)/) || [])[1] || meta.veda : en.veda || "";
  const totalVerses = chapters.reduce((sum, c) => sum + (c.items?.length || 0), 0);
  const fontSize = FONT_SIZES[fontIndex];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [chapterIndex]);

  const goChapter = (i) => setParams(i > 0 ? { ch: String(i + 1) } : {}, { replace: false });

  const verseText = (item) =>
    [item.devanagari, showMeaning && (isHindi ? item.hindi : item.english || item.hindi)].filter(Boolean).join("\n\n");
  const handleCopy = async () => {
    const text = `${titleHi}\n\n${chapter.items.map(verseText).join("\n\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };
  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: titleEn, url }); } catch { /* cancelled */ }
    } else {
      try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* blocked */ }
    }
  };

  const chapterParts = useMemo(() => chapters.map((c) => splitChapter(c.title)), [chapters]);
  const multi = chapters.length > 1;

  const meaningToggle = (
    <label className="flex min-h-10 cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-[var(--veda-ink-900)]">
      {L("Show meaning", "अर्थ दिखाएँ")}
      <input type="checkbox" checked={showMeaning} onChange={(e) => setShowMeaning(e.target.checked)} className="h-5 w-5 accent-[#7E0F15]" />
    </label>
  );
  const fontButtons = (
    <div className="flex items-center gap-2">
      <button type="button" onClick={() => setFontIndex((s) => Math.max(0, s - 1))} disabled={fontIndex <= 0} aria-label={L("Decrease text size", "अक्षर छोटे करें")} className="h-10 w-10 rounded-lg border border-[#E3D3B3] bg-white font-bold text-[var(--veda-ink-900)] hover:border-[var(--veda-gold-500)] disabled:opacity-40">A−</button>
      <button type="button" onClick={() => setFontIndex((s) => Math.min(FONT_SIZES.length - 1, s + 1))} disabled={fontIndex >= FONT_SIZES.length - 1} aria-label={L("Increase text size", "अक्षर बड़े करें")} className="h-10 w-10 rounded-lg border border-[#E3D3B3] bg-white font-bold text-[var(--veda-ink-900)] hover:border-[var(--veda-gold-500)] disabled:opacity-40">A+</button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--veda-surface)] pb-16 font-sans text-[var(--veda-ink-900)]">
      <SEO
        title={`${titleEn} (${titleHi}) — Sanskrit text with Hindi & English meaning | Veda Library`}
        description={`Read the ${titleEn} in Devanagari Sanskrit with Hindi and English meaning. ${en.theme || ""}`.trim()}
        canonical={`/read/${slug}`}
        keywords={[titleEn, titleHi, "Upanishad", "Veda Library"]}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="pt-5 sm:pt-7">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-[#6B5A4A]">
            <li><Link to="/" className="hover:text-[var(--veda-red-800)]">{L("Home", "होम")}</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 text-[var(--veda-gold-500)]" /></li>
            <li><Link to="/category/upanishads" className="hover:text-[var(--veda-red-800)]">{L("Upanishads", "उपनिषद्")}</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 text-[var(--veda-gold-500)]" /></li>
            <li><Link to={`/library/upanishads/${slug}`} className="hover:text-[var(--veda-red-800)]">{title}</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 text-[var(--veda-gold-500)]" /></li>
            <li aria-current="page" className="font-semibold text-[var(--veda-red-800)]">{L("Read", "पाठ")}</li>
          </ol>
        </nav>

        <header className="mt-5 grid items-center gap-6 rounded-2xl border border-[#E3D3B3] bg-gradient-to-br from-[#FFF6E6] to-[#FBEBD0] p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
          <div className="min-w-0">
            {vedaLine && <p className="text-sm font-semibold text-[#9A6B1F]">{vedaLine}</p>}
            <h1 className={`mt-2 text-3xl font-bold leading-tight text-[#5A0B10] sm:text-4xl ${isHindi ? "font-devanagari" : "font-serif"}`}>{title}</h1>
            {!isHindi && titleHi && <p className="mt-1 font-devanagari text-lg text-[#6B5A4A]">{titleHi}</p>}
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E3D3B3] bg-white/80 px-3 py-1.5 font-semibold">
                <BookOpen className="h-4 w-4 text-[var(--veda-gold-500)]" aria-hidden="true" />
                {isHindi ? `${toDeva(totalVerses)} मंत्र` : `${totalVerses} mantras`}
              </span>
              {multi && (
                <span className="inline-flex items-center rounded-full border border-[#E3D3B3] bg-white/80 px-3 py-1.5 font-semibold">
                  {isHindi ? `${toDeva(chapters.length)} भाग` : `${chapters.length} sections`}
                </span>
              )}
              {(isHindi ? scripture.sourceTotal : en.count) && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E3D3B3] bg-white/80 px-3 py-1.5">
                  <span className="text-[#6B5A4A]">{L("Full text:", "सम्पूर्ण:")}</span>
                  <span className="font-semibold">{isHindi ? scripture.sourceTotal : en.count}</span>
                </span>
              )}
            </div>
            {en.theme && !isHindi && <p className="mt-4 max-w-2xl text-base leading-7 text-[#4A3828]">{en.theme}</p>}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button type="button" onClick={handleCopy} aria-label={L("Copy text", "पाठ कॉपी करें")} title={L("Copy", "कॉपी")} className={iconButton}>
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
              <button type="button" onClick={handleShare} aria-label={L("Share", "साझा करें")} title={L("Share", "साझा करें")} className={iconButton}>
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="hidden overflow-hidden rounded-xl border border-[#E3D3B3] bg-white p-1.5 shadow-sm lg:block">
            <img src={cardUpanishad} alt="" width="380" height="220" className="h-[220px] w-full rounded-lg object-cover" />
          </div>
        </header>

        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside aria-label={L("Reader navigation", "पाठ नेविगेशन")} className="min-w-0 rounded-2xl border border-[#E3D3B3] bg-white p-4 lg:sticky lg:top-[calc(var(--site-header-height,4rem)+1rem)]">
            {multi && (
              <div className="mb-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#6B5A4A]">{L("Sections", "भाग")}</p>
                <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
                  {chapterParts.map((part, i) => {
                    const active = i === chapterIndex;
                    return (
                      <li key={chapters[i].id || i} className="shrink-0 lg:shrink">
                        <button
                          type="button"
                          onClick={() => goChapter(i)}
                          aria-current={active ? "true" : undefined}
                          className={`w-full rounded-xl border px-3 py-2 text-left font-devanagari text-sm transition-colors ${
                            active ? "border-[var(--veda-gold-500)] bg-[var(--veda-cream-150)] font-bold text-[#5A0B10]" : "border-transparent text-[var(--veda-ink-900)] hover:border-[#E3D3B3] hover:bg-[var(--veda-surface)]"
                          }`}
                        >
                          {part.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            <div className={`hidden lg:block ${multi ? "border-t border-[#EADBC0] pt-4" : ""}`}>
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#6B5A4A]">{L("Reading", "पठन सेटिंग")}</p>
              {fontButtons}
              <div className="mt-3 flex items-center gap-1.5" role="group" aria-label={L("Reading theme", "पठन थीम")}>
                {Object.entries(READING_THEMES).map(([id, th]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={readingTheme === id}
                    onClick={() => setReadingTheme(id)}
                    className={`min-h-9 flex-1 rounded-lg border px-2 text-xs font-bold cursor-pointer transition-colors ${
                      readingTheme === id ? "border-[var(--veda-red-800)] bg-[var(--veda-red-800)] text-white" : "border-[#E3D3B3] bg-[var(--veda-surface)] text-[var(--veda-ink-900)] hover:border-[var(--veda-red-800)]"
                    }`}
                  >
                    {isHindi ? th.labelHi : th.labelEn}
                  </button>
                ))}
              </div>
              <div className="mt-3">{meaningToggle}</div>
            </div>
            <div className={`flex flex-wrap items-center justify-between gap-2 lg:hidden ${multi ? "border-t border-[#EADBC0] pt-3" : ""}`}>
              {meaningToggle}
              {fontButtons}
              <div className="flex w-full items-center gap-1.5 pt-1" role="group" aria-label={L("Reading theme", "पठन थीम")}>
                {Object.entries(READING_THEMES).map(([id, th]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={readingTheme === id}
                    onClick={() => setReadingTheme(id)}
                    className={`min-h-[44px] flex-1 rounded-lg border px-2 text-xs font-bold cursor-pointer transition-colors ${
                      readingTheme === id ? "border-[var(--veda-red-800)] bg-[var(--veda-red-800)] text-white" : "border-[#E3D3B3] bg-[var(--veda-surface)] text-[var(--veda-ink-900)]"
                    }`}
                  >
                    {isHindi ? th.labelHi : th.labelEn}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="min-w-0 space-y-6">
            <section aria-label={L("Mantras", "मंत्र")} className={`rounded-2xl border px-4 py-5 sm:px-8 sm:py-7 transition-colors ${activeTheme.card}`}>
              {(multi || chapterParts[chapterIndex]?.topic) && (
                <div className="mb-5 border-b border-[#F0E4CC]/40 pb-4 text-center">
                  {multi && <p className={`font-devanagari text-lg font-bold ${readingTheme === "dark" ? "text-[#FFE9B0]" : "text-[#5A0B10]"}`}>{chapterParts[chapterIndex].name}</p>}
                  {chapterParts[chapterIndex]?.topic && <p className={`mt-1 font-devanagari text-sm ${activeTheme.muted}`}>{chapterParts[chapterIndex].topic}</p>}
                </div>
              )}
              <div className={showMeaning ? "divide-y divide-[#F0E4CC]/40" : "space-y-4 sm:space-y-5"}>
                {chapter.items.map((item, i) => {
                  const meaning = isHindi ? item.hindi : item.english || item.hindi;
                  return (
                    <div key={`${chapter.id}-${item.number || i}`} className={showMeaning ? "py-5 first:pt-0 last:pb-0" : ""}>
                      <p className={`whitespace-pre-line text-center font-devanagari font-semibold ${activeTheme.text} ${fontSize.cls} ${fontSize.line}`}>{item.devanagari}</p>
                      {showMeaning && meaning && (
                        <p className={`mx-auto mt-3 max-w-3xl text-left text-base leading-7 ${activeTheme.muted} ${isHindi || !item.english ? "font-devanagari" : ""}`}>{meaning}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {multi && (
              <nav aria-label={L("Section navigation", "भाग नेविगेशन")} className="flex items-center justify-between gap-3">
                <button type="button" onClick={() => goChapter(chapterIndex - 1)} disabled={chapterIndex === 0} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-[#E3D3B3] bg-white px-4 text-sm font-semibold text-[var(--veda-ink-900)] hover:border-[var(--veda-gold-500)] disabled:invisible">
                  <ChevronLeft className="h-4 w-4" /> <span className="font-devanagari">{chapterParts[chapterIndex - 1]?.name}</span>
                </button>
                <button type="button" onClick={() => goChapter(chapterIndex + 1)} disabled={chapterIndex >= chapters.length - 1} className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[var(--veda-red-800)] px-4 text-sm font-semibold text-white hover:bg-[#5A0B10] disabled:invisible">
                  <span className="font-devanagari">{chapterParts[chapterIndex + 1]?.name}</span> <ChevronRight className="h-4 w-4" />
                </button>
              </nav>
            )}

            <div className="text-center">
              <Link to={`/library/upanishads/${slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--veda-red-800)] hover:underline">
                <ArrowLeft className="h-4 w-4" /> {L(`Back to ${titleEn}`, `${titleHi} पर लौटें`)}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
