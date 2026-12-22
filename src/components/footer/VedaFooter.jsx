import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowUp,
  Search,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Scroll,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import footerTempleLeft from "../../assets/images/library/banners/footer-temple-left.jpg";
import footerTempleRight from "../../assets/images/library/banners/footer-temple-right.jpg";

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

  const exploreLinks = [
    { label: isHindi ? "होम" : "Home", path: "/library" },
    { label: isHindi ? "वेद" : "The Vedas", path: "/library/veda" },
    { label: isHindi ? "उपनिषद एवं दर्शन" : "Upanishad & Darshan", path: "/library/upanishad" },
    { label: isHindi ? "पुराण एवं इतिहास" : "Purana & Itihasa", path: "/library/purana-itihasa" },
    { label: isHindi ? "मंत्र व स्तोत्र" : "Mantra & Stotra", path: "/library/mantra-stotra" },
    { label: isHindi ? "ज्योतिष व वास्तु" : "Jyotish & Vastu", path: "/library/jyotisha" },
  ];

  const resourceLinks = [
    { label: isHindi ? "ग्रंथ संग्रह" : "Grantha Archive", path: "/library/collections" },
    { label: isHindi ? "शास्त्रीय आलेख" : "Articles & Research", path: "/library/articles" },
    { label: isHindi ? "विषय सूची" : "All Topics", path: "/library/knowledge" },
    { label: isHindi ? "विद्वान निर्देशिका" : "Scholars Directory", path: "/scholars" },
    { label: isHindi ? "संदर्भ एवं भाष्य" : "Source Attribution", path: "/source-attribution" },
  ];

  const aboutLinks = [
    { label: isHindi ? "पुस्तकालय परिचय" : "About Veda Library", path: "/about" },
    { label: isHindi ? "संपादकीय नीति" : "Editorial Policy", path: "/editorial-policy" },
    { label: isHindi ? "योगदान निर्देशिका" : "Contribute", path: "/contribute" },
    { label: isHindi ? "संपर्क" : "Contact Us", path: "/contact" },
    { label: isHindi ? "गोपनीयता नीति" : "Privacy Policy", path: "/privacy-policy" },
    { label: isHindi ? "नियम एवं शर्तें" : "Terms of Service", path: "/terms" },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-[#6A0E14] to-[#570104] text-[#FBE9D0] pt-0 pb-6 border-t-2 border-[var(--veda-gold-500)]/70 overflow-hidden">
      {/* Subtle Top Golden Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-[#B8893A] via-[var(--veda-gold-500)] to-[#B8893A]" />

      {/* Bottom-Left Detailed Sandstone Temple Illustration */}
      <div
        className="pointer-events-none select-none hidden sm:block absolute left-0 bottom-0 w-64 md:w-[340px] h-32 md:h-[150px] overflow-hidden opacity-75"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 100% 100% at 0% 100%, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%)",
          maskImage:
            "radial-gradient(ellipse 100% 100% at 0% 100%, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%)",
        }}
        aria-hidden="true"
      >
        <img
          src={footerTempleLeft}
          alt={isHindi ? "प्राचीन भारतीय मंदिर वास्तुकला" : "Traditional Sandstone Temple Architecture"}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-bottom sepia-[0.45] saturate-[1.3] brightness-105 contrast-110"
        />
      </div>

      {/* Bottom-Right Detailed Sandstone Temple Illustration */}
      <div
        className="pointer-events-none select-none hidden sm:block absolute right-0 bottom-0 w-72 md:w-[380px] h-36 md:h-[170px] overflow-hidden opacity-75"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 100% 100% at 100% 100%, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%)",
          maskImage:
            "radial-gradient(ellipse 100% 100% at 100% 100%, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%)",
        }}
        aria-hidden="true"
      >
        <img
          src={footerTempleRight}
          alt={isHindi ? "वैदिक मंदिर शिखर कलाकृति" : "Sacred Sandstone Temple Spire"}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-bottom sepia-[0.45] saturate-[1.3] brightness-105 contrast-110"
        />
      </div>

      {/* Main 4-Column Responsive Grid */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 pt-7 sm:pt-9 pb-2">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-8 pb-6 border-b border-[var(--veda-gold-500)]/30">
          {/* Column 1: Brand Heritage & Purpose */}
          <div className="col-span-2 md:col-span-4 lg:col-span-3 space-y-3 pb-4 lg:pb-0 border-b border-[var(--veda-gold-500)]/25 lg:border-b-0">
            <Link
              to="/library"
              onClick={(e) => handleLinkClick("/library", e)}
              className="inline-flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25 cursor-pointer"
            >
              <img
                src="/veda-structure-logo-footer.webp"
                alt="Veda Structure Logo"
                width="500"
                height="138"
                className="h-[48px] w-auto object-contain transition-transform group-hover:scale-[1.03]"
              />
            </Link>

            <p className="text-[13px] font-devanagari text-[#FBE9D0]/95 leading-relaxed max-w-sm">
              {isHindi
                ? "भारतीय वैदिक एवं शास्त्रीय ज्ञान का डिजिटल संग्रह।"
                : "Digital preservation of Vedic & classical Indian wisdom traditions."}
            </p>

            {/* Trust Badges */}
            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-center gap-1.5 text-[13px] font-medium text-[#FBE9D0]">
                <CheckCircle2 className="w-4 h-4 text-[var(--veda-gold-500)] flex-shrink-0" aria-hidden="true" />
                <span>
                  {isHindi
                    ? "१००% प्रामाणिक संस्कृत एवं वैदिक मूल स्रोत"
                    : "100% Source-Verified Sanskrit Corpus"}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[13px] font-medium text-[#FBE9D0]">
                <CheckCircle2 className="w-4 h-4 text-[var(--veda-gold-500)] flex-shrink-0" aria-hidden="true" />
                <span>
                  {isHindi
                    ? "पद-पाठ एवं शास्त्रीय संरचना आधारित"
                    : "Original Text First"}
                </span>
              </div>
            </div>

            {/* Quick Search Trigger */}
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                className="mt-2 min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[var(--veda-surface)]/10 border border-[var(--veda-gold-500)]/45 hover:bg-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)] text-[#FBE9D0] transition-[color,background-color,border-color,box-shadow,transform] text-[13px] font-semibold cursor-pointer group"
              >
                <Search className="w-4 h-4 text-[var(--veda-gold-500)] group-hover:text-[var(--veda-ink-900)] transition-colors" aria-hidden="true" />
                <span>{isHindi ? "पुस्तकालय में खोजें" : "Quick Search"}</span>
                <kbd className="text-[13px] font-mono px-1.5 py-0.5 rounded bg-[#570104] text-[#FBE9D0] border border-[var(--veda-gold-500)]/30">
                  ⌘K
                </kbd>
              </button>
            )}
          </div>

          {/* Column 2: Explore */}
          <div className="col-span-1 md:col-span-1 lg:col-span-3 space-y-2">
            <h3 className="text-[13px] font-extrabold uppercase tracking-widest text-[#F5C662] border-b border-[var(--veda-gold-500)]/30 pb-1.5 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#F5C662]" aria-hidden="true" />
              <span>{isHindi ? "ज्ञान शाखाएँ" : "Explore"}</span>
            </h3>
            <ul className="space-y-1 text-[13px] font-medium">
              {exploreLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    onClick={(e) => handleLinkClick(link.path, e)}
                    className="hover:text-[#FFD21F] hover:translate-x-0.5 transition-[color,background-color,border-color,box-shadow,transform] duration-200 cursor-pointer flex items-center gap-1.5 text-[#FBE9D0]/95 py-1 min-h-[36px]"
                  >
                    <span className="text-[var(--veda-gold-500)] font-bold text-[13px] flex-shrink-0" aria-hidden="true">›</span>
                    <span className="leading-snug">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="col-span-1 md:col-span-1 lg:col-span-3 space-y-2">
            <h3 className="text-[13px] font-extrabold uppercase tracking-widest text-[#F5C662] border-b border-[var(--veda-gold-500)]/30 pb-1.5 flex items-center gap-1.5">
              <Scroll className="w-4 h-4 text-[#F5C662]" aria-hidden="true" />
              <span>{isHindi ? "संसाधन" : "Resources"}</span>
            </h3>
            <ul className="space-y-1 text-[13px] font-medium">
              {resourceLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    onClick={(e) => handleLinkClick(link.path, e)}
                    className="hover:text-[#FFD21F] hover:translate-x-0.5 transition-[color,background-color,border-color,box-shadow,transform] duration-200 cursor-pointer flex items-center gap-1.5 text-[#FBE9D0]/95 py-1 min-h-[36px]"
                  >
                    <span className="text-[var(--veda-gold-500)] font-bold text-[13px] flex-shrink-0" aria-hidden="true">›</span>
                    <span className="leading-snug">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: About Us */}
          <div className="col-span-2 md:col-span-2 lg:col-span-3 space-y-2 pt-4 md:pt-0 border-t md:border-t-0 border-[var(--veda-gold-500)]/25">
            <h3 className="text-[13px] font-extrabold uppercase tracking-widest text-[#F5C662] border-b border-[var(--veda-gold-500)]/30 pb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#F5C662]" aria-hidden="true" />
              <span>{isHindi ? "हमारे बारे में" : "About Us"}</span>
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-1 gap-x-3 gap-y-1 text-[13px] font-medium text-[#FBE9D0]/95">
              {aboutLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    onClick={(e) => handleLinkClick(link.path, e)}
                    className="hover:text-[#FFD21F] hover:translate-x-0.5 transition-[color,background-color,border-color,box-shadow,transform] duration-200 cursor-pointer flex items-center gap-1.5 text-[#FBE9D0]/95 py-1 min-h-[36px]"
                  >
                    <span className="text-[var(--veda-gold-500)] font-bold text-[13px] flex-shrink-0" aria-hidden="true">›</span>
                    <span className="leading-snug">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Media Links */}
            <div className="mt-4 flex flex-wrap gap-2 pt-1 text-white">
              <a
                href="https://www.youtube.com/@vedastructure"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-lg bg-[var(--veda-surface)]/10 border border-[var(--veda-gold-500)]/40 flex items-center justify-center hover:bg-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)] transition-[color,background-color,border-color,box-shadow,transform]"
                title="YouTube"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/vedastructure.official/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg bg-[var(--veda-surface)]/10 border border-[var(--veda-gold-500)]/40 flex items-center justify-center hover:bg-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)] transition-[color,background-color,border-color,box-shadow,transform]"
                title="Instagram"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.631.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.631-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.631-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.631 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/veda-structure-ba7517355/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg bg-[var(--veda-surface)]/10 border border-[var(--veda-gold-500)]/40 flex items-center justify-center hover:bg-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)] transition-[color,background-color,border-color,box-shadow,transform]"
                title="LinkedIn"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.784 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/vedastructure/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-lg bg-[var(--veda-surface)]/10 border border-[var(--veda-gold-500)]/40 flex items-center justify-center hover:bg-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)] transition-[color,background-color,border-color,box-shadow,transform]"
                title="Facebook"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="pt-4 flex flex-col md:flex-row items-center justify-between text-[13px] gap-3 text-center md:text-left">
          <p className="text-[#FBE9D0]/95 font-medium text-[13px]">
            {isHindi
              ? "© 2026 Veda Structure • सर्वाधिकार सुरक्षित।"
              : "© 2026 Veda Structure Private Limited. All rights reserved."}
          </p>

          <div className="flex items-center gap-4">
            <span className="font-serif text-[#F5C662] tracking-wide">
              || ॐ तत् सत् ||
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="min-h-[44px] flex items-center justify-center gap-1.5 px-4 py-2 rounded-[8px] bg-[var(--veda-surface)]/10 hover:bg-[var(--veda-gold-500)] text-[#FBE9D0] hover:text-[var(--veda-ink-900)] border border-[var(--veda-gold-500)]/40 transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer group"
            >
              <span className="font-bold text-[13px]">
                {isHindi ? "शीर्ष पर जाएं" : "Back to Top"}
              </span>
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
