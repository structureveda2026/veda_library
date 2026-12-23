import React, { useState, useEffect, Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import VedaNavbar from "./components/navbar/VedaNavbar.jsx";
import GlobalLoading from "./components/common/GlobalLoading.jsx";
import LanguageBanner from "./components/common/LanguageBanner.jsx";
import BackToTopButton from "./components/common/BackToTopButton.jsx";
import VedaFooter from "./components/footer/VedaFooter.jsx";

const SearchModal = lazy(() => import("./components/common/SearchModal.jsx"));

// Eager Home Page for instant initial render; lazy-load secondary routes
import HomePage from "./pages/HomePage.jsx";
const VedicTextSectionStubPage = lazy(() => import("./pages/VedicTextSectionStubPage.jsx"));
const CategoryLandingPage = lazy(() => import("./pages/CategoryLandingPage.jsx"));
const SubjectDetailPage = lazy(() => import("./pages/SubjectDetailPage.jsx"));
const KnowledgePage = lazy(() => import("./components/knowledge/KnowledgePage.jsx"));
const CollectionsPage = lazy(() => import("./components/collections/CollectionsPage.jsx"));
const ArticleDetailPage = lazy(() => import("./components/article/ArticleDetailPage.jsx"));
const ShuklaKalpaSutrasPage = lazy(() => import("./pages/ShuklaKalpaSutrasPage.jsx"));
const MantraReaderPage = lazy(() => import("./pages/MantraReaderPage.jsx"));
const VedaArticlesPage = lazy(() =>
  import("./pages/VedaArticlesPage.jsx").then((m) => ({ default: m.VedaArticlesPage }))
);
const BlogDetailPage = lazy(() => import("./pages/BlogDetailPage.jsx"));
const PuranaItihasaPage = lazy(() => import("./pages/PuranaItihasaPage.jsx"));
const UpanishadDarshanaPage = lazy(() => import("./pages/UpanishadDarshanaPage.jsx"));
const VedaUpanishadSubjectRoute = lazy(() => import("./pages/VedaUpanishadSubjectRoute.jsx"));
const ScriptureChapterIndexPage = lazy(() => import("./pages/ScriptureChapterIndexPage.jsx"));
const BhagavataChapterDetailPage = lazy(() => import("./pages/BhagavataChapterDetailPage.jsx"));
const ScriptureReaderPage = lazy(() => import("./pages/ScriptureReaderPage.jsx"));
const MantraStotraHubPage = lazy(() => import("./pages/MantraStotraHubPage.jsx"));
const MantraStotraDetailPage = lazy(() => import("./pages/MantraStotraDetailPage.jsx"));
const ShodashaSamskaraPage = lazy(() => import("./pages/ShodashaSamskaraPage.jsx"));
const AboutPage = lazy(() => import("./pages/AboutPage.jsx"));
const EditorialPolicyPage = lazy(() => import("./pages/EditorialPolicyPage.jsx"));
const ContributePage = lazy(() => import("./pages/ContributePage.jsx"));
const ScholarsPage = lazy(() => import("./pages/ScholarsPage.jsx"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage.jsx"));
const TermsOfServicePage = lazy(() => import("./pages/TermsOfServicePage.jsx"));
const ContactPage = lazy(() => import("./pages/ContactPage.jsx"));
const SourceAttributionPage = lazy(() => import("./pages/SourceAttributionPage.jsx"));
const JyotishaHubPage = lazy(() => import("./pages/jyotisha/JyotishaPages.jsx"));
const JyotishaTopicRoute = lazy(() =>
  import("./pages/jyotisha/JyotishaPages.jsx").then((m) => ({ default: m.JyotishaTopicRoute })),
);
const JyotishaRashiRoute = lazy(() =>
  import("./pages/jyotisha/JyotishaPages.jsx").then((m) => ({ default: m.JyotishaRashiRoute })),
);
const JyotishaGrahaRoute = lazy(() =>
  import("./pages/jyotisha/JyotishaPages.jsx").then((m) => ({ default: m.JyotishaGrahaRoute })),
);
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));
const SearchResultsPage = lazy(() => import("./pages/SearchResultsPage.jsx"));
const VedaSuktaDeepLinkRoute = lazy(() =>
  import("./pages/DeepLinkResolverRoutes.jsx").then((m) => ({ default: m.VedaSuktaDeepLinkRoute }))
);
const LibraryMantraSlugRoute = lazy(() =>
  import("./pages/DeepLinkResolverRoutes.jsx").then((m) => ({ default: m.LibraryMantraSlugRoute }))
);

// Helper component to ensure smooth scrolling to top on route navigation
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function MainLayout() {
  const { isHindi } = useLanguage();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState("");

  const handleOpenSearch = (query = "") => {
    setSearchInitialQuery(typeof query === "string" ? query : "");
    setIsSearchOpen(true);
  };

  // Warm the lazy SearchModal chunk on idle so the first tap opens instantly
  useEffect(() => {
    const preload = () => {
      import("./components/common/SearchModal.jsx");
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(preload);
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(preload, 200);
    return () => window.clearTimeout(id);
  }, []);

  // Global Keyboard shortcut: ⌘K or Ctrl+K opens quick search modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        handleOpenSearch("");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)] font-sans antialiased selection:bg-[var(--veda-gold-500)]/30 selection:text-[var(--veda-ink-900)]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[210] focus:rounded focus:bg-white focus:px-4 focus:py-3">
        {isHindi ? "मुख्य सामग्री पर जाएँ" : "Skip to content"}
      </a>
      {/* Scroll restoration */}
      <ScrollToTop />

      {/* Global Quick Search Modal (lazy-loaded on demand) */}
      {isSearchOpen && (
        <Suspense fallback={null}>
          <SearchModal
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
            initialQuery={searchInitialQuery}
          />
        </Suspense>
      )}

      {/* First-time Language Selection Modal */}
      <LanguageBanner />

      {/* Sticky Global Header with Direct Clean Page Navigation */}
      <VedaNavbar onOpenSearch={handleOpenSearch} />

      {/* Slim Breadcrumb Strip (populated by active page via Breadcrumb portal) */}
      <div id="veda-breadcrumb-slot" />

      {/* Dynamic View Router */}
      <main id="main-content" tabIndex={-1} className="flex-1 scroll-mt-24">
        <Suspense fallback={<GlobalLoading />}>
          <Routes>
          {/* ========================================================= */}
          {/* A. CANONICAL ROUTES (Official Veda Structure Specification) */}
          {/* ========================================================= */}

          {/* 1. Library Home: Route: / */}
          <Route path="/" element={<HomePage onOpenSearch={handleOpenSearch} />} />
          <Route path="/library" element={<HomePage onOpenSearch={handleOpenSearch} />} />

          {/* 2. Main Knowledge Category: Route: /category/{category-slug} & Plural Aliases */}
          <Route
            path="/category/:category"
            element={<CategoryLandingPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route
            path="/category/:categorySlug"
            element={<CategoryLandingPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route
            path="/categories"
            element={<CategoryLandingPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route
            path="/categories/:categorySlug"
            element={<CategoryLandingPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route
            path="/vedas"
            element={<CategoryLandingPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route
            path="/veda"
            element={<CategoryLandingPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route
            path="/samhitas"
            element={<CategoryLandingPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route
            path="/samhita"
            element={<CategoryLandingPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route
            path="/upanishads"
            element={<UpanishadDarshanaPage onOpenSearch={handleOpenSearch} />}
          />
          <Route
            path="/puranas"
            element={<PuranaItihasaPage onOpenSearch={handleOpenSearch} />}
          />
          <Route
            path="/darshanas"
            element={<UpanishadDarshanaPage onOpenSearch={handleOpenSearch} />}
          />

          {/* 3. Subcategory & Scripture Details: Route: /scriptures/:slug, /knowledge/:slug */}
          <Route
            path="/scriptures/:slug"
            element={<SubjectDetailPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route
            path="/knowledge/:slug"
            element={<SubjectDetailPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route
            path="/category/:category/:subject"
            element={<SubjectDetailPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route
            path="/category/:categorySlug/:subcategorySlug"
            element={<SubjectDetailPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />

          {/* 3.5 Dedicated Universal Scripture Reader: Route: /read/:slug & /scriptures/:slug/read */}
          <Route
            path="/read/:slug"
            element={<ScriptureReaderPage onOpenSearch={handleOpenSearch} />}
          />
          <Route
            path="/scriptures/:slug/read"
            element={<ScriptureReaderPage onOpenSearch={handleOpenSearch} />}
          />
          <Route
            path="/library/read/:slug"
            element={<ScriptureReaderPage onOpenSearch={handleOpenSearch} />}
          />

          {/* 4. Text / Grantha Detail: Route: /texts/{text-slug} */}
          <Route path="/texts/charaka-samhita" element={<VedicTextSectionStubPage sectionKey="charaka-samhita" />} />
          <Route path="/texts/bhagavad-gita" element={<Navigate replace to="/read/bhagavad-gita" />} />
          <Route path="/texts/:article" element={<ArticleDetailPage />} />
          <Route path="/texts/:subject/:article" element={<ArticleDetailPage />} />
          <Route path="/texts/:category/:subject/:article" element={<ArticleDetailPage />} />

          {/* 5. Knowledge Article Detail: Route: /articles/{article-slug} */}
          <Route path="/articles" element={<VedaArticlesPage />} />
          <Route path="/articles/:slug" element={<BlogDetailPage />} />
          <Route path="/blogs" element={<VedaArticlesPage />} />
          <Route path="/blogs/:slug" element={<BlogDetailPage />} />

          {/* 6. Mantra & Stotra Hub & Detail: Routes: /mantras, /mantras/:slug, /stotras */}
          <Route path="/mantras" element={<MantraStotraHubPage />} />
          <Route path="/stotras" element={<MantraStotraHubPage />} />
          <Route path="/stotras/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/suktis" element={<MantraStotraHubPage />} />
          <Route path="/sukti" element={<MantraStotraHubPage />} />
          <Route path="/suktis/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/sukti/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/library/sukti" element={<MantraStotraHubPage />} />
          <Route path="/library/sukti/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/library/suktis" element={<MantraStotraHubPage />} />
          <Route path="/library/suktis/:slug" element={<MantraStotraDetailPage />} />
          <Route
            path="/mantras/:mantraId"
            element={<LibraryMantraSlugRoute onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route
            path="/mantra/:mantraId"
            element={<LibraryMantraSlugRoute onOpenSearch={() => setIsSearchOpen(true)} />}
          />

          {/* 7. Stotram Detail: Route: /stotram/{stotram-slug} */}
          <Route path="/stotram/all" element={<MantraStotraHubPage />} />
          <Route path="/stotram/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/mantra-stotra/all" element={<MantraStotraHubPage />} />
          <Route path="/mantra-stotra/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/mantra-stotra" element={<MantraStotraHubPage />} />

          {/* 8. Search Results: Route: /search?q={query} */}
          <Route path="/search" element={<SearchResultsPage />} />

          {/* 9. Author / Scholar Profile: Route: /scholars/{scholar-slug} */}
          <Route path="/scholars" element={<ScholarsPage />} />
          <Route path="/scholars/:scholarSlug" element={<ScholarsPage />} />
          <Route path="/library/scholars" element={<ScholarsPage />} />
          <Route path="/library/scholars/:scholarSlug" element={<ScholarsPage />} />

          {/* 10. About, Editorial Policy, Sources, Contact, Privacy & Terms */}
          <Route path="/about" element={<AboutPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/editorial-policy" element={<EditorialPolicyPage />} />
          <Route path="/source-attribution" element={<SourceAttributionPage />} />
          <Route path="/source-policy" element={<SourceAttributionPage />} />
          <Route path="/sources" element={<SourceAttributionPage />} />
          <Route path="/contribute" element={<ContributePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsOfServicePage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />

          {/* Library Subpath Aliases */}
          <Route path="/library/about" element={<AboutPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/library/editorial-policy" element={<EditorialPolicyPage />} />
          <Route path="/library/source-attribution" element={<SourceAttributionPage />} />
          <Route path="/library/source-policy" element={<SourceAttributionPage />} />
          <Route path="/library/sources" element={<SourceAttributionPage />} />
          <Route path="/library/contribute" element={<ContributePage />} />
          <Route path="/library/contact" element={<ContactPage />} />
          <Route path="/library/contact-us" element={<ContactPage />} />
          <Route path="/library/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/library/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/library/terms" element={<TermsOfServicePage />} />
          <Route path="/library/terms-of-service" element={<TermsOfServicePage />} />

          {/* ========================================================= */}
          {/* B. BACKWARD COMPATIBLE & DEDICATED SCRIPTURE ALIASES      */}
          {/* ========================================================= */}
          <Route path="/library/articles" element={<VedaArticlesPage />} />
          <Route path="/library/blogs" element={<VedaArticlesPage />} />
          <Route path="/library/articles/:slug" element={<BlogDetailPage />} />
          <Route path="/library/blogs/:slug" element={<BlogDetailPage />} />
          <Route path="/library/mantra-stotra" element={<MantraStotraHubPage />} />
          <Route path="/library/mantra-stotra/all" element={<MantraStotraHubPage />} />
          <Route path="/library/mantra-stotra/item/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/library/mantra-stotra/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/library/samskaras" element={<ShodashaSamskaraPage />} />
          <Route path="/library/samskara" element={<ShodashaSamskaraPage />} />
          <Route path="/samskaras" element={<ShodashaSamskaraPage />} />
          <Route path="/samskara" element={<ShodashaSamskaraPage />} />
          <Route path="/library/yagya-sanskar/samskaras" element={<ShodashaSamskaraPage />} />
          <Route path="/library/puja/samskaras" element={<ShodashaSamskaraPage />} />
          <Route path="/library/knowledge" element={<KnowledgePage />} />
          <Route path="/library/collections" element={<CollectionsPage />} />
          <Route path="/library/collections/:collectionId" element={<CollectionsPage />} />
          <Route path="/library/purana-itihasa" element={<PuranaItihasaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/library/purana" element={<PuranaItihasaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/library/itihasa" element={<PuranaItihasaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/purana-itihasa" element={<PuranaItihasaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/purana" element={<PuranaItihasaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/itihasa" element={<PuranaItihasaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/library/upanishad-darshana" element={<UpanishadDarshanaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/library/upanishad" element={<UpanishadDarshanaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/library/darshana" element={<UpanishadDarshanaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/upanishad-darshana" element={<UpanishadDarshanaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/upanishad" element={<UpanishadDarshanaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/darshana" element={<UpanishadDarshanaPage onOpenSearch={handleOpenSearch} />} />

          {/* Specific Library Category Routes (prevent dynamic collision) */}
          <Route path="/library/vedas" element={<CategoryLandingPage onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/veda" element={<CategoryLandingPage onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/brahmana" element={<VedicTextSectionStubPage sectionKey="brahmana" />} />
          <Route path="/library/aranyaka" element={<VedicTextSectionStubPage sectionKey="aranyaka" />} />
          <Route path="/library/shakha" element={<VedicTextSectionStubPage sectionKey="shakha" />} />
          <Route path="/library/devata/:slug" element={<VedicTextSectionStubPage sectionKey="devata" />} />
          <Route path="/library/samhitas" element={<CategoryLandingPage onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/samhita" element={<CategoryLandingPage onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/upanishads" element={<UpanishadDarshanaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/library/puranas" element={<PuranaItihasaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/library/darshanas" element={<UpanishadDarshanaPage onOpenSearch={handleOpenSearch} />} />
          <Route path="/library/vedas/:subject" element={<VedaUpanishadSubjectRoute kind="veda" onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/veda/:subject" element={<VedaUpanishadSubjectRoute kind="veda" onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/samhitas/:subject" element={<SubjectDetailPage onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/samhita/:subject" element={<SubjectDetailPage onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/puranas/:subject" element={<SubjectDetailPage onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/purana/:subject" element={<SubjectDetailPage onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/itihasa/:subject" element={<SubjectDetailPage onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/upanishads/:subject" element={<VedaUpanishadSubjectRoute kind="upanishad" onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/upanishad/:subject" element={<VedaUpanishadSubjectRoute kind="upanishad" onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/darshanas/:subject" element={<SubjectDetailPage onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/darshana/:subject" element={<SubjectDetailPage onOpenSearch={() => setIsSearchOpen(true)} />} />

          {/* Specific Mantra/Stotra item routes */}
          <Route path="/library/mantra-stotra/item/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/library/mantra-stotra/:slug" element={<MantraStotraDetailPage />} />
          <Route
            path="/library/mantra/:slug"
            element={<LibraryMantraSlugRoute onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route path="/library/stotra/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/library/stotras/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/library/sukti/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/library/suktis/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/library/stotram/:slug" element={<MantraStotraDetailPage />} />

          {/* Specific Mantra Hub Routes */}
          <Route path="/library/mantra" element={<MantraStotraHubPage />} />
          <Route path="/library/mantras" element={<MantraStotraHubPage />} />
          <Route path="/library/stotra" element={<MantraStotraHubPage />} />
          <Route path="/library/stotras" element={<MantraStotraHubPage />} />
          <Route path="/library/sukti" element={<MantraStotraHubPage />} />
          <Route path="/library/suktis" element={<MantraStotraHubPage />} />
          <Route path="/library/stotram" element={<MantraStotraHubPage />} />

          {/* Jyotisha (redesigned hub, topics and graha profiles; other slugs still use the generic subject/article pages) */}
          <Route path="/library/jyotisha" element={<JyotishaHubPage />} />
          <Route path="/library/jyotish" element={<JyotishaHubPage />} />
          <Route path="/category/jyotisha" element={<JyotishaHubPage />} />
          <Route path="/category/jyotish" element={<JyotishaHubPage />} />
          <Route path="/library/jyotisha/graha" element={<JyotishaTopicRoute topic="graha" />} />
          <Route path="/library/jyotisha/grahas" element={<JyotishaTopicRoute topic="graha" />} />
          <Route path="/library/jyotisha/navagraha" element={<JyotishaTopicRoute topic="graha" />} />
          <Route path="/library/jyotisha/rashi" element={<JyotishaTopicRoute topic="rashi" />} />
          <Route path="/library/jyotisha/rashis" element={<JyotishaTopicRoute topic="rashi" />} />
          <Route path="/library/jyotisha/nakshatra" element={<JyotishaTopicRoute topic="nakshatra" />} />
          <Route path="/library/jyotisha/nakshatras" element={<JyotishaTopicRoute topic="nakshatra" />} />
          <Route path="/library/jyotisha/bhava" element={<JyotishaTopicRoute topic="bhava" />} />
          <Route path="/library/jyotisha/bhavas" element={<JyotishaTopicRoute topic="bhava" />} />
          <Route path="/library/jyotisha/panchang" element={<JyotishaTopicRoute topic="panchang" />} />
          <Route path="/library/jyotisha/muhurta" element={<JyotishaTopicRoute topic="muhurta" />} />
          <Route path="/library/jyotisha/yoga-dosha" element={<JyotishaTopicRoute topic="yoga-dosha" />} />
          <Route path="/library/jyotisha/yoga" element={<JyotishaTopicRoute topic="yoga-dosha" />} />
          <Route path="/library/jyotisha/kundli" element={<JyotishaTopicRoute topic="bhava" />} />
          <Route path="/library/jyotisha/rashi/:article" element={<JyotishaRashiRoute />} />
          <Route path="/library/jyotisha/rashis/:article" element={<JyotishaRashiRoute />} />
          <Route path="/library/jyotish/panchang" element={<JyotishaTopicRoute topic="panchang" />} />
          <Route path="/library/jyotish/muhurta" element={<JyotishaTopicRoute topic="muhurta" />} />
          <Route path="/library/jyotish/yoga-dosha" element={<JyotishaTopicRoute topic="yoga-dosha" />} />
          <Route path="/library/jyotish/yoga" element={<JyotishaTopicRoute topic="yoga-dosha" />} />
          <Route path="/library/jyotish/kundli" element={<JyotishaTopicRoute topic="bhava" />} />
          <Route path="/library/jyotish/rashi/:article" element={<JyotishaRashiRoute />} />
          <Route path="/library/jyotish/rashis/:article" element={<JyotishaRashiRoute />} />
          <Route path="/library/jyotisha/graha/:article" element={<JyotishaGrahaRoute />} />
          <Route path="/library/jyotisha/grahas/:article" element={<JyotishaGrahaRoute />} />
          <Route path="/library/jyotisha/navagraha/:article" element={<JyotishaGrahaRoute />} />
          <Route path="/library/jyotish/graha" element={<JyotishaTopicRoute topic="graha" />} />
          <Route path="/library/jyotish/grahas" element={<JyotishaTopicRoute topic="graha" />} />
          <Route path="/library/jyotish/navagraha" element={<JyotishaTopicRoute topic="graha" />} />
          <Route path="/library/jyotish/rashi" element={<JyotishaTopicRoute topic="rashi" />} />
          <Route path="/library/jyotish/rashis" element={<JyotishaTopicRoute topic="rashi" />} />
          <Route path="/library/jyotish/nakshatra" element={<JyotishaTopicRoute topic="nakshatra" />} />
          <Route path="/library/jyotish/nakshatras" element={<JyotishaTopicRoute topic="nakshatra" />} />
          <Route path="/library/jyotish/bhava" element={<JyotishaTopicRoute topic="bhava" />} />
          <Route path="/library/jyotish/bhavas" element={<JyotishaTopicRoute topic="bhava" />} />
          <Route path="/library/jyotish/graha/:article" element={<JyotishaGrahaRoute />} />
          <Route path="/library/jyotish/grahas/:article" element={<JyotishaGrahaRoute />} />
          <Route path="/library/jyotish/navagraha/:article" element={<JyotishaGrahaRoute />} />

          {/* Deep Scripture, Mantra and Article Readers */}
          <Route path="/library/purana/shrimad-bhagavata/skandha-11/:chapter" element={<BhagavataChapterDetailPage />} />
          <Route path="/library/purana/shrimad-bhagavata/skandha-11" element={<ScriptureChapterIndexPage />} />
          <Route path="/library/:category/:subject/mantra/:mantraId" element={<MantraReaderPage onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route
            path="/library/veda/yajurveda/shukla-kalpa-sutras"
            element={<ShuklaKalpaSutrasPage />}
          />
          <Route path="/library/veda/:subject/:article" element={<VedaSuktaDeepLinkRoute />} />
          <Route path="/library/:category/:subject/:article" element={<ArticleDetailPage />} />

          {/* Universal Subject and Category Routes with Static Fallback */}
          <Route path="/library/:category/:subject" element={<SubjectDetailPage onOpenSearch={() => setIsSearchOpen(true)} />} />
          <Route path="/library/:category" element={<CategoryLandingPage onOpenSearch={() => setIsSearchOpen(true)} />} />

          {/* 404 Not Found Handling */}
          <Route path="/404" element={<NotFoundPage onOpenSearch={handleOpenSearch} />} />
          <Route path="*" element={<NotFoundPage onOpenSearch={handleOpenSearch} />} />
          </Routes>
        </Suspense>
      </main>

      {/* Global Scholarly Footer */}
      <VedaFooter onOpenSearch={() => setIsSearchOpen(true)} />
      <BackToTopButton />
    </div>
  );
}

import { LanguageProvider, useLanguage } from "./context/LanguageContext.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <MainLayout />
      </LanguageProvider>
    </BrowserRouter>
  );
}

