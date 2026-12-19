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
      <div className="bg-[#FFF9EF] rounded-2xl border border-[#E3D3B3] hover:border-[#D9A441] p-5 shadow-xs transition-colors space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#E3D3B3]">
          <h3 className="font-serif font-bold text-[#2A1A12] text-sm flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-[#D9A441]" />
            <span>{isHindi ? "विषय श्रेणियाँ" : "Topic Categories"}</span>
          </h3>
          <span className="text-[13px] text-[#5A4634] font-semibold">
            {isHindi ? `${categories.length} श्रेणियाँ` : `${categories.length} Topics`}
          </span>
        </div>

        <div className="space-y-1.5">
          <button
            type="button" onClick={() => handleCategoryClick("All")}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
              currentCategory === "All"
                ? "bg-[#7E0F15] text-white border-[#D9A441] shadow-xs font-bold"
                : "bg-[#FFF9EF] text-[#5A4634] border-transparent hover:border-[#E3D3B3] hover:text-[#2A1A12] hover:bg-[#FFF6E0]"
            }`}
          >
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7E0F15]" />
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
                type="button" key={idx}
                onClick={() => handleCategoryClick(catName)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[#7E0F15] text-white border-[#D9A441] shadow-xs font-bold"
                    : "bg-[#FFF9EF] text-[#5A4634] border-transparent hover:border-[#E3D3B3] hover:text-[#2A1A12] hover:bg-[#FFF6E0]"
                }`}
              >
                <span className="flex items-center gap-2 text-left truncate mr-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-[#7E0F15]" : "bg-[#D9A441]"}`} />
                  <span className="truncate">{displayCatName}</span>
                </span>
                {count !== null && (
                  <span
                    className={`text-[13px] px-2 py-0.5 rounded-full font-bold flex-shrink-0 ${
                      isActive ? "bg-[#FFF9EF] text-[#2A1A12] border border-[#7E0F15]/20" : "bg-stone-100 text-[#5A4634] border border-[#E3D3B3]"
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
        <div className="bg-[#FFF9EF] rounded-2xl border border-[#E3D3B3] hover:border-[#D9A441] p-5 shadow-xs transition-colors space-y-3.5">
          <div className="flex items-center justify-between pb-2 border-b border-[#E3D3B3]">
            <h3 className="font-serif font-bold text-[#2A1A12] text-sm flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-[#D9A441]" />
              <span>{isHindi ? "सर्वाधिक पठित लेख" : "Most Read Articles"}</span>
            </h3>
            <span className="text-[13px] uppercase font-bold tracking-wider text-[#8A5A00]">
              {isHindi ? "लोकप्रिय" : "Popular"}
            </span>
          </div>

          <div className="space-y-2.5">
            {trendingArticles.slice(0, 4).map((art, idx) => (
              <Link
                key={art.id || idx}
                to={`/library/articles/${art.slug}`}
                className="group flex items-start gap-3 p-2 rounded-xl hover:bg-[#FFF6E0] transition-colors"
              >
                {/* Ranking Badge */}
                <div className="w-6 h-6 rounded-lg bg-stone-100 border border-[#E3D3B3] text-[#2A1A12] flex items-center justify-center font-bold text-xs flex-shrink-0 group-hover:bg-[#7E0F15] text-white group-hover:border-[#D9A441] transition-colors">
                  #{idx + 1}
                </div>

                <div className="space-y-1 flex-1 min-w-0">
                  <h4 className="font-serif text-xs font-bold text-[#2A1A12] group-hover:text-[#7E0F15] line-clamp-2 leading-snug">
                    {art.title}
                  </h4>
                  <div className="flex items-center gap-2 text-[13px] text-[#5A4634] font-medium">
                    <span className="text-[#8A5A00] font-semibold">{art.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5">
                      <Clock className="w-3 h-3 text-[#5A4634]" />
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
      <div className="bg-[#FFF9EF] rounded-2xl border border-[#E3D3B3] hover:border-[#D9A441] p-5 shadow-xs transition-colors space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#E3D3B3]">
          <h3 className="font-serif font-bold text-[#2A1A12] text-sm flex items-center gap-1.5">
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
                type="button" key={tag}
                onClick={() => handleTagClick(tag)}
                className={`text-[13px] font-semibold px-2.5 py-1 rounded-lg transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[#7E0F15] text-white border-[#D9A441] shadow-2xs font-bold"
                    : "bg-[#FFF9EF] hover:bg-[#FFF6E0] text-[#5A4634] hover:text-[#2A1A12] border-[#E3D3B3] hover:border-[#D9A441]"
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
