import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Feather, Layers, Quote, ScrollText, Sparkles } from "lucide-react";
import Breadcrumb from "./Breadcrumb.jsx";
import { EmptyState } from "./LibraryStates.jsx";
import SEO from "../common/SEO.jsx";
import VedicLibraryService from "../../services/vedicLibraryService.js";
import { MUKHYA_UPANISHADS_DATA, MUKTIKA_108_UPANISHADS_DATA, MAHAVAKYAS_DATA } from "../../data/upanishadData.js";
import { UPANISHADS_SCRIPTURE_DATA } from "../../data/scriptures/upanishadsScriptureData.js";
import { OrnateHeading, SectionShell, InPageNav, PrimaryButton, SecondaryButton, GoldLink } from "./vedaSubjectShared.jsx";
import cardUpanishad from "../../assets/images/library/cards/card-upanishad.jpg";

/** Short English summaries for the 11 Mukhya Upanishads (local data is Hindi-first). */
export const EN_META = {
  "isha-upanishad": { veda: "Shukla Yajurveda (Vajasaneyi Samhita, ch. 40)", count: "18 mantras", theme: "The Lord pervades all that exists — enjoy through renunciation, act without attachment." },
  "kena-upanishad": { veda: "Samaveda (Talavakara / Jaiminiya)", count: "4 khandas · 34 mantras", theme: "What moves the mind and senses? The parable of the Yaksha reveals Brahman as their source." },
  "katha-upanishad": { veda: "Krishna Yajurveda (Katha Shakha)", count: "2 adhyayas · 6 vallis", theme: "Nachiketa's dialogue with Yama on death, the Self, and choosing the good over the pleasant." },
  "prashna-upanishad": { veda: "Atharvaveda (Pippalada Shakha)", count: "6 prashnas · 67 mantras", theme: "Six seekers ask Sage Pippalada six questions on prana, creation and Om." },
  "mundaka-upanishad": { veda: "Atharvaveda (Shaunaka Shakha)", count: "3 mundakas · 64 mantras", theme: "Higher and lower knowledge — 'Satyameva Jayate', truth alone triumphs." },
  "mandukya-upanishad": { veda: "Atharvaveda (Shaunaka Shakha)", count: "12 mantras", theme: "Om and the four states of consciousness — waking, dream, deep sleep and Turiya." },
  "taittiriya-upanishad": { veda: "Krishna Yajurveda (Taittiriya Shakha)", count: "3 vallis", theme: "The convocation address, the five sheaths (pancha kosha) and the bliss of Brahman." },
  "aitareya-upanishad": { veda: "Rigveda (Aitareya Aranyaka)", count: "3 adhyayas · 33 mantras", theme: "Creation from the Self and the great saying 'Prajnanam Brahma'." },
  "chandogya-upanishad": { veda: "Samaveda (Kauthuma Shakha)", count: "8 prapathakas", theme: "Udgitha, Shandilya Vidya and Uddalaka's teaching 'Tat Tvam Asi'." },
  "brihadaranyaka-upanishad": { veda: "Shukla Yajurveda (Shatapatha Brahmana)", count: "6 adhyayas", theme: "Yajnavalkya's dialogues, 'Neti Neti', and 'Aham Brahmasmi'." },
  "shvetashvatara-upanishad": { veda: "Krishna Yajurveda", count: "6 adhyayas · 113 mantras", theme: "Maya, Prakriti and Maheshvara — the path of devotion and knowledge." },
};

/** Which Mahavakya belongs to which Upanishad. */
const MAHAVAKYA_BY_SLUG = {
  "aitareya-upanishad": "prajnanam-brahma",
  "chandogya-upanishad": "tat-tvam-asi",
  "brihadaranyaka-upanishad": "aham-brahmasmi",
  "mandukya-upanishad": "ayam-atma-brahma",
};

