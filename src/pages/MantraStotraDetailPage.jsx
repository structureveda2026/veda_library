import React, { useState, useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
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
  Bell
} from "lucide-react";
import {
  MANTRAS_STOTRAS_LIST,
} from "../data/mantraStotraData.js";
import { FALLBACK_BLOG_CATEGORIES, FALLBACK_BLOGS } from "../data/blogFallbackData.js";
import AstromantraSidebar from "../components/blog/AstromantraSidebar.jsx";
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

// Web Audio API Temple Bell Chime
function playTempleChime(freq = 528, count = 1) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playTone = (frequency, delay = 0, duration = 1.4) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency, now + delay);
      gain.gain.setValueAtTime(0.001, now + delay);
      gain.gain.linearRampToValueAtTime(0.28, now + delay + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + duration);
    };

    if (count >= 108) {
      playTone(528, 0.0, 1.8);
      playTone(660, 0.15, 2.0);
      playTone(792, 0.3, 2.4);
    } else {
      playTone(freq, 0, 1.2);
    }
  } catch {
    // AudioContext not supported
  }
}

export default function MantraStotraDetailPage() {
  const { isHindi } = useLanguage();
  const { slug } = useParams();
  const navigate = useNavigate();

  const [mantra, setMantra] = useState(null);
  const [relatedMantras, setRelatedMantras] = useState([]);
  const [loading, setLoading] = useState(true);

  // UI state
  const [fontSize, setFontSize] = useState("large"); // "normal", "large", "xlarge"
  const [langMode, setLangMode] = useState("both"); // "both", "hi", "en", "hinglish"
  const [copied, setCopied] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioRef = useRef(null);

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

  // Spacebar trigger for Japa Mala Chanting
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space" && e.target.tagName !== "INPUT" && e.target.tagName !== "TEXTAREA") {
        e.preventDefault();
        handleJapaTap();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [japaCount, japaTarget, japaSound]);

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

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center p-8">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-3 border-[#FFD21F] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="font-serif text-sm font-bold text-[#111111]">
            {isHindi ? "पावन मंत्र एवं स्तोत्र लोड हो रहा है..." : "Loading Sacred Mantra & Stotra..."}
          </p>
        </div>
      </div>
    );
  }

  if (!mantra) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center p-8">
        <div className="bg-white rounded-2xl border border-[#E5E5E5] p-8 text-center max-w-md space-y-4 shadow-sm">
          <BookOpen className="w-12 h-12 text-[#D9A441] mx-auto opacity-60" />
          <h2 className="font-serif text-xl font-bold text-[#111111]">
            {isHindi ? "मंत्र या स्तोत्र नहीं मिला" : "Mantra Not Found"}
          </h2>
          <p className="text-xs text-[#555555]">
            {isHindi
              ? "संभवतः यह लिंक अमान्य है अथवा इसे किसी अन्य स्थान पर स्थानांतरित किया गया है।"
              : "This link may be invalid or the mantra may have been moved."}
          </p>
          <Link
            to="/library/mantra-stotra"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-bold text-xs shadow-xs cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isHindi ? "समस्त मंत्र व स्तोत्र संग्रह देखें" : "View All Mantras & Stotras"}</span>
          </Link>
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
    mantra.keyVerse?.meaningHi ||
    "";
  const hasPerVerseHinglish = verseList.some(
    (v) => v?.meaningHinglish && String(v.meaningHinglish).trim() !== ""
  );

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
    ? mantra.title?.hi || mantra.title?.en
    : mantra.title?.en || mantra.title?.hi;
  const secondaryTitle = isHindi ? mantra.title?.en : mantra.title?.hi;
  const showSecondaryTitle =
    secondaryTitle &&
    secondaryTitle.trim().toLowerCase() !==
      String(primaryTitle || "").trim().toLowerCase();

  const branchNavPath = mantra.branchSlug
    ? `/library/${mantra.categorySlug || mantra.type || "mantra"}/${mantra.branchSlug}`
    : null;
  const branchNavLabel = isHindi
    ? mantra.branch?.name || mantra.deity?.hi || mantra.branchSlug
    : mantra.branch?.enName || mantra.deity?.en || mantra.branch?.name || mantra.branchSlug;

  const canonFields = [
    {
      key: "rishi",
      label: isHindi ? "१. ऋषि (Sage / Revealer)" : "1. Sage (Rishi)",
      accent: "border-t-[#D9A441]",
      labelColor: "text-[#D9A441]",
      data: mantra.canonAnga?.rishi,
    },
    {
      key: "chhandas",
      label: isHindi ? "२. छन्द (Metre / Rhythm)" : "2. Metre (Chhandas)",
      accent: "border-t-[#FFD21F]",
      labelColor: "text-[#555555]",
      data: mantra.canonAnga?.chhandas,
    },
    {
      key: "devata",
      label: isHindi ? "३. देवता (Presiding Deity)" : "3. Deity (Devata)",
      accent: "border-t-[#D9A441]",
      labelColor: "text-[#D9A441]",
      data: mantra.canonAnga?.devata,
    },
    {
      key: "beejam",
      label: isHindi ? "४. बीजम् (Sonic Seed)" : "4. Sonic Seed (Beejam)",
      accent: "border-t-[#FFD21F]",
      labelColor: "text-[#555555]",
      data: mantra.canonAnga?.beejam,
    },
    {
      key: "shakti",
      label: isHindi ? "५. शक्ति (Primal Energy)" : "5. Primal Energy (Shakti)",
      accent: "border-t-[#D9A441]",
      labelColor: "text-[#D9A441]",
      data: mantra.canonAnga?.shakti,
    },
    {
      key: "keelakam",
      label: isHindi ? "६. कीलकम् (Auspicious Pin)" : "6. Auspicious Pin (Keelakam)",
      accent: "border-t-[#FFD21F]",
      labelColor: "text-[#555555]",
      data: mantra.canonAnga?.keelakam,
    },
  ].filter(
    (f) =>
      (f.data?.hi && String(f.data.hi).trim() !== "") ||
      (f.data?.en && String(f.data.en).trim() !== "")
  );

  const vidhiFields = [
    {
      key: "bestDay",
      label: isHindi ? "शुभ दिवस (Best Day):" : "Best Day:",
      accent: "border-t-[#D9A441]",
      data: mantra.vidhi?.bestDay,
    },
    {
      key: "muhurat",
      label: isHindi ? "शुभ मुहूर्त (Auspicious Timing):" : "Auspicious Timing (Muhurat):",
      accent: "border-t-[#FFD21F]",
      data: mantra.vidhi?.muhurat,
    },
    {
      key: "direction",
      label: isHindi ? "शुभ दिशा (Direction):" : "Auspicious Direction (Disha):",
      accent: "border-t-[#D9A441]",
      data: mantra.vidhi?.direction,
    },
    {
      key: "asana",
      label: isHindi ? "पवित्र आसन (Sacred Asana):" : "Sacred Asana (Seat):",
      accent: "border-t-[#FFD21F]",
      data: mantra.vidhi?.asana,
    },
    {
      key: "mala",
      label: isHindi ? "जप माला (Chanting Beads):" : "Rosary (Japa Mala):",
      accent: "border-t-[#D9A441]",
      data: mantra.vidhi?.mala,
    },
    {
      key: "sankhya",
      label: isHindi ? "अनुष्ठान जप संख्या (Prescribed Count):" : "Prescribed Count (Japa Sankhya):",
      accent: "border-t-[#FFD21F]",
      data: mantra.vidhi?.sankhya,
    },
    {
      key: "samagri",
      label: isHindi ? "पूजन सामग्री (Samagri):" : "Sacred Offerings (Samagri):",
      accent: "border-t-[#D9A441]",
      data: mantra.vidhi?.samagri,
      wide: true,
    },
  ].filter(
    (f) =>
      (f.data?.hi && String(f.data.hi).trim() !== "") ||
      (f.data?.en && String(f.data.en).trim() !== "")
  );

  // Font size class mapping
  const verseFontClass =
    fontSize === "xlarge"
      ? "text-xl sm:text-2xl leading-loose"
      : fontSize === "large"
      ? "text-lg sm:text-xl leading-relaxed"
      : "text-base sm:text-lg leading-normal";

  const seoTitle = `${mantra.title?.hi || mantra.title?.en} (${mantra.title?.en || mantra.title?.hi}) — पाठ, अन्वय एवं विधि | Veda Library`;
  const seoDescription = `${mantra.title?.hi || mantra.title?.en} का संपूर्ण शुद्ध पाठ, देवता: ${mantra.deity?.hi || mantra.deity?.en || "भगवान"}, अर्थ, विधि, विनियोग एवं फलश्रुति।`;
  const canonicalUrl = `/library/mantra-stotra/${mantra.slug}`;

  const jsonLdSchema = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "होम (Home)",
          item: "https://library.vedastructure.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "मंत्र व स्तोत्र (Mantra & Stotra)",
          item: "https://library.vedastructure.com/stotram/all",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: mantra.title.hi,
          item: `https://library.vedastructure.com${canonicalUrl}`,
        },
      ],
    },
    {
      "@type": "CreativeWork",
      name: mantra.title.hi,
      alternateName: mantra.title.en,
      description: seoDescription,
      inLanguage: ["sa", "hi", "en"],
      genre: "Stotram / Mantra",
      url: `https://library.vedastructure.com${canonicalUrl}`,
      about: {
        "@type": "Thing",
        name: mantra.deity?.hi || "वैदिक देवता",
      },
      publisher: {
        "@type": "Organization",
        name: "Veda Library",
        url: "https://library.vedastructure.com/",
      },
    },
    {
      "@type": "ItemPage",
      name: seoTitle,
      url: `https://library.vedastructure.com${canonicalUrl}`,
    },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonical={canonicalUrl}
        schema={jsonLdSchema}
      />
      {/* 1. Sacred Breadcrumb Navigation */}
      <div className="bg-white border-b border-[#E5E5E5] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <nav className="flex items-center gap-2 text-[#555555] font-medium truncate">
            <Link
              to="/library"
              className="hover:text-[#D9A441] transition-colors flex items-center gap-1 cursor-pointer flex-shrink-0"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{isHindi ? "होम" : "Home"}</span>
            </Link>
            <span>›</span>
            <Link
              to="/library/mantra-stotra"
              className="hover:text-[#D9A441] transition-colors cursor-pointer flex-shrink-0"
            >
              {isHindi ? "मंत्र व स्तोत्र" : "Mantra & Stotra"}
            </Link>
            {branchNavPath && (
              <>
                <span>›</span>
                <Link
                  to={branchNavPath}
                  className="hover:text-[#D9A441] transition-colors cursor-pointer flex-shrink-0 truncate max-w-[160px]"
                >
                  {branchNavLabel}
                </Link>
              </>
            )}
            <span>›</span>
            <span className="text-[#111111] font-bold truncate">
              {primaryTitle}
            </span>
          </nav>

          <div className="hidden sm:flex items-center gap-4">
            {branchNavPath && (
              <Link
                to={branchNavPath}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#555555] hover:text-[#D9A441] transition-colors"
              >
                <span>{branchNavLabel}</span>
              </Link>
            )}
            <Link
              to="/library/mantra-stotra"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] hover:text-[#D9A441] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isHindi ? "संग्रह सूची" : "Back to Hub"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Hero Title Section */}
      <section className="relative overflow-hidden bg-[#170e07] text-white border-b border-amber-900/60 py-6 sm:py-8 lg:py-10 px-3.5 sm:px-6 lg:px-8 shadow-xl">
        {/* Real Deity / Sacred Altar Banner Image with 80-85% Opacity and Luminous Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImageUrl}
            onError={handleImageError(DEFAULT_ALTAR_FALLBACK)}
            alt={primaryTitle || "Vedic Mantra & Stotra"}
            className="w-full h-full object-cover object-center opacity-80 sm:opacity-85 scale-102 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140b05] via-[#1c1108]/60 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-[#140b05]/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-4">
          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#FFD21F] text-[#111111] font-bold text-[11px] uppercase tracking-wider shadow-xs">
              {isHindi ? (mantra.categoryLabel?.hi || mantra.category) : (mantra.categoryLabel?.en || mantra.categoryLabel?.hi || mantra.category)}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#C62828] text-white font-bold text-[11px] flex items-center gap-1 shadow-xs">
              <Flame className="w-3.5 h-3.5 text-white" />
              {isHindi ? (mantra.deity?.hi || mantra.deity?.en) : (mantra.deity?.en || mantra.deity?.hi)}
            </span>
            {verseList.length > 1 && (
              <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white font-bold text-[11px] backdrop-blur-xs">
                {verseList.length} {isHindi ? "श्लोक" : "Verses"}
              </span>
            )}
            <span className="text-white/40">•</span>
            <span className="text-amber-200/90 text-xs flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#FFD21F]" />
              {mantra.readTime}
            </span>
            <span className="text-amber-200/90 text-xs flex items-center gap-1">
              <Eye className="w-3 h-3 text-[#FFD21F]" />
              {mantra.viewsCount?.toLocaleString()} {isHindi ? "साधक" : "practitioners"}
            </span>
          </div>

          {/* Titles */}
          <div>
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
              {primaryTitle}
            </h1>
            {showSecondaryTitle && (
              <p className="font-sans text-base sm:text-lg font-medium text-amber-200 mt-2">
                {secondaryTitle}
              </p>
            )}
            {(mantra.subtitle?.hi || mantra.subtitle?.en) && (
              <p className="text-xs sm:text-sm text-amber-100/90 max-w-3xl mt-2 leading-relaxed">
                {isHindi ? (mantra.subtitle?.hi || mantra.subtitle?.en) : (mantra.subtitle?.en || mantra.subtitle?.hi)}
              </p>
            )}
          </div>

          {/* Reading & Control Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/20">
            {/* Language Mode Toggle: 3 Mandatory Languages */}
            <div className="flex items-center gap-1.5 bg-white border border-[#E5E5E5] rounded-xl p-0.5 text-xs shadow-2xs">
              {[
                { id: "both", label: isHindi ? "त्रिविध (All)" : "All Views" },
                { id: "hi", label: isHindi ? "हिन्दी" : "Hindi" },
                { id: "en", label: "English" },
                { id: "hinglish", label: isHindi ? "सरल हिंग्लिश" : "Hinglish" }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setLangMode(opt.id)}
                  className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                    langMode === opt.id ? "bg-[#FFD21F] text-[#111111]" : "text-[#555555] hover:bg-stone-50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Quick Actions (Copy, Share, Audio) */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleAudio}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isPlayingAudio
                    ? "bg-[#FFD21F] text-[#111111] shadow-xs animate-pulse"
                    : "bg-white border border-[#E5E5E5] text-[#111111] hover:bg-stone-50"
                }`}
              >
                {isPlayingAudio ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>{isHindi ? "ध्वनि तरंग..." : "Playing..."}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-[#D9A441]" />
                    <span>{isHindi ? "सस्वर पाठ" : "Audio Chanting"}</span>
                  </>
                )}
              </button>

              <button
                onClick={handleCopyAll}
                className="px-3 py-1.5 rounded-xl bg-white border border-[#E5E5E5] text-xs font-bold text-[#111111] hover:bg-stone-50 transition-colors flex items-center gap-1 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">{isHindi ? "कॉपी हो गया!" : "Copied!"}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#D9A441]" />
                    <span>{isHindi ? "कॉपी करें" : "Copy"}</span>
                  </>
                )}
              </button>

              <button
                onClick={handleShare}
                className="p-2 rounded-xl bg-white border border-[#E5E5E5] text-[#111111] hover:bg-stone-50 transition-colors cursor-pointer"
                title={isHindi ? "मंत्र साझा करें" : "Share Mantra"}
              >
                <Share2 className="w-4 h-4 text-[#D9A441]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main 70/30 Content Layout */}
      <div className="max-w-7xl mx-auto px-[0.3rem] sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Main Content: 8 Columns */}
          <main className="lg:col-span-8 space-y-8">
            {/* 3.1: 6-Fold Vedic Canon (मन्त्र षडङ्ग विधान) Visual Table */}
            {canonFields.length > 0 && (
              <section className="bg-white rounded-xl sm:rounded-2xl border border-[#E5E5E5] px-3 sm:px-6 py-4 sm:p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#FFD21F] text-[#111111] flex items-center justify-center font-bold text-xs">
                      ॐ
                    </span>
                    <div>
                      <h2 className="font-serif font-bold text-[#111111] text-base">
                        {isHindi ? "मंत्र षडङ्ग विधान" : "6-Fold Vedic Canon (Shadanga Vidhana)"}
                      </h2>
                      <p className="text-[11px] text-[#555555] font-sans">
                        {isHindi
                          ? "किसी भी वैदिक मंत्र की साधना से पूर्व षडंग विनियोग का स्मरण अनिवार्य है"
                          : "Remembering the 6-Fold Vedic Canon is essential prior to mantra practice"}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFD21F] text-[#111111]">
                    {isHindi ? "षडङ्ग न्यास" : "Shadanga Nyasa"}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {canonFields.map((field) => {
                    const primaryVal = isHindi
                      ? field.data?.hi || field.data?.en
                      : field.data?.en || field.data?.hi;
                    const secondaryVal = isHindi ? field.data?.en : field.data?.hi;
                    const showSecondary =
                      secondaryVal &&
                      secondaryVal.trim().toLowerCase() !==
                        String(primaryVal || "").trim().toLowerCase();

                    return (
                      <div
                        key={field.key}
                        className={`bg-white p-3.5 rounded-xl border border-[#E5E5E5] border-t-2 ${field.accent} shadow-2xs`}
                      >
                        <span
                          className={`text-[10px] uppercase font-bold tracking-wider ${field.labelColor} block`}
                        >
                          {field.label}
                        </span>
                        <strong className="font-devanagari text-sm font-bold text-[#111111] block mt-1">
                          {primaryVal}
                        </strong>
                        {showSecondary && (
                          <span className="text-[10px] text-[#555555] font-sans">
                            {secondaryVal}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* 3.2: Resonant Devanagari Altar Box (मूल श्लोक एवं पाठ) */}
            <section className="bg-white rounded-2xl border border-[#E5E5E5] border-t-4 border-t-[#D9A441] border-l-4 border-l-[#D9A441] px-3.5 sm:px-8 py-5 sm:py-8 shadow-xs relative overflow-hidden">
              <div className="absolute top-2 right-3 text-7xl font-devanagari text-black/5 select-none pointer-events-none">
                ॐ
              </div>

              {/* Altar Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E5E5]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD21F] text-[#111111] text-[11px] font-bold shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
                  <span>॥ ॐ श्री परमात्मने नमः ॥</span>
                </span>
                <span className="text-xs font-serif font-bold text-[#D9A441] select-none">
                  ॥ ॐ ॥
                </span>
              </div>

              {/* Native Audio Player when audioUrl is available */}
              {mantra.audioUrl && (
                <div className="mt-4 p-3 rounded-xl bg-stone-50 border border-[#E5E5E5] space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#111111]">
                    <span className="flex items-center gap-1.5">
                      <Volume2 className="w-3.5 h-3.5 text-[#D9A441]" />
                      <span>{isHindi ? "सस्वर ऑडियो पाठ" : "Sacred Audio Recitation"}</span>
                    </span>
                  </div>
                  <audio
                    controls
                    src={mantra.audioUrl}
                    className="w-full h-9"
                  />
                </div>
              )}

              {/* Multi-Verse Stotra / Sukta Reader OR Single Mantra Reader (Pure Devanagari Sanskrit) */}
              {verseList.length > 1 ? (
                <div className="py-6 space-y-6">
                  {verseList.map((v, vIdx) => (
                    <div
                      key={v.verseNo ?? vIdx}
                      className="rounded-2xl border border-[#E5E5E5] bg-stone-50/40 p-4 sm:p-6 space-y-4"
                    >
                      <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-2">
                        <span className="text-xs font-serif font-bold text-[#D9A441]">
                          {isHindi ? `॥ श्लोक ${v.verseNo ?? vIdx + 1} ॥` : `Verse ${v.verseNo ?? vIdx + 1}`}
                        </span>
                      </div>

                      <div className="text-center font-devanagari font-bold text-[#111111] tracking-wide select-text leading-[1.8] font-serif">
                        {(v.sanskrit || "").split("\n").map((line, lIdx) => (
                          <div key={lIdx} className={`${verseFontClass} my-1.5`}>
                            {line.split(/([।॥])/).map((seg, sIdx) => {
                              if (seg === "।" || seg === "॥") {
                                return (
                                  <span key={sIdx} className="text-[#D9A441] font-bold px-1 select-none">
                                    {seg}
                                  </span>
                                );
                              }
                              return <span key={sIdx}>{seg}</span>;
                            })}
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-[#E5E5E5] space-y-3">
                        {(langMode === "both" || langMode === "hi") && v.meaningHi && (
                          <div className="space-y-1 bg-white rounded-xl p-3.5 border border-[#E5E5E5]">
                            <h4 className="font-devanagari font-bold text-[#111111] text-xs flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#FFD21F]" />
                              <span>{isHindi ? "हिन्दी भावार्थ:" : "Hindi Purport:"}</span>
                            </h4>
                            <p className="font-devanagari text-xs sm:text-sm text-[#111111] leading-relaxed">
                              {v.meaningHi}
                            </p>
                          </div>
                        )}

                        {(langMode === "both" || langMode === "en") && v.meaningEn && (
                          <div className="space-y-1 bg-white rounded-xl p-3.5 border border-[#E5E5E5]">
                            <h4 className="font-sans font-bold text-[#111111] text-xs flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#D9A441]" />
                              <span>{isHindi ? "अंग्रेजी अनुवाद:" : "English Translation:"}</span>
                            </h4>
                            <p className="font-sans text-xs sm:text-sm text-[#555555] leading-relaxed">
                              {v.meaningEn}
                            </p>
                          </div>
                        )}

                        {(langMode === "both" || langMode === "hinglish") && v.meaningHinglish && (
                          <div className="space-y-1 bg-white rounded-xl p-3.5 border border-[#E5E5E5]">
                            <h4 className="font-sans font-bold text-[#111111] text-xs flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#C62828]" />
                              <span>{isHindi ? "सरल हिंग्लिश व्याख्या:" : "Hinglish Guide:"}</span>
                            </h4>
                            <p className="font-sans text-xs sm:text-sm text-[#111111] leading-relaxed font-medium">
                              {v.meaningHinglish}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  <div className="text-center text-[#D9A441] text-sm font-serif select-none font-bold">
                    ॥ इति ॥
                  </div>

                  {(langMode === "both" || langMode === "hinglish") && hinglishSummary && !hasPerVerseHinglish && (
                    <div className="space-y-1.5 bg-stone-50 rounded-xl p-4 border border-[#E5E5E5]">
                      <h4 className="font-sans font-bold text-[#111111] text-xs sm:text-sm flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#C62828]" />
                        <span>{isHindi ? "सरल हिंग्लिश व्याख्या (Youth & Global Learner Guide):" : "Hinglish Guide (Youth & Global Learners):"}</span>
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-[#111111] leading-relaxed pt-1 font-medium">
                        {hinglishSummary}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* Central Sanskrit Verse (Pure Authentic Devanagari) */}
                  <div className="py-8 text-center space-y-3">
                    <div className="font-devanagari font-bold text-[#111111] tracking-wide select-text leading-[1.8] font-serif">
                      {(mantra.keyVerse?.sanskrit || verseList[0]?.sanskrit || "").split("\n").map((line, lIdx) => (
                        <div key={lIdx} className={`${verseFontClass} my-1.5`}>
                          {line.split(/([।॥])/).map((seg, sIdx) => {
                            if (seg === "।" || seg === "॥") {
                              return (
                                <span key={sIdx} className="text-[#D9A441] font-bold px-1 select-none">
                                  {seg}
                                </span>
                              );
                            }
                            return <span key={sIdx}>{seg}</span>;
                          })}
                        </div>
                      ))}
                    </div>

                    <div className="text-center text-[#D9A441] text-sm font-serif select-none pt-2 font-bold">
                      ॥ इति ॥
                    </div>
                  </div>

                  {/* Trilingual Purports (Hindi, English, Hinglish) */}
                  <div className="pt-6 border-t border-[#E5E5E5] space-y-4">
                    {(langMode === "both" || langMode === "hi") && (mantra.keyVerse?.meaningHi || verseList[0]?.meaningHi) && (
                      <div className="space-y-1.5 bg-stone-50 rounded-xl p-4 border border-[#E5E5E5]">
                        <h4 className="font-devanagari font-bold text-[#111111] text-xs sm:text-sm flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#FFD21F]" />
                          <span>{isHindi ? "विस्तृत हिन्दी भावार्थ (Hindi Purport):" : "Hindi Purport:"}</span>
                        </h4>
                        <p className="font-devanagari text-xs sm:text-sm text-[#111111] leading-relaxed pt-1">
                          {mantra.keyVerse?.meaningHi || verseList[0]?.meaningHi}
                        </p>
                      </div>
                    )}

                    {(langMode === "both" || langMode === "en") && (mantra.keyVerse?.meaningEn || verseList[0]?.meaningEn) && (
                      <div className="space-y-1.5 bg-stone-50 rounded-xl p-4 border border-[#E5E5E5]">
                        <h4 className="font-sans font-bold text-[#111111] text-xs sm:text-sm flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#D9A441]" />
                          <span>{isHindi ? "अंग्रेजी अनुवाद (English Philosophical Translation):" : "English Philosophical Translation:"}</span>
                        </h4>
                        <p className="font-sans text-xs sm:text-sm text-[#555555] leading-relaxed pt-1">
                          {mantra.keyVerse?.meaningEn || verseList[0]?.meaningEn}
                        </p>
                      </div>
                    )}

                    {(langMode === "both" || langMode === "hinglish") && hinglishSummary && (
                      <div className="space-y-1.5 bg-stone-50 rounded-xl p-4 border border-[#E5E5E5]">
                        <h4 className="font-sans font-bold text-[#111111] text-xs sm:text-sm flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#C62828]" />
                          <span>{isHindi ? "सरल हिंग्लिश व्याख्या (Youth & Global Learner Guide):" : "Hinglish Guide (Youth & Global Learners):"}</span>
                        </h4>
                        <p className="font-sans text-xs sm:text-sm text-[#111111] leading-relaxed pt-1 font-medium">
                          {hinglishSummary}
                        </p>
                      </div>
                    )}
                  </div>
                </>
              )}
            </section>

            {/* 3.25: Comprehensive Source & Bibliographic Reference Card */}
            <section className="bg-white rounded-2xl border border-[#E5E5E5] px-3 sm:px-6 py-4 sm:py-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#D9A441]" />
                  <h3 className="font-serif font-bold text-[#111111] text-base">
                    {isHindi ? "स्रोत, संस्करण एवं संदर्भ विवरण" : "Source & Bibliographic Reference"}
                  </h3>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFD21F] text-[#111111] border border-[#FFD21F]">
                  {isHindi ? "प्रामाणिक श्रुति / स्मृति" : "Authentic Shruti / Smriti"}
                </span>
              </div>

              <div className="border border-[#E5E5E5] rounded-xl overflow-hidden shadow-2xs bg-white">
                <table className="w-full text-xs font-devanagari divide-y divide-[#E5E5E5]">
                  <tbody className="divide-y divide-[#E5E5E5]">
                    <tr className="bg-[#F9F9F9]">
                      <td className="px-3.5 py-2.5 font-bold text-[#555555] w-1/3 shrink-0">{isHindi ? "मूल ग्रंथ / संहिता" : "Scriptural Source"}</td>
                      <td className="px-3.5 py-2.5 text-[#111111] font-bold">{primaryTitle}</td>
                    </tr>
                    {mantra.sourceRef && (
                      <tr>
                        <td className="px-3.5 py-2.5 font-bold text-[#555555]">{isHindi ? "शास्त्र संदर्भ" : "Canonical Citation"}</td>
                        <td className="px-3.5 py-2.5 text-[#111111] font-semibold">{mantra.sourceRef}</td>
                      </tr>
                    )}
                    <tr>
                      <td className="px-3.5 py-2.5 font-bold text-[#555555]">{isHindi ? "शाखा / परंपरा" : "Tradition / Shakha"}</td>
                      <td className="px-3.5 py-2.5 text-[#111111]">
                        {isHindi
                          ? (mantra.categoryLabel?.hi || mantra.categoryLabel?.en || "सनातन वैदिक परंपरा")
                          : (mantra.categoryLabel?.en || mantra.categoryLabel?.hi || "Sanatana Vedic Tradition")}
                      </td>
                    </tr>
                    <tr className="bg-[#F9F9F9]">
                      <td className="px-3.5 py-2.5 font-bold text-[#555555]">{isHindi ? "सूक्त / श्लोक संदर्भ" : "Verse Reference"}</td>
                      <td className="px-3.5 py-2.5 text-[#111111] font-semibold">
                        {isHindi
                          ? (mantra.subtitle?.hi || mantra.subtitle?.en || "—")
                          : (mantra.subtitle?.en || mantra.subtitle?.hi || "—")}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3.5 py-2.5 font-bold text-[#555555]">{isHindi ? "ऋषि (Seer)" : "Seer (Rishi)"}</td>
                      <td className="px-3.5 py-2.5 text-[#111111]">
                        {isHindi
                          ? (mantra.canonAnga?.rishi?.hi || mantra.canonAnga?.rishi?.en || "वैदिक ऋषि")
                          : (mantra.canonAnga?.rishi?.en || mantra.canonAnga?.rishi?.hi || "Vedic Seer")}
                      </td>
                    </tr>
                    <tr className="bg-[#F9F9F9]">
                      <td className="px-3.5 py-2.5 font-bold text-[#555555]">{isHindi ? "देवता (Presiding Deity)" : "Presiding Deity"}</td>
                      <td className="px-3.5 py-2.5 text-[#C62828] font-bold">
                        {isHindi
                          ? (mantra.canonAnga?.devata?.hi || mantra.deity?.hi || mantra.deity?.en)
                          : (mantra.canonAnga?.devata?.en || mantra.deity?.en || mantra.deity?.hi)}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3.5 py-2.5 font-bold text-[#555555]">{isHindi ? "छन्द (Vedic Metre)" : "Vedic Metre"}</td>
                      <td className="px-3.5 py-2.5 text-[#D9A441] font-bold">
                        {isHindi
                          ? (mantra.canonAnga?.chhandas?.hi || mantra.canonAnga?.chhandas?.en || "अनुष्टुप् / त्रिष्टुप्")
                          : (mantra.canonAnga?.chhandas?.en || mantra.canonAnga?.chhandas?.hi || "Anushtubh / Trishtubh")}
                      </td>
                    </tr>
                    <tr className="bg-[#F9F9F9]">
                      <td className="px-3.5 py-2.5 font-bold text-[#555555]">{isHindi ? "समीक्षक एवं संपादन" : "Editorial Review"}</td>
                      <td className="px-3.5 py-2.5 text-[#111111] font-semibold flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{isHindi ? "Veda Library Editorial Board (विद्वत परिषद द्वारा सत्यापित)" : "Veda Library Editorial Board (Scholarly Verified)"}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 3.3: Interactive 108 Digital Japa Counter on Reading Page */}
            <section className="bg-white rounded-2xl border border-[#E5E5E5] border-t-4 border-t-[#D9A441] px-3.5 sm:px-6 py-5 sm:py-6 shadow-xs relative overflow-hidden space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E5E5E5]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#FFD21F] text-[#111111] flex items-center justify-center font-bold text-sm shadow-2xs">
                    ॐ
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base text-[#111111]">
                      {isHindi ? "साधना जप काउंटर" : "Sacred Japa Mala Counter"}
                    </h3>
                    <p className="text-xs text-[#555555] font-sans">
                      {isHindi
                        ? "मंत्र का श्रद्धापूर्वक पाठ करते हुए यहाँ क्लिक करके जप संकल्प पूर्ण करें"
                        : "Click here while chanting with devotion to complete your Japa resolution"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setJapaSound((p) => !p)}
                    title={japaSound ? (isHindi ? "मंदिर घंटी ध्वनि चालू है" : "Chime sound enabled") : (isHindi ? "ध्वनि म्यूट है" : "Sound muted")}
                    className="p-2 rounded-xl border border-[#E5E5E5] hover:border-[#D9A441] bg-white text-[#111111] hover:bg-stone-50 transition-colors cursor-pointer"
                  >
                    {japaSound ? <Volume2 className="w-4 h-4 text-[#D9A441]" /> : <VolumeX className="w-4 h-4 text-[#555555]" />}
                  </button>
                  {japaCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setJapaCount(0)}
                      title={isHindi ? "माला रीसेट करें" : "Reset Rosary"}
                      className="px-3 py-1.5 rounded-xl border border-[#E5E5E5] hover:border-[#D9A441] bg-white text-xs font-bold text-[#111111] hover:bg-stone-50 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isHindi ? "रीसेट" : "Reset"}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Target presets */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-bold text-[#555555]">{isHindi ? "संकल्प लक्ष्य:" : "Target:"}</span>
                  {[11, 21, 54, 108].map((target) => (
                    <button
                      key={target}
                      type="button"
                      onClick={() => {
                        setJapaTarget(target);
                        setJapaCount(0);
                      }}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        japaTarget === target
                          ? "bg-[#FFD21F] text-[#111111] border border-[#FFD21F] shadow-2xs font-extrabold"
                          : "bg-white text-[#555555] border border-[#E5E5E5] hover:border-[#D9A441]"
                      }`}
                    >
                      {target} {isHindi ? "जप" : "chants"}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 text-xs font-bold">
                  {malasDone > 0 && (
                    <span className="px-3 py-1 rounded-xl bg-stone-50 border border-[#E5E5E5] text-[#111111] flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-[#D9A441]" />
                      <span>{isHindi ? "पूर्ण माला: " : "Completed Malas: "}<strong className="text-[#D9A441]">{malasDone}</strong></span>
                    </span>
                  )}
                  <span className="px-3 py-1 rounded-xl bg-stone-50 border border-[#E5E5E5] text-[#111111]">
                    {isHindi ? "प्रगति: " : "Progress: "}<strong className="text-[#C62828]">{Math.min(100, Math.round((japaCount / japaTarget) * 100))}%</strong>
                  </span>
                </div>
              </div>

              {/* SVG Ring & Big Bead Tap Area */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-2">
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      className="stroke-[#E5E5E5] fill-none"
                      strokeWidth="7"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      className="stroke-[#FFD21F] transition-all duration-300 ease-out fill-none"
                      strokeWidth="7"
                      strokeDasharray={2 * Math.PI * 42}
                      strokeDashoffset={(2 * Math.PI * 42) * (1 - japaCount / japaTarget)}
                      strokeLinecap="round"
                    />
                  </svg>

                  <div className="absolute text-center flex flex-col items-center justify-center">
                    <span className={`text-3xl font-extrabold font-mono text-[#111111] leading-none transition-transform ${justTapped ? "scale-110" : ""}`}>
                      {japaCount}
                    </span>
                    <span className="text-[10px] font-bold text-[#555555] uppercase mt-0.5">
                      / {japaTarget}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center sm:items-start gap-2.5">
                  <button
                    type="button"
                    onClick={handleJapaTap}
                    className="px-8 py-3.5 rounded-2xl bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-serif text-base font-bold shadow-md hover:shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer border border-[#D9A441]"
                  >
                    <Sparkles className="w-4 h-4 text-[#C62828]" />
                    <span>{isHindi ? "॥ ॐ जपें (+१) ॥" : "॥ Chant Om (+1) ॥"}</span>
                  </button>

                  <p className="text-xs text-[#555555] font-devanagari">
                    {isHindi ? (
                      <>टैप करें अथवा कीबोर्ड का <strong>Spacebar</strong> दबाएँ</>
                    ) : (
                      <>Tap bead or press <strong>Spacebar</strong></>
                    )}
                  </p>
                </div>
              </div>

              {/* Toast banner on completion */}
              {toastMsg && (
                <div className="p-3.5 rounded-xl bg-[#FFD21F]/15 border border-[#FFD21F] text-center font-serif text-xs sm:text-sm font-bold text-[#111111] animate-bounce">
                  {toastMsg}
                </div>
              )}
            </section>

            {/* 3.4: Sadhana Vidhi & Rules (साधना एवं जप विधान) */}
            {vidhiFields.length > 0 && (
              <section className="bg-white rounded-2xl border border-[#E5E5E5] p-5 sm:p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
                  <h3 className="font-serif font-bold text-[#111111] text-base flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#D9A441]" />
                    <span>{isHindi ? "शास्त्रीय साधना विधान" : "Prescribed Sadhana Vidhi & Rules"}</span>
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFD21F] text-[#111111]">
                    {isHindi ? "शास्त्र सम्मत" : "Scripturally Prescribed"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                  {vidhiFields.map((vf, vIdx) => {
                    const primaryVal = isHindi
                      ? vf.data?.hi || vf.data?.en
                      : vf.data?.en || vf.data?.hi;
                    const secondaryVal = isHindi ? vf.data?.en : vf.data?.hi;
                    const showSecondary =
                      secondaryVal &&
                      secondaryVal.trim().toLowerCase() !==
                        String(primaryVal || "").trim().toLowerCase();

                    return (
                      <div
                        key={vf.key}
                        className={`p-3 rounded-xl bg-white border border-[#E5E5E5] border-t-2 ${vf.accent} ${vf.wide ? "sm:col-span-2" : ""}`}
                      >
                        <strong className="text-[#111111] font-bold block">
                          {vIdx + 1}. {vf.label}
                        </strong>
                        <p className="text-[#111111] font-devanagari mt-0.5">
                          {primaryVal}
                        </p>
                        {showSecondary && (
                          <p className="text-[#555555] font-sans text-[11px]">
                            {secondaryVal}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* 3.5: 4-Dimensional Falashruti (फलश्रुति एवं कल्याणकारी लाभ) */}
            {mantra.benefits && mantra.benefits.length > 0 && (
              <section className="bg-white rounded-2xl border border-[#E5E5E5] p-5 sm:p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
                  <h3 className="font-serif font-bold text-[#111111] text-base flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#D9A441]" />
                    <span>{isHindi ? "फलश्रुति एवं आध्यात्मिक लाभ" : "Spiritual & Karmic Benefits (Falashruti)"}</span>
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFD21F] text-[#111111]">
                    {isHindi ? "फलश्रुति" : "Benefits"}
                  </span>
                </div>

                <div className="space-y-3">
                  {mantra.benefits.map((b, idx) => {
                    const primaryBenefit = isHindi
                      ? b.text?.hi || b.text?.en
                      : b.text?.en || b.text?.hi;
                    const secondaryBenefit = isHindi ? b.text?.en : b.text?.hi;
                    const showSecondary =
                      secondaryBenefit &&
                      secondaryBenefit.trim().toLowerCase() !==
                        String(primaryBenefit || "").trim().toLowerCase();

                    return (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-stone-50 border border-[#E5E5E5] space-y-1"
                      >
                        <span className="inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-[#FFD21F] text-[#111111]">
                          {isHindi ? (b.category?.hi || b.category?.en) : (b.category?.en || b.category?.hi)}
                        </span>
                        <p className="font-devanagari text-xs sm:text-sm text-[#111111] leading-relaxed font-semibold">
                          {primaryBenefit}
                        </p>
                        {showSecondary && (
                          <p className="font-sans text-xs text-[#555555] leading-relaxed">
                            {secondaryBenefit}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* 3.55: Astrological Remedy & Planetary Guidance */}
            {mantra.astrologicalRemedy && String(mantra.astrologicalRemedy).trim() !== "" && (
              <section className="bg-white rounded-2xl border border-[#E5E5E5] border-t-4 border-t-[#D9A441] p-5 sm:p-6 shadow-xs space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
                  <h3 className="font-serif font-bold text-[#111111] text-base flex items-center gap-2">
                    <Compass className="w-4 h-4 text-[#D9A441]" />
                    <span>{isHindi ? "ज्योतिषीय उपाय एवं ग्रह शांति" : "Astrological Remedy & Planetary Guidance"}</span>
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFD21F] text-[#111111]">
                    {isHindi ? "ज्योतिष फल" : "Jyotish Upaya"}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#111111] font-devanagari leading-relaxed">
                  {mantra.astrologicalRemedy}
                </p>
              </section>
            )}

            {/* 3.6: Related Sacred Mantras & Stotras */}
            {relatedMantras.length > 0 && (
              <section className="space-y-4 pt-4 border-t border-[#E5E5E5]">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-bold text-[#111111] text-base flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-[#D9A441]" />
                    <span>{isHindi ? "संबंधित मंत्र एवं स्तोत्र" : "Related Mantras & Stotras"}</span>
                  </h3>
                  <Link
                    to="/library/mantra-stotra"
                    className="text-xs font-bold text-[#111111] hover:text-[#D9A441] flex items-center gap-1 transition-colors"
                  >
                    <span>{isHindi ? "सम्पूर्ण संग्रह" : "View All"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedMantras.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/library/mantra-stotra/${rel.slug}`}
                      className="group bg-white rounded-2xl border border-[#E5E5E5] p-4 hover:border-[#D9A441] hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFD21F] text-[#111111] inline-block">
                          {isHindi ? (rel.deity?.hi || rel.deity?.en) : (rel.deity?.en || rel.deity?.hi)}
                        </span>
                        <h4 className="font-serif text-sm font-bold text-[#111111] group-hover:text-[#D9A441] line-clamp-2 leading-snug transition-colors">
                          {isHindi ? rel.title.hi : (rel.title.en || rel.title.hi)}
                        </h4>
                        <p className="text-[11px] text-[#555555] line-clamp-2">
                          {isHindi ? rel.subtitle.hi : (rel.subtitle.en || rel.subtitle.hi)}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between text-[11px] text-[#111111] group-hover:text-[#D9A441] font-bold mt-3 transition-colors">
                        <span>{isHindi ? "पाठ करें" : "Read Chant"}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </main>

          {/* Right Column: 30-32% Astromantra Sidebar */}
          <aside className="lg:col-span-4 sticky top-20 space-y-6">
            <AstromantraSidebar
              categories={FALLBACK_BLOG_CATEGORIES}
              trendingArticles={FALLBACK_BLOGS}
            />
          </aside>
        </div>
      </div>
    </div>
  );
}
