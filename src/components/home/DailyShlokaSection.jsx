import React, { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Play,
  Pause,
  Volume2,
  Headphones,
  Copy,
  Share2,
  Bookmark,
  ArrowRight,
  Check,
  BookOpen,
  Layers,
  Music,
  User,
  Flame,
  Sparkles,
} from "lucide-react";
import featuredMantraDiya from "../../assets/images/library/cards/featured-mantra-diya.jpg";
import { playTempleChime } from "../../lib/playTempleChime.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

const DAILY_MANTRAS = [
  {
    id: "agni-sukta-1-1",
    path: "/library/veda/rigveda",
    sanskritLine1: "अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम् ।",
    sanskritLine2: "होतारं रत्नधातमम् ॥",
    iast: "agnim īḷe purohitaṃ yajñasya devam ṛtvijam | hotāraṃ ratnadhātamam ||",
    meaningHi:
      "अर्थ : मैं अग्नि की स्तुति करता हूँ, जो यज्ञ के पुरोहित, देवता और ऋत्विज हैं तथा श्रेष्ठ रत्नों को प्रदान करने वाले हैं।",
    meaningEn:
      "I praise Agni, the priest of the yajna, the divine ritvij who invokes the gods and bestows the finest treasures.",
    metadata: [
      { hi: "वेद : ऋग्वेद", en: "Veda: Rigveda", Icon: BookOpen },
      { hi: "मण्डल : 1", en: "Mandala: 1", Icon: Layers },
      { hi: "सूक्त : 1", en: "Sukta: 1", Icon: Music },
      { hi: "ऋषि : मधुच्छन्दा", en: "Rishi: Madhuchhanda", Icon: User },
      { hi: "देवता : अग्नि", en: "Devata: Agni", Icon: Flame },
      { hi: "छन्द : गायत्री", en: "Chhanda: Gayatri", Icon: Sparkles },
    ],
  },
  {
    id: "gayatri",
    path: "/library/mantra-stotra/gayatri-maha-mantra",
    sanskritLine1: "तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि ।",
    sanskritLine2: "धियो यो नः प्रचोदयात् ॥",
    iast: "tat savitur vareṇyaṃ bhargo devasya dhīmahi | dhiyo yo naḥ pracodayāt ||",
    meaningHi:
      "अर्थ : हम उस सविता देव के वरेण्य तेज का ध्यान करते हैं, जो हमारी बुद्धि को सन्मार्ग की ओर प्रेरित करें।",
    meaningEn:
      "We meditate upon the supreme radiance of Savitur; may He inspire and illuminate our intellect.",
    metadata: [
      { hi: "वेद : ऋग्वेद", en: "Veda: Rigveda", Icon: BookOpen },
      { hi: "मण्डल : 3", en: "Mandala: 3", Icon: Layers },
      { hi: "सूक्त : 62", en: "Sukta: 62", Icon: Music },
      { hi: "ऋषि : विश्वामित्र", en: "Rishi: Vishwamitra", Icon: User },
      { hi: "देवता : सविता", en: "Devata: Savitur", Icon: Flame },
      { hi: "छन्द : गायत्री", en: "Chhanda: Gayatri", Icon: Sparkles },
    ],
  },
  {
    id: "mahamrityunjaya",
    path: "/library/mantra-stotra/maha-mrityunjaya-mantra",
    sanskritLine1: "त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।",
    sanskritLine2: "उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात् ॥",
    iast: "tryambakaṃ yajāmahe sugandhiṃ puṣṭivardhanam | urvārukam iva bandhanān mṛtyor mukṣīya māmṛtāt ||",
    meaningHi:
      "अर्थ : हम त्रिनेत्र शिव की आराधना करते हैं जो जीवन में सुगंधि व पुष्टि बढ़ाते हैं; वे हमें मृत्यु के बंधन से मुक्त करें, अमृत से नहीं।",
    meaningEn:
      "We worship the three-eyed Rudra who nourishes and fragrances life; may He liberate us from mortality, not from immortality.",
    metadata: [
      { hi: "वेद : ऋग्वेद", en: "Veda: Rigveda", Icon: BookOpen },
      { hi: "मण्डल : 7", en: "Mandala: 7", Icon: Layers },
      { hi: "सूक्त : 59", en: "Sukta: 59", Icon: Music },
      { hi: "ऋषि : वसिष्ठ", en: "Rishi: Vasishtha", Icon: User },
      { hi: "देवता : रुद्र", en: "Devata: Rudra", Icon: Flame },
      { hi: "छन्द : अनुष्टुप्", en: "Chhanda: Anushtup", Icon: Sparkles },
    ],
  },
  {
    id: "shanti-path",
    path: "/library/mantra-stotra/vs-36-17",
    sanskritLine1: "द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः ।",
    sanskritLine2: "ओषधयः शान्तिः वनस्पतयः शान्तिर्विश्वे देवाः शान्तिः ॥",
    iast: "dyauḥ śāntir antarikṣaṃ śāntiḥ pṛthivī śāntir āpaḥ | oṣadhayaḥ śāntiḥ vanaspatayaḥ śāntir viśve devāḥ śāntiḥ ||",
    meaningHi:
      "अर्थ : द्युलोक, अंतरिक्ष, पृथ्वी, जल, औषधियाँ, वनस्पतियाँ और समस्त विश्वेदेवों में शांति व्याप्त हो।",
    meaningEn:
      "May peace pervade the heavens, sky, earth, waters, herbs, trees, and all cosmic forces.",
    metadata: [
      { hi: "वेद : यजुर्वेद", en: "Veda: Yajurveda", Icon: BookOpen },
      { hi: "अध्याय : 36", en: "Adhyaya: 36", Icon: Layers },
      { hi: "मंत्र : 17", en: "Mantra: 17", Icon: Music },
      { hi: "ऋषि : वैदिक परंपरा", en: "Rishi: Vedic Tradition", Icon: User },
      { hi: "देवता : विश्वेदेवाः", en: "Devata: Vishvedevas", Icon: Flame },
      { hi: "छन्द : वैदिक", en: "Chhanda: Vedic", Icon: Sparkles },
    ],
  },
];

