import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Menu,
  X,
  BookOpen,
  ArrowRight,
  ChevronDown,
  Globe,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import VedicLibraryService from "../../services/vedicLibraryService.js";
import { getMantraById as getVedicMantraById } from "../../data/vedicMantrasData.js";

/* ------------------------------------------------------------------
   Row 2 (nav links) styling — compact two-tone header
------------------------------------------------------------------- */
const NAV_BAR_BG = "bg-[#FAF6EB]/95"; // warm parchment cream contrast
const NAV_BAR_HEIGHT = "h-10"; // compact row 2 height (40px)
const NAV_FONT = "font-sans";
const NAV_TEXT = "text-[12.5px] font-semibold uppercase tracking-[0.1em]";

export default function VedaNavbar({
  currentView = "home",
  onNavigate,
  onOpenSearch,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMantraMenuOpen, setIsMantraMenuOpen] = useState(false);
  const [mantraTypes, setMantraTypes] = useState(["mantra", "stotra"]);
  const [librarySections, setLibrarySections] = useState([
    {
      id: "section-mantra",
      slug: "mantra",
      label: "Mantras",
      labelHi: "मंत्र",
      path: "/mantras",
    },
    {
      id: "section-stotra",
      slug: "stotra",
      label: "Stotras",
      labelHi: "स्तोत्र",
      path: "/stotras",
    },
  ]);
  const navRootRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { setLanguage, isHindi, isEnglish } = useLanguage();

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
      if (!navRootRef.current?.contains(event.target))
        setIsMantraMenuOpen(false);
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
      path.startsWith("/library/samhita") ||
      path.startsWith("/samhita")
    )
      return "veda";
    if (path.startsWith("/library/upanishad") || path.startsWith("/upanishad"))
      return "upanishad";
    if (
      path.startsWith("/library/mantra-stotra") ||
      path.startsWith("/library/mantra") ||
      path.startsWith("/library/purana") ||
      path.startsWith("/puranas") ||
      path.startsWith("/purana") ||
      (mantraTypes.some((type) => path === "/library/" + type) &&
        path !== "/library/mantra-stotra") ||
      path.startsWith("/library/sukti") ||
      path.startsWith("/mantras") ||
      path.startsWith("/stotram") ||
      path.startsWith("/stotras") ||
      path.startsWith("/sukti") ||
      path.startsWith("/suktis") ||
      librarySections.some(
        (sec) => sec.path && (path === sec.path || path.startsWith(sec.path)),
      )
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

  const navItems = [
    {
      id: "veda",
      label: isHindi ? "वेद" : "Vedas",
      path: "/library/veda",
    },
    {
      id: "upanishad",
      label: isHindi ? "उपनिषद" : "Upanishads",
      path: "/library/upanishad",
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

  // Dropdown se "All" item remove kar diya gaya hai; sirf specific categories rahengi
  const mantraSubmenuItems = useMemo(() => {
    const items = [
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

    const seenSlugs = new Set([
      "all",
      "mantra-stotra",
      "mantra",
      "stotra",
      "sukti",
    ]);

    librarySections.forEach((sec) => {
      const slug = (sec.slug || sec.id || "").toLowerCase();
      if (!slug || seenSlugs.has(slug)) return;
      seenSlugs.add(slug);

      const label = isHindi
        ? sec.labelHi || typeLabels[slug] || sec.name || sec.label
        : sec.enName ||
          typeLabels[slug] ||
          sec.label ||
          slug.charAt(0).toUpperCase() + slug.slice(1);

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [librarySections, isHindi]);

  return (
    <header
      ref={navRootRef}
      className={`sticky top-0 z-40 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-[#EAE4D3] ${
        isScrolled ? "shadow-[0_6px_24px_-8px_rgba(17,17,17,0.12)]" : ""
      }`}
    >
      {/* ============ ROW 1: Logo (left) + Search (center) + Language (right) ============ */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled ? "py-1" : "py-1.5"
          }`}
        >
          {/* LEFT: Transparent Logo */}
          <Link
            to="/library"
            onClick={(e) => handleNavClick("home", "/library", e)}
            className="flex items-center gap-2.5 group focus:outline-none shrink-0 cursor-pointer select-none whitespace-nowrap"
          >
            <img
              src="/veda-structure-logo.avif"
              alt="Veda Structure Logo"
              className={`w-auto object-contain transition-all duration-300 group-hover:scale-[1.03] ${
                isScrolled ? "h-9 sm:h-11" : "h-11 sm:h-13"
              }`}
            />
          </Link>

          {/* CENTER: Compact Wide Search Bar */}
          <div className="hidden sm:flex flex-1 justify-center min-w-0 px-2 lg:px-8">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={isHindi ? "खोजें" : "Search"}
              className="group w-full max-w-2xl flex items-center gap-3 px-4 py-2 rounded-xl bg-[#FFFDF7] hover:bg-[#FFF9E2] border border-[#E6D7A3] hover:border-[#FFD21F] shadow-[0_2px_10px_-4px_rgba(217,164,65,0.22)] text-left transition-all duration-200 cursor-pointer"
            >
              <Search className="w-4 h-4 shrink-0 text-[#9E7722] group-hover:text-[#111111] transition-colors" />
              <span className="flex-1 truncate text-sm font-medium text-[#666055] group-hover:text-[#111111] transition-colors">
                {isHindi
                  ? "वेद, ग्रंथ, मंत्र खोजें..."
                  : "Search Veda, Grantha, Mantra..."}
              </span>
            </button>
          </div>

          {/* RIGHT: Language + Mobile toggles */}
          <div className="flex items-center gap-2 shrink-0">
            {/* HI / EN switcher */}
            <div className="flex items-center bg-[#F8F6F0] p-0.5 rounded-xl border border-[#E6E1D6] shrink-0">
              <button
                type="button"
                onClick={() => setLanguage("hi")}
                className={`min-h-[28px] px-2.5 py-1 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                  isHindi
                    ? "bg-[#111111] text-[#FFD21F] shadow-xs"
                    : "text-[#5C574E] hover:text-[#111111]"
                }`}
                title="हिन्दी (HI)"
              >
                HI
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`min-h-[28px] px-2.5 py-1 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                  isEnglish
                    ? "bg-[#111111] text-[#FFD21F] shadow-xs"
                    : "text-[#5C574E] hover:text-[#111111]"
                }`}
                title="English (EN)"
              >
                EN
              </button>
            </div>

            {/* Mobile Search */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="sm:hidden min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl bg-[#FFD21F] hover:bg-[#F2C200] shadow-2xs transition-colors cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-4 h-4 text-[#111111]" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl border border-transparent hover:border-[#E6E1D6] hover:bg-[#F8F6F0] transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-[#111111]" />
              ) : (
                <Menu className="w-5 h-5 text-[#111111]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ============ ROW 2: Nav links (desktop only, warm cream contrast) ============ */}
      <div
        className={`hidden lg:block border-t border-[#ECE5D3] ${NAV_BAR_BG}`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <nav
            className={`flex items-center justify-center gap-2 ${NAV_BAR_HEIGHT} ${NAV_FONT}`}
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;

              if (item.id === "mantra-stotra") {
                return (
                  <div
                    key={item.id}
                    className="relative group"
                    onMouseEnter={() => setIsMantraMenuOpen(true)}
                    onMouseLeave={() => setIsMantraMenuOpen(false)}
                  >
                    {/* Click karne par seedha All Mantra & Stotra page khulega, hover par dropdown */}
                    <Link
                      to={item.path}
                      aria-haspopup="menu"
                      aria-expanded={isMantraMenuOpen}
                      aria-controls="desktop-mantra-stotra-menu"
                      onClick={(e) => handleNavClick(item.id, item.path, e)}
                      className={`inline-flex items-center gap-1.5 px-3.5 h-8 ${NAV_TEXT} rounded-lg transition-all duration-200 whitespace-nowrap cursor-pointer ${
                        isActive
                          ? "bg-[#FFD21F] text-[#111111] font-bold shadow-[0_2px_8px_-2px_rgba(255,210,31,0.7)]"
                          : "text-[#222222] hover:bg-[#FFF0B3]/70 hover:text-[#111111]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isMantraMenuOpen ? "rotate-180" : ""
                        }`}
                      />
                    </Link>

                    {isMantraMenuOpen && (
                      <div
                        id="desktop-mantra-stotra-menu"
                        role="menu"
                        className="absolute left-0 top-full z-50 pt-1.5 w-60"
                      >
                        <div className="overflow-hidden rounded-2xl border border-[#EAE4D3] bg-white/98 backdrop-blur-md p-1.5 shadow-xl ring-1 ring-black/5">
                          {mantraSubmenuItems.map((subItem) => (
                            <Link
                              key={subItem.id}
                              role="menuitem"
                              to={subItem.path}
                              onClick={(event) =>
                                handleNavClick(
                                  "mantra-stotra",
                                  subItem.path,
                                  event,
                                )
                              }
                              className={`flex min-h-[40px] items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#2B2925] transition-all duration-150 hover:bg-[#FFF7D1] hover:text-[#111111] hover:pl-4 ${NAV_FONT}`}
                            >
                              <span>{subItem.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 opacity-40" />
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
                  onClick={(e) => handleNavClick(item.id, item.path, e)}
                  className={`inline-flex items-center px-3.5 h-8 ${NAV_TEXT} rounded-lg transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-[#FFD21F] text-[#111111] font-bold shadow-[0_2px_8px_-2px_rgba(255,210,31,0.7)]"
                      : "text-[#222222] hover:bg-[#FFF0B3]/70 hover:text-[#111111]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-[#EAE6DF] bg-[#FFFFFF] px-4 py-4 space-y-3 animate-fadeIn shadow-xl">
          {/* Mobile Language Switcher */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF8F2] border border-[#EAE4D3]">
            <span className="text-xs font-bold text-[#111111] flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-[#C59227]" />
              <span>{isHindi ? "भाषा चयन:" : "Language:"}</span>
            </span>
            <div className="flex items-center bg-[#FFFFFF] p-0.5 rounded-lg border border-[#E5E0D3] whitespace-nowrap flex-shrink-0">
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
            className="w-full min-h-[44px] flex items-center justify-between px-4 py-3 rounded-xl bg-[#FFD21F] text-[#111111] text-sm font-semibold shadow-xs hover:bg-[#F2C200] cursor-pointer transition-colors"
          >
            <span className="flex items-center gap-2">
              <Search className="w-4 h-4 text-[#111111]" />
              {isHindi
                ? "पुस्तकालय में खोजें..."
                : "Search Veda, Grantha, Mantra..."}
            </span>
            <kbd className="text-[10px] px-2 py-0.5 rounded-md bg-[#111111] text-[#FFD21F] font-bold">
              ⌘K
            </kbd>
          </button>

          <div className={`space-y-1.5 pt-1 ${NAV_FONT}`}>
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              if (item.id === "mantra-stotra") {
                return (
                  <div key={item.id}>
                    <div
                      className={`w-full min-h-[44px] flex items-center justify-between rounded-xl transition-colors ${
                        isActive
                          ? "bg-[#FFD21F] text-[#111111] font-bold"
                          : "text-[#111111] hover:bg-[#FAF8F2]"
                      }`}
                    >
                      {/* Link par click karne par All Mantra & Stotra khulega */}
                      <Link
                        to={item.path}
                        onClick={(e) => handleNavClick(item.id, item.path, e)}
                        className={`flex-1 flex items-center gap-2.5 px-4 py-3 ${NAV_TEXT}`}
                      >
                        <BookOpen className="w-4 h-4 text-[#111111]" />
                        <span>{item.label}</span>
                      </Link>

                      {/* Arrow button par click karne par submenu khulega/band hoga */}
                      <button
                        type="button"
                        aria-label="Toggle Mantra & Stotra Submenu"
                        aria-expanded={isMantraMenuOpen}
                        aria-controls="mobile-mantra-stotra-menu"
                        onClick={() => setIsMantraMenuOpen((open) => !open)}
                        className="px-4 py-3 flex items-center justify-center border-l border-black/10"
                      >
                        <ChevronDown
                          className={`w-4 h-4 text-[#111111] transition-transform duration-200 ${
                            isMantraMenuOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {isMantraMenuOpen && (
                      <div
                        id="mobile-mantra-stotra-menu"
                        className="ml-4 mt-1.5 space-y-0.5 border-l-2 border-[#FFD21F] pl-3"
                      >
                        {mantraSubmenuItems.map((subItem) => (
                          <Link
                            key={subItem.id}
                            to={subItem.path}
                            onClick={(event) =>
                              handleNavClick(
                                "mantra-stotra",
                                subItem.path,
                                event,
                              )
                            }
                            className="flex min-h-[42px] items-center rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#333333] transition-colors hover:bg-[#FFF7D1]"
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
                  className={`w-full min-h-[44px] flex items-center justify-between px-4 py-3 rounded-xl ${NAV_TEXT} cursor-pointer transition-colors ${
                    isActive
                      ? "bg-[#FFD21F] text-[#111111] font-bold"
                      : "text-[#111111] hover:bg-[#FAF8F2]"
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
