import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  TrendingUp,
  Tag,
  ChevronRight,
  Compass,
  Clock,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

const CATEGORY_MAP = {
  "Vedic Astrology": "वैदिक ज्योतिष",
  "Mantras & Stotrams": "मंत्र एवं स्तोत्र",
  "Vastu Shastra": "वास्तु शास्त्र",
  "Puja & Rituals": "पूजा एवं अनुष्ठान",
  "Vrat & Katha": "व्रत एवं कथा",
  "Rudraksha & Gemstones": "रुद्राक्ष एवं रत्न",
  "Ayurveda & Health": "आयुर्वेद एवं स्वास्थ्य",
  "Vedic Wisdom": "वैदिक ज्ञान",
  "All": "समस्त लेख",
};

const TAG_MAP = {
  "ShaniSadeSati": "शनि साढ़ेसाती",
  "Navgrah": "नवग्रह",
  "VastuTips": "वास्तु उपाय",
  "Rudraksha": "रुद्राक्ष",
  "Mahamrityunjaya": "महामृत्युंजय",
  "Gayatri": "गायत्री",
  "SolarEclipse": "सूर्य ग्रहण",
  "SatyanarayanKatha": "सत्यनारायण कथा",
  "VedicAstrology": "वैदिक ज्योतिष",
  "Mantras": "मंत्र साधना",
  "Lord Shiva": "भगवान शिव",
  "Rudrabhishek": "रुद्राभिषेक",
};

export default function AstromantraSidebar({
  categories = [],
  currentCategory = "All",
  onSelectCategory,
  trendingArticles = [],
  currentTag = "",
  onSelectTag,
  className = "",
  showJapaMala = false,
  showDailySukti = false,
}) {
  const navigate = useNavigate();
  const { isHindi } = useLanguage();

  const handleCategoryClick = (catName) => {
    if (onSelectCategory) {
      onSelectCategory(catName);
    } else {
      if (!catName || catName === "All") {
        navigate("/library/articles");
      } else {
        navigate(`/library/articles?category=${encodeURIComponent(catName)}`);
      }
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleTagClick = (tag) => {
    if (onSelectTag) {
      onSelectTag(tag);
    } else {
      navigate(`/library/articles?tag=${encodeURIComponent(tag)}`);
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const popularTags = [
    "ShaniSadeSati",
    "Navgrah",
    "VastuTips",
    "Rudraksha",
    "Mahamrityunjaya",
    "Gayatri",
    "SolarEclipse",
    "SatyanarayanKatha",
    "LordShiva",
    "Kanakadhara",
  ];

  return (
    <aside className={`space-y-6 ${className}`}>
      {/* Widget 3: Topic Categories Directory */}
      <div className="bg-white rounded-2xl border border-[#E5E5E5] hover:border-[#D9A441] p-5 shadow-xs transition-colors space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#E5E5E5]">
          <h3 className="font-serif font-bold text-[#111111] text-sm flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-[#D9A441]" />
            <span>{isHindi ? "विषय श्रेणियाँ" : "Topic Categories"}</span>
          </h3>
          <span className="text-[11px] text-[#555555] font-semibold">
            {isHindi ? `${categories.length} श्रेणियाँ` : `${categories.length} Topics`}
          </span>
        </div>

        <div className="space-y-1.5">
          <button
            onClick={() => handleCategoryClick("All")}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
              currentCategory === "All"
                ? "bg-[#FFD21F] text-[#111111] border-[#FFD21F] shadow-xs font-bold"
                : "bg-white text-[#555555] border-transparent hover:border-[#E5E5E5] hover:text-[#111111] hover:bg-stone-50"
            }`}
          >
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
              {isHindi ? "समस्त लेख" : "All Articles"}
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          {categories.map((cat, idx) => {
            const catName = typeof cat === "string" ? cat : cat.category;
            if (!catName || catName === "All") return null;
            const count = typeof cat === "object" ? cat.count : null;
            const isActive = currentCategory.toLowerCase() === catName.toLowerCase();
            const displayCatName = isHindi ? (CATEGORY_MAP[catName] || catName) : catName;

            return (
              <button
                key={idx}
                onClick={() => handleCategoryClick(catName)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[#FFD21F] text-[#111111] border-[#FFD21F] shadow-xs font-bold"
                    : "bg-white text-[#555555] border-transparent hover:border-[#E5E5E5] hover:text-[#111111] hover:bg-stone-50"
                }`}
              >
                <span className="flex items-center gap-2 text-left truncate mr-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-[#111111]" : "bg-[#D9A441]"}`} />
                  <span className="truncate">{displayCatName}</span>
                </span>
                {count !== null && (
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold flex-shrink-0 ${
                      isActive ? "bg-white text-[#111111] border border-[#111111]/20" : "bg-stone-100 text-[#555555] border border-[#E5E5E5]"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Widget 4: Trending / Most Read Articles */}
      {trendingArticles && trendingArticles.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#E5E5E5] hover:border-[#D9A441] p-5 shadow-xs transition-colors space-y-3.5">
          <div className="flex items-center justify-between pb-2 border-b border-[#E5E5E5]">
            <h3 className="font-serif font-bold text-[#111111] text-sm flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-[#D9A441]" />
              <span>{isHindi ? "सर्वाधिक पठित लेख" : "Most Read Articles"}</span>
            </h3>
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#D9A441]">
              {isHindi ? "लोकप्रिय" : "Popular"}
            </span>
          </div>

          <div className="space-y-2.5">
            {trendingArticles.slice(0, 4).map((art, idx) => (
              <Link
                key={art.id || idx}
                to={`/library/articles/${art.slug}`}
                className="group flex items-start gap-3 p-2 rounded-xl hover:bg-stone-50 transition-colors"
              >
                {/* Ranking Badge */}
                <div className="w-6 h-6 rounded-lg bg-stone-100 border border-[#E5E5E5] text-[#111111] flex items-center justify-center font-bold text-xs flex-shrink-0 group-hover:bg-[#FFD21F] group-hover:border-[#FFD21F] transition-colors">
                  #{idx + 1}
                </div>

                <div className="space-y-1 flex-1 min-w-0">
                  <h4 className="font-serif text-xs font-bold text-[#111111] group-hover:text-[#D9A441] line-clamp-2 leading-snug">
                    {art.title}
                  </h4>
                  <div className="flex items-center gap-2 text-[10px] text-[#555555] font-medium">
                    <span className="text-[#D9A441] font-semibold">{art.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5">
                      <Clock className="w-3 h-3 text-[#555555]" />
                      {art.readTime || (isHindi ? "५ मिनट पठन" : "5 min read")}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Widget 5: Sacred Topic Tags */}
      <div className="bg-white rounded-2xl border border-[#E5E5E5] hover:border-[#D9A441] p-5 shadow-xs transition-colors space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#E5E5E5]">
          <h3 className="font-serif font-bold text-[#111111] text-sm flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-[#D9A441]" />
            <span>{isHindi ? "पवित्र विषय सूत्र" : "Sacred Topic Tags"}</span>
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {popularTags.map((tag) => {
            const isActive = currentTag.toLowerCase() === tag.toLowerCase();
            const displayTag = isHindi ? (TAG_MAP[tag] || tag) : tag;
            return (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[#FFD21F] text-[#111111] border-[#FFD21F] shadow-2xs font-bold"
                    : "bg-white hover:bg-stone-50 text-[#555555] hover:text-[#111111] border-[#E5E5E5] hover:border-[#D9A441]"
                }`}
              >
                #{displayTag}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
