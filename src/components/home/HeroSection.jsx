import React, { useState, useEffect, useRef } from "react";
import { Search, ArrowRight, BookOpen, Volume2, Flame } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import bannerVedaHero from "../../assets/images/library/banners/banner-veda-hero-premium.jpg";

const FEATURED_TOPICS = [
  { hi: "ऋग्वेद", en: "Rigveda" },
  { hi: "गायत्री मंत्र", en: "Gayatri Mantra" },
  { hi: "भगवद्गीता", en: "Bhagavad Gita" },
  { hi: "उपनिषद्", en: "Upanishads" },
];

export default function HeroSection({ onOpenSearch, onNavigateKnowledge }) {
  const [localQuery, setLocalQuery] = useState("");
  const searchInputRef = useRef(null);
  const { isHindi } = useLanguage();

  const isMac =
    typeof window !== "undefined" &&
    /Mac|iPod|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (searchInputRef.current) searchInputRef.current.focus();
        if (onOpenSearch) onOpenSearch(localQuery);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [localQuery, onOpenSearch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onOpenSearch) onOpenSearch(localQuery);
  };

  const handleTagClick = (tag) => {
    setLocalQuery(tag);
    if (onOpenSearch) onOpenSearch(tag);
  };

  return (
    <section className="relative overflow-hidden bg-[#111111] min-h-[350px] sm:min-h-[440px] md:min-h-[calc(100vh-70px)] flex items-center justify-center py-7 sm:py-10 md:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#111111]">
      {/* Background Sacred Vedic Dawn Sanctuary Artwork with Tasteful Cinematic Lighting */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={bannerVedaHero}
          alt="Sacred Vedic Wisdom Sanctuary"
          className="w-full h-full object-cover object-center scale-102 transition-transform duration-1000 opacity-100"
        />
        {/* Subtle Atmospheric Overlays for Text Readability Without Darkening the Artwork */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/10 to-black/35" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,0,0,0.22)_0%,_rgba(0,0,0,0.45)_100%)]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Master Heading: Sleek on mobile, majestic on desktop */}
        <h1 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-bold text-white tracking-tight mb-1.5 sm:mb-3 text-center leading-tight drop-shadow-md">
          {isHindi ? (
            <span className="font-devanagari block">
              सनातन वैदिक ज्ञान परंपरा
              <span className="hidden sm:block text-[#FFD21F] mt-1 sm:mt-2 font-extrabold text-lg sm:text-2xl lg:text-4xl">
                पावन डिजिटल गर्भगृह
              </span>
            </span>
          ) : (
            <span className="font-serif block">
              The Sacred Vedic Canon
              <span className="hidden sm:block text-[#FFD21F] mt-1 sm:mt-2 font-extrabold text-lg sm:text-2xl lg:text-4xl">
                Digital Sanctum
              </span>
            </span>
          )}
        </h1>

        {/* Subtitle - Single crisp line on mobile, complete on desktop */}
        <p className="text-xs sm:text-sm md:text-base text-[#E5E5E5] font-normal leading-relaxed max-w-xl mx-auto mb-3 sm:mb-5 drop-shadow-xs text-center font-devanagari sm:font-sans">
          {isHindi ? (
            <>
              <span className="sm:hidden">
                वेदों, उपनिषदों एवं पावन मंत्रों का डिजिटल गर्भगृह।
              </span>
              <span className="hidden sm:inline">
                चारों वेद, उपनिषद, दर्शन एवं पावन मंत्रों का प्रामाणिक डिजिटल
                संग्रह।
              </span>
            </>
          ) : (
            <>
              <span className="sm:hidden">
                Digital Sanctum of the Vedas, Upanishads & Sacred Mantras.
              </span>
              <span className="hidden sm:inline">
                An authentic, searchable digital archive for the Vedas,
                Upanishads, and sacred scriptures.
              </span>
            </>
          )}
        </p>

        {/* Master Search Engine Bar — Compact & Sleek on Mobile */}

        {/* Trending Search Pills - Visible on sm+ screens to preserve clean mobile whitespace */}
        {/* <div className="hidden sm:flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-xs text-[#E5E5E5] mb-5 max-w-2xl mx-auto">
          <span className="font-semibold text-white/90 flex items-center gap-1 mr-1 text-xs">
            <Flame className="w-3.5 h-3.5 text-[#FFD21F]" />
            {isHindi ? "प्रचलित:" : "Trending:"}
          </span>
          {FEATURED_TOPICS.map((tag) => {
            const tagLabel = isHindi ? tag.hi : tag.en;
            const isActive = localQuery === tagLabel;
            return (
              <button
                key={tag.en}
                type="button"
                onClick={() => handleTagClick(tagLabel)}
                className={`min-h-[28px] px-3 py-0.5 rounded-full transition-all duration-200 cursor-pointer font-medium text-xs inline-flex items-center ${
                  isActive
                    ? "bg-[#FFD21F] text-[#111111] border border-[#FFD21F] font-bold shadow-xs"
                    : "bg-black/40 text-[#E5E5E5] border border-white/20 hover:bg-[#FFD21F] hover:text-[#111111] hover:border-[#FFD21F] active:scale-[0.97] backdrop-blur-sm"
                }`}
              >
                <span>{tagLabel}</span>
              </button>
            );
          })}
        </div> */}

        {/* Actions: Primary #FFD21F (clean on phone) & Secondary on sm+ */}
        <div className="w-full flex items-center justify-center gap-2.5 sm:gap-4 max-w-[260px] xs:max-w-xs sm:max-w-md mx-auto mt-1 sm:mt-0">
          <button
            type="button"
            onClick={onNavigateKnowledge}
            className="w-full sm:flex-1 min-h-[38px] sm:min-h-[44px] px-4 sm:px-7 py-2 sm:py-2.5 rounded-full bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] group"
          >
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#111111] shrink-0" />
            <span>
              {isHindi ? "पुस्तकालय अन्वेषण करें" : "Explore Library"}
            </span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={() =>
              onNavigateKnowledge &&
              onNavigateKnowledge("/category/mantra-stotra")
            }
            className="hidden sm:flex flex-1 min-h-[44px] px-7 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-[#D9A441] hover:border-[#FFD21F] text-white font-bold text-sm shadow-xs hover:shadow-md transition-all duration-200 items-center justify-center gap-2 cursor-pointer active:scale-[0.98] backdrop-blur-md"
          >
            <Volume2 className="w-4 h-4 text-[#FFD21F] shrink-0" />
            <span>{isHindi ? "पावन मंत्र संग्रह" : "Sacred Mantras"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