const VEDA_LINKS = [
  [/ऋग्वेद|rigveda/i, "/library/veda/rigveda", "Rigveda", "ऋग्वेद"],
  [/यजुर्वेद|yajurveda/i, "/library/veda/yajurveda", "Yajurveda", "यजुर्वेद"],
  [/सामवेद|samaveda/i, "/library/veda/samaveda", "Samaveda", "सामवेद"],
  [/अथर्ववेद|atharvaveda/i, "/library/veda/atharvaveda", "Atharvaveda", "अथर्ववेद"],
];

function vedaLink(vedaText = "") {
  const hit = VEDA_LINKS.find(([re]) => re.test(vedaText));
  return hit ? { to: hit[1], en: hit[2], hi: hit[3] } : null;
}

function normalizeSlug(raw = "") {
  const s = String(raw).toLowerCase().trim();
  if (!s) return "";
  if (s.endsWith("-upanishad")) return s;
  if (s.endsWith("upanishad")) return s.replace(/-?upanishad$/, "-upanishad");
  return `${s}-upanishad`;
}

function splitTeaching(text = "") {
  const parts = String(text).split(" — ");
  return parts.length > 1 ? { sanskrit: parts[0], gloss: parts.slice(1).join(" — ") } : { sanskrit: "", gloss: text };
}

