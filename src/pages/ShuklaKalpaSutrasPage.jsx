import React, { useEffect, useMemo, useState } from "react";
import { BookOpen, Library, ScrollText } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/common/SEO.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { findNodeById } from "../data/vedaHierarchyTree.js";
import VedicLibraryService from "../services/vedicLibraryService.js";

const SUTRA_GROUPS = [
  {
    id: "shrauta",
    label: "श्रौतसूत्र",
    enLabel: "Śrauta Sūtras",
    description: "श्रौत यज्ञों के विधान से संबंधित सूत्र।",
    enDescription: "Sutras concerned with Śrauta sacrifices.",
  },
  {
    id: "grihya",
    label: "गृह्यसूत्र",
    enLabel: "Gṛhya Sūtras",
    description: "गृह्य संस्कारों और घरेलू अनुष्ठानों से संबंधित सूत्र।",
    enDescription: "Sutras concerned with domestic rites and ceremonies.",
  },
  {
    id: "dharma",
    label: "धर्मसूत्र",
    enLabel: "Dharma Sūtras",
    description: "धार्मिक और सामाजिक आचार-विधि से संबंधित सूत्र।",
    enDescription: "Sutras concerned with religious and social conduct.",
  },
  {
    id: "shulba",
    label: "शुल्बसूत्र",
    enLabel: "Śulba Sūtras",
    description: "यज्ञ-वेदियों के मापन और रचना से संबंधित सूत्र।",
    enDescription: "Sutras concerned with altar measurements and construction.",
  },
  {
    id: "other",
    label: "अन्य",
    enLabel: "Other texts",
    description: "अन्य वैदिक पाठ।",
    enDescription: "Other Vedic texts.",
  },
];

const REFERENCE_ENTRIES = [
  {
    id: "katyayana-shrauta-sutra",
    name: "कात्यायन श्रौतसूत्र",
    enName: "Kātyāyana Śrautasūtra",
    groupId: "shrauta",
  },
  {
    id: "paraskara-grihya-sutra",
    name: "पारस्कर गृह्यसूत्र",
    enName: "Pāraskara Gṛhyasūtra",
    groupId: "grihya",
  },
  {
    id: "katyayana-grihya-sutra",
    name: "कात्यायन गृह्यसूत्र",
    enName: "Kātyāyana Gṛhyasūtra",
    groupId: "grihya",
  },
  {
    id: "vishnu-dharma-sutra",
    name: "विष्णु धर्मसूत्र",
    enName: "Viṣṇu Dharmasūtra",
    groupId: "dharma",
  },
  {
    id: "katyayana-shulba-sutra",
    name: "कात्यायन शुल्बसूत्र",
    enName: "Kātyāyana Śulbasūtra",
    groupId: "shulba",
  },
];

function findDescendant(node, targetId) {
  if (!node) return null;
  if (node.id === targetId || node.slug === targetId) return node;
  for (const child of node.children || []) {
    const match = findDescendant(child, targetId);
    if (match) return match;
  }
  return null;
}

