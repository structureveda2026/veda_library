import { ReadingIntro } from "../common/ResponsiveReading.jsx";
import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { scrollFocusedInputIntoView } from "../../utils/mobileScroll.js";
import {
  BookOpen,
  ChevronRight,
  Flame,
  Layers,
  Music2,
  ScrollText,
  Search,
  Sparkles,
  UserRound,
  Languages,
  Play,
  SlidersHorizontal,
} from "lucide-react";
import Breadcrumb from "./Breadcrumb.jsx";
import { EmptyState } from "./LibraryStates.jsx";
import GlobalLoading from "../common/GlobalLoading.jsx";
import SEO from "../common/SEO.jsx";
import VedicLibraryService from "../../services/vedicLibraryService.js";
import { resolveLibraryImage, handleImageError } from "../../lib/libraryMedia.js";
import {
  OrnateHeading,
  SectionShell,
  InPageNav,
  PrimaryButton,
  SecondaryButton,
  SageAvatar,
  GoldLink,
  pickImage,
  nodeTypeLabel,
} from "./vedaSubjectShared.jsx";

import cardRigveda from "../../assets/images/library/cards/card-rigveda.jpg";
import cardYajurveda from "../../assets/images/library/cards/card-yajurveda.jpg";
import cardSamaveda from "../../assets/images/library/cards/card-samaveda.jpg";
import cardAtharvaveda from "../../assets/images/library/cards/card-atharvaveda.jpg";
import bannerRigveda from "../../assets/images/library/banners/banner-veda-hero-clean.jpg";
import bannerYajurveda from "../../assets/images/library/banners/banner-yajurveda.jpg";
import bannerSamaveda from "../../assets/images/library/banners/banner-samaveda.jpg";
import bannerAtharvaveda from "../../assets/images/library/banners/banner-atharvaveda.jpg";

export const CORE_VEDA_SLUGS = ["rigveda", "yajurveda", "samaveda", "atharvaveda"];

/**
 * Static editorial copy, used only where the API leaves a field empty.
 * Data always comes from VedicLibraryService (existing API) first.
 */