export default function UpanishadSubjectView({ subject, isHindi = false }) {
  const L = (en, hi) => (isHindi ? hi || en : en || hi);
  const slug = normalizeSlug(subject);
  const local = MUKHYA_UPANISHADS_DATA.find((u) => u.slug === slug || u.id === slug) || null;
  const muktika = useMemo(() => {
    const short = slug.replace(/-upanishad$/, "");
    return MUKTIKA_108_UPANISHADS_DATA.find((u) => String(u.enName || "").toLowerCase() === short) || null;
  }, [slug]);
  const scripture = UPANISHADS_SCRIPTURE_DATA[slug] || null;
  const en = EN_META[slug] || null;

  // Existing API is still queried first; live data (when the backend adds it) takes priority.
  const [live, setLive] = useState(null);
  useEffect(() => {
    let active = true;
    setLive(null);
    VedicLibraryService.getVedaBySlug(slug)
      .then((res) => {
        if (active && res?.isLive && res.subjectData) setLive(res.subjectData);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [slug]);

  const nameHi = live?.name || local?.name || muktika?.name || "";
  const nameEn = live?.enName || local?.enName || (muktika ? `${muktika.enName} Upanishad` : "");
  const vedaText = local?.veda || muktika?.veda || "";
  const vLink = vedaLink(vedaText);
  const theme = isHindi
    ? live?.desc || local?.centralTheme || muktika?.theme
    : en?.theme || live?.desc || local?.centralTheme || muktika?.theme;
  const countText = isHindi ? local?.mantrasCount : en?.count || local?.mantrasCount;
  const teachings = Array.isArray(local?.keyTeachings) ? local.keyTeachings : [];
  const mahavakya = MAHAVAKYAS_DATA.find((m) => m.id === MAHAVAKYA_BY_SLUG[slug]) || null;

  const firstChapter = scripture?.chapters?.[0];
  const previewVerses = (firstChapter?.items || []).slice(0, 3);
  const chapterCount = scripture?.chapters?.length || 0;
  const readerTo = scripture ? `/read/${slug}` : null;

  const siblings = MUKHYA_UPANISHADS_DATA.filter((u) => u.slug !== slug).slice(0, 10);

  if (!local && !muktika && !live) {
    return (
      <div className="bg-[var(--veda-cream-100)] min-h-[70vh] px-4 py-12">
        <SEO title="Upanishad not found | Veda Library" description="This Upanishad is not available yet." />
        <EmptyState
          title={L("Upanishad not found", "उपनिषद् उपलब्ध नहीं")}
          message={L("We couldn't find this Upanishad. Browse the full collection instead.", "यह उपनिषद् नहीं मिला। पूर्ण संग्रह देखें।")}
        />
        <div className="flex justify-center">
          <GoldLink to="/library/upanishad">{L("All Upanishads", "सभी उपनिषद्")}</GoldLink>
        </div>
      </div>
    );
  }

  const navItems = [
    { href: "#overview", label: L("Overview", "परिचय") },
    local?.shantiMantra ? { href: "#shanti", label: L("Shanti Mantra", "शान्ति पाठ") } : null,
    teachings.length ? { href: "#teachings", label: L("Key Teachings", "मुख्य उपदेश") } : null,
    previewVerses.length ? { href: "#verses", label: L("Read Verses", "मंत्र पाठ") } : null,
    { href: "#more", label: L("More Upanishads", "अन्य उपनिषद्") },
  ].filter(Boolean);

  const facts = [
    { icon: BookOpen, label: L("Veda", "वेद"), value: isHindi ? vedaText : en?.veda || vedaText },
    { icon: ScrollText, label: L("Extent", "विस्तार"), value: countText },
    { icon: Layers, label: L("Canon", "श्रेणी"), value: local ? L("Mukhya (Principal)", "मुख्योपनिषद्") : muktika?.category },
    {
      icon: Feather,
      label: L("Reader", "पाठ"),
      value: scripture
        ? L(`${chapterCount} section${chapterCount === 1 ? "" : "s"} available`, `${chapterCount} खण्ड उपलब्ध`)
        : L("Unavailable", "उपलब्ध नहीं"),
    },
  ].filter((f) => f.value);

  return (
    <div className="bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)] min-h-screen">
      <SEO title={`${nameEn} (${nameHi}) | Veda Library`} description={theme || nameEn} />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#E3D3B3] bg-[radial-gradient(ellipse_at_top_right,#FBE3B4_0%,#FEF7E7_55%)]">
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-5 pb-10 sm:pb-14">
          <Breadcrumb
            items={[
              { label: L("Home", "होम"), path: "/" },
              { label: L("Upanishads", "उपनिषद्"), path: "/library/upanishad" },
              { label: isHindi ? nameHi : nameEn },
            ]}
          />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE9B0] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[12.5px] font-bold">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {local ? L("Mukhya Upanishad", "मुख्योपनिषद्") : L("Muktika Canon", "मुक्तिका संग्रह")}
              </span>
              <h1 className="mt-3 font-serif text-[30px] sm:text-[42px] font-bold text-[var(--veda-red-800)] leading-[1.1]">
                {isHindi ? nameHi : nameEn}
              </h1>
              <p className="mt-1 font-serif text-[20px] sm:text-[24px] font-bold text-[var(--veda-ink-900)]">{isHindi ? nameEn : nameHi}</p>
              <div className="mt-3 flex items-center gap-3 text-[#B8893A]" aria-hidden="true">
                <span className="h-px w-12 bg-[var(--veda-gold-500)]" />
                <span>❦</span>
                <span className="h-px w-12 bg-[var(--veda-gold-500)]" />
              </div>
              {theme && <p className="mt-3 text-[15.5px] sm:text-[17px] text-[var(--veda-ink-700)] leading-relaxed">{theme}</p>}
              <div className="mt-6 flex flex-wrap gap-3">
                {readerTo ? (
                  <PrimaryButton to={readerTo}>{L("Read Full Text", "सम्पूर्ण पाठ पढ़ें")}</PrimaryButton>
                ) : (
                  <PrimaryButton to="/library/upanishad">{L("Browse Upanishads", "उपनिषद् देखें")}</PrimaryButton>
                )}
                {vLink && <SecondaryButton to={vLink.to}>{L(`Part of ${vLink.en}`, `${vLink.hi} से सम्बद्ध`)}</SecondaryButton>}
              </div>
            </div>
            <div className="md:col-span-5">
              <div className="relative rounded-[18px] overflow-hidden border-2 border-[var(--veda-gold-500)]/70 shadow-[0_12px_32px_rgba(120,60,10,0.18)] aspect-[4/3] bg-[#F1E6CF]">
                <img src={cardUpanishad} alt="" className="w-full h-full object-cover" />
                {mahavakya && (
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#3A0A0C]/90 to-transparent text-center">
                    <p className="font-serif text-[22px] font-bold text-[#FFE9B0]">{mahavakya.text}</p>
                    <p className="text-[13px] text-white/90">{mahavakya.enText}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FACTS */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-4 md:-mt-6 relative z-10">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-[12px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-3.5 shadow-[0_2px_8px_rgba(120,60,10,0.06)]">
              <dt className="flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-wide text-[#8A5A00]">
                <Icon className="w-3.5 h-3.5" aria-hidden="true" /> {label}
              </dt>
              <dd className="mt-1 text-[14px] font-semibold text-[var(--veda-ink-900)] leading-snug">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-8">
        <InPageNav items={navItems} label={L("On this page", "इस पृष्ठ पर")} />
      </div>

      {/* OVERVIEW + SHANTI */}
      <SectionShell>
        <div id="overview" className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-6 sm:p-8">
            <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#8A5A00]">{L("Central Theme", "केन्द्रीय विषय")}</p>
            <h2 className="mt-1 font-serif text-[26px] font-bold text-[var(--veda-red-800)]">{L(`About ${nameEn}`, `${nameHi} परिचय`)}</h2>
            <p className="mt-3 text-[15.5px] text-[var(--veda-ink-700)] leading-[1.8]">{theme}</p>
            {!isHindi && local?.centralTheme && (
              <p className="mt-3 text-[14.5px] text-[#6B5A4A] leading-relaxed" lang="hi">{local.centralTheme}</p>
            )}
            {vedaText && (
              <p className="mt-4 text-[14px] text-[#6B5A4A]">
                <span className="font-semibold text-[var(--veda-ink-900)]">{L("Source:", "स्रोत:")}</span> {isHindi ? vedaText : en?.veda || vedaText}
              </p>
            )}
          </div>
          {local?.shantiMantra && (
            <div id="shanti" className="scroll-mt-32 lg:col-span-6 rounded-[16px] border-2 border-[var(--veda-gold-500)]/70 bg-gradient-to-br from-[var(--veda-cream-150)] to-[#F9E3C0] p-6 sm:p-8 text-center flex flex-col justify-center">
              <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#8A5A00]">{L("Shanti Mantra", "शान्ति पाठ")}</p>
              <p className="mt-1 text-[#B8893A]" aria-hidden="true">॥ ॐ ॥</p>
              <p className="mt-3 font-serif text-[20px] sm:text-[22px] font-bold text-[var(--veda-red-800)] leading-[1.7]" lang="sa">{local.shantiMantra}</p>
              {local.shantiMeaning && <p className="mt-4 text-[14.5px] text-[var(--veda-ink-700)] leading-relaxed" lang="hi">{local.shantiMeaning}</p>}
            </div>
          )}
        </div>
      </SectionShell>

      {/* KEY TEACHINGS */}
      {teachings.length > 0 && (
        <SectionShell className="pt-0">
          <OrnateHeading id="teachings" title={L("Key Teachings", "मुख्य उपदेश")} subtitle={L("Core mantras with Hindi explanation.", "मूल मंत्र एवं हिन्दी भावार्थ।")} />
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {teachings.map((t, i) => {
              const { sanskrit, gloss } = splitTeaching(t);
              return (
                <li key={i} className="flex gap-4 rounded-[12px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 sm:p-5">
                  <span className="shrink-0 w-9 h-9 rounded-full bg-[var(--veda-red-800)] text-[#FFE9B0] font-serif font-bold flex items-center justify-center">{i + 1}</span>
                  <div className="min-w-0">
                    {sanskrit && <p className="font-serif text-[16.5px] font-bold text-[var(--veda-red-800)] leading-relaxed" lang="sa">{sanskrit}</p>}
                    <p className="mt-1 text-[14.5px] text-[var(--veda-ink-700)] leading-relaxed" lang="hi">{gloss}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </SectionShell>
      )}

      {/* VERSE PREVIEW → existing reader */}
      {previewVerses.length > 0 && (
        <SectionShell className="pt-0">
          <OrnateHeading id="verses" title={L("Begin Reading", "पाठ आरम्भ करें")} subtitle={firstChapter?.title} />
          <div className="space-y-4">
            {previewVerses.map((v) => (
              <article key={v.number} className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-hidden">
                <div className="border-l-4 border-[var(--veda-gold-500)] px-5 sm:px-8 py-6 text-center">
                  <p className="text-[12px] font-bold uppercase tracking-wider text-[#8A5A00]">{L(`Mantra ${v.number}`, `मंत्र ${v.number}`)}</p>
                  <p className="mt-2 font-serif text-[19px] sm:text-[22px] font-bold text-[var(--veda-ink-900)] leading-[1.8] whitespace-pre-line" lang="sa">{v.devanagari}</p>
                  {v.transliteration && <p className="mt-2 text-[13.5px] italic text-[#6B5A4A] whitespace-pre-line">{v.transliteration}</p>}
                </div>
                <div className="px-5 sm:px-8 py-4 bg-[var(--veda-cream-100)]/70 border-t border-[#E3D3B3]">
                  <p className="text-[14.5px] text-[var(--veda-ink-700)] leading-relaxed" lang={isHindi ? "hi" : "en"}>
                    {isHindi ? v.hindi || v.english : v.english || v.hindi}
                  </p>
                </div>
              </article>
            ))}
          </div>
          {readerTo && (
            <div className="mt-6 flex justify-center">
              <PrimaryButton to={readerTo}>
                {L(
                  `Continue in Reader${firstChapter?.items?.length > 3 ? ` (${firstChapter.items.length} mantras)` : ""}`,
                  "पूर्ण पाठ में आगे पढ़ें",
                )}
              </PrimaryButton>
            </div>
          )}
        </SectionShell>
      )}

      {mahavakya && (
        <SectionShell className="pt-0">
          <div className="rounded-[16px] bg-[var(--veda-red-800)] text-white p-6 sm:p-10 flex flex-col md:flex-row gap-6 items-center">
            <Quote className="w-10 h-10 text-[var(--veda-gold-500)] shrink-0" aria-hidden="true" />
            <div className="flex-1 text-center md:text-left">
              <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#F4C95D]">{L("Mahavakya", "महावाक्य")}</p>
              <p className="mt-1 font-serif text-[28px] font-bold text-[#FFE9B0]">
                {mahavakya.text} <span className="text-[18px] text-white/85">· {mahavakya.enText}</span>
              </p>
              <p className="mt-1 text-[14px] text-white/90">{mahavakya.meaning}</p>
              <p className="mt-2 text-[14.5px] text-white/90 leading-relaxed" lang="hi">{mahavakya.desc}</p>
            </div>
            <Link to="/library/upanishad" className="shrink-0 inline-flex items-center min-h-[44px] px-5 rounded-full bg-[var(--veda-gold-500)] hover:bg-[#F4C95D] text-[var(--veda-ink-900)] font-semibold text-[14px]">
              {L("All 4 Mahavakyas", "चारों महावाक्य")}
            </Link>
          </div>
        </SectionShell>
      )}

      {/* MORE UPANISHADS */}
      <SectionShell className="pt-0 pb-16">
        <OrnateHeading id="more" title={L("More Mukhya Upanishads", "अन्य मुख्य उपनिषद्")} />
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {siblings.map((u) => (
            <li key={u.slug}>
              <Link
                to={`/library/upanishad/${u.slug}`}
                className="group block h-full rounded-[12px] border border-[var(--veda-cream-300)] bg-gradient-to-br from-[var(--veda-cream-150)] to-[#FDEFD3] hover:border-[#B8893A] p-3.5 transition-colors"
              >
                <span className="block font-serif text-[16px] font-bold text-[var(--veda-red-800)] leading-snug">{isHindi ? u.name.split(" (")[0] : u.enName}</span>
                <span className="mt-0.5 block text-[12.5px] text-[#6B5A4A] line-clamp-1">{isHindi ? u.enName : u.name.split(" (")[0]}</span>
                <span className="mt-1 block text-[12px] text-[#8A5A00] line-clamp-1">{isHindi ? u.mantrasCount : EN_META[u.slug]?.count || u.mantrasCount}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex justify-center">
          <GoldLink to="/library/upanishad">{L("Browse all 108 Upanishads", "सभी १०८ उपनिषद् देखें")}</GoldLink>
        </div>
      </SectionShell>
    </div>
  );
}
