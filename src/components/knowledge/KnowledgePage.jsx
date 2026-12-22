import React, { useState, useMemo, useEffect } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import SEO from "../common/SEO.jsx";
import {
  BookOpen,
  ArrowRight,
  Home,
  Sparkles,
  Layers,
  ChevronRight,
  ChevronDown,
  Search,
  X
} from "lucide-react";
import { KNOWLEDGE_BRANCHES } from "../../data/knowledgePageData.js";
import { SACRED_ICON_MAP } from "../common/SacredIcons.jsx";
import { SACRED_QUOTE } from "../../data/libraryHomeData.js";
import bannerTempleGhat from "../../assets/images/library/banners/banner-temple-ghat.jpg";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function KnowledgePage({ onNavigateHome }) {
  const navigate = useNavigate();
  const { isHindi } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get("q") || "";

  const [selectedBranchId, setSelectedBranchId] = useState("all");
  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [openMobileBranchId, setOpenMobileBranchId] = useState(
    () => KNOWLEDGE_BRANCHES[0]?.id || null
  );
  const [expandedBranchCards, setExpandedBranchCards] = useState({});

  useEffect(() => {
    if (queryParam) {
      setSearchQuery(queryParam);
    }
  }, [queryParam]);

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val.trim() });
    } else {
      setSearchParams({});
    }
  };

  const handleCardClick = (cardId) => {
    switch (cardId) {
      // 1. Vedic Knowledge (वेद, वेदाङ्ग, ब्राह्मण, आरण्यक, उपनिषद, सूत्र)
      case "veda":
        navigate("/library/veda");
        break;
      case "vedanga":
        navigate("/library/vedanga");
        break;
      case "brahmana":
        navigate("/library/brahmana");
        break;
      case "aranyaka":
        navigate("/library/aranyaka");
        break;
      case "upanishad":
        navigate("/library/upanishad");
        break;
      case "sutra":
        navigate("/library/veda/sutra");
        break;

      // 2. Shastra & Darshana (षड् आस्तिक दर्शन)
      case "sankhya":
        navigate("/library/darshana/samkhya");
        break;
      case "yoga":
        navigate("/library/darshana/yoga");
        break;
      case "nyaya":
        navigate("/library/darshana/nyaya");
        break;
      case "vaisheshika":
        navigate("/library/darshana/vaisheshika");
        break;
      case "mimamsa":
        navigate("/library/darshana/mimamsa");
        break;
      case "vedanta":
        navigate("/library/darshana/vedanta");
        break;

      // 3. Itihasa & Purana (इतिहास, पुराण, रामायण, महाभारत, गीता)
      case "mahapuranas":
        navigate("/library/purana");
        break;
      case "ramayana":
        navigate("/library/purana-itihasa?tab=ramayana");
        break;
      case "mahabharata":
        navigate("/library/purana-itihasa?tab=mahabharata");
        break;
      case "gita":
        navigate("/library/purana-itihasa?tab=mahabharata");
        break;

      // 4. Dharma & Jeevan (धर्मशास्त्र, नीति, पुरुषार्थ)
      case "dharmashastra":
        navigate("/library/dharma/dharmashastra");
        break;
      case "nitishastra":
        navigate("/library/subhashita");
        break;
      case "purushartha":
        navigate("/library/dharma/purushartha");
        break;

      // 5. Puja & Anushthana (रुद्राभिषेक, षोडशोपचार, नवग्रह)
      case "rudrabhisheka":
        navigate("/library/puja/shaiva/rudrabhisheka");
        break;
      case "shodashopachara":
        navigate("/library/puja/shodashopachara");
        break;
      case "navagraha-puja":
        navigate("/library/puja/navagraha");
        break;

      // 6. Yagya & Samskara (अग्निहोत्र, १६ संस्कार, कुण्ड ज्यामिति)
      case "agnihotra-daily":
        navigate("/library/puja/agnihotra");
        break;
      case "shodasha-samskara":
        navigate("/samskara");
        break;
      case "kunda-geometry":
        navigate("/library/traditional-knowledge/shulba-geometry");
        break;

      // 7. Mantra & Stotra (गायत्री, महामृत्युंजय, श्री सूक्त)
      case "gayatri":
        navigate("/library/mantra-stotra/gayatri-maha-mantra");
        break;
      case "mahamrityunjaya":
        navigate("/library/mantra-stotra/maha-mrityunjaya-mantra");
        break;
      case "sri-sukta-card":
        navigate("/library/mantra-stotra/sri-suktam");
        break;

      // 8. Devata & Tradition (स्मार्त पंचायतन, द्वादश ज्योतिर्लिंग व शक्तिपीठ)
      case "panchayatana":
        navigate("/library/puja/panchayatana");
        break;
      case "dvadasha-jyotirlinga-card":
        navigate("/library/tirtha/jyotirlinga");
        break;

      // 9. Jyotisha (होरा शास्त्र, पंचांग व मुहूर्त)
      case "hora":
        navigate("/library/jyotisha");
        break;
      case "panchanga-card":
        navigate("/library/jyotisha?tab=panchanga");
        break;

      // 10. Ayurveda & Traditional (चरक संहिता, वास्तु शास्त्र)
      case "charaka":
        navigate("/library/traditional-knowledge/ayurveda-shastra");
        break;
      case "vastu-card":
        navigate("/library/vastu");
        break;

      // 11. Sanskrit Knowledge (अष्टाध्यायी, निरुक्त)
      case "ashtadhyayi":
        navigate("/library/sanskrit/ashtadhyayi");
        break;
      case "nirukta-card":
        navigate("/library/vedanga?tab=nirukta");
        break;

      // 12. Grantha Sangrahalaya (श्रुति संग्रह, पाण्डुलिपि संग्रह)
      case "shrutis":
        navigate("/library/collections?filter=shruti");
        break;
      case "manuscripts-card":
        navigate("/library/collections?filter=manuscript");
        break;

      // 13. Research & Documentation (पाठालोचन, पद-अनुक्रमणिका)
      case "critical-editions":
        navigate("/source-attribution");
        break;
      case "concordance-card":
        navigate("/library/collections?filter=concordance");
        break;

      default:
        navigate(`/library/${cardId}`);
    }
  };

  const filteredBranches = useMemo(() => {
    return KNOWLEDGE_BRANCHES.map((b) => {
      if (selectedBranchId !== "all" && b.id !== selectedBranchId) {
        return null;
      }
      if (!searchQuery.trim()) return b;
      const q = searchQuery.toLowerCase().trim();
      const matchBranch =
        b.title.toLowerCase().includes(q) ||
        b.hindiTitle.toLowerCase().includes(q) ||
        b.subtitle.toLowerCase().includes(q) ||
        (b.subItems && b.subItems.some((s) => s.toLowerCase().includes(q)));

      const matchingCards = b.cards.filter((c) => {
        return (
          c.title.toLowerCase().includes(q) ||
          c.hindiTitle.toLowerCase().includes(q) ||
          c.desc.toLowerCase().includes(q) ||
          (c.badge && c.badge.toLowerCase().includes(q))
        );
      });

      if (matchBranch || matchingCards.length > 0) {
        return {
          ...b,
          cards: matchBranch && matchingCards.length === 0 ? b.cards : matchingCards
        };
      }
      return null;
    }).filter(Boolean);
  }, [selectedBranchId, searchQuery]);

  const searchSchema = [
    {
      "@type": "CollectionPage",
      name: searchQuery ? `खोज परिणाम: "${searchQuery}" | Veda Library` : "Browse Knowledge — ज्ञान अन्वेषण | Veda Library",
      description: "वैदिक एवं भारतीय ज्ञान परंपरा का प्रामाणिक खोज एवं अन्वेषण पृष्ठ।",
      url: `https://library.vedastructure.com/search${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ""}`,
      inLanguage: ["hi", "en", "sa"]
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: isHindi ? "होम" : "Home",
          item: "https://library.vedastructure.com/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: isHindi ? "ज्ञान अन्वेषण" : "Browse Knowledge",
          item: "https://library.vedastructure.com/search"
        }
      ]
    }
  ];

  return (
    <div className="bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)]">
      <SEO
        title={searchQuery ? `"${searchQuery}" — खोज परिणाम | Veda Library` : "Browse Knowledge — ज्ञान अन्वेषण | Veda Library"}
        description="वेद, वेदाङ्ग, उपनिषद, दर्शन, धर्म, मंत्र, पूजा, ज्योतिष एवं पारंपरिक ज्ञान का संपूर्ण संरचित संग्रह।"
        canonical="/search"
        schema={searchSchema}
      />
      {/* 1. Warm Editorial Parchment Hero */}
      <div className="relative bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)] py-6 sm:py-8 px-4 sm:px-6 lg:px-8 border-b border-[#E3D3B3] overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={bannerTempleGhat}
            alt="Temple Ghats"
            className="w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-[#2A0A08]/65 sm:bg-[#2A0A08]/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[13px] font-medium text-[var(--veda-cream-100)]/85 mb-2">
            <Link
              to="/"
              className="hover:text-[var(--veda-red-800)] transition-colors cursor-pointer flex items-center gap-1"
            >
              <Home className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
              <span>{isHindi ? "होम" : "Home"}</span>
            </Link>
            <span className="text-[var(--veda-gold-500)]">›</span>
            <Link
              to="/library"
              className="hover:text-[var(--veda-red-800)] transition-colors cursor-pointer"
            >
              {isHindi ? "वेद लाइब्रेरी" : "Veda Library"}
            </Link>
            <span className="text-[var(--veda-gold-500)]">›</span>
            <span className="text-[#FFE9B0] font-bold">
              {isHindi ? "ज्ञान शाखाएँ" : "Knowledge Branches"}
            </span>
          </div>

          <span className="inline-block text-[13px] font-bold uppercase tracking-wider bg-[#FFE9B0] text-[var(--veda-red-800)] border border-[var(--veda-gold-500)] px-3 py-0.5 rounded-full mb-2">
            {isHindi ? "१२ ज्ञान शाखाएँ • वैदिक वर्गीकरण" : "12 branches of knowledge"}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white mb-1.5 drop-shadow-md">
            {isHindi ? "ज्ञान शाखाओं का अन्वेषण" : "Explore Knowledge Branches"}
          </h1>
          <p className="text-[14px] sm:text-[15px] text-[var(--veda-cream-100)]/95 font-devanagari max-w-2xl leading-relaxed">
            {isHindi
              ? "वेद, वेदाङ्ग, उपनिषद, दर्शन, धर्म, मंत्र, पूजा, ज्योतिष, आयुर्वेद एवं पारंपरिक ज्ञान का संपूर्ण संरचित संग्रह।"
              : "Every part of the library in one place — Vedas, Vedangas, Upanishads, Darshanas, mantras and more. Pick a branch to start."}
          </p>
        </div>
      </div>

      {/* 2. Sleek Horizontal Scrollable Filter Chips + Search Input */}
      <div className="sticky top-16 z-30 bg-[var(--veda-cream-100)]/95 backdrop-blur-md border-b border-[#E3D3B3] py-2.5 px-4 sm:px-6 lg:px-8 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 flex-1">
            <button
              type="button"
              onClick={() => setSelectedBranchId("all")}
              className={`min-h-[44px] sm:min-h-0 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer shrink-0 ${
                selectedBranchId === "all"
                  ? "bg-[var(--veda-red-800)] text-white shadow-xs font-bold border border-[var(--veda-gold-500)]"
                  : "bg-[var(--veda-surface)] text-[#6B5A4A] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)] hover:bg-[var(--veda-cream-150)]"
              }`}
            >
              {isHindi ? "सभी १२ शाखाएँ" : "All 12 Branches"}
            </button>

            {KNOWLEDGE_BRANCHES.map((b) => {
              const isSelected = selectedBranchId === b.id;
              const branchLabel = isHindi ? b.hindiTitle : b.title;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setSelectedBranchId(b.id);
                    setOpenMobileBranchId(b.id);
                  }}
                  className={`min-h-[44px] sm:min-h-0 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer shrink-0 ${
                    isSelected
                      ? "bg-[var(--veda-red-800)] text-white shadow-xs font-bold border border-[var(--veda-gold-500)]"
                      : "bg-[var(--veda-surface)] text-[#6B5A4A] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)] hover:bg-[var(--veda-cream-150)]"
                  }`}
                >
                  {branchLabel}
                </button>
              );
            })}
          </div>

          {/* Quick Search */}
          <div className="relative min-w-[200px] sm:min-w-[260px] shrink-0">
            <Search className="w-3.5 h-3.5 text-[var(--veda-gold-500)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={isHindi ? "ज्ञान शाखा या विषय खोजें..." : "Search knowledge branch or topic..."}
              className="w-full pl-8 pr-7 py-1.5 rounded-xl text-xs bg-[var(--veda-surface)] border border-[#E3D3B3] focus:border-[var(--veda-gold-500)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25 placeholder:text-[#6B5A4A]/60 font-devanagari shadow-xs text-[var(--veda-ink-900)]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 inline-flex items-center justify-center p-1 text-[#6B5A4A] hover:text-[var(--veda-ink-900)] absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3. Main Content: Flowing Knowledge Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-4 sm:space-y-6">
        {filteredBranches.length === 0 ? (
          <div className="p-6 sm:p-8 text-center bg-[var(--veda-surface)] rounded-xl sm:rounded-2xl border border-[#E3D3B3] shadow-xs space-y-3">
            <p className="font-serif text-lg font-bold text-[var(--veda-ink-900)]">
              {isHindi ? "कोई ज्ञान शाखा या विषय नहीं मिला। दूसरे शब्द से खोजें।" : "No matching knowledge branches or topics. Try a different search term."}
            </p>
            <p className="text-xs text-[#6B5A4A] font-devanagari">
              {isHindi ? "कृपया भिन्न कीवर्ड टाइप करें या फ़िल्टर रीसेट करें।" : "Please try a different keyword or reset the filter."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedBranchId("all");
                setSearchQuery("");
              }}
              className="min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--veda-red-800)] text-white text-xs font-bold shadow-xs hover:bg-[var(--veda-red-900)] transition-colors cursor-pointer"
            >
              {isHindi ? "फ़िल्टर रीसेट करें" : "Reset Filter"}
            </button>
          </div>
        ) : (
          filteredBranches.map((branch) => {
            const subItemList = isHindi ? (branch.hindiSubItems || branch.subItems) : branch.subItems;
            const relatedTagList = isHindi ? (branch.hindiRelatedTags || branch.relatedTags) : branch.relatedTags;
            const branchSubtitle = isHindi ? (branch.hindiSubtitle || branch.subtitle) : branch.subtitle;
            const isMobileOpen =
              Boolean(searchQuery.trim()) ||
              selectedBranchId !== "all" ||
              openMobileBranchId === branch.id;
            const isCardsExpanded = Boolean(expandedBranchCards[branch.id]);

            return (
              <section
                key={branch.id}
                id={branch.id}
                className="bg-[var(--veda-surface)] px-2.5 sm:px-6 py-4 sm:py-5 rounded-xl sm:rounded-2xl border border-[#E3D3B3] shadow-xs space-y-4"
              >
                {/* Branch Header */}
                <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${isMobileOpen ? "pb-3 sm:pb-4 border-b border-[#E3D3B3]" : "sm:pb-4 sm:border-b sm:border-[#E3D3B3]"}`}>
                  <div className="flex items-start justify-between gap-3 w-full sm:w-auto">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#8A5A00] font-devanagari">
                          {isHindi ? branch.hindiTitle : branch.title}
                        </span>
                        <span className="text-stone-300">•</span>
                        <span className="text-xs text-[#6B5A4A] font-medium">
                          {branch.subItems?.length || branch.cards.length} {isHindi ? "उप-विभाग" : "Sub-divisions"}
                        </span>
                      </div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--veda-ink-900)]">
                        {isHindi ? branch.hindiTitle : branch.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#6B5A4A] font-devanagari mt-0.5">
                        {branchSubtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMobileBranchId((prev) =>
                          prev === branch.id ? null : branch.id
                        )
                      }
                      aria-expanded={isMobileOpen}
                      aria-label={isMobileOpen ? (isHindi ? "बंद करें" : "Collapse section") : (isHindi ? "खोलें" : "Expand section")}
                      className="sm:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[var(--veda-cream-150)] border border-[#E3D3B3] text-[var(--veda-red-800)] shrink-0 cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${
                          isMobileOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {subItemList && subItemList.length > 0 && (
                    <div className={`${isMobileOpen ? "flex" : "hidden sm:flex"} flex-wrap gap-1.5 self-start sm:self-auto`}>
                      {subItemList.slice(0, 4).map((sub, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-0.5 rounded-md text-[13px] font-medium bg-[var(--veda-cream-150)] text-[var(--veda-ink-900)] border border-[#E3D3B3]"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Cards Grid + Related Tags */}
                <div className={isMobileOpen ? "block space-y-4" : "hidden sm:block sm:space-y-4"}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5">
                    {branch.cards.map((card, cardIdx) => {
                      const IconComponent = SACRED_ICON_MAP[card.icon];
                      const cardTitle = isHindi ? card.hindiTitle : card.title;
                      const cardDesc = isHindi ? (card.hindiDesc || card.desc) : card.desc;
                      const cardCount = isHindi ? (card.hindiSectionsCount || card.sectionsCount) : card.sectionsCount;

                      return (
                        <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                          key={card.id}
                          onClick={() => handleCardClick(card.id)}
                          className={`group p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-xs hover:shadow-sm hover:-translate-y-0.5 transition-[color,background-color,border-color,box-shadow,transform] duration-300 ${
                            cardIdx >= 6 && !isCardsExpanded ? "hidden sm:flex" : "flex"
                          } items-start gap-3 sm:gap-3.5 cursor-pointer`}
                        >
                        {/* Pastel Circle Icon Badge */}
                        <div
                          className={`w-12 h-12 sm:w-13 sm:h-13 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105 ${card.badgeBg}`}
                        >
                          {IconComponent ? (
                            <IconComponent className={`w-6 h-6 ${card.iconColor}`} />
                          ) : (
                            <BookOpen className="w-5 h-5 text-[var(--veda-gold-500)]" />
                          )}
                        </div>

                        {/* Content Box */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between min-h-[85px]">
                          <div>
                            <div className="flex items-center justify-between gap-1">
                              <h3 className="font-serif text-base sm:text-lg font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] transition-colors truncate">
                                {cardTitle}
                              </h3>
                            </div>
                            <p className="text-xs text-[#6B5A4A] mt-1 leading-relaxed line-clamp-2 font-devanagari">
                              {cardDesc}
                            </p>
                          </div>

                          <div className="mt-3 pt-2 border-t border-[#E3D3B3] flex items-center justify-between text-xs">
                            <span className="text-[13px] font-medium text-[#6B5A4A]">
                              {cardCount}
                            </span>
                            <span className="text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] font-bold flex items-center gap-1 transition-colors">
                              {isHindi ? "अन्वेषण करें →" : "Explore →"}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  </div>

                  {branch.cards.length > 6 && (
                    <div className="sm:hidden flex justify-center pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedBranchCards((prev) => ({
                            ...prev,
                            [branch.id]: !prev[branch.id],
                          }))
                        }
                        className="min-h-[44px] px-5 py-2 rounded-xl bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                      >
                        {isCardsExpanded
                          ? (isHindi ? "कम दिखाएँ" : "Show less")
                          : (isHindi
                              ? `और दिखाएँ (${branch.cards.length - 6} शेष)`
                              : `Show more (${branch.cards.length - 6} more)`)}
                      </button>
                    </div>
                  )}

                  {/* Related Tags */}
                  {relatedTagList && relatedTagList.length > 0 && (
                    <div className="pt-2 flex flex-wrap items-center gap-1.5 text-xs text-[#6B5A4A]">
                      <span className="font-semibold text-[var(--veda-ink-900)] text-[13px]">
                        {isHindi ? "संबंधित विषय:" : "Related:"}
                      </span>
                      {relatedTagList.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => handleSearchChange(t)}
                          className="min-h-[44px] sm:min-h-0 px-3 sm:px-2 py-1 sm:py-0.5 rounded-md bg-[var(--veda-cream-150)] text-[#6B5A4A] hover:bg-stone-100 hover:text-[var(--veda-ink-900)] border border-[#E3D3B3] cursor-pointer transition-colors text-[13px]"
                        >
                          #{t}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            );
          })
        )}

        {/* Sacred Quote Card */}
        <div className="relative rounded-xl sm:rounded-2xl overflow-hidden border border-[var(--veda-gold-500)]/50 shadow-xs bg-[var(--veda-surface)] p-5 sm:p-8 text-center">
          <div className="relative z-10 max-w-xl mx-auto space-y-2">
            <span className="text-[13px] font-bold uppercase tracking-widest text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] px-3 py-1 rounded-full shadow-xs">
              तैत्तिरीयोपनिषद्
            </span>
            <p className="font-devanagari text-lg sm:text-xl font-bold text-[#8A5A00]">
              “{SACRED_QUOTE.sanskrit}”
            </p>
            <p className="font-serif italic text-xs sm:text-sm text-[#6B5A4A]">
              "{SACRED_QUOTE.translation}"
            </p>
            <span className="text-xs font-semibold text-[var(--veda-ink-900)] block">
              — {SACRED_QUOTE.source}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