const VEDA_META = {
  rigveda: {
    hi: "ऋग्वेद",
    en: "Rigveda",
    card: cardRigveda,
    banner: bannerRigveda,
    taglineEn: "The oldest Veda — hymns of praise to Agni, Indra, Savitr and the cosmic powers.",
    taglineHi: "प्राचीनतम वेद — अग्नि, इन्द्र, सविता एवं ब्रह्माण्डीय शक्तियों की स्तुति के सूक्त।",
    overviewEn:
      "The Rigveda is the earliest of the four Vedas, preserved in the Shakala recension as 10 Mandalas and 1,028 Suktas. Its hymns are recited by the Hotri priest and form the foundation of Vedic ritual, poetry and philosophy — from the first hymn to Agni to the Nasadiya Sukta on the origin of creation.",
    overviewHi:
      "ऋग्वेद चारों वेदों में प्राचीनतम है। शाकल शाखा में यह १० मण्डल एवं १०२८ सूक्तों में सुरक्षित है। इसके सूक्तों का पाठ होतृ ऋत्विज करते हैं और ये वैदिक यज्ञ, काव्य एवं दर्शन का आधार हैं — प्रथम अग्नि सूक्त से लेकर सृष्टि-विषयक नासदीय सूक्त तक।",
    statsEn: "10 Mandalas · 1,028 Suktas · 10,552 Mantras",
    priestEn: "Hotri",
    factsEn: { type: "Veda (Shruti)", language: "Vedic Sanskrit", mandalCount: "10 Mandalas", suktaCount: "1,028 Suktas", chiefPriest: "Hotri", chiefRishis: "Madhuchhanda, Vishvamitra, Vamadeva, Atri, Bharadvaja, Vasishtha" },
  },
  yajurveda: {
    hi: "यजुर्वेद",
    en: "Yajurveda",
    card: cardYajurveda,
    banner: bannerYajurveda,
    taglineEn: "The Veda of sacred action — mantras and formulae for the yajna.",
    taglineHi: "यज्ञ-कर्म का वेद — यज्ञ विधि के मंत्र एवं यजुष्।",
    overviewEn:
      "The Yajurveda holds the prose and verse formulae (yajus) used by the Adhvaryu priest to perform the yajna. It is transmitted in two streams — Shukla (White) Yajurveda with the Vajasaneyi Samhita of 40 chapters, and Krishna (Black) Yajurveda with the Taittiriya and other Samhitas. The Rudradhyaya and Isha Upanishad belong to this Veda.",
    overviewHi:
      "यजुर्वेद में यज्ञ सम्पादन हेतु अध्वर्यु द्वारा प्रयुक्त गद्य-पद्यात्मक यजुष् मंत्र हैं। इसकी दो धाराएँ हैं — शुक्ल यजुर्वेद (४० अध्यायों वाली वाजसनेयि संहिता) तथा कृष्ण यजुर्वेद (तैत्तिरीय आदि संहिताएँ)। रुद्राध्याय एवं ईशावास्योपनिषद इसी वेद के अंग हैं।",
    statsEn: "40 Adhyayas · 1,975 Mantras · Shukla & Krishna",
    priestEn: "Adhvaryu",
    factsEn: { type: "Veda (Shruti)", language: "Vedic Sanskrit", mandalCount: "Shukla & Krishna", suktaCount: "40 Adhyayas · 1,975 Mantras", chiefPriest: "Adhvaryu", chiefRishis: "Yajnavalkya, Tittiri, Vaishampayana, Katha" },
  },
  samaveda: {
    hi: "सामवेद",
    en: "Samaveda",
    card: cardSamaveda,
    banner: bannerSamaveda,
    taglineEn: "The Veda of melody — Rigvedic verses set to sacred chant.",
    taglineHi: "गान का वेद — ऋचाओं का स्वरबद्ध पवित्र सामगान।",
    overviewEn:
      "The Samaveda arranges verses, mostly drawn from the Rigveda, for melodic chanting by the Udgatri priest. It has two parts — the Purvarchika and Uttararchika — and is the root of Indian classical music. The Kena and Chandogya Upanishads belong to this Veda.",
    overviewHi:
      "सामवेद में अधिकांशतः ऋग्वेद की ऋचाएँ उद्गाता द्वारा गान हेतु स्वरबद्ध हैं। इसके दो भाग हैं — पूर्वार्चिक एवं उत्तरार्चिक। यह भारतीय शास्त्रीय संगीत का मूल है। केनोपनिषद एवं छान्दोग्योपनिषद इसी वेद से सम्बद्ध हैं।",
    statsEn: "1,875 Mantras · 2 Archikas",
    priestEn: "Udgatri",
    factsEn: { type: "Veda (Shruti)", language: "Vedic Sanskrit", mandalCount: "2 Archikas (Purva & Uttara)", suktaCount: "1,875 Mantras", chiefPriest: "Udgatri", chiefRishis: "Maharshi Jaimini, Sukarma, Kauthuma, Ranayana" },
  },
  atharvaveda: {
    hi: "अथर्ववेद",
    en: "Atharvaveda",
    card: cardAtharvaveda,
    banner: bannerAtharvaveda,
    taglineEn: "The Veda of daily life — hymns for health, protection and harmony.",
    taglineHi: "लोक-जीवन का वेद — आरोग्य, रक्षा एवं सद्भाव के सूक्त।",
    overviewEn:
      "The Atharvaveda, preserved in the Shaunaka and Paippalada recensions, contains 20 Kandas and about 730 Suktas. Alongside philosophy it covers healing, household rites, statecraft and the famous Prithvi Sukta. The Mundaka, Mandukya and Prashna Upanishads belong to this Veda.",
    overviewHi:
      "शौनक एवं पैप्पलाद शाखाओं में सुरक्षित अथर्ववेद में २० काण्ड एवं लगभग ७३० सूक्त हैं। दर्शन के साथ-साथ इसमें आरोग्य, गृह्य कर्म, राजधर्म एवं प्रसिद्ध पृथ्वी सूक्त हैं। मुण्डक, माण्डूक्य एवं प्रश्न उपनिषद इसी वेद के हैं।",
    statsEn: "20 Kandas · ~730 Suktas · 2 Shakhas",
    priestEn: "Brahman",
    factsEn: { type: "Veda (Shruti)", language: "Vedic Sanskrit", mandalCount: "20 Kandas", suktaCount: "~730 Suktas", chiefPriest: "Brahman", chiefRishis: "Atharva, Angiras, Bhrigu, Pippalada, Shaunaka" },
  },
};

const QUICK_INFO_LABELS = {
  type: { en: "Type", hi: "प्रकार", icon: BookOpen },
  language: { en: "Language", hi: "भाषा", icon: Languages },
  mandalCount: { en: "Divisions", hi: "विभाग", icon: Layers },
  suktaCount: { en: "Suktas / Mantras", hi: "सूक्त / मंत्र", icon: ScrollText },
  chiefPriest: { en: "Chief Priest", hi: "प्रधान ऋत्विज", icon: Flame },
  chiefRishis: { en: "Chief Rishis", hi: "प्रमुख ऋषि", icon: UserRound },
};

