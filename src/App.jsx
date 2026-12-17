import React, { useState, useEffect, Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, useLocation, useParams, useNavigate } from "react-router-dom";
import VedaNavbar from "./components/navbar/VedaNavbar.jsx";
import SearchModal from "./components/common/SearchModal.jsx";
import GlobalLoading from "./components/common/GlobalLoading.jsx";
import LanguageBanner from "./components/common/LanguageBanner.jsx";
import BackToTopButton from "./components/common/BackToTopButton.jsx";
import VedaFooter from "./components/footer/VedaFooter.jsx";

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
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));
import { getMantraById as getVedicMantraById } from "./data/vedicMantrasData.js";
import { CATEGORIES_DATA } from "./data/categoryTemplatesData.js";
import VedicLibraryService from "./services/vedicLibraryService.js";

function VedaSuktaDeepLinkRoute() {
  const { subject, article } = useParams();
  const navigate = useNavigate();
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    let active = true;
    setResolved(false);
    VedicLibraryService.getNodeById(article)
      .then((node) => {
        if (!active) return;
        const firstRecord = Array.isArray(node?.mantras) ? node.mantras[0] : null;
        const mantraId = firstRecord?.id || firstRecord?.mantraId || node?.mantraId;
        if (mantraId && (firstRecord || String(node?.nodeType || "").toUpperCase() === "SUKTA")) {
          navigate("/library/veda/" + subject + "/mantra/" + mantraId, { replace: true });
          return;
        }
        if (Array.isArray(node?.children) && node.children.length > 0) {
          navigate("/library/veda?veda=" + encodeURIComponent(node.id || article), { replace: true });
          return;
        }
        setResolved(true);
      })
      .catch(() => { if (active) setResolved(true); });
    return () => { active = false; };
  }, [article, navigate, subject]);

  if (!resolved) {
    return <GlobalLoading label="Loading Veda structure…" />;
  }
  return (
    <main className="grid min-h-[55vh] place-items-center bg-[#FFF9EF] px-4 py-12 text-[#111]">
      <section className="max-w-lg space-y-3 text-center" role="status">
        <h1 className="font-serif text-2xl font-bold">Veda text not available</h1>
        <p className="text-sm leading-6 text-[#555]">This section has no published reader content yet. Return to the Veda divisions to choose another section.</p>
        <button type="button" onClick={() => navigate("/library/veda?veda=" + encodeURIComponent(subject))} className="rounded-lg bg-[#7E0F15] text-white px-4 py-2 text-sm font-bold text-[#111]">Back to Veda divisions</button>
      </section>
    </main>
  );
}

const KNOWN_MANTRA_BRANCH_SLUGS = new Set(
  [
    ...(CATEGORIES_DATA?.mantra?.subCategories || []).map((b) => b.slug),
    ...(CATEGORIES_DATA?.["mantra-stotra"]?.subCategories || []).map((b) => b.slug),
    "devi",
    "hanuman",
    "navagraha",
  ]
    .filter(Boolean)
    .map((s) => String(s).toLowerCase())
);

export function MantraIdOrBranchRoute({ onOpenSearch }) {
  const { mantraId } = useParams();
  const normalizedId = String(mantraId || "").trim().toLowerCase();
  const isBranchSlug =
    !normalizedId ||
    KNOWN_MANTRA_BRANCH_SLUGS.has(normalizedId) ||
    !getVedicMantraById(mantraId);

  if (isBranchSlug) {
    return (
      <SubjectDetailPage
        onOpenSearch={onOpenSearch}
        overrideCategory="mantra"
        overrideSubject={mantraId}
      />
    );
  }

  return <MantraReaderPage onOpenSearch={onOpenSearch} />;
}

export function LibraryMantraSlugRoute({ onOpenSearch }) {
  const { slug } = useParams();
  if (getVedicMantraById(slug)) {
    return <MantraReaderPage onOpenSearch={onOpenSearch} />;
  }
  return <MantraStotraDetailPage />;
}

// Helper component to ensure smooth scrolling to top on route navigation
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function MainLayout() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState("");

  const handleOpenSearch = (query = "") => {
    setSearchInitialQuery(typeof query === "string" ? query : "");
    setIsSearchOpen(true);
  };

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
    <div className="min-h-screen flex flex-col bg-[#FEF7E7] text-[#2A1A12] font-sans antialiased selection:bg-[#D9A441]/30 selection:text-[#2A1A12]">
      {/* Scroll restoration */}
      <ScrollToTop />

      {/* Global Quick Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        initialQuery={searchInitialQuery}
      />

      {/* First-time Language Selection Modal */}
      <LanguageBanner />

      {/* Sticky Global Header with Direct Clean Page Navigation */}
      <VedaNavbar onOpenSearch={handleOpenSearch} />

      {/* Dynamic View Router */}
      <main className="flex-1">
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
            element={<MantraReaderPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />
          <Route
            path="/mantra/:mantraId"
            element={<MantraReaderPage onOpenSearch={() => setIsSearchOpen(true)} />}
          />

          {/* 7. Stotram Detail: Route: /stotram/{stotram-slug} */}
          <Route path="/stotram/all" element={<MantraStotraHubPage />} />
          <Route path="/stotram/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/mantra-stotra/all" element={<MantraStotraHubPage />} />
          <Route path="/mantra-stotra/:slug" element={<MantraStotraDetailPage />} />
          <Route path="/mantra-stotra" element={<MantraStotraHubPage />} />

          {/* 8. Search Results: Route: /search?q={query} */}
          <Route path="/search" element={<KnowledgePage />} />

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

import { LanguageProvider } from "./context/LanguageContext.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <MainLayout />
      </LanguageProvider>
    </BrowserRouter>
  );
}

