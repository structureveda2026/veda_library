import React, { useState, useMemo, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Sparkles,
  Home,
  BookOpen,
  CheckCircle2,
  Search,
  Filter,
  Flame,
  ChevronDown,
  ChevronUp,
  Share2,
  Sun,
  Shield,
  Clock,
  Layers,
  ArrowRight,
  Calendar,
  Feather,
  Heart,
  GraduationCap,
  Leaf,
  Award,
  ExternalLink
} from "lucide-react";
import SEO from "../components/common/SEO.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import {
  SHODASHA_SAMSKARAS_LIST,
  SAMSKARA_STAGES
} from "../data/samskarasData.js";
import bannerAltar from "../assets/images/library/banners/banner-altar.jpg";

export default function ShodashaSamskaraPage() {
  const { isHindi } = useLanguage();
  const location = useLocation();

  const [selectedStage, setSelectedStage] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState(1); // default expand 1st
  const [copiedSlug, setCopiedSlug] = useState(null);
  const [activeTabBySamskara, setActiveTabBySamskara] = useState({});

  // Deep-link hash scrolling handler (#vivaha, #upanayana, #garbhadhana, etc.)
  useEffect(() => {
    const rawHash = location.hash || (typeof window !== "undefined" ? window.location.hash : "");
    if (rawHash) {
      const cleanSlug = rawHash.replace("#", "").toLowerCase().trim();
      const target = SHODASHA_SAMSKARAS_LIST.find(
        (item) => item.slug === cleanSlug || String(item.id) === cleanSlug
      );
      if (target) {
        setSelectedStage("all");
        setExpandedId(target.id);
        setTimeout(() => {
          const el = document.getElementById(target.slug);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 150);
      }
    }
  }, [location.hash]);

  // Filtered Samskaras
  const filteredSamskaras = useMemo(() => {
    return SHODASHA_SAMSKARAS_LIST.filter((item) => {
      const matchesStage = selectedStage === "all" || item.stage === selectedStage;
      if (!matchesStage) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        item.nameHi.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.shortDescHi.toLowerCase().includes(q) ||
        item.shortDescEn.toLowerCase().includes(q) ||
        item.timingHi.toLowerCase().includes(q) ||
        item.grihyasutraRef.toLowerCase().includes(q) ||
        item.devata.toLowerCase().includes(q) ||
        item.mantra.source.toLowerCase().includes(q) ||
        item.mantra.meaningHi.toLowerCase().includes(q) ||
        item.scientificRelevance.hi.toLowerCase().includes(q) ||
        item.scientificRelevance.en.toLowerCase().includes(q)
      );
    });
  }, [selectedStage, searchQuery]);

  const toggleExpand = (id, slug) => {
    setExpandedId((prev) => {
      const nextId = prev === id ? null : id;
      if (nextId && typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${slug}`);
      }
      return nextId;
    });
  };

  const handleShare = (slug, e) => {
    e.stopPropagation();
    if (typeof window !== "undefined") {
      const url = `${window.location.origin}/library/samskaras#${slug}`;
      window.history.pushState(null, "", `#${slug}`);
      navigator.clipboard?.writeText(url);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2500);
    }
  };

  const handleQuickJump = (item) => {
    setSelectedStage("all");
    setSearchQuery("");
    setExpandedId(item.id);
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", `#${item.slug}`);
      setTimeout(() => {
        const el = document.getElementById(item.slug);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  const setCardTab = (samskaraId, tabKey) => {
    setActiveTabBySamskara((prev) => ({ ...prev, [samskaraId]: tabKey }));
  };

  const pageSchema = [
    {
      "@type": "WebPage",
      name: isHindi
        ? "षोडश (१६) संस्कार — वैदिक विधि, सस्वर मन्त्र एवं वैज्ञानिक रहस्य"
        : "16 Vedic Samskaras — Rituals, Mantras & Meaning | Veda Library",
      description:
        "गर्भाधान से अन्त्येष्टि तक १६ सनातन वैदिक संस्कारों का संपूर्ण प्रमाणिक संग्रह। पारस्कर एवं आश्वलायन गृह्यसूत्र आधारित विधि, सस्वर मन्त्र एवं आयुर्वेद सम्मत महत्व।",
      url: "https://library.vedastructure.com/library/samskaras"
    }
  ];

  return (
    <div className="touch-44 bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)]">
      <SEO
        title={
          isHindi
            ? "षोडश (१६) संस्कार — वैदिक विधि, सस्वर मन्त्र एवं वैज्ञानिक महत्व"
            : "16 Vedic Samskaras — Rituals, Mantras & Meaning"
        }
        description="गर्भाधान, पुंसवन, सीमन्तोन्नयन, जातकर्म, नामकरण, उपनयन, विवाह एवं अन्त्येष्टि सहित समस्त १६ वैदिक संस्कारों का प्रामाणिक विवरण, सस्वर मन्त्र व आयुर्वेद सम्मत विज्ञान।"
        canonical="/library/samskaras"
        schema={pageSchema}
      />

      {/* Warm Editorial Parchment Hero Banner */}
      <div className="relative bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E3D3B3] overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={bannerAltar}
            alt="Sacred Vedic Samskaras Altar"
            className="w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-[#2A0A08]/65 sm:bg-[#2A0A08]/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[13px] font-medium text-[var(--veda-cream-100)]/85 mb-3">
            <Link to="/" className="hover:text-[var(--veda-red-800)] transition-colors flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
              <span>{isHindi ? "होम" : "Home"}</span>
            </Link>
            <span className="text-[var(--veda-gold-500)]">›</span>
            <Link to="/library" className="hover:text-[var(--veda-red-800)] transition-colors">
              {isHindi ? "वेद पुस्तकालय" : "Veda Library"}
            </Link>
            <span className="text-[var(--veda-gold-500)]">›</span>
            <span className="text-[#FFE9B0] font-bold">
              {isHindi ? "षोडश संस्कार" : "16 Samskaras"}
            </span>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE9B0] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[13px] font-bold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[var(--veda-red-800)]" />
            <span>
              {isHindi
                ? "षोडश (१६) वैदिक संस्कार • गृह्यसूत्र परम्परा"
                : "16 Samskaras • Grihya Sutras"}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-3 leading-tight drop-shadow-md">
            {isHindi ? "षोडश (१६) संस्कार" : "The 16 Sacred Samskaras"}
          </h1>

          <p className="text-[14px] sm:text-base text-[var(--veda-cream-100)]/95 max-w-3xl leading-relaxed mb-6 font-devanagari">
            {isHindi
              ? "जन्म से पूर्व गर्भाधान से लेकर जीवन के अंतिम पड़ाव अन्त्येष्टि तक — मानव देह, मन और आत्मा को परिष्कृत कर देवत्व की ओर अग्रसर करने वाली १६ पावन वैदिक विधियाँ, सस्वर मन्त्र (उदात्त, अनुदात्त, स्वरित) एवं उनका आयुर्वेद सम्मत वैज्ञानिक आधार।"
              : "From conception to the final rites — the 16 samskaras that mark each stage of life, with their mantras, timing and the Grihya Sutras they come from."}
          </p>

          {/* Ribbon Stats */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 max-w-2xl pt-2">
            <div className="p-3 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3]">
              <div className="text-[var(--veda-red-800)] font-bold text-lg sm:text-xl font-serif">{isHindi ? "१६" : "16"}</div>
              <div className="text-[13px] text-[#5A4634] font-medium">
                {isHindi ? "पावन संस्कार" : "Samskaras"}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3]">
              <div className="text-[var(--veda-red-800)] font-bold text-lg sm:text-xl font-serif">{isHindi ? "४" : "4"}</div>
              <div className="text-[13px] text-[#5A4634] font-medium">
                {isHindi ? "जीवन अवस्थाएँ" : "Life Stages"}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3]">
              <div className="text-[var(--veda-red-800)] font-bold text-lg sm:text-xl font-serif">{isHindi ? "८+" : "8+"}</div>
              <div className="text-[13px] text-[#5A4634] font-medium">
                {isHindi ? "शास्त्रीय ग्रन्थ व स्रोत" : "Source Texts"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Jump Bar (Horizontal Pill Navigation) */}
      <div className="bg-[#FAF8F5] border-b border-[#EAE3D2] py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto scrollbar-none text-xs">
          <span className="font-bold text-[#8D6B14] shrink-0 whitespace-nowrap flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
            <span>{isHindi ? "त्वरित चयन:" : "Quick Jump:"}</span>
          </span>
          {SHODASHA_SAMSKARAS_LIST.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleQuickJump(item)}
              className={`px-3 min-h-[36px] text-[13px] rounded-lg shrink-0 transition-[color,background-color,border-color,box-shadow,transform] font-medium whitespace-nowrap cursor-pointer ${
                expandedId === item.id
                  ? "bg-[var(--veda-red-800)] text-[var(--veda-gold-500)] font-bold shadow-xs"
                  : "bg-[var(--veda-surface)] text-[#6B5A4A] hover:text-[var(--veda-ink-900)] hover:bg-[#F0EBE0] border border-[#E5E0D5]"
              }`}
            >
              {item.id}. {isHindi ? item.nameHi.replace(" संस्कार", "") : item.nameEn.replace(/ Samskara$/, "")}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Stage Filter Buttons & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-4 border-b border-[#E3D3B3]">
          {/* Stage Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {SAMSKARA_STAGES.map((stg) => (
              <button
                key={stg.id}
                type="button"
                onClick={() => setSelectedStage(stg.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer ${
                  selectedStage === stg.id
                    ? "bg-[var(--veda-red-800)] text-[var(--veda-gold-500)] shadow-sm"
                    : "bg-[#F5F5F5] text-[#6B5A4A] hover:bg-[#EAEAEA] hover:text-[var(--veda-ink-900)]"
                }`}
              >
                {isHindi ? stg.labelHi : stg.labelEn}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#888888]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isHindi
                  ? "संस्कार खोजें (जैसे विवाह, उपनयन, मन्त्र, एपिजेनेटिक्स)..."
                  : "Search Samskara, mantra, science..."
              }
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F9F9F9] border border-[#E3D3B3] text-xs sm:text-sm text-[var(--veda-ink-900)] placeholder:text-[#888888] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25 focus:border-[var(--veda-gold-500)]"
            />
          </div>
        </div>

        {/* Samskaras Accordion Cards Grid */}
        <div className="space-y-5">
          {filteredSamskaras.length === 0 && (
            <div className="text-center py-12 bg-[#FAF8F5] rounded-2xl border border-[#EAE3D2] p-6">
              <p className="text-sm text-[#666666]">
                {isHindi
                  ? "आपकी खोज के अनुरूप कोई संस्कार नहीं मिला।"
                  : "No samskaras match your search."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedStage("all");
                  setSearchQuery("");
                }}
                className="mt-3 px-4 py-1.5 bg-[var(--veda-red-800)] text-[var(--veda-gold-500)] text-xs font-bold rounded-lg"
              >
                {isHindi ? "सभी संस्कार देखें" : "View All Samskaras"}
              </button>
            </div>
          )}

          {filteredSamskaras.map((samskara) => {
            const isExpanded = expandedId === samskara.id;
            const currentTab = activeTabBySamskara[samskara.id] || "vidhi";

            return (
              <div
                key={samskara.id}
                id={samskara.slug}
                className={`rounded-2xl border transition-[color,background-color,border-color,box-shadow,transform] duration-300 overflow-hidden ${
                  isExpanded
                    ? "border-[var(--veda-gold-500)] shadow-md bg-[var(--veda-surface)] ring-1 ring-[var(--veda-gold-500)]/40"
                    : "border-[#E3D3B3] bg-[var(--veda-surface)] hover:border-[var(--veda-gold-500)]/60 shadow-xs"
                }`}
              >
                {/* Header Row (Always Visible) */}
                <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                  onClick={() => toggleExpand(samskara.id, samskara.slug)}
                  className="p-4 sm:p-5 flex items-start sm:items-center justify-between gap-3 cursor-pointer select-none"
                >
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                    {/* Number Badge */}
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#FFF9E6] border border-[var(--veda-gold-500)] flex items-center justify-center shrink-0 shadow-2xs">
                      <span className="font-serif font-black text-base sm:text-lg text-[var(--veda-ink-900)]">
                        {samskara.id < 10 ? `०${samskara.id}` : samskara.id}
                      </span>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[13px] font-bold px-2 py-0.5 rounded-md bg-[var(--veda-red-800)] text-[var(--veda-gold-500)]">
                          {isHindi ? samskara.titleTagHi : samskara.titleTagEn}
                        </span>
                        <span className={`text-[13px] text-[#6B5A4A] items-center gap-1 font-sans ${isExpanded ? "flex" : "hidden sm:flex"}`}>
                          <Clock className="w-3 h-3 text-[var(--veda-gold-500)]" />
                          <span>{isHindi ? samskara.timingHi : samskara.timingEn}</span>
                        </span>
                      </div>

                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[var(--veda-ink-900)]">
                        {isHindi ? samskara.nameHi : samskara.nameEn}
                        {!isHindi && (
                          <span className="block sm:inline text-sm font-normal text-[#6B5A4A] sm:ml-2">
                            ({samskara.nameHi})
                          </span>
                        )}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#6B5A4A] line-clamp-1 mt-0.5 font-devanagari">
                        {isHindi ? samskara.shortDescHi : samskara.shortDescEn}
                      </p>
                    </div>
                  </div>

                  {/* Actions & Chevron */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => handleShare(samskara.slug, e)}
                      title="Share / Copy Direct Link"
                      className={`w-8 h-8 rounded-lg bg-[#F5EFE3] hover:bg-[var(--veda-red-800)] text-[#6B5A4A] hover:text-white items-center justify-center transition-colors cursor-pointer ${isExpanded ? "flex" : "hidden sm:flex"}`}
                      aria-label={isHindi ? "लिंक साझा करें" : "Share link"}
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                    <div className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg bg-[#F5EFE3] flex items-center justify-center text-[var(--veda-ink-900)]" aria-hidden="true">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-[var(--veda-gold-500)]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#777777]" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Copied alert */}
                {copiedSlug === samskara.slug && (
                  <div className="px-5 py-1 text-xs text-emerald-800 bg-emerald-50 border-t border-emerald-200 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>
                      {isHindi
                        ? `सीधा लिंक कॉपी हो गया: #${samskara.slug}`
                        : `Link copied: #${samskara.slug}`}
                    </span>
                  </div>
                )}

                {/* Expanded Detail Body */}
                {isExpanded && (
                  <div className="px-4 sm:px-6 pb-6 pt-2 border-t border-[#F0F0F0] space-y-5 animate-fadeIn">
                    {/* Authority Strip */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 p-3 rounded-xl bg-[#FAF8F5] border border-[#EBE3D5] text-xs">
                      <div className="flex items-center gap-1.5 text-[#666666]">
                        <BookOpen className="w-3.5 h-3.5 text-[var(--veda-gold-500)] shrink-0" />
                        <div>
                          <strong className="text-[var(--veda-ink-900)] block">
                            {isHindi ? "शास्त्रीय प्रमाण:" : "Source:"}
                          </strong>
                          <span>{samskara.grihyasutraRef}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#666666]">
                        <Sun className="w-3.5 h-3.5 text-[var(--veda-gold-500)] shrink-0" />
                        <div>
                          <strong className="text-[var(--veda-ink-900)] block">
                            {isHindi ? "प्रधान देवता:" : "Presiding Deity:"}
                          </strong>
                          <span>{samskara.devata}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#666666]">
                        <Calendar className="w-3.5 h-3.5 text-[var(--veda-gold-500)] shrink-0" />
                        <div>
                          <strong className="text-[var(--veda-ink-900)] block">
                            {isHindi ? "शुभ नक्षत्र व मुहूर्त:" : "Favorable Muhurta:"}
                          </strong>
                          <span className="line-clamp-1">{samskara.muhurta.nakshatrasHi}</span>
                        </div>
                      </div>
                    </div>

                    {/* Vedic Mantra Box (Accented, IAST, Padartha, Bhavartha) */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-[#141414] text-white border border-[var(--veda-gold-500)]/40 shadow-inner">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-2 border-b border-white/10">
                        <div className="flex items-center gap-1.5 text-[#8A5A00] text-xs font-bold uppercase tracking-wider">
                          <Flame className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                          <span>
                            {isHindi
                              ? "सस्वर वैदिक मन्त्र (उदात्त-अनुदात्त-स्वरित)"
                              : "Vedic mantra (with accents)"}
                          </span>
                        </div>
                        <span className="text-[13px] text-[var(--veda-gold-500)] bg-white/10 px-2 py-0.5 rounded font-sans">
                          {samskara.mantra.source}
                        </span>
                      </div>

                      {/* Accented Devanagari */}
                      <div className="font-devanagari text-base sm:text-lg font-bold text-[#8A5A00] leading-relaxed whitespace-pre-line py-1 tracking-wide">
                        {samskara.mantra.sanskrit}
                      </div>

                      {/* IAST Roman */}
                      <div className="text-xs font-serif text-[#C4C4C4] italic tracking-wide mt-1 pb-2">
                        {samskara.mantra.iast}
                      </div>

                      {/* Word-by-Word Padartha Grid */}
                      {samskara.mantra.padarthaHi && (
                        <div className="mt-2 pt-2 border-t border-white/10">
                          <div className="text-[13px] font-bold text-[#8A5A00] uppercase tracking-wider mb-2 flex items-center gap-1">
                            <Feather className="w-3 h-3 text-[var(--veda-gold-500)]" />
                            <span>{isHindi ? "पदार्थ (पद-प्रति-पद अर्थ):" : "Word-by-Word Analysis:"}</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {samskara.mantra.padarthaHi.map((pd, pidx) => (
                              <div
                                key={pidx}
                                className="flex items-start gap-1.5 text-[13px] bg-white/5 px-2 py-1 rounded border border-white/5"
                              >
                                <span className="font-bold text-[#8A5A00] shrink-0">{pd.word}</span>
                                <span className="text-[#888888]">=</span>
                                <span className="text-stone-300">{pd.meaning}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Canonical Bhavartha */}
                      <div className="mt-3 pt-3 border-t border-white/10 text-xs sm:text-sm text-stone-200 leading-relaxed font-devanagari">
                        <strong className="text-[var(--veda-cream-100)]">
                          {isHindi ? "भावार्थ: " : "Meaning: "}
                        </strong>
                        {samskara.mantra.meaningHi}
                      </div>
                    </div>

                    {/* Sub-Tabs for Detailed Vidhi, Samagri, Scientific, Authorities */}
                    <div>
                      <div className="flex items-center gap-2 border-b border-[#EAE3D2] pb-2 mb-4 overflow-x-auto scrollbar-none">
                        <button
                          type="button"
                          onClick={() => setCardTab(samskara.id, "vidhi")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                            currentTab === "vidhi"
                              ? "bg-[var(--veda-red-800)] text-[var(--veda-gold-500)]"
                              : "bg-[#F5F5F5] text-[#666666] hover:bg-[#EAEAEA]"
                          }`}
                        >
                          <Layers className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                          <span>{isHindi ? "विधि व हवन आहुतियाँ" : "Sacred Vidhi & Ahutis"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setCardTab(samskara.id, "samagri")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                            currentTab === "samagri"
                              ? "bg-[var(--veda-red-800)] text-[var(--veda-gold-500)]"
                              : "bg-[#F5F5F5] text-[#666666] hover:bg-[#EAEAEA]"
                          }`}
                        >
                          <Leaf className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                          <span>{isHindi ? "सामग्री व मुहूर्त" : "Samagri & Muhurta"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setCardTab(samskara.id, "science")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                            currentTab === "science"
                              ? "bg-[var(--veda-red-800)] text-[var(--veda-gold-500)]"
                              : "bg-[#F5F5F5] text-[#666666] hover:bg-[#EAEAEA]"
                          }`}
                        >
                          <Shield className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                          <span>{isHindi ? "आयुर्वेदिक व वैज्ञानिक महत्व" : "Ayurvedic & Neuroscience Basis"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setCardTab(samskara.id, "sources")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                            currentTab === "sources"
                              ? "bg-[var(--veda-red-800)] text-[var(--veda-gold-500)]"
                              : "bg-[#F5F5F5] text-[#666666] hover:bg-[#EAEAEA]"
                          }`}
                        >
                          <BookOpen className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                          <span>{isHindi ? "शास्त्रीय सन्दर्भ" : "Classical Treatises"}</span>
                        </button>
                      </div>

                      {/* Tab 1: Vidhi & Ahutis */}
                      {currentTab === "vidhi" && (
                        <div className="space-y-4">
                          <div className="p-4 rounded-xl bg-[#FBFBFB] border border-[#E3D3B3]">
                            <h4 className="font-serif font-bold text-sm text-[var(--veda-ink-900)] mb-2.5 flex items-center gap-1.5">
                              <Layers className="w-4 h-4 text-[var(--veda-gold-500)]" />
                              <span>{isHindi ? "मुख्य वैदिक विधि-विधान (प्रक्रिया)" : "Sacred Procedure (Vidhi)"}</span>
                            </h4>
                            <ul className="space-y-2 text-xs sm:text-[13px] text-[#444444]">
                              {samskara.vidhiSteps.map((step, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="w-4 h-4 rounded-full bg-[var(--veda-red-800)] text-white font-bold text-[13px] flex items-center justify-center shrink-0 mt-0.5">
                                    {idx + 1}
                                  </span>
                                  <span className="leading-snug">
                                    {isHindi ? step.stepHi : step.stepEn}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {samskara.ahutis && (
                            <div className="p-3.5 rounded-xl bg-[#FFF9E6] border border-[#EEDFB8] text-xs">
                              <div className="font-bold text-[#8D6B14] mb-1 flex items-center gap-1.5">
                                <Flame className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                                <span>{isHindi ? "हवन आहुतियाँ एवं देवता:" : "Sacred Ahutis & Invoked Deities:"}</span>
                              </div>
                              <p className="text-[#554728] leading-relaxed">
                                <strong>{isHindi ? "आहूत देवता: " : "Deities: "}</strong>
                                {isHindi ? samskara.ahutis.deitiesHi : samskara.ahutis.deitiesEn}
                              </p>
                              <p className="text-[#554728] mt-1 leading-relaxed">
                                <strong>{isHindi ? "आहुति विधान: " : "Procedure: "}</strong>
                                {samskara.ahutis.mantrasDescriptionHi}
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Tab 2: Samagri & Muhurta */}
                      {currentTab === "samagri" && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Samagri */}
                          <div className="p-4 rounded-xl bg-[#FBFBFB] border border-[#E3D3B3]">
                            <h4 className="font-serif font-bold text-sm text-[var(--veda-ink-900)] mb-2.5 flex items-center gap-1.5">
                              <Leaf className="w-4 h-4 text-[var(--veda-gold-500)]" />
                              <span>{isHindi ? "आवश्यक पूजन सामग्री व द्रव्य" : "Essential Ritual Samagri"}</span>
                            </h4>
                            <ul className="space-y-2 text-xs sm:text-[13px] text-[#444444]">
                              {samskara.samagri.map((sm, idx) => (
                                <li key={idx} className="flex items-center gap-2">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                  <span className="leading-snug">
                                    {isHindi ? sm.itemHi : sm.itemEn}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Muhurta */}
                          <div className="p-4 rounded-xl bg-[var(--veda-cream-50)] border border-[#EEDFB8]">
                            <h4 className="font-serif font-bold text-sm text-[#8D6B14] mb-2.5 flex items-center gap-1.5">
                              <Calendar className="w-4 h-4 text-[var(--veda-gold-500)]" />
                              <span>{isHindi ? "शुभ मुहूर्त, नक्षत्र व तिथियाँ" : "Favorable Muhurta & Tithis"}</span>
                            </h4>
                            <div className="space-y-2 text-xs text-[#554728] leading-relaxed">
                              <div>
                                <strong>{isHindi ? "प्रशस्त नक्षत्र: " : "Nakshatras: "}</strong>
                                <span>{isHindi ? samskara.muhurta.nakshatrasHi : samskara.muhurta.nakshatrasEn}</span>
                              </div>
                              <div>
                                <strong>{isHindi ? "शुभ तिथियाँ: " : "Auspicious Tithis: "}</strong>
                                <span>{isHindi ? samskara.muhurta.tithiHi : samskara.muhurta.tithiEn}</span>
                              </div>
                              {samskara.muhurta.idealTimingHi && (
                                <div>
                                  <strong>{isHindi ? "शास्त्रीय समय: " : "Ideal Timing: "}</strong>
                                  <span>{samskara.muhurta.idealTimingHi}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Tab 3: Ayurvedic & Neuroscience */}
                      {currentTab === "science" && (
                        <div className="p-4 sm:p-5 rounded-xl bg-[var(--veda-cream-50)] border border-[#EEDFB8] space-y-3">
                          <h4 className="font-serif font-bold text-sm text-[#8D6B14] flex items-center gap-1.5">
                            <Shield className="w-4 h-4 text-[var(--veda-gold-500)]" />
                            <span>
                              {isHindi
                                ? "आयुर्वेदिक व आधुनिक वैज्ञानिक दृष्टिकोण"
                                : "Ayurvedic & Neuro-Scientific Significance"}
                            </span>
                          </h4>
                          <p className="text-xs sm:text-[13px] text-[#554728] leading-relaxed font-devanagari">
                            {isHindi
                              ? samskara.scientificRelevance.hi
                              : samskara.scientificRelevance.en}
                          </p>

                          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EAE3D2] text-[13px]">
                            {samskara.scientificRelevance.ayurvedicSource && (
                              <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5E0D5] text-[#8D6B14] font-medium">
                                <strong>{isHindi ? "आयुर्वेद संदर्भ: " : "Ayurveda Ref: "}</strong>
                                {samskara.scientificRelevance.ayurvedicSource}
                              </span>
                            )}
                            {samskara.scientificRelevance.modernCorrelation && (
                              <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5E0D5] text-[#6B5A4A]">
                                <strong>{isHindi ? "आधुनिक सह-सम्बन्ध: " : "Modern Correlation: "}</strong>
                                {samskara.scientificRelevance.modernCorrelation}
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Tab 4: Authorities */}
                      {currentTab === "sources" && (
                        <div className="p-4 rounded-xl bg-[#FBFBFB] border border-[#E3D3B3] space-y-2.5">
                          <h4 className="font-serif font-bold text-sm text-[var(--veda-ink-900)] flex items-center gap-1.5">
                            <BookOpen className="w-4 h-4 text-[var(--veda-gold-500)]" />
                            <span>{isHindi ? "शास्त्रीय ग्रन्थ एवं प्रमाण" : "Textual Authorities & References"}</span>
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                            {samskara.authorities?.map((auth, aidx) => (
                              <div
                                key={aidx}
                                className="p-2.5 rounded-lg bg-[var(--veda-surface)] border border-[#EAEAEA] shadow-2xs"
                              >
                                <span className="font-bold text-[var(--veda-ink-900)] block mb-0.5">
                                  {auth.sourceName}
                                </span>
                                <span className="text-[13px] text-[#8A5A00] block">
                                  {auth.treatise}
                                </span>
                                <span className="text-[13px] text-[#666666] mt-1 block">
                                  {auth.noteHi}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Educational Bottom Guide on Grihyasutras */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)] border border-[var(--veda-gold-500)]/40 shadow-xl">
          <div className="max-w-4xl mx-auto text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-[13px] font-bold text-[#8A5A00] uppercase tracking-widest block mb-1">
                {isHindi ? "वैदिक गृह्यसूत्र व कल्प वेदाङ्ग परम्परा" : "Vedic Grihyasutra & Kalpa Vedanga Canon"}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-2">
                {isHindi
                  ? "पारस्कर, आश्वलायन एवं बौधायन गृह्यसूत्र क्या हैं?"
                  : "Understanding the Grihyasutra Authorities"}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-2xl font-devanagari">
                {isHindi
                  ? "वेदों के कल्प वेदाङ्ग के अंतर्गत गृह्यसूत्रों की रचना हुई। ऋग्वेद की परंपरा आश्वलायन गृह्यसूत्र द्वारा, शुक्ल यजुर्वेद की परंपरा पारस्कर गृह्यसूत्र द्वारा, और कृष्ण यजुर्वेद की परंपरा बौधायन/आपस्तम्ब गृह्यसूत्र द्वारा संचालित होती है। प्रत्येक मनुष्य जीवन को पावन, अनुशासित और सुसंस्कृत बनाने का यह प्राचीनतम वैज्ञानिक विधान है।"
                  : "Grihyasutras are the household ritual manuals of the Kalpa Vedanga. They articulate every milestone ceremony from birth to death with scientific precision, moral discipline, and cosmic attunement across Rigveda, Yajurveda, and Samaveda traditions."}
              </p>
            </div>

            <Link
              to="/library/collections/shodasha-samskara"
              className="px-5 py-2.5 rounded-xl bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white font-bold text-xs sm:text-sm transition-[color,background-color,border-color,box-shadow,transform] whitespace-nowrap shadow-sm shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <span>{isHindi ? "संस्कार संग्रह देखें" : "View Collection"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