function getGroupId(entry) {
  const label = [
    entry.sutraType,
    entry.category,
    entry.nodeType,
    entry.badge,
    entry.id,
    entry.slug,
    entry.name,
    entry.enName,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (label.includes("śrauta") || label.includes("shrauta") || label.includes("श्रौत")) {
    return "shrauta";
  }
  if (label.includes("gṛhya") || label.includes("grihya") || label.includes("गृह्य")) {
    return "grihya";
  }
  if (label.includes("dharma") || label.includes("धर्म")) return "dharma";
  if (label.includes("śulba") || label.includes("shulba") || label.includes("शुल्ब")) {
    return "shulba";
  }
  return "other";
}

function normalizeAdminEntries(children) {
  return children.map((entry) => ({
    ...entry,
    id: String(entry.id || entry.slug || entry.name),
    name: entry.name || entry.enName || entry.slug || "वैदिक पाठ",
    enName: entry.enName || entry.name || entry.slug || "Vedic text",
    groupId: getGroupId(entry),
  }));
}

export default function ShuklaKalpaSutrasPage() {
  const { isHindi } = useLanguage();
  const [entries, setEntries] = useState(REFERENCE_ENTRIES);
  const [isAdminData, setIsAdminData] = useState(false);
  const [selectedGroupId, setSelectedGroupId] = useState("shrauta");
  const [selectedEntryId, setSelectedEntryId] = useState(REFERENCE_ENTRIES[0].id);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;

    VedicLibraryService.getVedaBySlug("yajurveda")
      .then((result) => {
        if (!active) return;
        const node = findDescendant(result?.treeNode, "shukla-kalpa-sutras");
        if (result?.isLive && Array.isArray(node?.children) && node.children.length > 0) {
          const adminEntries = normalizeAdminEntries(node.children);
          setEntries(adminEntries);
          setIsAdminData(true);
          setSelectedEntryId(adminEntries[0].id);
          setSelectedGroupId(adminEntries[0].groupId);
        }
      })
      .catch(() => {
        if (active) {
          setLoadError(
            isHindi
              ? "Admin सूची अभी लोड नहीं हो सकी। ग्रंथ सूची दिखाई जा रही है।"
              : "The Admin list could not be loaded. Showing the text catalogue.",
          );
        }
      });

    return () => {
      active = false;
    };
  }, [isHindi]);

  const activeGroup = SUTRA_GROUPS.find((group) => group.id === selectedGroupId) || SUTRA_GROUPS[0];
  const groupEntries = useMemo(
    () => entries.filter((entry) => entry.groupId === activeGroup.id),
    [entries, activeGroup.id],
  );
  const selectedEntry =
    groupEntries.find((entry) => entry.id === selectedEntryId) || groupEntries[0] || null;

  const pageTitle = isHindi
    ? "शुक्ल यजुर्वेद: कल्प एवं सूत्र ग्रंथ"
    : "Shukla Yajurveda: Kalpa & Sutra Texts";
  const pageDescription = isHindi
    ? "शुक्ल यजुर्वेद से संबंधित कल्प-सूत्रों की श्रेणीवार सूची और संक्षिप्त परिचय।"
    : "Browse the Kalpa Sutra categories and brief descriptions associated with the Shukla Yajurveda.";

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      <SEO title={`${pageTitle} | Veda Library`} description={pageDescription} />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-stone-500">
          <Link to="/" className="hover:text-amber-800">{isHindi ? "होम" : "Home"}</Link>
          <span aria-hidden="true">›</span>
          <Link to="/library/veda" className="hover:text-amber-800">{isHindi ? "वेद" : "Vedas"}</Link>
          <span aria-hidden="true">›</span>
          <Link to="/library/veda/yajurveda" className="hover:text-amber-800">{isHindi ? "यजुर्वेद" : "Yajurveda"}</Link>
          <span aria-hidden="true">›</span>
          <span className="font-medium text-stone-800">{isHindi ? "शुक्ल यजुर्वेद के कल्प-सूत्र" : "Shukla Yajurveda Kalpa Sutras"}</span>
        </nav>

        <header className="mb-6 border-b border-amber-200 pb-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-800">
            {isHindi ? "वेदाङ्ग • कल्प" : "VEDĀṄGA • KALPA"}
          </p>
          <h1 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">{pageTitle}</h1>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-stone-600 sm:text-base">
            {isHindi
              ? "सूत्र का प्रकार चुनें, फिर सूची से ग्रंथ चुनें। अभी ग्रंथ-सूची और संक्षिप्त परिचय उपलब्ध हैं।"
              : "Choose a Sutra category, then select a text. Available information is currently limited to catalogue entries and brief descriptions."}
          </p>
        </header>

        {loadError && (
          <p role="status" className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {loadError}
          </p>
        )}

        <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <h2 className="mb-3 flex items-center gap-2 font-semibold">
              <Library className="h-4 w-4 text-amber-700" />
              {isHindi ? "सूत्र का प्रकार" : "Sutra category"}
            </h2>
            <div className="space-y-2">
              {SUTRA_GROUPS.filter((group) =>
                entries.some((entry) => entry.groupId === group.id),
              ).map((group) => {
                const count = entries.filter((entry) => entry.groupId === group.id).length;
                const active = selectedGroupId === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedGroupId(group.id);
                      setSelectedEntryId(
                        entries.find((entry) => entry.groupId === group.id)?.id || "",
                      );
                    }}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition ${
                      active
                        ? "border-amber-500 bg-amber-50 text-amber-950"
                        : "border-stone-200 bg-white text-stone-700 hover:border-amber-300 hover:bg-amber-50/50"
                    }`}
                  >
                    <span className="font-medium">{isHindi ? group.label : group.enLabel}</span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-xs text-stone-500">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 border-t border-stone-100 pt-4">
              <h3 className="mb-2 text-sm font-semibold text-stone-700">
                {isHindi ? "इस श्रेणी के ग्रंथ" : "Texts in this category"}
              </h3>
              {groupEntries.length > 0 ? (
                <div className="space-y-1">
                  {groupEntries.map((entry) => {
                    const active = selectedEntry?.id === entry.id;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedEntryId(entry.id)}
                        className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                          active
                            ? "bg-stone-900 text-white"
                            : "text-stone-700 hover:bg-stone-100"
                        }`}
                      >
                        <span className="block font-medium">{isHindi ? entry.name : entry.enName}</span>
                        <span className={`mt-0.5 block text-xs ${active ? "text-stone-300" : "text-stone-500"}`}>
                          {isHindi ? entry.enName : entry.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="rounded-lg bg-stone-50 px-3 py-2 text-sm text-stone-500">
                  {isHindi ? "इस प्रकार के ग्रंथ अभी Admin में नहीं जोड़े गए हैं।" : "No texts in this category have been added in Admin yet."}
                </p>
              )}
            </div>
          </aside>

          <main className="min-h-[360px] rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                {isHindi ? activeGroup.label : activeGroup.enLabel}
              </span>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                isAdminData ? "bg-emerald-50 text-emerald-800" : "bg-stone-100 text-stone-600"
              }`}>
                {isAdminData
                  ? isHindi ? "Admin सूची" : "Admin catalogue"
                  : isHindi ? "ग्रंथ सूची" : "Text catalogue"}
              </span>
            </div>

            {selectedEntry ? (
              <>
                <div className="flex items-start gap-3">
                  <span className="mt-1 rounded-xl bg-amber-50 p-2 text-amber-800">
                    <ScrollText className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-serif text-2xl font-bold leading-snug sm:text-3xl">
                      {isHindi ? selectedEntry.name : selectedEntry.enName}
                    </h2>
                    <p className="mt-1 text-sm text-stone-500">
                      {isHindi ? selectedEntry.enName : selectedEntry.name}
                    </p>
                  </div>
                </div>
                <p className="mt-6 max-w-2xl text-sm leading-7 text-stone-700 sm:text-base">
                  {isHindi ? activeGroup.description : activeGroup.enDescription}
                </p>
                {(selectedEntry.desc || selectedEntry.enDesc) && (
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600">
                    {isHindi
                      ? selectedEntry.desc || selectedEntry.enDesc
                      : selectedEntry.enDesc || selectedEntry.desc}
                  </p>
                )}
                <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <div className="flex items-start gap-3">
                    <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" />
                    <p className="text-sm leading-6 text-amber-950">
                      {isHindi
                        ? "इस पृष्ठ पर अभी ग्रंथ-सूची और परिचय है। मूल सूत्र-पाठ, अनुवाद या श्रव्य पाठ उपलब्ध होने पर वे यहीं दिखेंगे।"
                        : "This page currently contains catalogue information only. The original Sutra text, translation, or audio will appear here when added."}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex min-h-[280px] items-center justify-center text-center text-stone-500">
                <p>{isHindi ? "बाईं ओर से उपलब्ध ग्रंथ चुनें।" : "Select an available text from the left."}</p>
              </div>
            )}
          </main>

        </div>
      </div>
    </div>
  );
}
