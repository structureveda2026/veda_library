import React, { useState, useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { playTempleChime } from "../lib/playTempleChime.js";
import SEO from "../components/common/SEO.jsx";
import {
  Home,
  BookOpen,
  Sparkles,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Copy,
  Check,
  CheckCircle2,
  Share2,
  ArrowLeft,
  ArrowRight,
  Flame,
  Clock,
  Eye,
  Award,
  RotateCcw,
  Tag,
  Compass,
  Printer,
  ChevronRight,
  Bell,
  Bookmark,
  BookmarkCheck,
  Headphones,
  Flower2,
} from "lucide-react";
import bannerMantraSunrise from "../assets/images/library/banners/banner-mantra-sunrise.jpg";
import {
  MANTRAS_STOTRAS_LIST,
} from "../data/mantraStotraData.js";
import Breadcrumb from "../components/library/Breadcrumb.jsx";
import {
  OrnateHeading,
  InPageNav,
  GoldLink,
  PrimaryButton,
  SecondaryButton,
} from "../components/library/vedaSubjectShared.jsx";
import VedicLibraryService from "../services/vedicLibraryService.js";
import {
  resolveLibraryImage,
  handleImageError,
  DEFAULT_ALTAR_FALLBACK,
} from "../lib/libraryMedia.js";

// Trilingual Hinglish purports for global learners
const HINGLISH_GUIDES = {
  "maha-mrityunjaya-mantra": "Hum teeno lokon ke Swami, sugandhit aur sabhi jeevon ko divya poshan dene wale Bhagwan Shiv ki aradhana karte hain. Jis prakar paka hua phal bina kisi kasht ke daali se azaad ho jata hai, usi prakar Prabhu hume mrityu aur sansarik bandhanon se mukt karein, par amritatva (moksha) se kabhi alag na karein.",
  "gayatri-maha-mantra": "Hum us Param Prakashmay, sarvasreshtha aur paap-nashak Savita Dev (Parabrahma) ke divya tej ka dhyan karte hain. Veh Paramatma hamari buddhi aur antahkaran ko satya aur dharm ke kalyankari marg par prerit karein.",
  "shiva-tandava-stotram": "Jinki jatayon ke gahan van se pavitra Ganga ji ki tarangein pravahit hoti hain, jinke kantha mein vishal sarp haar ke saman shobhit hain, aur jo damru ki mangalkari dhwani par anandit hokar prachand tandav nritya karte hain, un Devo ke Dev Mahadev hum sabka kalyan karein.",
  "kanakadhara-stotram": "Jaise bhramarey kamal ke phoolon par anurag-poorvak mandrate hain, theek vaise hi Maa Mahalakshmi ki kripa-drishti Bhagwan Shri Hari par padti hai. Devi Lakshmi ki vahi mangaldmayee kripa hamare jeevan mein aakar samriddhi, shanti aur daridrata ka nash kare.",
  "purusha-suktam": "Us Anant Virat Purusha ke hazaron sheesh, hazaron aankhein aur hazaron charan hain. Veh samast brahmand ko sabhi dishaon se vyapt karke bhi usse das angul upar virajman hain. Jo kuch bhi atheet mein tha aur jo aane wale kaal mein hoga, sabhi us ekmatra Virat Purusha ka hi divya swaroop hai.",
  "aditya-hridaya-stotram": "Bhagwan Surya sabhi devataon ke atma hain, jo apne divya prakash se sampoorn jagat ko jeevan, chetana aur urja pradan karte hain. Maharshi Agastya dwara Shri Ram ko pradan kiya gaya yeh divya stotra sabhi shatruon par vijay aur antarik tej ka aashirvaad deta hai."
};

function formatSanskritRichText(seg = "") {
  if (!seg) return "";
  return seg
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/([।॥])/g, '<span class="text-[#8A5A00] font-bold px-1 select-none">$1</span>');
}


