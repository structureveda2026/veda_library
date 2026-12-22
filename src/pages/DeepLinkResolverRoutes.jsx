import React, { useState, useEffect, lazy } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import GlobalLoading from "../components/common/GlobalLoading.jsx";
import { getMantraById as getVedicMantraById } from "../data/vedicMantrasData.js";
import { MANTRAS_STOTRAS_LIST } from "../data/mantraStotraData.js";
import { CATEGORIES_DATA } from "../data/categoryTemplatesData.js";
import VedicLibraryService from "../services/vedicLibraryService.js";

const SubjectDetailPage = lazy(() => import("./SubjectDetailPage.jsx"));
const MantraReaderPage = lazy(() => import("./MantraReaderPage.jsx"));
const MantraStotraDetailPage = lazy(() => import("./MantraStotraDetailPage.jsx"));

export function VedaSuktaDeepLinkRoute() {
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
      .catch(() => {
        if (active) setResolved(true);
      });
    return () => {
      active = false;
    };
  }, [article, navigate, subject]);

  if (!resolved) {
    return <GlobalLoading label="Loading Veda structure…" />;
  }
  return (
    <main className="grid min-h-[55vh] place-items-center bg-[#FEF7E7] px-4 py-12 text-[#2A1A12]">
      <section className="max-w-lg space-y-3 text-center" role="status">
        <h1 className="font-serif text-2xl font-bold text-[#7E0F15]">Veda text not available</h1>
        <p className="text-sm leading-6 text-[#5A4634]">
          This section has no published reader content yet. Return to the Veda divisions to choose another section.
        </p>
        <button
          type="button"
          onClick={() => navigate("/library/veda?veda=" + encodeURIComponent(subject))}
          className="rounded-lg bg-[#7E0F15] px-4 py-2 text-sm font-bold text-white cursor-pointer"
        >
          Back to Veda divisions
        </button>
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

const MANTRA_FRIENDLY_SLUGS = {
  "mahamrityunjaya-mantra": "maha-mrityunjaya-mantra",
  mahamrityunjaya: "maha-mrityunjaya-mantra",
  mrityunjaya: "maha-mrityunjaya-mantra",
  "gayatri-mantra": "gayatri-maha-mantra",
  gayatri: "gayatri-maha-mantra",
};

export function LibraryMantraSlugRoute({ onOpenSearch }) {
  const { slug } = useParams();
  const key = String(slug || "").trim().toLowerCase();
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
  if (!isStotraEntry && getVedicMantraById(slug)) {
    return <MantraReaderPage onOpenSearch={onOpenSearch} />;
  }
  return <MantraStotraDetailPage />;
}