function getDayOfYearIndex(len) {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now - start;
  const oneDay = 1000 * 60 * 60 * 24;
  const day = Math.floor(diff / oneDay);
  return day % len;
}

export default function DailyShlokaSection() {
  const navigate = useNavigate();
  const { isHindi, t } = useLanguage();
  const mantra = useMemo(() => DAILY_MANTRAS[getDayOfYearIndex(DAILY_MANTRAS.length)], []);

  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(() => {
    try {
      return localStorage.getItem(`veda_saved_${mantra.id}`) === "true";
    } catch {
      return false;
    }
  });
  const timerRef = useRef(null);
  const totalSeconds = 24;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const stopPlayback = () => {
    setIsPlaying(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }

    setElapsedSeconds(0);
    setIsPlaying(true);
    try {
      playTempleChime();
    } catch {}

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const text = `${mantra.sanskritLine1} ${mantra.sanskritLine2}`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "hi-IN";
      utterance.rate = 0.82;
      utterance.onend = () => stopPlayback();
      utterance.onerror = () => stopPlayback();
      window.speechSynthesis.speak(utterance);
    }

    timerRef.current = setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev >= totalSeconds) {
          stopPlayback();
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const handleToggleSave = () => {
    const next = !saved;
    setSaved(next);
    try {
      localStorage.setItem(`veda_saved_${mantra.id}`, String(next));
    } catch {}
  };

  const handleCopy = async () => {
    const text = `${mantra.sanskritLine1}\n${mantra.sanskritLine2}\n\n${isHindi ? mantra.meaningHi : mantra.meaningEn}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const handleShare = async () => {
    const text = `${mantra.sanskritLine1} ${mantra.sanskritLine2}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: t("home.featuredMantraHeading"),
          text,
          url: window.location.href,
        });
      } catch {}
    } else {
      handleCopy();
    }
  };

  const progressPct = Math.min(100, (elapsedSeconds / totalSeconds) * 100);

  return (
    <section className="mt-8 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <div className="rounded-[10px] border border-[var(--veda-gold-500)]/75 p-1 bg-[var(--veda-surface)] shadow-[0_2px_8px_rgba(120,60,10,0.08)]">
        <div className="rounded-[8px] border border-[var(--veda-cream-300)] bg-[var(--veda-surface)] p-4 sm:p-5">
          <div className="flex flex-col lg:flex-row gap-5 items-stretch">
            {/* LEFT: Manuscript & Diya Image with fixed aspect-ratio placeholder */}
            <div className="lg:w-[28%] shrink-0 rounded-[8px] overflow-hidden border border-[var(--veda-gold-500)]/80 p-0.5 bg-[var(--veda-cream-200)] aspect-[16/10] lg:aspect-auto min-h-[180px]">
              <img
                src={featuredMantraDiya}
                alt={isHindi ? "प्राचीन वैदिक पांडुलिपि और प्रज्वलित दीपक" : "Ancient Rigveda Manuscript with Lit Brass Diya"}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-[6px]"
              />
            </div>

            {/* MIDDLE & RIGHT */}
            <div className="flex-1 flex flex-col justify-between gap-3">
              <div className="grid grid-cols-1 xl:grid-cols-[1.45fr_1fr] gap-4 items-start">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F7E5B7] border border-[var(--veda-gold-500)]/70 text-[var(--veda-red-800)] text-[13px] font-bold">
                      {t("home.featuredMantraBadge")}
                    </span>
                    <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[var(--veda-red-800)] leading-snug">
                      {t("home.featuredMantraHeading")}
                    </h2>
                  </div>

                  {/* Devanagari Verse (always Devanagari) */}
                  <p className="mt-2.5 font-shloka text-[21px] sm:text-[24px] font-semibold text-[var(--veda-ink-700)] leading-[1.6]">
                    {mantra.sanskritLine1}
                    <br />
                    {mantra.sanskritLine2}
                  </p>

                  {/* IAST Transliteration in EN mode */}
                  {!isHindi && (
                    <p className="mt-1.5 text-[13.5px] italic text-[#6B5A48] leading-relaxed">
                      {mantra.iast}
                    </p>
                  )}

                  {/* Meaning */}
                  <p className="mt-2 text-[14px] text-[var(--veda-ink-700)] leading-relaxed">
                    {isHindi ? mantra.meaningHi : mantra.meaningEn}
                  </p>
                </div>

                {/* Audio Player + Metadata Pills */}
                <div className="flex flex-col gap-3">
                  <div className="rounded-[10px] border border-[var(--veda-cream-300)] bg-[var(--veda-cream-150)] p-2.5 shadow-xs">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleTogglePlay}
                        aria-label={isPlaying ? t("home.pauseLabel") : t("home.audioLabel")}
                        className="min-w-[44px] min-h-[44px] rounded-full bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer shadow-xs"
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        )}
                      </button>

                      <span className="text-[13px] font-medium text-[var(--veda-ink-700)] tabular-nums shrink-0">
                        {formatTime(elapsedSeconds)} / {formatTime(totalSeconds)}
                      </span>

                      <div className="flex-1 h-2 bg-[var(--veda-cream-300)] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[var(--veda-red-800)] rounded-full transition-[width] duration-300"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>

                      <Volume2 className="w-4 h-4 text-[#6B5A48] shrink-0" aria-hidden="true" />
                    </div>
                  </div>

                  {/* 6 Metadata Pills (>= 13px font) */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-2 gap-1.5">
                    {mantra.metadata.map(({ hi, en, Icon }) => (
                      <div
                        key={en}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] border border-[var(--veda-cream-300)] bg-[var(--veda-cream-150)]/75 text-[13px] font-medium text-[var(--veda-ink-700)]"
                      >
                        <Icon className="w-3.5 h-3.5 text-[var(--veda-red-800)] shrink-0" aria-hidden="true" />
                        <span className="truncate">{isHindi ? hi : en}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Bar (>=44px tap targets) */}
              <div className="pt-2.5 border-t border-[var(--veda-cream-300)] flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className={`min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-semibold border transition-colors cursor-pointer ${
                      isPlaying
                        ? "bg-[var(--veda-red-800)] text-white border-[var(--veda-red-800)]"
                        : "bg-[var(--veda-cream-150)] text-[var(--veda-red-800)] border-[var(--veda-cream-300)] hover:border-[var(--veda-gold-500)]"
                    }`}
                  >
                    <Headphones className="w-4 h-4" aria-hidden="true" />
                    <span>{isPlaying ? t("home.pauseLabel") : t("home.audioLabel")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium bg-[var(--veda-cream-150)] text-[var(--veda-ink-700)] border border-[var(--veda-cream-300)] hover:border-[var(--veda-gold-500)] transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? t("home.copiedLabel") : t("home.copyLabel")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium bg-[var(--veda-cream-150)] text-[var(--veda-ink-700)] border border-[var(--veda-cream-300)] hover:border-[var(--veda-gold-500)] transition-colors cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                    <span>{t("home.shareLabel")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleSave}
                    aria-pressed={saved}
                    className={`min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium border transition-colors cursor-pointer ${
                      saved
                        ? "bg-[var(--veda-red-800)]/10 text-[var(--veda-red-800)] border-[var(--veda-red-800)]/40"
                        : "bg-[var(--veda-cream-150)] text-[var(--veda-ink-700)] border-[var(--veda-cream-300)] hover:border-[var(--veda-gold-500)]"
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${saved ? "fill-[var(--veda-red-800)] text-[var(--veda-red-800)]" : ""}`} aria-hidden="true" />
                    <span>{saved ? t("actions.saved") : t("actions.save")}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(mantra.path)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[13px] font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <span>{t("home.readMoreBtn")}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
