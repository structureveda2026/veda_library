import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
} from "lucide-react";
import Breadcrumb from "./Breadcrumb.jsx";
import { EmptyState, LoadingSkeleton } from "./LibraryStates.jsx";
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
import bannerRigveda from "../../assets/images/library/banners/banner-rigveda.jpg";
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

const BTN_ACTIVE = "bg-[#7E0F15] border-[#7E0F15] text-white font-semibold";
const BTN_IDLE = "bg-[#FFFDF7] border-[#E3D3B3] text-[#7E0F15] hover:border-[#B8893A]";

export default function VedaSubjectView({ subject, isHindi = false }) {
  const navigate = useNavigate();
  const L = (en, hi) => (isHindi ? hi || en : en || hi);
  const meta = VEDA_META[subject] || VEDA_META.rigveda;

  const [state, setState] = useState({ loading: true, data: null });
  const [path, setPath] = useState([]); // drill-down trail of tree nodes
  const [loadingNodeId, setLoadingNodeId] = useState(null);
  const [levelFilter, setLevelFilter] = useState("");
  const [granthaType, setGranthaType] = useState("all");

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
    <div className="bg-[#FEF7E7] text-[#2A1A12] min-h-screen">
      <SEO title={`${titleEn} (${titleHi}) | Veda Library`} description={isHindi ? meta.taglineHi : meta.taglineEn} />

      {/* HERO — same visual language as the home hero */}
      <section className="relative overflow-hidden border-b border-[#E3D3B3]">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={meta.banner}
            alt=""
            className="w-full h-full object-cover object-right"
          />
          <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,rgba(254,247,231,0.86)_0%,rgba(254,247,231,0.6)_30%,rgba(254,247,231,0.16)_52%,rgba(254,247,231,0)_68%)]" />
          <div className="md:hidden absolute inset-0 bg-gradient-to-b from-[#FEF7E7]/95 via-[#FEF7E7]/88 to-[#FEF7E7]/70" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-5 pb-10 sm:pb-14">
          <Breadcrumb
            items={[
              { label: L("Home", "होम"), path: "/" },
              { label: L("The Vedas", "वेद"), path: "/library/veda" },
              { label: isHindi ? titleHi : titleEn },
            ]}
          />
          <div className="mt-6 max-w-[620px]">
            {subjectData.badge && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE9B0] border border-[#D9A441] text-[#7E0F15] text-[12.5px] font-bold">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {isHindi ? subjectData.badge : "Primary Shruti"}
              </span>
            )}
            <h1 className="mt-3 font-serif text-[38px] sm:text-[52px] font-bold text-[#7E0F15] leading-[1.08]">
              {isHindi ? titleHi : titleEn}
            </h1>
            <p className="mt-1 font-serif text-[22px] sm:text-[26px] font-bold text-[#2A1A12]">{isHindi ? titleEn : titleHi}</p>
            <div className="mt-3 flex items-center gap-3 text-[#B8893A]" aria-hidden="true">
              <span className="h-px w-12 bg-[#D9A441]" />
              <span>❦</span>
              <span className="h-px w-12 bg-[#D9A441]" />
            </div>
            <p className="mt-3 text-[15px] sm:text-[16.5px] text-[#3A2A1E] leading-relaxed">
              {isHindi ? meta.taglineHi : meta.taglineEn}
            </p>
            {statsLine && <p className="mt-2 text-[14px] font-semibold text-[#6B5A4A]">{statsLine}</p>}
            <div className="mt-6 flex flex-wrap gap-3">
              {readTo ? (
                <PrimaryButton to={readTo}>{L("Start Reading", "पाठ आरम्भ करें")}</PrimaryButton>
              ) : (
                <PrimaryButton onClick={() => document.getElementById("structure")?.scrollIntoView({ behavior: "smooth" })}>
                  {L("Explore Structure", "संरचना देखें")}
                </PrimaryButton>
              )}
              <SecondaryButton href="#structure">{L("Browse Divisions", "विभाग देखें")}</SecondaryButton>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK FACTS */}
      {Object.keys(quickInfo).length > 0 && (
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 -mt-6 relative z-10">
          <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {Object.entries(QUICK_INFO_LABELS).map(([key, cfg]) => {
              const enKey = `en${key.charAt(0).toUpperCase()}${key.slice(1)}`;
              const value = isHindi ? quickInfo[key] : quickInfo[enKey] || meta.factsEn?.[key] || quickInfo[key];
              if (!value) return null;
              const Icon = cfg.icon;
              return (
                <div key={key} className="rounded-[12px] border border-[#E3D3B3] bg-[#FFF9EF] p-3.5 shadow-[0_2px_8px_rgba(120,60,10,0.06)]">
                  <dt className="flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-wide text-[#8A5A00]">
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    {isHindi ? cfg.hi : cfg.en}
                  </dt>
                  <dd className="mt-1 text-[14px] font-semibold text-[#2A1A12] leading-snug line-clamp-2" title={value}>
                    {value}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      )}

      <div className="mt-8">
        <InPageNav items={navItems} label={L("On this page", "इस पृष्ठ पर")} />
      </div>

      {/* OVERVIEW */}
      <SectionShell>
        <div id="overview" className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] p-6 sm:p-8 shadow-[0_1px_2px_rgba(60,30,10,0.06)]">
            <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#8A5A00]">
              {isHindi && subjectData.eyebrow ? subjectData.eyebrow : L("About this Veda", "वेद परिचय")}
            </p>
            <h2 className="mt-1 font-serif text-[26px] sm:text-[30px] font-bold text-[#7E0F15]">
              {L(`About ${titleEn}`, `${titleHi} परिचय`)}
            </h2>
            <p className="mt-3 text-[15.5px] text-[#3A2A1E] leading-[1.8]">{overview}</p>
            <p className="mt-4 text-[14px] text-[#6B5A4A]">
              <span className="font-semibold text-[#2A1A12]">{L("Recited by:", "पाठकर्ता ऋत्विज:")}</span>{" "}
              {isHindi ? treeNode?.priest || quickInfo.chiefPriest || meta.priestEn : meta.priestEn}
            </p>
          </div>
          <div className="lg:col-span-5 rounded-[16px] overflow-hidden border border-[#D9A441]/60 bg-[#F1E6CF] min-h-[220px]">
            <img
              src={resolveLibraryImage([subjectData.imageKey], titleEn, "", meta.card)}
              onError={handleImageError(meta.card)}
              alt={`${titleEn} illustration`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </SectionShell>

      {/* STRUCTURE EXPLORER — tree from existing API, lazy children via /library/nodes/:id */}
      <SectionShell className="pt-0">
        <OrnateHeading
          id="structure"
          title={L(`Structure of ${titleEn}`, `${titleHi} की संरचना`)}
          subtitle={L(
            "Open a Shakha, Samhita or Mandala to go deeper. Suktas open directly in the reader.",
            "किसी शाखा, संहिता या मण्डल को खोलें। सूक्त सीधे पाठ में खुलते हैं।",
          )}
        />

        <div className="rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] p-4 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
            <nav aria-label={L("Structure path", "संरचना पथ")} className="flex flex-wrap items-center gap-1.5 text-[14px]">
              <button
                type="button"
                onClick={() => setPath([])}
                className={`min-h-[36px] px-3 rounded-full border transition-colors cursor-pointer ${path.length === 0 ? BTN_ACTIVE : BTN_IDLE}`}
              >
                {isHindi ? titleHi : titleEn}
              </button>
              {path.map((node, idx) => (
                <React.Fragment key={node.id}>
                  <ChevronRight className="w-4 h-4 text-[#B8893A]" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setPath((p) => p.slice(0, idx + 1))}
                    className={`min-h-[36px] px-3 rounded-full border transition-colors cursor-pointer max-w-[220px] truncate ${
                      idx === path.length - 1 ? BTN_ACTIVE : BTN_IDLE
                    }`}
                  >
                    {isHindi ? node.name || node.enName : node.enName || node.name}
                  </button>
                </React.Fragment>
              ))}
            </nav>
            {levelNodes.length > 6 && (
              <label className="relative w-full md:w-72">
                <span className="sr-only">{L("Filter this level", "इस स्तर में खोजें")}</span>
                <Search className="w-4 h-4 text-[#6B5A4A] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  type="search"
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value)}
                  placeholder={L("Filter this level…", "इस स्तर में खोजें…")}
                  className="w-full min-h-[40px] pl-9 pr-3 rounded-full border border-[#E3D3B3] bg-[#FFFDF7] text-[14px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7E0F15]/25 focus:border-[#B8893A]"
                />
              </label>
            )}
          </div>

          {currentNode?.desc && (
            <p className="mb-5 text-[14.5px] text-[#5C4938] leading-relaxed max-w-3xl">
              {isHindi ? currentNode.desc : currentNode.enDesc || currentNode.desc}
            </p>
          )}

          {state.loading ? (
            <LoadingSkeleton rows={3} />
          ) : filteredLevel.length === 0 ? (
            <EmptyState
              title={L("Divisions coming soon", "विभाग शीघ्र उपलब्ध")}
              message={
                levelFilter
                  ? L("No division matches your filter.", "आपकी खोज से कोई विभाग नहीं मिला।")
                  : L(
                      "This level is being digitised. Meanwhile, read the featured suktas below.",
                      "यह स्तर डिजिटाइज़ किया जा रहा है। तब तक नीचे दिए प्रमुख सूक्त पढ़ें।",
                    )
              }
              actionLabel={path.length ? L("Go back", "पीछे जाएँ") : undefined}
              onAction={path.length ? () => setPath((p) => p.slice(0, -1)) : undefined}
            />
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredLevel.map((node) => {
                const kids = childrenOf(node);
                const type = String(node.nodeType || "").toUpperCase();
                const isLeaf = type === "SUKTA" || (node.mantraId && kids.length === 0);
                const name = isHindi ? node.name || node.enName : node.enName || node.name;
                const altName = isHindi ? node.enName : node.name;
                return (
                  <li key={node.id}>
                    <button
                      type="button"
                      onClick={() => openNode(node)}
                      disabled={loadingNodeId === node.id}
                      className="group w-full h-full text-left rounded-[12px] border border-[#F1DDBB] bg-gradient-to-br from-[#FFF6E0] to-[#FDEFD3] hover:border-[#B8893A] hover:shadow-[0_6px_18px_rgba(120,60,10,0.10)] p-4 sm:p-5 transition-all cursor-pointer flex flex-col gap-2 disabled:opacity-60"
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full bg-[#FFF9EF] border border-[#E3D3B3] text-[12px] font-bold text-[#8A5A00]">
                          {nodeTypeLabel(type, isHindi)}
                        </span>
                        {node.badge && <span className="text-[12px] font-semibold text-[#7E0F15] truncate">{node.badge}</span>}
                      </span>
                      <span className="font-serif text-[18px] font-bold text-[#2A1A12] group-hover:text-[#7E0F15] leading-snug">{name}</span>
                      {altName && altName !== name && (
                        <span className="text-[13.5px] font-semibold text-[#7E0F15]/80 -mt-1">{altName}</span>
                      )}
                      {node.desc && (
                        <span className="text-[13.5px] text-[#5C4938] leading-relaxed line-clamp-2">
                          {isHindi ? node.desc : node.enDesc || node.desc}
                        </span>
                      )}
                      <span className="mt-auto pt-2 flex items-center justify-between border-t border-[#E3D3B3]/70 text-[13px]">
                        <span className="text-[#6B5A4A] truncate">
                          {(isHindi ? node.stats : node.enStats || node.stats) ||
                            (kids.length ? L(`${kids.length} sub-divisions`, `${kids.length} उप-विभाग`) : "")}
                        </span>
                        <span className="shrink-0 inline-flex items-center gap-1 font-bold text-[#7E0F15]">
                          {loadingNodeId === node.id ? L("Loading…", "लोड हो रहा…") : isLeaf ? L("Read", "पढ़ें") : L("Open", "खोलें")}
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </SectionShell>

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
                    <span className="shrink-0 w-10 h-10 rounded-full bg-[#7E0F15] text-[#FFE9B0] font-serif font-bold text-[16px] flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-serif text-[17px] font-bold text-[#2A1A12] group-hover:text-[#7E0F15] leading-snug">
                        {cleanTitle(t.title)}
                      </span>
                      {t.desc && <span className="mt-1 block text-[13.5px] text-[#5C4938] leading-relaxed">{t.desc}</span>}
                    </span>
                  </span>
                  {to && (
                    <span className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-bold text-[#7E0F15]">
                      <Music2 className="w-4 h-4" aria-hidden="true" /> {L("Read & Listen", "पढ़ें व सुनें")}
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  )}
                </>
              );
              const cls =
                "group block h-full rounded-[12px] border border-[#E3D3B3] bg-[#FFF9EF] hover:border-[#B8893A] hover:shadow-[0_6px_18px_rgba(120,60,10,0.10)] p-4 sm:p-5 transition-all";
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
              <div className="rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] p-5 sm:p-6">
                <h3 className="font-serif text-[20px] font-bold text-[#7E0F15] mb-4">{L("Seer Rishis", "द्रष्टा ऋषि")}</h3>
                <div className="flex gap-4 overflow-x-auto snap-x pb-2 [scrollbar-width:thin]">
                  {rishis.map((r, i) => (
                    <SageAvatar key={`${r.name}-${i}`} image={pickImage(r.name, "rishi")} name={r.name} sub={r.role} />
                  ))}
                </div>
              </div>
            )}
            {devatas.length > 0 && (
              <div className="rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] p-5 sm:p-6">
                <h3 className="font-serif text-[20px] font-bold text-[#7E0F15] mb-4">{L("Presiding Devatas", "अधिष्ठाता देवता")}</h3>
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
                    granthaType === type ? "bg-[#7E0F15] border-[#7E0F15] text-white" : "bg-[#FFF9EF] border-[#E3D3B3] text-[#7E0F15] hover:border-[#B8893A]"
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
                  className="group flex flex-col h-full rounded-[12px] border border-[#E3D3B3] bg-[#FFF9EF] hover:border-[#B8893A] p-4 transition-colors"
                >
                  <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-[#FFE9B0]/70 text-[12px] font-bold text-[#7E0F15]">{g.type}</span>
                  <span className="mt-2 font-serif text-[17px] font-bold text-[#2A1A12] group-hover:text-[#7E0F15]">{g.name}</span>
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
                  className="group flex items-center gap-4 rounded-[12px] border border-[#F1DDBB] bg-gradient-to-br from-[#FFF6E0] to-[#F9E3C0] hover:border-[#B8893A] p-3 transition-colors"
                >
                  <img src={m.card} alt="" loading="lazy" className="w-20 h-20 rounded-[10px] object-cover shrink-0" />
                  <span className="min-w-0">
                    <span className="block font-serif text-[19px] font-bold text-[#7E0F15]">{isHindi ? m.hi : m.en}</span>
                    <span className="block text-[13.5px] font-semibold text-[#2A1A12]">{isHindi ? m.en : m.hi}</span>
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
