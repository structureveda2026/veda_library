import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Menu,
  X,
  Home,
  ChevronDown,
  ArrowRight,
  Globe,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import VedicLibraryService from "../../services/vedicLibraryService.js";

export default function VedaNavbar({ onOpenSearch }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const [isLibraryMenuOpen, setIsLibraryMenuOpen] = useState(false);
  const [librarySections, setLibrarySections] = useState([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRootRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { setLanguage, isHindi, isEnglish, t } = useLanguage();

  useEffect(() => {
    let active = true;
    VedicLibraryService.getLibrarySections()
      .then((sections) => {
        if (active && Array.isArray(sections)) {
          setLibrarySections(sections);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isLibraryMenuOpen) return undefined;
    const closeOnEscape = (e) => {
      if (e.key === "Escape") setIsLibraryMenuOpen(false);
    };
    const closeOnOutside = (e) => {
      if (!navRootRef.current?.contains(e.target)) {
        setIsLibraryMenuOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutside);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutside);
    };
  }, [isLibraryMenuOpen]);

  const libraryDropdownItems = useMemo(() => {
    const base = [
      { id: "mantra", label: isHindi ? "मंत्र" : "Mantras", path: "/library/mantra" },
      { id: "stotra", label: isHindi ? "स्तोत्र" : "Stotras", path: "/library/stotra" },
      { id: "sukti", label: isHindi ? "सूक्त" : "Suktis", path: "/library/sukti" },
    ];
    const seen = new Set(["all", "mantra-stotra", ...base.map((b) => b.id)]);
    librarySections.forEach((sec) => {
      const slug = (sec.slug || sec.id || "").toLowerCase();
      if (!slug || seen.has(slug)) return;
      seen.add(slug);
      base.push({
        id: slug,
        label: isHindi
          ? sec.labelHi || sec.name || sec.label || slug
          : sec.enName || sec.label || slug.charAt(0).toUpperCase() + slug.slice(1),
        path: sec.path || `/library/${slug}`,
      });
    });
    return base;
  }, [librarySections, isHindi]);

  const navLinks = [
    { id: "veda", label: isHindi ? "वेद" : "Vedas", path: "/library/veda" },
    { id: "upanishad", label: isHindi ? "उपनिषद" : "Upanishads", path: "/library/upanishad" },
    {
      id: "mantra-stotra",
      label: isHindi ? "मंत्र व स्तोत्र" : "Mantra & Stotra",
      path: "/library/mantra-stotra/all",
      hasDropdown: true,
    },
    { id: "jyotish-shastra", label: isHindi ? "ज्योतिष व शास्त्र" : "Jyotish & Shastra", path: "/library/jyotisha" },
    { id: "articles", label: isHindi ? "आलेख" : "Articles", path: "/library/articles" },
  ];

  const isLinkActive = (item) => {
    const p = location.pathname;
    if (item.id === "veda") return p.startsWith("/library/veda") || p.startsWith("/category/veda") || p.startsWith("/samhita");
    if (item.id === "upanishad") return p.startsWith("/library/upanishad") || p.startsWith("/upanishad");
    if (item.id === "mantra-stotra") {
      return (
        p.startsWith("/library/mantra") ||
        p.startsWith("/mantra") ||
        p.startsWith("/stotra") ||
        p.startsWith("/sukti") ||
        p.startsWith("/library/sukti") ||
        p.startsWith("/library/stotra")
      );
    }
    if (item.id === "jyotish-shastra") return p.includes("jyotish") || p.includes("vedanga") || p.includes("vastu") || p.includes("shastra");
    if (item.id === "articles") return p.includes("article") || p.includes("blog");
    return false;
  };

  const handleNavClick = (path, e) => {
    if (e) e.preventDefault();
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMobileMenuOpen(false);
    setIsLibraryMenuOpen(false);
  };

  return (
    <header
      ref={navRootRef}
      className={`sticky top-0 z-40 transition-[color,background-color,border-color,box-shadow,transform] duration-300 bg-[var(--veda-cream-50)]/95 backdrop-blur-md border-b border-[var(--veda-cream-300)] ${
        isScrolled ? "shadow-[0_2px_8px_rgba(120,60,10,0.08)]" : ""
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-[60px] lg:h-[64px] gap-4">
          {/* LEFT: Existing Veda Structure Logo (~48px mobile, ~50px sm/desktop) */}
          <Link
            to="/"
            onClick={(e) => handleNavClick("/", e)}
            className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25 shrink-0 cursor-pointer select-none"
          >
            <img
              src="/veda-structure-logo.avif"
              alt="Veda Structure Logo"
              className="h-[48px] sm:h-[50px] lg:h-[50px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </Link>

          {/* CENTER: Single-Row Uppercase Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5">
            {navLinks.map((item) => {
              const active = isLinkActive(item);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setIsLibraryMenuOpen(true)}
                    onMouseLeave={() => setIsLibraryMenuOpen(false)}
                  >
                    <div className="inline-flex items-center gap-0.5">
                      <Link
                        to={item.path}
                        onClick={(e) => handleNavClick(item.path, e)}
                        className={`py-1.5 text-[12.5px] uppercase tracking-[0.06em] font-semibold transition-colors whitespace-nowrap ${
                          active
                            ? "text-[var(--veda-red-800)] font-bold"
                            : "text-[var(--veda-ink-700)] hover:text-[var(--veda-red-800)]"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setIsLibraryMenuOpen((v) => !v)}
                        aria-haspopup="menu"
                        aria-expanded={isLibraryMenuOpen}
                        aria-label={isHindi ? "मंत्र व स्तोत्र उप-मेनू" : "Open Mantra & Stotra submenu"}
                        className={`p-1 rounded cursor-pointer transition-colors ${
                          active ? "text-[var(--veda-red-800)]" : "text-[var(--veda-ink-700)] hover:text-[var(--veda-red-800)]"
                        }`}
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isLibraryMenuOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {isLibraryMenuOpen && (
                      <div
                        role="menu"
                        className="absolute left-0 top-full pt-1.5 w-52 z-50"
                      >
                        <div className="rounded-[10px] border border-[var(--veda-cream-300)] bg-[var(--veda-surface)] p-1.5 shadow-[0_8px_20px_rgba(120,60,10,0.12)]">
                          {libraryDropdownItems.map((sub) => (
                            <Link
                              key={sub.id}
                              to={sub.path}
                              role="menuitem"
                              onClick={(e) => handleNavClick(sub.path, e)}
                              className="flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-medium text-[var(--veda-ink-700)] hover:bg-[var(--veda-cream-150)] hover:text-[var(--veda-red-800)] transition-colors"
                            >
                              <span>{sub.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 opacity-45" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={(e) => handleNavClick(item.path, e)}
                  className={`inline-flex items-center gap-1.5 py-1.5 text-[12.5px] uppercase tracking-[0.06em] font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? "text-[var(--veda-red-800)] font-bold"
                      : "text-[var(--veda-ink-700)] hover:text-[var(--veda-red-800)]"
                  }`}
                >
                  {item.hasHomeIcon && (
                    <Home className="w-3.5 h-3.5 text-[var(--veda-ink-700)]" />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Search Icon + HI/EN Switch + Gold Start Reading CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenSearch && onOpenSearch("")}
              aria-label={t("nav.searchPrompt")}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[var(--veda-ink-700)] hover:text-[var(--veda-red-800)] hover:bg-[var(--veda-cream-150)] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            {/* HI / EN Language Switcher — >=13px font & clear active state */}
            <div
              className="hidden sm:flex items-center bg-[var(--veda-cream-100)] p-0.5 rounded-[8px] border border-[var(--veda-gold-500)]/70"
              role="group"
              aria-label="Language switch"
            >
              <button
                type="button"
                onClick={() => setLanguage("hi")}
                aria-pressed={isHindi}
                className={`min-h-[44px] min-w-[44px] px-3 py-1 rounded-[6px] text-[13px] font-bold transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer ${
                  isHindi
                    ? "bg-[var(--veda-red-800)] text-white shadow-xs ring-1 ring-[var(--veda-gold-500)]"
                    : "text-[var(--veda-ink-500)] hover:text-[var(--veda-red-800)]"
                }`}
                title="हिन्दी (HI)"
              >
                HI
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                aria-pressed={isEnglish}
                className={`min-h-[44px] min-w-[44px] px-3 py-1 rounded-[6px] text-[13px] font-bold transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer ${
                  isEnglish
                    ? "bg-[var(--veda-red-800)] text-white shadow-xs ring-1 ring-[var(--veda-gold-500)]"
                    : "text-[var(--veda-ink-500)] hover:text-[var(--veda-red-800)]"
                }`}
                title="English (EN)"
              >
                EN
              </button>
            </div>

            <Link
              to="/contact"
              onClick={(e) => handleNavClick("/contact", e)}
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 py-1.5 rounded-[6px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] border border-[var(--veda-gold-500)]/60 text-white text-[13px] font-semibold shadow-[0_2px_8px_rgba(120,60,10,0.12)] transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer whitespace-nowrap"
            >
              {isHindi ? "संपर्क करें" : "Contact Us"}
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#4A3423] hover:bg-[#F5E8C8]/60 transition-colors cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="veda-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div id="veda-mobile-menu" hidden={!isMobileMenuOpen} className="lg:hidden border-t border-[#E8D8B3] bg-[var(--veda-cream-50)] px-4 py-4 space-y-2 shadow-xl">
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF2DE] border border-[#E8D8B3] mb-2">
            <span className="text-xs font-semibold text-[var(--veda-red-600)] flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-[var(--veda-gold-600)]" />
              <span>{isHindi ? "भाषा:" : "Language:"}</span>
            </span>
            <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-[#E8D8B3]">
              <button
                type="button"
                onClick={() => setLanguage("hi")}
                aria-pressed={isHindi}
                className={`min-h-[44px] min-w-[44px] px-3 py-1 rounded-md text-[13px] font-bold cursor-pointer ${
                  isHindi ? "bg-[var(--veda-red-800)] text-white ring-1 ring-[var(--veda-gold-500)]" : "text-[var(--veda-ink-500)]"
                }`}
              >
                HI
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                aria-pressed={isEnglish}
                className={`min-h-[44px] min-w-[44px] px-3 py-1 rounded-md text-[13px] font-bold cursor-pointer ${
                  isEnglish ? "bg-[var(--veda-red-800)] text-white ring-1 ring-[var(--veda-gold-500)]" : "text-[var(--veda-ink-500)]"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {navLinks.map((item) => (
            <div key={item.id}>
              {item.hasDropdown ? (
                <>
                  <button
                    type="button"
                    aria-expanded={isMobileDropdownOpen}
                    onClick={() => setIsMobileDropdownOpen((v) => !v)}
                    className="w-full flex items-center justify-between min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-medium text-[#3D2719] hover:bg-[#F9EBC7] hover:text-[var(--veda-red-700)] cursor-pointer bg-transparent border-0"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 opacity-70 transition-transform ${
                        isMobileDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isMobileDropdownOpen && (
                    <div className="ml-4 pl-3 border-l border-[#E6D3A3] space-y-1 mt-1">
                      <Link
                        to={item.path}
                        onClick={(e) => {
                          setIsMobileDropdownOpen(false);
                          handleNavClick(item.path, e);
                        }}
                        className="flex items-center min-h-[40px] px-3 py-1.5 rounded-md text-[13px] font-semibold text-[var(--veda-red-800)] hover:bg-[#F9EBC7]"
                      >
                        {isHindi ? `सभी ${item.label}` : `All ${item.label}`}
                      </Link>
                      {libraryDropdownItems.slice(0, 5).map((sub) => (
                        <Link
                          key={sub.id}
                          to={sub.path}
                          onClick={(e) => {
                            setIsMobileDropdownOpen(false);
                            handleNavClick(sub.path, e);
                          }}
                          className="flex items-center min-h-[40px] px-3 py-1.5 rounded-md text-[13px] font-medium text-[var(--veda-ink-500)] hover:bg-[#F9EBC7]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.path}
                  onClick={(e) => handleNavClick(item.path, e)}
                  className="flex items-center justify-between min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-medium text-[#3D2719] hover:bg-[#F9EBC7] hover:text-[var(--veda-red-700)]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-50" />
                </Link>
              )}
            </div>
          ))}

          <Link
            to="/contact"
            onClick={(e) => handleNavClick("/contact", e)}
            className="mt-2 w-full min-h-[44px] flex items-center justify-center px-4 py-2.5 rounded-md bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] border border-[var(--veda-gold-500)]/60 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            {isHindi ? "संपर्क करें" : "Contact Us"}
          </Link>
      </div>
    </header>
  );
}
