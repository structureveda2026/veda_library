import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowUp,
  Search,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Scroll,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function VedaFooter({ onOpenSearch }) {
  const navigate = useNavigate();
  const { isHindi } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (path, e) => {
    if (e) e.preventDefault();
    if (path) navigate(path);
    scrollToTop();
  };

  return (
    <footer className="relative bg-[#111111] text-[#FFFFFF] pt-0 pb-6 border-t-2 border-[#D9A441] overflow-hidden">
      {/* 1. Top Sacred Vedic Shanti Mantra Ribbon */}
      <div className="border-b border-[#222222] bg-[#181818] py-2 px-3 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FFD21F] animate-pulse flex-shrink-0" />
            <p className="font-devanagari text-xs sm:text-sm font-semibold text-[#FFFFFF] tracking-wide text-center md:text-left">
              ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः वनस्पतयः शान्तिः ॥
            </p>
          </div>
          <span className="font-devanagari text-xs font-bold text-[#FFD21F] px-3 py-0.5 rounded-full bg-[#222222] border border-[#D9A441]/40 self-center md:self-auto">
            यजुर्वेद ३६.१७ • ॐ शान्तिः शान्तिः शान्तिः
          </span>
        </div>
      </div>

      {/* 2. Main 4-Column Responsive Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-8 pb-5 sm:pb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-5 lg:gap-8 pb-6 border-b border-[#222222]">

          {/* Column 1: Brand Heritage & Purpose */}
          <div className="col-span-2 md:col-span-4 lg:col-span-3 space-y-3 pb-4 lg:pb-0 border-b border-[#222222] lg:border-b-0">
            {/* Logo Emblem */}
            <Link
              to="/library"
              onClick={(e) => handleLinkClick("/library", e)}
              className="flex items-center gap-2.5 group focus:outline-none cursor-pointer inline-flex"
            >
              <div className="relative">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden bg-[#FFD21F] flex items-center justify-center shadow-md ring-2 ring-[#D9A441]/50 group-hover:scale-105 transition-all">
                  <img
                    src="/veda-structure-icon.jpeg"
                    alt="Veda Structure Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-[#111111] border border-[#FFD21F] flex items-center justify-center text-[7px] sm:text-[8px] font-bold text-[#FFD21F]">
                  ॐ
                </span>
              </div>

              <div>
                <span className="font-serif text-base sm:text-lg lg:text-xl font-bold tracking-[0.12em] text-[#FFFFFF] group-hover:text-[#FFD21F] transition-colors leading-none block">
                  VEDA LIBRARY
                </span>
                <span className="block text-[9px] sm:text-[10px] tracking-[0.08em] uppercase font-semibold text-[#D9A441] mt-0.5 leading-tight">
                  {isHindi ? "वैदिक एवं पारम्परिक ज्ञान संग्रह" : "Vedic & Traditional Knowledge Archive"}
                </span>
              </div>
            </Link>

            <p className="text-xs font-devanagari text-[#999999] leading-relaxed max-w-sm">
              {isHindi ? "भारतीय वैदिक एवं शास्त्रीय ज्ञान का डिजिटल संग्रह।" : "Digital preservation of Vedic & classical Indian wisdom traditions."}
            </p>

            {/* Trust Badges */}
            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#E5E5E5]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D9A441] flex-shrink-0" />
                <span>{isHindi ? "१००% प्रामाणिक संस्कृत एवं वैदिक मूल स्रोत" : "100% Source-Verified Sanskrit Corpus"}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#E5E5E5]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D9A441] flex-shrink-0" />
                <span>{isHindi ? "पद-पाठ एवं शास्त्रीय संरचना आधारित" : "Text-First Canonical Structure"}</span>
              </div>
            </div>

            {/* Quick Search Trigger */}
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1A1A1A] border border-[#333333] hover:border-[#FFD21F] text-[#E5E5E5] hover:text-[#FFFFFF] transition-all text-xs font-medium cursor-pointer shadow-xs group"
              >
                <Search className="w-3.5 h-3.5 text-[#FFD21F] group-hover:scale-110 transition-transform" />
                <span>{isHindi ? "पुस्तकालय में खोजें" : "Quick Search"}</span>
                <kbd className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#222222] text-[#FFD21F] border border-[#333333]">
                  ⌘K
                </kbd>
              </button>
            )}
          </div>

          {/* Column 2: Explore (col-span-1 lg:col-span-3) */}
          <div className="col-span-1 md:col-span-1 lg:col-span-3 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FFD21F] border-b border-[#222222] pb-1.5 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#D9A441]" />
              <span>{isHindi ? "ज्ञान शाखाएँ" : "Explore"}</span>
            </h3>
            <ul className="space-y-1 text-xs font-medium">
              {[
                { label: isHindi ? "वेद" : "The Vedas", path: "/library/veda" },
                { label: isHindi ? "वेदाङ्ग" : "Vedangas", path: "/library/vedanga" },
                { label: isHindi ? "उपनिषद एवं दर्शन" : "Upanishad & Darshan", path: "/library/upanishad" },
                { label: isHindi ? "पुराण एवं इतिहास" : "Purana & Itihasa", path: "/library/purana-itihasa" },
                { label: isHindi ? "मंत्र व स्तोत्र" : "Mantra & Stotra", path: "/library/mantra-stotra" },
                { label: isHindi ? "ज्योतिष शास्त्र" : "Vedic Astrology", path: "/library/jyotisha" },
                { label: isHindi ? "वास्तु शास्त्र" : "Vastu Shastra", path: "/library/vastu" },
                { label: isHindi ? "शास्त्र एवं दर्शन" : "Classical Shastras", path: "/library/shastra" }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    onClick={(e) => handleLinkClick(link.path, e)}
                    className="hover:text-[#FFD21F] hover:translate-x-0.5 transition-all duration-200 cursor-pointer flex items-center gap-1.5 text-[#E5E5E5] py-0.5"
                  >
                    <span className="text-[#D9A441] text-[10px] flex-shrink-0">›</span>
                    <span className="leading-snug">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources (col-span-1 lg:col-span-3) */}
          <div className="col-span-1 md:col-span-1 lg:col-span-3 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FFD21F] border-b border-[#222222] pb-1.5 flex items-center gap-1.5">
              <Scroll className="w-3.5 h-3.5 text-[#D9A441]" />
              <span>{isHindi ? "संसाधन" : "Resources"}</span>
            </h3>
            <ul className="space-y-1 text-xs font-medium">
              {[
                { label: isHindi ? "ग्रंथ संग्रह" : "Grantha Archive", path: "/library/collections" },
                { label: isHindi ? "शास्त्रीय आलेख" : "Articles & Research", path: "/library/articles" },
                { label: isHindi ? "विषय सूची" : "Canonical Topics", path: "/library/knowledge" },
                { label: isHindi ? "शास्त्रीय शब्दकोश" : "Vedic Glossary", path: "/library/knowledge" },
                { label: isHindi ? "अनुसंधान व पाण्डुलिपि" : "Research & Manuscripts", path: "/library/knowledge" },
                { label: isHindi ? "संदर्भ एवं भाष्य" : "Citations", path: "/source-attribution" },
                { label: isHindi ? "दुर्लभ पाण्डुलिपियाँ" : "Rare Archives", path: "/library/knowledge" },
                { label: isHindi ? "ज्ञान संबंध रेखाचित्र" : "Knowledge Graph", path: "/library/knowledge" }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    onClick={(e) => handleLinkClick(link.path, e)}
                    className="hover:text-[#FFD21F] hover:translate-x-0.5 transition-all duration-200 cursor-pointer flex items-center gap-1.5 text-[#E5E5E5] py-0.5"
                  >
                    <span className="text-[#D9A441] text-[10px] flex-shrink-0">›</span>
                    <span className="leading-snug">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Veda Structure (col-span-2 sm:col-span-1 lg:col-span-3) */}
          <div className="col-span-2 md:col-span-2 lg:col-span-3 space-y-2 pt-4 md:pt-0 border-t md:border-t-0 border-[#222222]">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FFD21F] border-b border-[#222222] pb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
              <span>{isHindi ? "वेद संरचना" : "Veda Structure"}</span>
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-1 gap-x-3 gap-y-1 text-xs font-medium text-[#E5E5E5]">
              {[
                { label: isHindi ? "पुस्तकालय परिचय" : "About Veda Library", path: "/about" },
                { label: isHindi ? "संपादकीय नीति" : "Editorial Policy", path: "/editorial-policy" },
                { label: isHindi ? "स्रोत एवं उद्धरण" : "Source Attribution", path: "/source-attribution" },
                { label: isHindi ? "योगदान निर्देशिका" : "Contribution Guidelines", path: "/contribute" },
                { label: isHindi ? "विद्वान निर्देशिका" : "Scholars Directory", path: "/scholars" },
                { label: isHindi ? "संपर्क" : "Contact", path: "/contact" },
                { label: isHindi ? "गोपनीयता नीति" : "Privacy Policy", path: "/privacy-policy" },
                { label: isHindi ? "नियम एवं शर्तें" : "Terms of Service", path: "/terms" }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    onClick={(e) => handleLinkClick(link.path, e)}
                    className="hover:text-[#FFD21F] hover:translate-x-0.5 transition-all duration-200 cursor-pointer flex items-center gap-1.5 text-[#E5E5E5] py-0.5"
                  >
                    <span className="text-[#D9A441] text-[10px] flex-shrink-0">›</span>
                    <span className="leading-snug">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Media Links */}
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="https://www.youtube.com/@vedastructure"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-lg bg-[#111111] border border-[#D9A441]/40 flex items-center justify-center text-[#FFD21F] hover:bg-[#FFD21F] hover:text-[#111111] transition-all"
                title="YouTube"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a
                href="https://www.instagram.com/vedastructure.official/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg bg-[#111111] border border-[#D9A441]/40 flex items-center justify-center text-[#FFD21F] hover:bg-[#FFD21F] hover:text-[#111111] transition-all"
                title="Instagram"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.631.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.631-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.631-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.631 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a
                href="https://www.linkedin.com/in/veda-structure-ba7517355/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg bg-[#111111] border border-[#D9A441]/40 flex items-center justify-center text-[#FFD21F] hover:bg-[#FFD21F] hover:text-[#111111] transition-all"
                title="LinkedIn"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.784 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a
                href="https://www.facebook.com/vedastructure/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-lg bg-[#111111] border border-[#D9A441]/40 flex items-center justify-center text-[#FFD21F] hover:bg-[#FFD21F] hover:text-[#111111] transition-all"
                title="Facebook"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
            </div>

            <div className="pt-2">
              <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#1C1C1C] border border-[#D9A441]/40 text-[#D9A441] font-devanagari">
                धर्मो रक्षति रक्षितः
              </span>
            </div>
          </div>
        </div>

        {/* 3. Scholarly Trust Ribbon Strip */}
        <div className="py-3.5 border-b border-[#222222] grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 text-xs text-[#999999]">
          <div className="flex items-start sm:items-center gap-1.5 sm:gap-2">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FFD21F] flex-shrink-0 mt-1 sm:mt-0" />
            <span className="leading-snug"><strong className="text-[#FFFFFF]">Text-First:</strong> {isHindi ? "शुद्ध मूल पाठ" : "Authentic texts"}</span>
          </div>
          <div className="flex items-start sm:items-center gap-1.5 sm:gap-2">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#D9A441] flex-shrink-0 mt-1 sm:mt-0" />
            <span className="leading-snug"><strong className="text-[#FFFFFF]">Source-Based:</strong> {isHindi ? "ग्रंथ प्रमाण" : "Citations"}</span>
          </div>
          <div className="flex items-start sm:items-center gap-1.5 sm:gap-2">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#10B981] flex-shrink-0 mt-1 sm:mt-0" />
            <span className="leading-snug"><strong className="text-[#FFFFFF]">Non-Sectarian:</strong> {isHindi ? "निष्पक्ष शोध" : "Impartial"}</span>
          </div>
          <div className="flex items-start sm:items-center gap-1.5 sm:gap-2">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FFD21F] flex-shrink-0 mt-1 sm:mt-0" />
            <span className="leading-snug"><strong className="text-[#FFFFFF]">Living Heritage:</strong> {isHindi ? "सनातन परंपरा" : "Wisdom"}</span>
          </div>
        </div>

        {/* 4. Bottom Copyright & Contact Bar */}
        <div className="pt-4 flex flex-col md:flex-row items-center justify-between text-xs text-[#777777] gap-3 text-center md:text-left">
          <div className="space-y-0.5">
            <p className="text-[#999999] font-medium text-[11px] sm:text-xs">
              {isHindi
                ? "© 2026 Veda Structure • सर्वाधिकार सुरक्षित।"
                : "© 2026 Veda Structure. All rights reserved."}
            </p>
            <p className="text-[10px] sm:text-[11px] text-[#777777] leading-relaxed">
              {isHindi
                ? "Spiritual Sanctum: काशी (वाराणसी), उत्तर प्रदेश, भारत • support@vedastructure.com • +91 96213 40116"
                : "Spiritual Sanctum: Kashi (Varanasi), Uttar Pradesh, India • support@vedastructure.com • +91 96213 40116"}
            </p>
          </div>

          <div className="text-center font-devanagari text-xs text-[#D9A441] font-semibold px-3 py-1 rounded-full bg-[#181818] border border-[#2A2A2A] my-1 md:my-0">
            सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः • ॐ तत् सत्
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1A1A1A] hover:bg-[#FFD21F] text-[#D9A441] hover:text-[#111111] border border-[#333333] hover:border-[#FFD21F] transition-all cursor-pointer shadow-xs group"
          >
            <span className="font-semibold text-xs">
              {isHindi ? "शीर्ष पर जाएं" : "Back to Top"}
            </span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