export default function MantraStotraDetailPage() {
  const { isHindi, isEnglish, setLanguage, selectLanguage, language } = useLanguage();
  const { slug } = useParams();
  const navigate = useNavigate();

  const [mantra, setMantra] = useState(null);
  const [relatedMantras, setRelatedMantras] = useState([]);
  const [loading, setLoading] = useState(true);

  // UI state
  const [fontSize, setFontSize] = useState("large"); // "normal", "large", "xlarge"
  const [langMode, setLangMode] = useState(isHindi ? "hi" : "en"); // "both", "hi", "en", "hinglish"

  // Sync reading language mode whenever global site language changes (HI / EN)
  useEffect(() => {
    setLangMode(isHindi ? "hi" : "en");
  }, [isHindi]);
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("veda_bookmarked_mantras") || "[]");
      setBookmarked(Array.isArray(saved) && saved.includes(slug));
    } catch {
      setBookmarked(false);
    }
  }, [slug]);

  const handleToggleBookmark = () => {
    try {
      const saved = JSON.parse(localStorage.getItem("veda_bookmarked_mantras") || "[]");
      const list = Array.isArray(saved) ? saved : [];
      const next = list.includes(slug) ? list.filter((x) => x !== slug) : [...list, slug];
      localStorage.setItem("veda_bookmarked_mantras", JSON.stringify(next));
      setBookmarked(!list.includes(slug));
      setToastMsg(!list.includes(slug) ? (isHindi ? "बुकमार्क सहेजा गया" : "Bookmarked") : (isHindi ? "बुकमार्क हटाया गया" : "Removed from bookmarks"));
      setTimeout(() => setToastMsg(null), 2200);
    } catch {
      setBookmarked((b) => !b);
    }
  };

  // Embedded Japa Counter
  const [japaCount, setJapaCount] = useState(0);
  const [japaTarget, setJapaTarget] = useState(108);
  const [japaSound, setJapaSound] = useState(true);
  const [malasDone, setMalasDone] = useState(0);
  const [justTapped, setJustTapped] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setRelatedMantras([]);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
    window.scrollTo({ top: 0, behavior: "instant" });

    async function loadMantraDetail() {
      try {
        const { item } = await VedicLibraryService.getMantraStotraBySlug(slug);
        if (cancelled) return;
        setMantra(item || null);
        setLoading(false);

        if (!item) return;

        const relRes = await VedicLibraryService.getMantraStotras({
          type: item.type,
          limit: 20,
        });
        if (cancelled) return;

        const pool =
          relRes?.items?.length > 0
            ? relRes.items
            : MANTRAS_STOTRAS_LIST.map(
                VedicLibraryService.normalizeMantraStotraItem
              ).filter(Boolean);

        const candidates = pool.filter(
          (m) => m.slug !== item.slug && m.id !== item.id
        );
        candidates.sort((a, b) => {
          const aScore =
            (a.branchSlug && a.branchSlug === item.branchSlug ? 2 : 0) +
            (a.deity?.en && a.deity.en === item.deity?.en ? 1 : 0);
          const bScore =
            (b.branchSlug && b.branchSlug === item.branchSlug ? 2 : 0) +
            (b.deity?.en && b.deity.en === item.deity?.en ? 1 : 0);
          return bScore - aScore;
        });

        setRelatedMantras(candidates.slice(0, 3));
      } catch {
        if (!cancelled) {
          setMantra(null);
          setLoading(false);
        }
      }
    }

    loadMantraDetail();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Clean up Audio & speech synthesis on unmount or slug change
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [slug]);

  const handleJapaTap = () => {
    setJustTapped(true);
    setTimeout(() => setJustTapped(false), 200);

    const next = japaCount + 1;
    if (japaSound) {
      playTempleChime(528, next >= japaTarget ? 108 : 1);
    }

    if (next >= japaTarget) {
      setJapaCount(0);
      setMalasDone((prev) => prev + 1);
      setToastMsg(`॥ ${japaTarget} जप संकल्प पूर्ण • ॐ तत्सत् ॥`);
      setTimeout(() => setToastMsg(""), 3500);
    } else {
      setJapaCount(next);
    }
  };

  const handleCopyAll = () => {
    if (!mantra) return;
    const verseList = Array.isArray(mantra.verses) && mantra.verses.length > 0 ? mantra.verses : [];
    const sanskritBlock =
      verseList.length > 1
        ? verseList.map((v) => `॥ ${v.verseNo} ॥\n${v.sanskrit}`).join("\n\n")
        : mantra.keyVerse?.sanskrit || verseList[0]?.sanskrit || "";
    const hinglish =
      mantra.hinglishTranslation ||
      verseList[0]?.meaningHinglish ||
      HINGLISH_GUIDES[mantra.slug] ||
      mantra.keyVerse?.meaningHi ||
      "";
    const text = `${mantra.title?.hi || ""} (${mantra.title?.en || ""})\n\n${sanskritBlock}\n\nभावार्थ: ${mantra.keyVerse?.meaningHi || ""}\n\nEnglish: ${mantra.keyVerse?.meaningEn || ""}\n\nHinglish: ${hinglish}\n\nस्रोत: Veda Library`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: mantra?.title?.hi || mantra?.title?.en || "Vedic Mantra",
        text: mantra?.subtitle?.hi || mantra?.subtitle?.en || "Authentic Vedic Chanting",
        url: window.location.href,
      });
    } else {
      handleCopyAll();
    }
  };

  const speakWebSpeechRecitation = () => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      setToastMsg(
        isHindi
          ? "आपके ब्राउज़र में स्पीच सिंथेसिस उपलब्ध नहीं है।"
          : "Speech synthesis is not supported in this browser."
      );
      setTimeout(() => setToastMsg(""), 2500);
      setIsPlayingAudio(false);
      return;
    }

    window.speechSynthesis.cancel();
    const verseList = Array.isArray(mantra?.verses) ? mantra.verses : [];
    const fullSanskrit =
      verseList.length > 1
        ? verseList.map((v) => v.sanskrit || "").join(" ")
        : mantra?.keyVerse?.sanskrit || verseList[0]?.sanskrit || "";

    const cleanText = fullSanskrit
      .replace(/[\u0951\u0952\u1CDA]/g, "")
      .replace(/[।॥०-९0-9||\n]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.85;
    utterance.lang = "hi-IN";

    const voices = window.speechSynthesis.getVoices();
    const optimalVoice = voices.find(
      (v) => v.lang.startsWith("hi") || v.lang.startsWith("sa") || v.name.includes("India")
    );
    if (optimalVoice) {
      utterance.voice = optimalVoice;
    }

    utterance.onstart = () => setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.speak(utterance);
  };

  // Authentic audioUrl playback with Web Speech API fallback
  const handleToggleAudio = () => {
    if (isPlayingAudio) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      setIsPlayingAudio(false);
      return;
    }

    if (mantra?.audioUrl) {
      try {
        if (!audioRef.current || audioRef.current.src !== mantra.audioUrl) {
          if (audioRef.current) {
            audioRef.current.pause();
          }
          const audio = new Audio(mantra.audioUrl);
          audio.onplay = () => setIsPlayingAudio(true);
          audio.onpause = () => setIsPlayingAudio(false);
          audio.onended = () => setIsPlayingAudio(false);
          audio.onerror = () => {
            audioRef.current = null;
            speakWebSpeechRecitation();
          };
          audioRef.current = audio;
        }
        audioRef.current
          .play()
          .then(() => setIsPlayingAudio(true))
          .catch(() => {
            audioRef.current = null;
            speakWebSpeechRecitation();
          });
        return;
      } catch {
        audioRef.current = null;
      }
    }

    speakWebSpeechRecitation();
  };

  const L = (en, hi) => (isHindi ? hi : en);
  const pickLang = (obj) =>
    isHindi ? obj?.hi || obj?.en || "" : obj?.en || obj?.hi || "";
  const typeKey = String(mantra?.type || "").toLowerCase();
  const typeHub =
    typeKey === "stotra"
      ? { path: "/library/stotra", label: L("Stotras", "स्तोत्र") }
      : typeKey === "sukti" || typeKey === "sukta"
        ? { path: "/library/sukti", label: L("Suktas", "सूक्त") }
        : { path: "/library/mantra", label: L("Mantras", "मंत्र") };

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--veda-cream-100)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 animate-pulse" role="status" aria-live="polite">
          <div className="h-4 w-56 rounded bg-[#F1E6CF]" />
          <div className="mt-8 h-10 w-2/3 rounded bg-[#F1E6CF]" />
          <div className="mt-3 h-5 w-1/2 rounded bg-[#F1E6CF]" />
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 h-[360px] rounded-[16px] bg-[var(--veda-surface)] border border-[#E3D3B3]" />
            <div className="lg:col-span-4 h-[280px] rounded-[16px] bg-[var(--veda-surface)] border border-[#E3D3B3]" />
          </div>
          <span className="sr-only">{L("Loading…", "लोड हो रहा है…")}</span>
        </div>
      </div>
    );
  }

  if (!mantra) {
    return (
      <div className="min-h-screen bg-[var(--veda-cream-100)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-5">
          <Breadcrumb
            items={[
              { label: L("Home", "होम"), path: "/" },
              { label: L("Mantra & Stotra", "मंत्र एवं स्तोत्र"), path: "/library/mantra-stotra" },
              { label: L("Not found", "नहीं मिला") },
            ]}
          />
        </div>
        <div className="max-w-xl mx-auto px-4 py-16 text-center">
          <span className="font-serif text-[40px] text-[var(--veda-gold-500)]" aria-hidden="true">ॐ</span>
          <h1 className="mt-2 font-serif text-[28px] font-bold text-[var(--veda-red-800)]">
            {L("We couldn't find this text", "यह पाठ नहीं मिला")}
          </h1>
          <p className="mt-3 text-[15px] text-[#6B5A4A] leading-relaxed">
            {L(
              "The link may be outdated, or the text may have moved. Search the collection to find it.",
              "संभवतः लिंक पुराना है या पाठ का स्थान बदल गया है। संग्रह में खोजें।",
            )}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <PrimaryButton to={`/library/mantra-stotra?search=${encodeURIComponent(String(slug || "").replace(/-/g, " "))}`}>
              {L("Search the collection", "संग्रह में खोजें")}
            </PrimaryButton>
            <SecondaryButton to="/library/mantra-stotra">{L("All mantras & stotras", "सम्पूर्ण संग्रह")}</SecondaryButton>
          </div>
        </div>
      </div>
    );
  }

  const verseList =
    Array.isArray(mantra.verses) && mantra.verses.length > 0
      ? mantra.verses
      : [];
  const hinglishSummary =
    mantra.hinglishTranslation ||
    verseList[0]?.meaningHinglish ||
    HINGLISH_GUIDES[mantra.slug] ||
    "";
  const hasPerVerseHinglish = verseList.some(
    (v) => v?.meaningHinglish && String(v.meaningHinglish).trim() !== ""
  );
  const isMultiVerse = verseList.length > 1;

  const heroImageUrl = resolveLibraryImage(
    [
      mantra.resolvedFeaturedImage,
      mantra.featuredImage,
      mantra.branch?.resolvedImageUrl,
      mantra.branch?.imageKey,
    ],
    `${mantra.deity?.en || ""} ${mantra.slug || ""}`,
    mantra.categoryLabel?.en || mantra.type,
    DEFAULT_ALTAR_FALLBACK
  );

  const primaryTitle = isHindi
    ? (mantra.title?.hi || mantra.titleHi || mantra.title?.en || "")
    : (mantra.title?.en || mantra.titleEn || mantra.title?.hi || "");
  const secondaryTitle = isHindi ? mantra.title?.en : mantra.title?.hi;
  const showSecondaryTitle =
    secondaryTitle &&
    secondaryTitle.trim().toLowerCase() !== String(primaryTitle).trim().toLowerCase();
  const displaySubtitle = isHindi
    ? (mantra.subtitle?.hi || mantra.subtitleHi || mantra.subtitle?.en || "")
    : (mantra.subtitle?.en || mantra.subtitleEn || mantra.subtitle?.hi || "");

  const deityHubPath = mantra.branchSlug
    ? `/library/mantra-stotra?deity=${encodeURIComponent(mantra.branchSlug)}`
    : null;
  const deityHubLabel = isHindi
    ? mantra.branch?.name || mantra.deity?.hi || mantra.branchSlug
    : mantra.branch?.enName || mantra.deity?.en || mantra.branch?.name || mantra.branchSlug;

  const CANON_DEFS = [
    ["rishi", "Rishi (Seer)", "ऋषि"],
    ["chhandas", "Chhandas (Metre)", "छन्द"],
    ["devata", "Devata (Deity)", "देवता"],
    ["beejam", "Beejam (Seed)", "बीजम्"],
    ["shakti", "Shakti (Power)", "शक्ति"],
    ["keelakam", "Keelakam (Pin)", "कीलकम्"],
  ];
  const canonFields = CANON_DEFS.map(([key, en, hi]) => ({
    key,
    label: L(en, hi),
    data: mantra.canonAnga?.[key],
  })).filter((f) => String(f.data?.hi || "").trim() || String(f.data?.en || "").trim());

  const VIDHI_DEFS = [
    ["bestDay", "Best day", "शुभ दिवस"],
    ["muhurat", "Best time", "शुभ मुहूर्त"],
    ["direction", "Facing direction", "दिशा"],
    ["asana", "Asana (seat)", "आसन"],
    ["mala", "Mala (beads)", "जप माला"],
    ["sankhya", "Prescribed count", "जप संख्या"],
    ["samagri", "Offerings (samagri)", "पूजन सामग्री"],
  ];
  const vidhiFields = VIDHI_DEFS.map(([key, en, hi]) => ({
    key,
    label: L(en, hi),
    data: mantra.vidhi?.[key],
    wide: key === "samagri",
  })).filter((f) => String(f.data?.hi || "").trim() || String(f.data?.en || "").trim());

  const benefits = Array.isArray(mantra.benefits) ? mantra.benefits : [];
  const hasRemedy = mantra.astrologicalRemedy && String(mantra.astrologicalRemedy).trim() !== "";

  const quickFacts = [
    { label: L("Type", "प्रकार"), value: pickLang(mantra.categoryLabel) || typeHub.label, Icon: Sparkles },
    { label: L("Deity", "देवता"), value: pickLang(mantra.canonAnga?.devata) || pickLang(mantra.deity), Icon: Flame },
    { label: L("Rishi", "ऋषि"), value: pickLang(mantra.canonAnga?.rishi), Icon: Award },
    { label: L("Metre", "छन्द"), value: pickLang(mantra.canonAnga?.chhandas), Icon: Bell },
    { label: L("Source", "स्रोत"), value: mantra.sourceRef, Icon: BookOpen },
    {
      label: isMultiVerse ? L("Verses", "श्लोक") : L("Japa count", "जप संख्या"),
      value: isMultiVerse ? String(verseList.length) : pickLang(mantra.vidhi?.sankhya) || mantra.count,
      Icon: RotateCcw,
    },
  ].filter((q) => q.value && String(q.value).trim());

  const verseFontClass =
    fontSize === "xlarge"
      ? "text-[24px] sm:text-[28px] leading-[1.9]"
      : fontSize === "large"
        ? "text-[20px] sm:text-[24px] leading-[1.85]"
        : "text-[17px] sm:text-[20px] leading-[1.8]";

  const seoTitle = `${mantra.title?.hi || mantra.title?.en} (${mantra.title?.en || mantra.title?.hi}) — पाठ, अन्वय एवं विधि | Veda Library`;
  const seoDescription = `${mantra.title?.hi || mantra.title?.en} का संपूर्ण शुद्ध पाठ, देवता: ${mantra.deity?.hi || mantra.deity?.en || "भगवान"}, अर्थ, विधि, विनियोग एवं फलश्रुति।`;
  const canonicalUrl = `/library/mantra-stotra/${mantra.slug}`;
  const jsonLdSchema = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "होम (Home)", item: "https://library.vedastructure.com/" },
        { "@type": "ListItem", position: 2, name: "मंत्र व स्तोत्र (Mantra & Stotra)", item: "https://library.vedastructure.com/library/mantra-stotra" },
        { "@type": "ListItem", position: 3, name: mantra.title?.hi || mantra.title?.en, item: `https://library.vedastructure.com${canonicalUrl}` },
      ],
    },
    {
      "@type": "CreativeWork",
      name: mantra.title?.hi,
      alternateName: mantra.title?.en,
      description: seoDescription,
      inLanguage: ["sa", "hi", "en"],
      genre: "Stotram / Mantra",
      url: `https://library.vedastructure.com${canonicalUrl}`,
      about: { "@type": "Thing", name: mantra.deity?.hi || "वैदिक देवता" },
      publisher: { "@type": "Organization", name: "Veda Library", url: "https://library.vedastructure.com/" },
    },
  ];

  const navItems = [
    { href: "#text", label: L("Text", "पाठ") },
    canonFields.length ? { href: "#shadanga", label: L("Shadanga", "षडङ्ग") } : null,
    vidhiFields.length ? { href: "#vidhi", label: L("Japa Vidhi", "जप विधि") } : null,
    benefits.length ? { href: "#benefits", label: L("Benefits", "फलश्रुति") } : null,
    { href: "#source", label: L("Source", "स्रोत") },
    relatedMantras.length ? { href: "#related", label: L("Related", "सम्बन्धित") } : null,
  ].filter(Boolean);

  const MeaningBlock = ({ tone, heading, text, devanagari }) => (
    <div
      className={`rounded-[12px] border px-4 py-3 ${
        tone === "hi" ? "bg-[#FFF1D6] border-[#F0DDB4]" : tone === "en" ? "bg-[var(--veda-surface)] border-[#E3D3B3]" : "bg-[var(--veda-cream-150)] border-[#E3D3B3]"
      }`}
    >
      <p className="text-[12px] font-bold uppercase tracking-wider text-[#8A5A00]">{heading}</p>
      <p className={`mt-1 text-[15px] leading-[1.75] text-[var(--veda-ink-700)] ${devanagari ? "font-devanagari" : ""}`}>{text}</p>
    </div>
  );

  const renderMeanings = (hi, en, hinglish) => {
    const blocks = [];
    if ((langMode === "both" || langMode === "hi") && hi)
      blocks.push(<MeaningBlock key="hi" tone="hi" heading={L("Hindi meaning", "हिन्दी भावार्थ")} text={hi} devanagari />);
    if ((langMode === "both" || langMode === "en") && en)
      blocks.push(<MeaningBlock key="en" tone="en" heading={L("English meaning", "अंग्रेज़ी अर्थ")} text={en} />);
    if ((langMode === "both" || langMode === "hinglish") && hinglish)
      blocks.push(<MeaningBlock key="hg" tone="hg" heading={L("Hinglish guide", "हिंग्लिश व्याख्या")} text={hinglish} />);
    return blocks.length ? <div className="space-y-2.5">{blocks}</div> : null;
  };

  const SanskritLines = ({ text }) => (
    <div className={`font-shloka font-semibold text-center text-[var(--veda-ink-900)] select-text ${verseFontClass}`}>
      {String(text || "")
        .split("\n")
        .filter((l) => l.trim())
        .map((line, i) => (
          <div key={i} dangerouslySetInnerHTML={{ __html: formatSanskritRichText(line) }} />
        ))}
    </div>
  );

  const singleHi = mantra.keyVerse?.meaningHi || verseList[0]?.meaningHi || mantra.hindiTranslation || mantra.meaningHi || "";
  const singleEn = mantra.keyVerse?.meaningEn || verseList[0]?.meaningEn || mantra.englishTranslation || mantra.meaningEn || "";
  const transliteration = mantra.keyVerse?.transliteration || mantra.transliteration || "";

  const japaPct = Math.min(100, Math.round((japaCount / japaTarget) * 100));
  const ringR = 52;
  const ringC = 2 * Math.PI * ringR;

  const iconBtn =
    "inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-full border text-[14px] font-semibold transition-colors cursor-pointer";

  return (
    <div className="bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)]">
      <SEO title={seoTitle} description={seoDescription} canonical={canonicalUrl} schema={jsonLdSchema} />

      {toastMsg && (
        <div className="fixed top-[calc(var(--site-header-height,4rem)+0.75rem)] left-1/2 -translate-x-1/2 z-50" role="status">
          <div className="px-4 py-2.5 rounded-full bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] shadow-xl text-[14px] font-semibold font-devanagari">
            {toastMsg}
          </div>
        </div>
      )}

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#FBEFD5] border-b border-[#E3D3B3]">
        <div className="absolute inset-y-0 right-0 w-full md:w-[58%]" aria-hidden="true">
          <img
            src={bannerMantraSunrise}
            onError={handleImageError(heroImageUrl)}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,#FBEFD5_0%,rgba(251,239,213,0.85)_18%,rgba(251,239,213,0)_42%)]" />
          <div className="md:hidden absolute inset-0 bg-gradient-to-b from-black/52 via-black/42 to-black/58" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-3 pb-5 md:pt-5 md:pb-14 min-h-[195px] md:min-h-0 flex flex-col justify-center">
          <Breadcrumb
            onDarkMobile
            items={[
              { label: L("Home", "होम"), path: "/" },
              { label: L("Mantra & Stotra", "मंत्र एवं स्तोत्र"), path: "/library/mantra-stotra" },
              { label: typeHub.label, path: typeHub.path },
              { label: primaryTitle },
            ]}
          />
          <div className="mt-3 md:mt-6 max-w-[660px]">
            <h1 className="font-serif text-[26px] sm:text-[38px] font-bold text-[var(--veda-cream-50)] md:text-[var(--veda-red-800)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] md:drop-shadow-none leading-[1.2] md:leading-[1.1]">
              {primaryTitle}
            </h1>
            {showSecondaryTitle && (
              <p className="mt-1 md:mt-1.5 font-devanagari text-[18px] sm:text-[24px] font-semibold text-[#FCE8B8] md:text-[#A0522D] drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)] md:drop-shadow-none">
                {secondaryTitle}
              </p>
            )}
            {displaySubtitle && (
              <p className="mt-1.5 md:mt-2.5 text-[14px] sm:text-[16px] text-white/95 md:text-[var(--veda-ink-700)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] md:drop-shadow-none leading-snug md:leading-relaxed max-w-xl">
                {displaySubtitle}
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleToggleAudio}
                aria-pressed={isPlayingAudio}
                className={`inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full border text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  isPlayingAudio
                    ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white"
                    : "bg-[var(--veda-cream-150)] border-[var(--veda-gold-500)] text-[var(--veda-red-800)] hover:bg-[#F7E5B7]"
                }`}
              >
                <Headphones className="w-4 h-4" aria-hidden="true" />
                {isPlayingAudio ? L("Stop Audio", "रोकें") : L("Audio", "ऑडियो")}
              </button>
              <button
                type="button"
                onClick={handleToggleBookmark}
                aria-pressed={bookmarked}
                className={`inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full border text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  bookmarked
                    ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white"
                    : "bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]"
                }`}
              >
                {bookmarked ? <BookmarkCheck className="w-4 h-4" aria-hidden="true" /> : <Bookmark className="w-4 h-4" aria-hidden="true" />}
                {bookmarked ? L("Bookmarked", "सहेजा गया") : L("Bookmark", "बुकमार्क")}
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full border bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)] text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                {L("Share", "साझा करें")}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full border bg-[var(--veda-surface)] border-[#E3D3B3] text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)] text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                {L("Print", "प्रिंट")}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK FACTS */}
      {quickFacts.length > 0 && (
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-4 md:-mt-7 relative z-10">
          <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {quickFacts.map(({ label, value, Icon }) => (
              <div key={label} className="rounded-[12px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-3.5 shadow-[0_2px_8px_rgba(120,60,10,0.06)]">
                <dt className="flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-wide text-[#8A5A00]">
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {label}
                </dt>
                <dd className="mt-1 text-[14px] font-semibold text-[var(--veda-ink-900)] leading-normal line-clamp-2" title={String(value)}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <div className="mt-8">
        <InPageNav items={navItems} label={L("On this page", "इस पृष्ठ पर")} />
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-8 space-y-8 min-w-0">
            {/* READER */}
            <section id="text" className="scroll-mt-32 relative pt-4">
              <div className="rounded-[16px] border-2 border-[var(--veda-gold-500)]/70 bg-[var(--veda-surface)] shadow-[0_4px_16px_rgba(120,60,10,0.08)] overflow-visible">
                {/* Centered maroon pill badge */}
                <div className="flex justify-center -mt-4">
                  <span className="inline-flex items-center px-5 py-1 rounded-full bg-[var(--veda-red-800)] text-white font-devanagari text-[13.5px] font-bold shadow-xs">
                    ॥ {L("मूल पाठ", "मूल मंत्र")} ॥
                  </span>
                </div>

                {/* Language & Font controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 pt-4 pb-3 border-b border-[#EFE3CB]">
                  <div role="group" aria-label={L("Meaning language", "अर्थ की भाषा")} className="inline-flex items-center p-1 rounded-full bg-[var(--veda-cream-150)] border border-[#E3D3B3]">
                    {[
                      { id: "hi", label: L("Hindi", "हिन्दी") },
                      { id: "en", label: "English" },
                      { id: "hinglish", label: "Hinglish" },
                      { id: "both", label: L("All", "सभी") },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={langMode === opt.id}
                        onClick={() => setLangMode(opt.id)}
                        className={`min-h-[30px] px-3 rounded-full text-[12.5px] font-semibold transition-colors cursor-pointer ${
                          langMode === opt.id ? "bg-[var(--veda-red-800)] text-white" : "text-[var(--veda-red-800)] hover:bg-[#F7E5B7]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <div role="group" aria-label={L("Text size", "अक्षर आकार")} className="inline-flex items-center p-1 rounded-full bg-[var(--veda-cream-150)] border border-[#E3D3B3]">
                    {[
                      { id: "normal", label: "A", cls: "text-[12px]" },
                      { id: "large", label: "A", cls: "text-[15px]" },
                      { id: "xlarge", label: "A", cls: "text-[18px]" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={fontSize === opt.id}
                        aria-label={`${L("Text size", "अक्षर आकार")} ${opt.id}`}
                        onClick={() => setFontSize(opt.id)}
                        className={`w-7 h-7 rounded-full font-serif font-bold transition-colors cursor-pointer ${opt.cls} ${
                          fontSize === opt.id ? "bg-[var(--veda-red-800)] text-white" : "text-[var(--veda-red-800)] hover:bg-[#F7E5B7]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="px-4 sm:px-8 py-6">
                  {isMultiVerse ? (
                    <ol className="space-y-5">
                      {verseList.map((v, vIdx) => (
                        <li key={v.verseNo ?? vIdx} className="rounded-[14px] border border-[#F0DDB4] bg-[#FFFCF5] p-4 sm:p-6">
                          <p className="flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-wider text-[#8A5A00]">
                            <span className="w-6 h-6 rounded-full bg-[var(--veda-red-800)] text-white inline-flex items-center justify-center text-[12px]">
                              {v.verseNo ?? vIdx + 1}
                            </span>
                            {L("Verse", "श्लोक")}
                          </p>
                          <div className="mt-3">
                            <SanskritLines text={v.sanskrit} />
                          </div>
                          {v.transliteration && langMode !== "hi" && (
                            <p className="mt-2 text-center italic text-[14px] text-[#6B5A4A] whitespace-pre-line">{v.transliteration}</p>
                          )}
                          <div className="mt-4">{renderMeanings(v.meaningHi, v.meaningEn, v.meaningHinglish)}</div>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <div>
                      <div className="rounded-[14px] border border-[#F0DDB4] bg-[#FFFCF5] px-4 py-6 sm:py-8">
                        <SanskritLines text={mantra.keyVerse?.sanskrit || verseList[0]?.sanskrit || ""} />
                        {transliteration && langMode !== "hi" && (
                          <p className="mt-3 text-center italic text-[14.5px] text-[#6B5A4A] whitespace-pre-line">{transliteration}</p>
                        )}
                      </div>
                      <div className="mt-4">{renderMeanings(singleHi, singleEn, hinglishSummary)}</div>
                    </div>
                  )}

                  {isMultiVerse && (langMode === "both" || langMode === "hinglish") && hinglishSummary && !hasPerVerseHinglish && (
                    <div className="mt-5">
                      <MeaningBlock tone="hg" heading={L("Hinglish guide", "हिंग्लिश व्याख्या")} text={hinglishSummary} />
                    </div>
                  )}

                  {/* Built-in audio & action bar matching reference */}
                  <div className="mt-6 pt-4 border-t border-[#EFE3CB] flex flex-wrap items-center justify-between gap-3">
                    {mantra.audioUrl ? (
                      <audio controls src={mantra.audioUrl} className="w-full sm:w-auto sm:flex-1 h-10" />
                    ) : (
                      <button
                        type="button"
                        onClick={handleToggleAudio}
                        className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[var(--veda-cream-150)] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[13.5px] font-semibold hover:bg-[#F7E5B7] cursor-pointer"
                      >
                        <span className="w-7 h-7 rounded-full bg-[var(--veda-red-800)] text-white inline-flex items-center justify-center">
                          {isPlayingAudio ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                        </span>
                        {isPlayingAudio ? L("Playing recitation…", "पाठ चल रहा है…") : L("Play Recitation", "सस्वर पाठ सुनें")}
                      </button>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyAll}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#E3D3B3] bg-[var(--veda-cream-150)] text-[var(--veda-red-800)] text-[13px] font-semibold hover:border-[var(--veda-gold-500)] cursor-pointer"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? L("Copied", "कॉपी हुआ") : L("Copy Text", "कॉपी करें")}
                      </button>
                      <button
                        type="button"
                        onClick={handleShare}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#E3D3B3] bg-[var(--veda-cream-150)] text-[var(--veda-red-800)] text-[13px] font-semibold hover:border-[var(--veda-gold-500)] cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        {L("Share", "साझा करें")}
                      </button>
                      <button
                        type="button"
                        onClick={handleToggleBookmark}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#E3D3B3] bg-[var(--veda-cream-150)] text-[var(--veda-red-800)] text-[13px] font-semibold hover:border-[var(--veda-gold-500)] cursor-pointer"
                      >
                        {bookmarked ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                        {bookmarked ? L("Saved", "सहेजा") : L("Bookmark", "बुकमार्क")}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SHADANGA */}
            {canonFields.length > 0 && (
              <section id="shadanga" className="scroll-mt-32 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[var(--veda-red-800)] text-white text-[13px] font-bold inline-flex items-center justify-center shrink-0">1</span>
                  <h2 className="font-serif text-[22px] sm:text-[24px] font-bold text-[var(--veda-red-800)]">
                    {L("Shadanga — The Six Limbs", "षडङ्ग विनियोग")}
                  </h2>
                </div>
                <p className="mt-1.5 text-[14.5px] text-[#6B5A4A]">
                  {L("Traditionally recalled before beginning japa.", "जप आरम्भ करने से पहले इनका स्मरण किया जाता है।")}
                </p>
                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {canonFields.map((f, i) => {
                    const pv = pickLang(f.data);
                    const sv = isHindi ? f.data?.en : f.data?.hi;
                    return (
                      <div key={f.key} className="rounded-[12px] border border-[#E3D3B3] bg-[#FFFCF5] p-4">
                        <dt className="flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-wide text-[#8A5A00]">
                          <span className="w-6 h-6 rounded-full bg-[#FFE9B0] text-[var(--veda-red-800)] inline-flex items-center justify-center text-[12px]">{i + 1}</span>
                          {f.label}
                        </dt>
                        <dd className="mt-2 font-devanagari text-[15px] font-semibold text-[var(--veda-ink-900)] leading-snug">{pv}</dd>
                        {sv && sv.trim().toLowerCase() !== String(pv).trim().toLowerCase() && (
                          <dd className="mt-0.5 text-[13px] text-[#6B5A4A]">{sv}</dd>
                        )}
                      </div>
                    );
                  })}
                </dl>
              </section>
            )}

            {/* VIDHI / CHANTING GUIDE */}
            {vidhiFields.length > 0 && (
              <section id="vidhi" className="scroll-mt-32 relative pt-3">
                <div className="rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-cream-150)] p-5 sm:p-7">
                  <span className="inline-flex items-center px-4 py-1 rounded-full bg-[var(--veda-red-800)] text-white text-[13px] font-bold -mt-9 mb-3 shadow-xs">
                    {L("Chanting Guide", "जप विधि")}
                  </span>
                  <h2 className="font-serif text-[22px] sm:text-[24px] font-bold text-[var(--veda-red-800)]">{L("Japa Vidhi", "जप एवं पाठ विधि")}</h2>
                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 divide-y divide-[#F0DDB4] sm:divide-y-0">
                  {vidhiFields.map((f) => {
                    const pv = pickLang(f.data);
                    const sv = isHindi ? f.data?.en : f.data?.hi;
                    return (
                      <div key={f.key} className={`py-3 sm:border-b sm:border-[#F0DDB4] ${f.wide ? "sm:col-span-2" : ""}`}>
                        <dt className="text-[13px] font-semibold text-[#8A5A00]">{f.label}</dt>
                        <dd className="mt-0.5 font-devanagari text-[15px] text-[var(--veda-ink-900)]">{pv}</dd>
                        {sv && sv.trim().toLowerCase() !== String(pv).trim().toLowerCase() && (
                          <dd className="text-[13px] text-[#6B5A4A]">{sv}</dd>
                        )}
                      </div>
                    );
                  })}
                </dl>
                </div>
              </section>
            )}

            {/* BENEFITS */}
            {benefits.length > 0 && (
              <section id="benefits" className="scroll-mt-32 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[var(--veda-red-800)] text-white text-[13px] font-bold inline-flex items-center justify-center shrink-0">2</span>
                  <h2 className="font-serif text-[22px] sm:text-[24px] font-bold text-[var(--veda-red-800)]">{L("Benefits of Recitation", "पाठ के लाभ")}</h2>
                </div>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {benefits.map((b, idx) => {
                    const pv = pickLang(b.text);
                    const cat = pickLang(b.category);
                    return (
                      <li key={idx} className="rounded-[12px] border border-[#F0DDB4] bg-[#FFF1D6]/60 p-4">
                        {cat && (
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[var(--veda-red-800)] text-white text-[12px] font-bold">{cat}</span>
                        )}
                        <p className="mt-2 font-devanagari text-[15px] leading-relaxed text-[var(--veda-ink-900)]">{pv}</p>
                      </li>
                    );
                  })}
                </ul>
                {hasRemedy && (
                  <div className="mt-4 rounded-[12px] border-l-4 border-[var(--veda-gold-500)] bg-[var(--veda-cream-150)] px-4 py-3">
                    <p className="flex items-center gap-1.5 text-[13px] font-bold text-[var(--veda-red-800)]">
                      <Compass className="w-4 h-4" aria-hidden="true" /> {L("Jyotish remedy", "ज्योतिषीय उपाय")}
                    </p>
                    <p className="mt-1 font-devanagari text-[15px] leading-relaxed text-[var(--veda-ink-900)]">{mantra.astrologicalRemedy}</p>
                  </div>
                )}
              </section>
            )}
            {!benefits.length && hasRemedy && (
              <section className="rounded-[16px] border border-[#E3D3B3] border-l-4 border-l-[var(--veda-gold-500)] bg-[var(--veda-surface)] p-5 sm:p-7">
                <h2 className="flex items-center gap-2 font-serif text-[22px] font-bold text-[var(--veda-red-800)]">
                  <Compass className="w-5 h-5" aria-hidden="true" /> {L("Jyotish remedy", "ज्योतिषीय उपाय")}
                </h2>
                <p className="mt-2 font-devanagari text-[15px] leading-relaxed text-[var(--veda-ink-900)]">{mantra.astrologicalRemedy}</p>
              </section>
            )}

            {/* SOURCE */}
            <section id="source" className="scroll-mt-32 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[var(--veda-red-800)] text-white text-[13px] font-bold inline-flex items-center justify-center shrink-0">3</span>
                <h2 className="font-serif text-[22px] sm:text-[24px] font-bold text-[var(--veda-red-800)]">{L("Source & Citation", "स्रोत एवं संदर्भ")}</h2>
              </div>
              <dl className="mt-4 divide-y divide-[#F0DDB4] text-[14.5px]">
                {[
                  [L("Text", "पाठ"), primaryTitle],
                  [L("Citation", "शास्त्र संदर्भ"), mantra.sourceRef],
                  [L("Tradition", "परम्परा"), pickLang(mantra.categoryLabel)],
                  [L("Seer (Rishi)", "ऋषि"), pickLang(mantra.canonAnga?.rishi)],
                  [L("Deity", "देवता"), pickLang(mantra.canonAnga?.devata) || pickLang(mantra.deity)],
                  [L("Metre", "छन्द"), pickLang(mantra.canonAnga?.chhandas)],
                ]
                  .filter(([, v]) => v && String(v).trim())
                  .map(([k, v]) => (
                    <div key={k} className="grid grid-cols-3 gap-3 py-2.5">
                      <dt className="font-semibold text-[#6B5A4A]">{k}</dt>
                      <dd className="col-span-2 text-[var(--veda-ink-900)] font-devanagari">{v}</dd>
                    </div>
                  ))}
              </dl>
              <p className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] text-[var(--veda-ink-900)]">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                {L("Reviewed by the Veda Library editorial board", "वेद लाइब्रेरी सम्पादकीय मण्डल द्वारा समीक्षित")}
              </p>
            </section>
          </div>

          {/* SIDEBAR */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-[88px]">
            {/* Contents Card (matching Reference Image 1) */}
            <div className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-hidden shadow-[0_2px_8px_rgba(120,60,10,0.06)]">
              <div className="bg-[var(--veda-red-800)] px-4 py-3 text-white font-serif text-[17px] font-bold">
                {L("Contents", "विषय-सूची")}
              </div>
              <ul className="divide-y divide-[#F0DDB4]">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-[14px] font-medium text-[var(--veda-ink-700)] hover:bg-[var(--veda-cream-150)] hover:text-[var(--veda-red-800)] transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--veda-gold-500)] shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[16px] border border-[var(--veda-gold-500)]/70 bg-[var(--veda-surface)] p-5 text-center shadow-[0_6px_18px_rgba(120,60,10,0.08)]">
              <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#8A5A00]">{L("Japa counter", "जप गणना")}</p>
              <button
                type="button"
                onClick={handleJapaTap}
                aria-label={L(`Count one chant. ${japaCount} of ${japaTarget}`, `एक जप गिनें। ${japaTarget} में से ${japaCount}`)}
                className={`relative mt-3 mx-auto block w-[148px] h-[148px] rounded-full cursor-pointer transition-transform ${justTapped ? "scale-95" : "hover:scale-[1.02]"}`}
              >
                <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
                  <circle cx="60" cy="60" r={ringR} fill="#FFF1D6" stroke="#F0DDB4" strokeWidth="8" />
                  <circle
                    cx="60" cy="60" r={ringR} fill="none" stroke="#7E0F15" strokeWidth="8" strokeLinecap="round"
                    strokeDasharray={ringC} strokeDashoffset={ringC - (ringC * japaPct) / 100}
                    style={{ transition: "stroke-dashoffset 200ms ease" }}
                  />
                </svg>
                <span className="relative flex flex-col items-center justify-center h-full">
                  <span className="font-serif text-[38px] font-bold text-[var(--veda-red-800)] leading-none">{japaCount}</span>
                  <span className="mt-1 text-[12.5px] text-[#6B5A4A]">/ {japaTarget}</span>
                </span>
              </button>
              <p className="mt-2 text-[13px] text-[#6B5A4A]">{L("Tap the circle for each chant", "हर जप पर गोले को दबाएँ")}</p>
              <div className="mt-3 flex items-center justify-center gap-2" role="group" aria-label={L("Target", "लक्ष्य")}>
                {[11, 21, 54, 108].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={japaTarget === n}
                    onClick={() => { setJapaTarget(n); setJapaCount(0); }}
                    className={`min-h-[32px] px-3 rounded-full border text-[13px] font-semibold cursor-pointer ${
                      japaTarget === n ? "bg-[var(--veda-red-800)] border-[var(--veda-red-800)] text-white" : "bg-[var(--veda-cream-150)] border-[#E3D3B3] text-[var(--veda-red-800)]"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-[13px] text-[#6B5A4A] border-t border-[#F0DDB4] pt-3">
                <span>{L("Malas done", "पूर्ण माला")}: <strong className="text-[var(--veda-ink-900)]">{malasDone}</strong></span>
                <span className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setJapaSound((s) => !s)}
                    aria-label={japaSound ? L("Mute bell", "घंटी बंद") : L("Unmute bell", "घंटी चालू")}
                    className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-[#F7E5B7] text-[var(--veda-red-800)] cursor-pointer"
                  >
                    {japaSound ? <Volume2 className="w-4 h-4" aria-hidden="true" /> : <VolumeX className="w-4 h-4" aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setJapaCount(0); setMalasDone(0); }}
                    aria-label={L("Reset counter", "गणना रीसेट करें")}
                    className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-[#F7E5B7] text-[var(--veda-red-800)] cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  </button>
                </span>
              </div>
            </div>

            <div className="rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-5">
              <h2 className="font-serif text-[18px] font-bold text-[var(--veda-red-800)]">{L("Explore more", "और देखें")}</h2>
              <ul className="mt-3 space-y-1">
                {[
                  deityHubPath ? { to: deityHubPath, label: L(`More for ${deityHubLabel}`, `${deityHubLabel} — और पाठ`) } : null,
                  { to: typeHub.path, label: L(`All ${typeHub.label}`, `सभी ${typeHub.label}`) },
                  { to: "/library/mantra-stotra", label: L("Full collection", "सम्पूर्ण संग्रह") },
                  { to: "/library/veda", label: L("The Four Vedas", "चार वेद") },
                ]
                  .filter(Boolean)
                  .map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="flex items-center justify-between min-h-[40px] px-2 -mx-2 rounded-[10px] text-[14.5px] font-semibold text-[var(--veda-ink-900)] hover:bg-[#FFF1D6] hover:text-[var(--veda-red-800)]">
                        <span className="truncate">{l.label}</span>
                        <ChevronRight className="w-4 h-4 text-[#B8893A] shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
              </ul>
              {Array.isArray(mantra.tags) && mantra.tags.length > 0 && (
                <div className="mt-4 pt-4 border-t border-[#F0DDB4] flex flex-wrap gap-2">
                  {mantra.tags.slice(0, 8).map((t) => (
                    <Link
                      key={t}
                      to={`/library/mantra-stotra?tag=${encodeURIComponent(t)}`}
                      className="inline-flex items-center gap-1 min-h-[30px] px-3 rounded-full bg-[var(--veda-cream-150)] border border-[#E3D3B3] text-[12.5px] font-semibold text-[#6B5A4A] hover:text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]"
                    >
                      <Tag className="w-3 h-3" aria-hidden="true" />
                      {t}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* RELATED */}
      {relatedMantras.length > 0 && (
        <section id="related" className="scroll-mt-32 border-t border-[#E3D3B3] bg-[var(--veda-cream-150)]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-14">
            <OrnateHeading
              title={L("You may also chant", "ये पाठ भी करें")}
              action={<GoldLink to={typeHub.path}>{L(`All ${typeHub.label}`, `सभी ${typeHub.label}`)}</GoldLink>}
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedMantras.map((rel) => {
                const relImg = resolveLibraryImage(
                  [rel.resolvedFeaturedImage, rel.featuredImage, rel.branch?.resolvedImageUrl, rel.branch?.imageKey],
                  `${rel.deity?.en || ""} ${rel.slug || ""}`,
                  rel.categoryLabel?.en || rel.type,
                  DEFAULT_ALTAR_FALLBACK
                );
                const relTitle = isHindi ? rel.title?.hi || rel.title?.en : rel.title?.en || rel.title?.hi;
                return (
                  <Link
                    key={rel.id}
                    to={`/library/mantra-stotra/${rel.slug}`}
                    className="group flex flex-col rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] overflow-hidden hover:border-[var(--veda-gold-500)] hover:shadow-[0_10px_24px_rgba(120,60,10,0.12)] transition-[color,background-color,border-color,box-shadow,transform]"
                  >
                    <div className="relative h-36 overflow-hidden bg-[var(--veda-ink-900)]">
                      <img
                        src={relImg}
                        onError={handleImageError(DEFAULT_ALTAR_FALLBACK)}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 text-[13px] font-semibold text-white drop-shadow">
                        <Flame className="w-3.5 h-3.5 text-[#F4C95D]" aria-hidden="true" />
                        {pickLang(rel.deity)}
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="font-serif text-[17px] font-bold text-[var(--veda-red-800)] leading-snug! line-clamp-2">{relTitle}</h3>
                      <p className="mt-1 text-[13.5px] text-[#6B5A4A] line-clamp-2">{pickLang(rel.subtitle)}</p>
                      <span className="mt-auto pt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--veda-red-800)]">
                        {L("Read", "पाठ करें")} <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
