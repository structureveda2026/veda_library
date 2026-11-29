import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Menu,
  X,
  Sparkles,
  BookOpen,
  Layers,
  Scroll,
  FileText,
  Compass,
  ArrowRight,
  ChevronDown,
  Globe,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import VedicLibraryService from "../../services/vedicLibraryService.js";
import { getMantraById as getVedicMantraById } from "../../data/vedicMantrasData.js";

export default function VedaNavbar({
  currentView = "home",
  onNavigate,
  onOpenSearch,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMantraMenuOpen, setIsMantraMenuOpen] = useState(false);
  const [mantraTypes, setMantraTypes] = useState(["mantra", "stotra"]);
  const [librarySections, setLibrarySections] = useState([
    { id: "section-mantra", slug: "mantra", label: "Mantras", labelHi: "मंत्र", path: "/mantras" },
    { id: "section-stotra", slug: "stotra", label: "Stotras", labelHi: "स्तोत्र", path: "/stotras" },
  ]);
  const navRootRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { language, setLanguage, isHindi, isEnglish, isHinglish, t } =
    useLanguage();

  useEffect(() => {
    let active = true;
    const refreshLibraryNavigation = () => {
      VedicLibraryService.getLibrarySections().then((sections) => {
        if (active && Array.isArray(sections)) {
          setLibrarySections(sections);
        }
      });
      VedicLibraryService.getMantraStotraTypes().then((types) => {
        if (active && Array.isArray(types)) setMantraTypes(types);
      });
    };

    refreshLibraryNavigation();
    window.addEventListener("focus", refreshLibraryNavigation);
    return () => {
      active = false;
      window.removeEventListener("focus", refreshLibraryNavigation);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMantraMenuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsMantraMenuOpen(false);
    };
    const closeOnOutsideClick = (event) => {
      if (!navRootRef.current?.contains(event.target)) setIsMantraMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [isMantraMenuOpen]);

  const getActiveTab = () => {
    const path = location.pathname;
    if (path === "/" || path === "/library" || path === "/library/")
      return "home";
    const mantraRouteMatch = path.match(/^\/library\/mantra\/([^/]+)$/);
    if (mantraRouteMatch && getVedicMantraById(mantraRouteMatch[1]))
      return "veda-upanishad";
    if (
      path.startsWith("/library/blogs") ||
      path.startsWith("/library/articles") ||
      path.startsWith("/blogs") ||
      path.startsWith("/articles")
    )
      return "articles";
    if (
      path.startsWith("/library/veda") ||
      path.startsWith("/category/veda") ||
      path.startsWith("/library/upanishad") ||
      path.startsWith("/upanishad")
    )
      return "veda-upanishad";
    if (
      path.startsWith("/library/mantra-stotra") ||
      path.startsWith("/library/mantra") ||
      path.startsWith("/library/purana") ||
      path.startsWith("/puranas") ||
      path.startsWith("/purana") ||
      (mantraTypes.some((type) => path === "/library/" + type) && path !== "/library/mantra-stotra") ||
      path.startsWith("/library/sukti") ||
      path.startsWith("/mantras") ||
      path.startsWith("/stotram") ||
      path.startsWith("/stotras") ||
      path.startsWith("/sukti") ||
      path.startsWith("/suktis") ||
      librarySections.some((sec) => sec.path && (path === sec.path || path.startsWith(sec.path)))
    )
      return "mantra-stotra";
    if (
      path.startsWith("/library/jyotish") ||
      path.startsWith("/category/jyotish") ||
      path.startsWith("/category/vedanga") ||
      path.startsWith("/library/vedanga")
    )
      return "jyotish-shastra";
    if (path.startsWith("/about")) return "about";
    if (
      path.startsWith("/library/knowledge") ||
      path.startsWith("/library/collections")
    )
      return "explore";
    return currentView || "home";
  };

  const activeTab = getActiveTab();

  const handleNavClick = (view, path, e) => {
    if (e) e.preventDefault();
    if (onNavigate) onNavigate(view);
    if (navigate && path) navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMobileMenuOpen(false);
    setIsMantraMenuOpen(false);
  };

  // Nav items: Home ke baad About, then Knowledge, Vedas & Upanishads, Mantra, Jyotish, Articles
  const navItems = [
    { id: "home", label: isHindi ? "होम" : "Home", path: "/library" },
    { id: "about", label: isHindi ? "परिचय" : "About", path: "/about" },
    {
      id: "explore",
      label: isHindi ? "ज्ञान" : "Knowledge",
      path: "/library/knowledge",
    },
    {
      id: "veda-upanishad",
      label: isHindi ? "वेद व उपनिषद" : "Vedas & Upanishads",
      path: "/library/veda",
    },
    {
      id: "mantra-stotra",
      label: isHindi ? "मंत्र व स्तोत्र" : "Mantra & Stotra",
      path: "/library/mantra-stotra/all",
    },
    {
      id: "jyotish-shastra",
      label: isHindi ? "ज्योतिष व शास्त्र" : "Jyotish & Shastra",
      path: "/library/jyotisha",
    },
    {
      id: "articles",
      label: isHindi ? "आलेख" : "Articles",
      path: "/library/articles",
    },
  ];

  const typeLabels = {
    mantra: isHindi ? "मंत्र" : "Mantras",
    stotra: isHindi ? "स्तोत्र" : "Stotras",
    sukti: isHindi ? "सूक्त" : "Suktis",
    sukta: isHindi ? "सूक्त" : "Suktas",
    purana: isHindi ? "पुराण" : "Puranas",
    puranas: isHindi ? "पुराण" : "Puranas",
    chalisa: isHindi ? "चालीसा" : "Chalisas",
    kavach: isHindi ? "कवच" : "Kavach",
    aarti: isHindi ? "आरती" : "Aartis",
    stuti: isHindi ? "स्तुति" : "Stutis",
    ashtakam: isHindi ? "अष्टकम" : "Ashtakams",
  };

  const mantraSubmenuItems = useMemo(() => {
    const items = [
      {
        id: "all",
        label: isHindi ? "सभी मंत्र एवं स्तोत्र" : "All Mantra & Stotra",
        path: "/library/mantra-stotra/all",
      },
      {
        id: "mantra",
        label: typeLabels.mantra,
        path: "/library/mantra",
      },
      {
        id: "stotra",
        label: typeLabels.stotra,
        path: "/library/stotra",
      },
      {
        id: "sukti",
        label: typeLabels.sukti,
        path: "/library/sukti",
      },
    ];

    const seenSlugs = new Set(["all", "mantra-stotra", "mantra", "stotra", "sukti"]);

    librarySections.forEach((sec) => {
      const slug = (sec.slug || sec.id || "").toLowerCase();
      if (!slug || seenSlugs.has(slug)) return;
      seenSlugs.add(slug);

      const label = isHindi
        ? (sec.labelHi || typeLabels[slug] || sec.name || sec.label)
        : (sec.enName || typeLabels[slug] || sec.label || slug.charAt(0).toUpperCase() + slug.slice(1));

      let path = sec.path;
      if (!path) {
        if (slug === "purana" || slug === "puranas") path = "/library/purana";
        else if (slug === "mantra") path = "/mantras";
        else if (slug === "stotra") path = "/stotras";
        else if (slug === "sukti") path = "/suktis";
        else path = `/library/${slug}`;
      }

      items.push({
        id: slug,
        label,
        path,
      });
    });

    return items;
  }, [librarySections, isHindi]);

  return (
    <header
      ref={navRootRef}
      className={`sticky top-0 z-40 transition-all duration-300 border-t-2 border-[#FFD21F] ${
        isScrolled
          ? "bg-[#FFFFFF]/98 backdrop-blur-md border-b border-[#E5E5E5] shadow-xs py-2"
          : "bg-[#FFFFFF] border-b border-[#E5E5E5] py-2.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-1.5 sm:gap-3">
          {/* Left: Brand Logo & Title */}
          <Link
            to="/library"
            onClick={(e) => handleNavClick("home", "/library", e)}
            className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none shrink-0 flex-shrink-0 cursor-pointer text-left select-none whitespace-nowrap"
          >
            {/* Sacred Lotus / Surya Emblem */}
            <div className="relative">
              <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-[#FFD21F] flex items-center justify-center text-[#111111] shadow-2xs group-hover:bg-[#D9A441] group-hover:scale-105 transition-all duration-300">
                <img
                  src="/veda-structure-icon.jpeg"
                  alt="Veda Structure Logo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-base sm:text-xl font-bold tracking-[0.08em] sm:tracking-[0.1em] text-[#111111] group-hover:text-[#D9A441] transition-colors leading-none whitespace-nowrap">
                  VEDA STRUCTURE
                </span>
              </div>
              {/* Document-specified Hindi/English subtitle (visible on xl screens to give nav room) */}
              <span className="hidden xl:block text-[9px] font-semibold text-[#555555] mt-0.5 leading-tight whitespace-nowrap">
                {isHindi
                  ? "वैदिक एवं भारतीय ज्ञान परंपरा का डिजिटल संग्रह"
                  : "Digital Archive of Vedic & Indian Wisdom"}
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation — Master Clean Styled */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-[#FFFFFF] p-1 rounded-2xl border border-[#E5E5E5] shrink-0">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              if (item.id === "mantra-stotra") {
                return (
                  <div key={item.id} className="relative">
                    <button
                      type="button"
                      aria-haspopup="menu"
                      aria-expanded={isMantraMenuOpen}
                      aria-controls="desktop-mantra-stotra-menu"
                      onClick={() => setIsMantraMenuOpen((open) => !open)}
                      className={`relative inline-flex items-center gap-1 px-2.5 xl:px-3 py-1 text-xs font-semibold rounded-xl transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? "bg-[#FFD21F] text-[#111111] font-bold shadow-xs border border-[#FFD21F]"
                          : "text-[#111111] hover:bg-stone-50"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isMantraMenuOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isMantraMenuOpen && (
                      <div id="desktop-mantra-stotra-menu" role="menu" className="absolute left-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-[#E5E5E5] bg-white p-1.5 shadow-lg">
                        {mantraSubmenuItems.map((subItem) => (
                          <Link
                            key={subItem.id}
                            role="menuitem"
                            to={subItem.path}
                            onClick={(event) => handleNavClick("mantra-stotra", subItem.path, event)}
                            className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-[#222222] transition-colors hover:bg-[#FFF8D6] hover:text-[#111111]"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={(e) => handleNavClick(item.id, item.path, e)}
                  className={`relative px-2.5 xl:px-3 py-1 text-xs font-semibold rounded-xl transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? "bg-[#FFD21F] text-[#111111] font-bold shadow-xs border border-[#FFD21F]"
                      : "text-[#111111] hover:text-[#111111] hover:bg-stone-50"
                  }`}
                >
                  <span className="relative z-10 whitespace-nowrap">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Quick Search CTA + Language Tag + Mobile Toggle */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Desktop Quick Search CTA Button in #FFD21F */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="hidden sm:flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-xl bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-semibold transition-all shadow-2xs hover:shadow-xs group cursor-pointer border border-[#FFD21F] whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 text-[#111111] group-hover:scale-110 transition-transform" />
              <span className="text-xs">{isHindi ? "खोजें" : "Search"}</span>
              <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-[#111111] text-[#FFD21F] font-bold">
                ⌘K
              </kbd>
            </button>

            {/* Interactive Hindi (HI) / English (EN) Language Switcher */}
            <div className="flex items-center bg-[#FFFFFF] p-0.5 rounded-xl border border-[#E5E5E5] whitespace-nowrap shrink-0">
              <button
                type="button"
                onClick={() => setLanguage("hi")}
                className={`flex items-center justify-center min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  isHindi
                    ? "bg-[#111111] text-[#FFD21F] shadow-xs"
                    : "text-[#555555] hover:text-[#111111] hover:bg-[#FFFFFF]"
                }`}
                title="हिन्दी (HI)"
              >
                <span>HI</span>
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`flex items-center justify-center min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  isEnglish
                    ? "bg-[#111111] text-[#FFD21F] shadow-xs"
                    : "text-[#555555] hover:text-[#111111] hover:bg-[#FFFFFF]"
                }`}
                title="English (EN)"
              >
                <span>EN</span>
              </button>
            </div>

            {/* Mobile Search Icon - Section 40: Minimum 44px Touch Target */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="sm:hidden min-h-[40px] min-w-[40px] flex items-center justify-center p-2 rounded-xl text-[#111111] bg-[#FFD21F] hover:bg-[#D9A441] transition-colors cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-4 h-4 text-[#111111]" />
            </button>

            {/* Mobile Menu Toggle - Section 40: Minimum 44px Touch Target */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden min-h-[40px] min-w-[40px] flex items-center justify-center p-2 rounded-xl text-[#111111] hover:bg-black/5 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-[#111111]" />
              ) : (
                <Menu className="w-6 h-6 text-[#111111]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5E5E5] bg-[#FFFFFF] px-4 py-4 space-y-3 animate-fadeIn shadow-lg">
          {/* Mobile Language Switcher */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F9F9F9] border border-[#E5E5E5]">
            <span className="text-xs font-bold text-[#111111] flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-[#D9A441]" />
              <span>{isHindi ? "भाषा चयन:" : "Language:"}</span>
            </span>
            <div className="flex items-center bg-[#FFFFFF] p-0.5 rounded-lg border border-[#E5E5E5] whitespace-nowrap flex-shrink-0">
              <button
                type="button"
                onClick={() => setLanguage("hi")}
                className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer flex items-center justify-center whitespace-nowrap ${
                  isHindi
                    ? "bg-[#111111] text-[#FFD21F] shadow-2xs"
                    : "text-[#555555] hover:text-[#111111]"
                }`}
              >
                HI
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer flex items-center justify-center whitespace-nowrap ${
                  isEnglish
                    ? "bg-[#111111] text-[#FFD21F] shadow-2xs"
                    : "text-[#555555] hover:text-[#111111]"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Search Button */}
          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenSearch();
            }}
            className="w-full min-h-[44px] flex items-center justify-between px-4 py-3 rounded-xl bg-[#FFD21F] text-[#111111] text-sm font-semibold shadow-2xs hover:bg-[#D9A441] cursor-pointer transition-colors"
          >
            <span className="flex items-center gap-2">
              <Search className="w-4 h-4 text-[#111111]" />
              {isHindi
                ? "पुस्तकालय में खोजें..."
                : "Search Veda, Grantha, Mantra..."}
            </span>
            <kbd className="text-[10px] px-2 py-0.5 rounded bg-[#111111] text-[#FFD21F] font-bold">
              ⌘K
            </kbd>
          </button>

          <div className="space-y-1 pt-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              if (item.id === "mantra-stotra") {
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isMantraMenuOpen}
                      aria-controls="mobile-mantra-stotra-menu"
                      onClick={() => setIsMantraMenuOpen((open) => !open)}
                      className={`w-full min-h-[44px] flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                        isActive || isMantraMenuOpen
                          ? "bg-[#FFD21F] text-[#111111] font-bold"
                          : "text-[#111111] hover:bg-[#F5F5F5]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <BookOpen className="w-4 h-4 text-[#111111]" />
                        {item.label}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-[#555555] transition-transform ${isMantraMenuOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isMantraMenuOpen && (
                      <div id="mobile-mantra-stotra-menu" className="ml-5 mt-1 border-l border-[#E5E5E5] pl-3">
                        {mantraSubmenuItems.map((subItem) => (
                          <Link
                            key={subItem.id}
                            to={subItem.path}
                            onClick={(event) => handleNavClick("mantra-stotra", subItem.path, event)}
                            className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-[#333333] transition-colors hover:bg-[#FFF8D6]"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={(e) => handleNavClick(item.id, item.path, e)}
                  className={`w-full min-h-[44px] flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer transition-colors ${
                    isActive
                      ? "bg-[#FFD21F] text-[#111111] font-bold"
                      : "text-[#111111] hover:bg-[#F5F5F5]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="w-4 h-4 text-[#111111]" />
                    <span>{item.label}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#555555]" />
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
