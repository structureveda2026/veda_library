import React, { useState, useEffect, lazy } from "react";
import { useParams, useNavigate, Link, Navigate } from "react-router-dom";
import GlobalLoading from "../components/common/GlobalLoading.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getMantraById as getVedicMantraById } from "../data/vedicMantrasData.js";
import { MANTRAS_STOTRAS_LIST } from "../data/mantraStotraData.js";
import { CATEGORIES_DATA } from "../data/templates/categoriesData.js";
import VedicLibraryService from "../services/vedicLibraryService.js";

const SubjectDetailPage = lazy(() => import("./SubjectDetailPage.jsx"));
const MantraReaderPage = lazy(() => import("./MantraReaderPage.jsx"));
const MantraStotraDetailPage = lazy(() => import("./MantraStotraDetailPage.jsx"));

export function VedaSuktaDeepLinkRoute() {
  const { subject, article } = useParams();
  const { isHindi } = useLanguage();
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
      .catch(() => {
        if (active) setResolved(true);
      });
    return () => {
      active = false;
    };
  }, [article, navigate, subject]);

  if (!resolved) {
    return <GlobalLoading label={isHindi ? "वेद की संरचना लोड हो रही है…" : "Loading Veda structure…"} />;
  }
  return (
    <div className="grid min-h-[55vh] place-items-center bg-[var(--veda-cream-100)] px-4 py-12 text-[var(--veda-ink-900)]">
      <section className="max-w-lg space-y-3 text-center" role="status">
        <h1 className="font-serif text-2xl font-bold text-[var(--veda-red-800)]">
          {isHindi ? "यह पाठ उपलब्ध नहीं है" : "This text is unavailable"}
        </h1>
        <p className="text-sm leading-6 text-[#5A4634]">
          {isHindi ? "इस वेद के पाठों की सूची से कोई दूसरा पाठ चुनें।" : "Choose another text from this Veda's index."}
        </p>
        <Link
          to={`/library/veda/${encodeURIComponent(subject)}`}
          className="inline-flex min-h-[44px] items-center rounded-lg bg-[var(--veda-red-800)] px-4 py-2 text-sm font-bold text-white"
        >
          {isHindi ? "वेद की पाठ सूची देखें" : "Browse this Veda"}
        </Link>
      </section>
    </div>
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

const MANTRA_FRIENDLY_SLUGS = {
  "mahamrityunjaya-mantra": "maha-mrityunjaya-mantra",
  mahamrityunjaya: "maha-mrityunjaya-mantra",
  mrityunjaya: "maha-mrityunjaya-mantra",
  "gayatri-mantra": "gayatri-maha-mantra",
  gayatri: "gayatri-maha-mantra",
  "sri-sukta": "shri-suktam",
  "shri-sukta": "shri-suktam",
  "sri-suktam": "shri-suktam",
  "purusha-sukta": "purusha-suktam",
  "shiv-tandav": "shiva-tandava-stotram",
  "shanti-path": "vs-36-17",
};

export function LibraryMantraSlugRoute({ onOpenSearch }) {
  const { slug, mantraId } = useParams();
  const key = String(slug || mantraId || "").trim().toLowerCase();
  // Friendly names that have a full Mantra & Stotra page should open it.
  const friendlyTarget = MANTRA_FRIENDLY_SLUGS[key];
  if (friendlyTarget) {
    return <Navigate to={`/library/mantra-stotra/${friendlyTarget}`} replace />;
  }
  // Mantra/Stotra library entries (e.g. maha-mrityunjaya-mantra) open the
  // Mantra & Stotra detail page; only true Vedic mantra IDs open the reader.
  const isStotraEntry = MANTRAS_STOTRAS_LIST.some(
    (m) => String(m.slug || "").toLowerCase() === key || String(m.id || "").toLowerCase() === key
  );
  if (mantraId) {
    const record = getVedicMantraById(mantraId);
    if (isStotraEntry || (record && record.id !== mantraId)) {
      return <Navigate replace to={`/library/mantra-stotra/${isStotraEntry ? key : record.id}`} />;
    }
    return <MantraReaderPage onOpenSearch={onOpenSearch} />;
  }
  if (!isStotraEntry && getVedicMantraById(slug)) {
    return <MantraReaderPage onOpenSearch={onOpenSearch} />;
  }
  return <MantraStotraDetailPage />;
}