const GRANTHA_TYPE_ROUTES = [
  [/ब्राह्मण|brahmana/i, "/library/brahmana"],
  [/आरण्यक|aranyaka/i, "/library/aranyaka"],
  [/उपनिषद|upanishad/i, "/library/upanishad"],
];

function granthaRoute(type = "") {
  for (const [re, to] of GRANTHA_TYPE_ROUTES) if (re.test(type)) return to;
  return "/library/collections";
}

function cleanTitle(title = "") {
  return String(title).replace(/^[\d०-९]+\.\s*/, "").trim();
}

function childrenOf(node) {
  return Array.isArray(node?.children) ? node.children : [];
}

const BTN_ACTIVE = "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white font-semibold";
const BTN_IDLE = "bg-[var(--veda-cream-50)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[#B8893A]";

export default function VedaSubjectView({ subject, isHindi = false }) {
  const navigate = useNavigate();
  const L = (en, hi) => (isHindi ? hi || en : en || hi);
  const meta = VEDA_META[subject] || VEDA_META.rigveda;

  const [state, setState] = useState({ loading: true, data: null });
  const [path, setPath] = useState([]); // drill-down trail of tree nodes
  const [loadingNodeId, setLoadingNodeId] = useState(null);
  const [levelFilter, setLevelFilter] = useState("");
  const [granthaType, setGranthaType] = useState("all");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const activeFilterCount = (levelFilter.trim() ? 1 : 0) + (path.length > 0 ? 1 : 0);

  // Existing API: GET /library/vedas/:slug (via VedicLibraryService.getVedaBySlug)
  useEffect(() => {
    let active = true;
    setState({ loading: true, data: null });
    setPath([]);
    setLevelFilter("");
    setGranthaType("all");
    VedicLibraryService.getVedaBySlug(subject)
      .then((res) => active && setState({ loading: false, data: res }))
      .catch(() => active && setState({ loading: false, data: null }));
    return () => {
      active = false;
    };
  }, [subject]);

  const subjectData = state.data?.subjectData || {};
  const treeNode = state.data?.treeNode || null;
  const rootChildren = childrenOf(treeNode);
  const currentNode = path.length ? path[path.length - 1] : null;
  const levelNodes = useMemo(() => {
    const list = currentNode ? childrenOf(currentNode) : rootChildren;
    // Keep API order, but move empty placeholder nodes (no children, text or description) to the end.
    const isEmpty = (n) => !childrenOf(n).length && !n.mantraId && !n.desc;
    return [...list.filter((n) => !isEmpty(n)), ...list.filter(isEmpty)];
  }, [currentNode, rootChildren]);

  const filteredLevel = useMemo(() => {
    const q = levelFilter.trim().toLowerCase();
    if (!q) return levelNodes;
    return levelNodes.filter((n) =>
      [n.name, n.enName, n.desc, n.badge].some((v) => String(v || "").toLowerCase().includes(q)),
    );
  }, [levelNodes, levelFilter]);

  const listedTexts = useMemo(
    () => (Array.isArray(subjectData.availableTexts) ? subjectData.availableTexts : []),
    [subjectData.availableTexts],
  );
  // Some listed suktas have no published text yet; check each one so no card leads to "text not found".
  const [readableIds, setReadableIds] = useState(null);
  useEffect(() => {
    let active = true;
    setReadableIds(null);
    const ids = listedTexts.map((t) => t.mantraId).filter(Boolean);
    if (!ids.length) {
      setReadableIds(new Set());
      return undefined;
    }
    Promise.all(
      ids.map((id) =>
        VedicLibraryService.getMantraById(id, { apiOnly: true })
          .then((res) => (res?.mantra ? id : null))
          .catch(() => null),
      ),
    ).then((found) => active && setReadableIds(new Set(found.filter(Boolean))));
    return () => {
      active = false;
    };
  }, [listedTexts]);
  const availableTexts = readableIds ? listedTexts.filter((t) => readableIds.has(t.mantraId)) : [];
  const rishis = Array.isArray(subjectData.rishis) ? subjectData.rishis : [];
  const devatas =
    Array.isArray(subjectData.devatas) && subjectData.devatas.length
      ? subjectData.devatas
      : Array.isArray(subjectData.deities)
        ? subjectData.deities
        : [];
  const granthas = Array.isArray(subjectData.relatedGranthas) ? subjectData.relatedGranthas : [];
  const granthaTypes = Array.from(new Set(granthas.map((g) => g.type).filter(Boolean)));
  const visibleGranthas = granthaType === "all" ? granthas : granthas.filter((g) => g.type === granthaType);
  const quickInfo = subjectData.quickInfo || {};

  const titleHi = subjectData.name || meta.hi;
  const titleEn = subjectData.enName || meta.en;
  const overview = isHindi
    ? subjectData.overviewText || subjectData.intro || subjectData.desc || meta.overviewHi
    : meta.overviewEn;
  const statsLine = isHindi ? subjectData.stats || treeNode?.stats || "" : treeNode?.enStats || meta.statsEn;
  const firstText = availableTexts.find((t) => t.mantraId);
  const readTo = firstText ? `/library/veda/${subject}/mantra/${firstText.mantraId}` : null;

  const openNode = async (node) => {
    const type = String(node?.nodeType || "").toUpperCase();
    const kids = childrenOf(node);
    if (type === "SUKTA" || (node.mantraId && kids.length === 0)) {
      // Existing deep-link route resolves the first mantra of the sukta.
      navigate(`/library/veda/${subject}/${node.id}`);
      return;
    }
    if (kids.length > 0) {
      setPath((p) => [...p, node]);
      setLevelFilter("");
      return;
    }
    // Lazy-load children with existing API: GET /library/nodes/:id
    setLoadingNodeId(node.id);
    const full = await VedicLibraryService.getNodeById(node.id).catch(() => null);
    setLoadingNodeId(null);
    setPath((p) => [...p, { ...node, ...(full || {}), children: childrenOf(full) }]);
    setLevelFilter("");
  };

  const otherVedas = CORE_VEDA_SLUGS.filter((s) => s !== subject);

  const navItems = [
    { href: "#overview", label: L("Overview", "परिचय") },
    { href: "#structure", label: L("Structure", "संरचना") },
    availableTexts.length ? { href: "#featured", label: L("Featured Suktas", "प्रमुख सूक्त") } : null,
    rishis.length || devatas.length ? { href: "#rishi-devata", label: L("Rishis & Devatas", "ऋषि एवं देवता") } : null,
    granthas.length ? { href: "#granthas", label: L("Related Texts", "सम्बद्ध ग्रंथ") } : null,
  ].filter(Boolean);

  return (
    <div className="bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)] min-h-screen">
      <SEO title={`${titleEn} (${titleHi}) | Veda Library`} description={isHindi ? meta.taglineHi : meta.taglineEn} />

      {/* HERO — matching Mockup 3 Middle-Left (Rigveda) */}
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
          <img src={meta.banner} alt="" loading="eager" fetchPriority="high" decoding="sync" className="w-full h-full object-cover object-center" />
        </div>
        {/* Mobile full-bleed artwork with light dark scrim matching Home hero */}
        <div className="md:hidden absolute inset-0 pointer-events-none" aria-hidden="true">
          <img src={meta.banner} alt="" loading="eager" fetchPriority="high" decoding="sync" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/52 via-black/42 to-black/58" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-3 pb-5 md:pt-5 md:pb-8 min-h-[195px] md:min-h-0 flex flex-col justify-center">
          <Breadcrumb
            onDarkMobile
            items={[
              { label: L("Home", "होम"), path: "/" },
              { label: L("The Vedas", "वेद"), path: "/library/veda" },
              { label: isHindi ? titleHi : titleEn },
            ]}
          />
          <div className="mt-2 md:mt-3.5">
            <div className="max-w-full md:max-w-[440px] lg:max-w-[500px]">
              <h1 className="font-serif text-[26px] sm:text-[38px] font-bold text-[var(--veda-cream-50)] md:text-[var(--veda-red-800)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] md:drop-shadow-none leading-[1.2]">
                {isHindi ? titleHi : titleEn}
              </h1>
              <p className="mt-1 md:mt-1.5 font-serif text-[15px] sm:text-[20px] font-semibold text-[#FCE8B8] md:text-[#8E1B1B] drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)] md:drop-shadow-none">
                {isHindi ? titleEn : L("The Hymns of Wisdom", "ज्ञान के पावन सूक्त")}
              </p>
              <ReadingIntro className="mt-1.5 md:mt-2 text-[13.5px] sm:text-[15px] text-white/95 md:text-[var(--veda-ink-700)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] md:drop-shadow-none leading-snug md:leading-relaxed">
                {isHindi ? meta.taglineHi : meta.taglineEn}
              </ReadingIntro>
              {statsLine && <p className="mt-1.5 text-[12.5px] sm:text-[13px] font-semibold text-[#FCE8B8] md:text-[#6B5A4A] drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] md:drop-shadow-none">{statsLine}</p>}
            </div>
            {readTo && (
              <div className="mt-3 md:mt-4">
                <PrimaryButton to={readTo}>{L("Start Reading", "पाठ आरम्भ करें")}</PrimaryButton>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MANDALA / DIVISION TABS */}
      {rootChildren.length > 0 && (
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 mt-4 md:-mt-7 relative z-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2.5">
            <button
              type="button"
              onClick={() => { setPath([]); setLevelFilter(""); }}
              className={`min-h-[46px] px-3 py-2.5 rounded-[10px] border text-[13.5px] font-bold transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer whitespace-normal [overflow-wrap:anywhere] ${
                path.length === 0
                  ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white shadow-[0_6px_16px_rgba(126,15,21,0.22)]"
                  : "bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]"
              }`}
            >
              {L("All Divisions", "सभी विभाग")}
            </button>
            {rootChildren.slice(0, 4).map((node) => {
              const active = path[0]?.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => { setPath([node]); setLevelFilter(""); }}
                  className={`min-h-[46px] px-3 py-2.5 rounded-[10px] border text-[13.5px] font-bold transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer whitespace-normal [overflow-wrap:anywhere] ${
                    active
                      ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white shadow-[0_6px_16px_rgba(126,15,21,0.22)]"
                      : "bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]"
                  }`}
                >
                  {isHindi ? node.name || node.enName : node.enName || node.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 2-COLUMN STRUCTURE & SUKTA EXPLORER (matching Mockup 3 Middle-Left) */}
      <SectionShell id="structure" className="pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT SIDEBAR: Filter by (always visible on desktop, compact toggle on mobile) */}
          <aside
            id="veda-filters-panel"
            className={`${mobileFiltersOpen ? "block" : "hidden"} lg:block lg:col-span-3 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 shadow-[0_2px_8px_rgba(120,60,10,0.06)] space-y-4`}
          >
            <h2 className="font-serif text-[19px] font-bold text-[var(--veda-red-800)] border-b border-[#EFE3CB] pb-2.5">
              {L("Filter by", "फ़िल्टर")}
            </h2>
            <div>
              <label htmlFor="veda-filter-input" className="block text-[13px] font-semibold text-[#6B5A4A] mb-1.5">
                {L("Keyword / Sukta", "शब्द / सूक्त")}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#8B7A68] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="veda-filter-input"
                  type="search"
                  value={levelFilter}
                  onFocus={scrollFocusedInputIntoView}
                  onChange={(e) => setLevelFilter(e.target.value)}
                  placeholder={L("Search…", "खोजें…")}
                  className="w-full min-h-[40px] pl-9 pr-3 rounded-[8px] border border-[#E3D3B3] bg-[#FFFDF8] text-[13.5px] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)]"
                />
              </div>
            </div>

            {rishis.length > 0 && (
              <div>
                <label htmlFor="veda-rishi-select" className="block text-[13px] font-semibold text-[#6B5A4A] mb-1.5">
                  {L("Rishi", "ऋषि")}
                </label>
                <select
                  id="veda-rishi-select"
                  onChange={(e) => setLevelFilter(e.target.value)}
                  value={rishis.some((r) => r.name === levelFilter) ? levelFilter : ""}
                  className="w-full min-h-[40px] px-3 rounded-[8px] border border-[#E3D3B3] bg-[#FFFDF8] text-[13.5px] text-[var(--veda-ink-900)] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)]"
                >
                  <option value="">{L("All Rishis", "सभी ऋषि")}</option>
                  {rishis.map((r, i) => (
                    <option key={`${r.name}-${i}`} value={r.name}>{r.name}</option>
                  ))}
                </select>
              </div>
            )}

            {devatas.length > 0 && (
              <div>
                <label htmlFor="veda-devata-select" className="block text-[13px] font-semibold text-[#6B5A4A] mb-1.5">
                  {L("Devata", "देवता")}
                </label>
                <select
                  id="veda-devata-select"
                  onChange={(e) => setLevelFilter(e.target.value)}
                  value={devatas.some((d) => d.name === levelFilter) ? levelFilter : ""}
                  className="w-full min-h-[40px] px-3 rounded-[8px] border border-[#E3D3B3] bg-[#FFFDF8] text-[13.5px] text-[var(--veda-ink-900)] focus:outline-none focus:ring-2 focus:ring-[var(--veda-gold-500)]"
                >
                  <option value="">{L("All Devatas", "सभी देवता")}</option>
                  {devatas.map((d, i) => (
                    <option key={`${d.name}-${i}`} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() => document.getElementById("veda-divisions-list")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full min-h-[40px] rounded-[8px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                {L("Apply Filter", "फ़िल्टर लागू करें")}
              </button>
              <button
                type="button"
                onClick={() => { setLevelFilter(""); setPath([]); }}
                className="w-full min-h-[38px] rounded-[8px] border border-[#E3D3B3] bg-[var(--veda-cream-150)] hover:border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                {L("Reset", "रीसेट")}
              </button>
            </div>
          </aside>

          {/* RIGHT MAIN AREA: Divisions / Suktas List */}
          <div id="veda-divisions-list" className="lg:col-span-9 min-w-0 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E3D3B3]">
              <nav aria-label={L("Structure path", "संरचना पथ")} className="flex flex-wrap items-center gap-1.5 text-[14px]">
                <button
                  type="button"
                  onClick={() => setPath([])}
                  className={`font-serif text-[20px] sm:text-[22px] font-bold cursor-pointer ${path.length === 0 ? "text-[var(--veda-red-800)]" : "text-[#6B5A4A] hover:text-[var(--veda-red-800)]"}`}
                >
                  {isHindi ? titleHi : titleEn}
                </button>
                {path.map((node, idx) => (
                  <React.Fragment key={node.id}>
                    <ChevronRight className="w-4 h-4 text-[#B8893A]" aria-hidden="true" />
                    <button
                      type="button"
                      onClick={() => setPath((p) => p.slice(0, idx + 1))}
                      className={`font-serif text-[18px] sm:text-[20px] font-bold cursor-pointer max-w-[240px] whitespace-normal [overflow-wrap:anywhere] ${
                        idx === path.length - 1 ? "text-[var(--veda-red-800)]" : "text-[#6B5A4A] hover:text-[var(--veda-red-800)]"
                      }`}
                    >
                      {isHindi ? node.name || node.enName : node.enName || node.name}
                    </button>
                  </React.Fragment>
                ))}
              </nav>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-expanded={mobileFiltersOpen}
                  aria-controls="veda-filters-panel"
                  onClick={() => setMobileFiltersOpen((v) => !v)}
                  className={`lg:hidden inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-[10px] border text-[13px] font-semibold transition-colors cursor-pointer ${
                    mobileFiltersOpen || activeFilterCount > 0
                      ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white"
                      : "bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]"
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{L("Filters", "फ़िल्टर")}</span>
                  {activeFilterCount > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-white text-[var(--veda-red-800)] text-[12px] font-bold">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <span className="text-[13px] font-semibold text-[#8A5A00]">
                  {filteredLevel.length} {L("items", "विभाग")}
                </span>
              </div>
            </div>

            {currentNode?.desc && (
              <p className="text-[14.5px] text-[var(--veda-ink-700)] leading-relaxed">
                {isHindi ? currentNode.desc : currentNode.enDesc || currentNode.desc}
              </p>
            )}

            {state.loading ? (
              <GlobalLoading compact label={L("Loading Veda chapters…", "वेद अध्याय लोड हो रहे हैं…")} />
            ) : filteredLevel.length === 0 ? (
              <EmptyState
                title={L("No divisions available", "कोई विभाग उपलब्ध नहीं है")}
                message={
                  levelFilter
                    ? L("No division matches your filter.", "आपकी खोज से कोई विभाग नहीं मिला।")
                    : L(
                        "Browse the featured suktas below.",
                        "नीचे दिए गए प्रमुख सूक्त पढ़ें।",
                      )
                }
                actionLabel={path.length ? L("Go back", "पीछे जाएँ") : undefined}
                onAction={path.length ? () => setPath((p) => p.slice(0, -1)) : undefined}
              />
            ) : (
              <ul className="space-y-3">
                {filteredLevel.map((node, idx) => {
                  const kids = childrenOf(node);
                  const type = String(node.nodeType || "").toUpperCase();
                  const isLeaf = type === "SUKTA" || (node.mantraId && kids.length === 0);
                  const name = isHindi ? node.name || node.enName : node.enName || node.name;
                  const altName = isHindi ? node.enName : node.name;
                  const statsText = (isHindi ? node.stats : node.enStats || node.stats) ||
                    (kids.length ? L(`${kids.length} sub-divisions`, `${kids.length} उप-विभाग`) : "");
                  return (
                    <li key={node.id}>
                      <button
                        type="button"
                        onClick={() => openNode(node)}
                        disabled={loadingNodeId === node.id}
                        className="group w-full flex items-center gap-4 rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)] hover:bg-[#FFFDF8] hover:shadow-[0_4px_14px_rgba(120,60,10,0.08)] p-3.5 sm:p-4 text-left transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer disabled:opacity-60"
                      >
                        <span className="w-9 h-9 rounded-full bg-[#FFE9B0] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] font-serif text-[15px] font-bold inline-flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-serif text-[17px] sm:text-[18px] font-bold text-[var(--veda-red-800)] leading-snug group-hover:underline underline-offset-4">
                              {name}
                            </h3>
                            {altName && altName !== name && (
                              <span className="text-[13px] font-medium text-[#8A5A00]">{altName}</span>
                            )}
                          </div>
                          {(node.desc || statsText) && (
                            <p className="mt-0.5 text-[13px] text-[#6B5A4A] line-clamp-1">
                              {isHindi ? node.desc || statsText : node.enDesc || node.desc || statsText}
                            </p>
                          )}
                        </div>
                        <span className="w-9 h-9 rounded-full bg-[var(--veda-red-800)] group-hover:bg-[var(--veda-red-900)] text-white inline-flex items-center justify-center shrink-0 transition-colors">
                          {loadingNodeId === node.id ? (
                            <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          ) : isLeaf ? (
                            <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="w-4.5 h-4.5" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </SectionShell>

      {/* OVERVIEW */}
      <SectionShell className="pt-0">
        <div id="overview" className="scroll-mt-32 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-6 sm:p-8 shadow-[0_1px_2px_rgba(60,30,10,0.06)]">
          <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#8A5A00]">
            {isHindi && subjectData.eyebrow ? subjectData.eyebrow : L("About this Veda", "वेद परिचय")}
          </p>
          <h2 className="mt-1 font-serif text-[26px] sm:text-[30px] font-bold text-[var(--veda-red-800)]">
            {L(`About ${titleEn}`, `${titleHi} परिचय`)}
          </h2>
          <p className="mt-3 text-[15.5px] text-[var(--veda-ink-700)] leading-[1.8]">{overview}</p>
          <p className="mt-4 text-[14px] text-[#6B5A4A]">
            <span className="font-semibold text-[var(--veda-ink-900)]">{L("Recited by:", "पाठकर्ता ऋत्विज:")}</span>{" "}
            {isHindi ? treeNode?.priest || quickInfo.chiefPriest || meta.priestEn : meta.priestEn}
          </p>
        </div>
      </SectionShell>

      {/* Unused helper refs kept clean */}
      <div className="hidden">{navItems.length}{InPageNav ? "" : ""}{nodeTypeLabel("VEDA", isHindi)}{BTN_ACTIVE}{BTN_IDLE}</div>

      {/* FEATURED SUKTAS — availableTexts from existing API */}
      {availableTexts.length > 0 && (
        <SectionShell className="pt-0">
          <OrnateHeading
            id="featured"
            title={L("Featured Suktas & Mantras", "प्रमुख सूक्त एवं मंत्र")}
            subtitle={L("Start with the most studied hymns of this Veda.", "इस वेद के सर्वाधिक अध्ययन किए जाने वाले सूक्तों से आरम्भ करें।")}
          />
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableTexts.map((t, idx) => {
              const to = t.mantraId ? `/library/veda/${subject}/mantra/${t.mantraId}` : null;
              const body = (
                <>
                  <span className="flex items-start gap-3">
                    <span className="shrink-0 w-10 h-10 rounded-full bg-[var(--veda-red-800)] text-[#FFE9B0] font-serif font-bold text-[16px] flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-serif text-[17px] font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] leading-snug">
                        {cleanTitle(t.title)}
                      </span>
                      {t.desc && <span className="mt-1 block text-[13.5px] text-[#5C4938] leading-relaxed">{t.desc}</span>}
                    </span>
                  </span>
                  {to && (
                    <span className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-bold text-[var(--veda-red-800)]">
                      <Music2 className="w-4 h-4" aria-hidden="true" /> {L("Read & Listen", "पढ़ें व सुनें")}
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  )}
                </>
              );
              const cls =
                "group block h-full rounded-[12px] border border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[#B8893A] hover:shadow-[0_6px_18px_rgba(120,60,10,0.10)] p-4 sm:p-5 transition-[color,background-color,border-color,box-shadow,transform]";
              return (
                <li key={t.mantraId || idx}>
                  {to ? <Link to={to} className={cls}>{body}</Link> : <div className={cls}>{body}</div>}
                </li>
              );
            })}
          </ul>
        </SectionShell>
      )}

      {/* RISHIS & DEVATAS */}
      {(rishis.length > 0 || devatas.length > 0) && (
        <SectionShell className="pt-0">
          <OrnateHeading
            id="rishi-devata"
            title={L("Rishis & Devatas", "ऋषि एवं देवता")}
            subtitle={L("The seers who received these hymns and the deities they invoke.", "इन सूक्तों के द्रष्टा ऋषि एवं जिन देवताओं का आवाहन है।")}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {rishis.length > 0 && (
              <div className="rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 sm:p-6">
                <h3 className="font-serif text-[20px] font-bold text-[var(--veda-red-800)] mb-4">{L("Seer Rishis", "द्रष्टा ऋषि")}</h3>
                <div className="flex gap-4 overflow-x-auto snap-x pb-2 [scrollbar-width:thin]">
                  {rishis.map((r, i) => (
                    <SageAvatar key={`${r.name}-${i}`} image={pickImage(r.name, "rishi")} name={r.name} sub={r.role} />
                  ))}
                </div>
              </div>
            )}
            {devatas.length > 0 && (
              <div className="rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 sm:p-6">
                <h3 className="font-serif text-[20px] font-bold text-[var(--veda-red-800)] mb-4">{L("Presiding Devatas", "अधिष्ठाता देवता")}</h3>
                <div className="flex gap-4 overflow-x-auto snap-x pb-2 [scrollbar-width:thin]">
                  {devatas.map((d, i) => (
                    <SageAvatar key={`${d.name}-${i}`} image={pickImage(d.name, "devata")} name={d.name} sub={d.title || d.role} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </SectionShell>
      )}

      {/* RELATED GRANTHAS */}
      {granthas.length > 0 && (
        <SectionShell className="pt-0">
          <OrnateHeading
            id="granthas"
            title={L("Brahmanas, Aranyakas & Upanishads", "ब्राह्मण, आरण्यक एवं उपनिषद")}
            subtitle={L(`Texts attached to ${titleEn}.`, `${titleHi} से सम्बद्ध ग्रंथ।`)}
          />
          {granthaTypes.length > 1 && (
            <div className="flex flex-wrap justify-center gap-2 mb-5" role="tablist">
              {["all", ...granthaTypes].map((type) => (
                <button
                  key={type}
                  type="button"
                  role="tab"
                  aria-selected={granthaType === type}
                  onClick={() => setGranthaType(type)}
                  className={`min-h-[40px] px-4 rounded-full border text-[14px] font-semibold transition-colors cursor-pointer ${
                    granthaType === type ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white" : "bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[#B8893A]"
                  }`}
                >
                  {type === "all" ? L(`All (${granthas.length})`, `सभी (${granthas.length})`) : type}
                </button>
              ))}
            </div>
          )}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleGranthas.map((g, i) => (
              <li key={`${g.name}-${i}`}>
                <Link
                  to={granthaRoute(g.type)}
                  className="group flex flex-col h-full rounded-[12px] border border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[#B8893A] p-4 transition-colors"
                >
                  <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-[#FFE9B0]/70 text-[12px] font-bold text-[var(--veda-red-800)]">{g.type}</span>
                  <span className="mt-2 font-serif text-[17px] font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)]">{g.name}</span>
                  {g.desc && <span className="mt-1 text-[13.5px] text-[#5C4938] leading-relaxed">{g.desc}</span>}
                  {g.author && <span className="mt-auto pt-3 text-[12.5px] text-[#6B5A4A]">{g.author}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </SectionShell>
      )}

      {/* OTHER VEDAS */}
      <SectionShell className="pt-0 pb-16">
        <OrnateHeading title={L("Explore the Other Vedas", "अन्य वेद देखें")} />
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {otherVedas.map((slug) => {
            const m = VEDA_META[slug];
            return (
              <li key={slug}>
                <Link
                  to={`/library/veda/${slug}`}
                  className="group flex items-center gap-4 rounded-[12px] border border-[var(--veda-cream-300)] bg-gradient-to-br from-[var(--veda-cream-150)] to-[#F9E3C0] hover:border-[#B8893A] p-3 transition-colors"
                >
                  <img src={m.card} alt="" loading="lazy" className="w-20 h-20 rounded-[10px] object-cover shrink-0" />
                  <span className="min-w-0">
                    <span className="block font-serif text-[19px] font-bold text-[var(--veda-red-800)]">{isHindi ? m.hi : m.en}</span>
                    <span className="block text-[13.5px] font-semibold text-[var(--veda-ink-900)]">{isHindi ? m.en : m.hi}</span>
                    <span className="mt-1 block text-[12.5px] text-[#6B5A4A] line-clamp-2">{isHindi ? m.taglineHi : m.taglineEn}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-6 flex justify-center">
          <GoldLink to="/library/veda">{L("Back to all Vedas", "सभी वेद")}</GoldLink>
        </div>
      </SectionShell>
    </div>
  );
}
