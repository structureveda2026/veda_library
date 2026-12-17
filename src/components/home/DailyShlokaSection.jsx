import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Play,
  Pause,
  Volume2,
  MoreVertical,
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

const FEATURED_MANTRA = {
  slug: "agni-sukta-1-1",
  path: "/library/veda/rigveda",
  sanskritLine1: "अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम् ।",
  sanskritLine2: "होतारं रत्नधातमम् ॥",
  meaningHi:
    "अर्थ : मैं अग्नि की स्तुति करता हूँ, जो यज्ञ के पुरोहित, देवता और ऋत्विज हैं तथा श्रेष्ठ रत्नों को प्रदान करने वाले हैं।",
  meaningEn:
    "I praise Agni, the priest of the yajna, the divine ritvij who invokes the gods and bestows the finest treasures.",
  metadata: [
    { label: "वेद : ऋग्वेद", labelEn: "Veda: Rigveda", Icon: BookOpen },
    { label: "मण्डल : 1", labelEn: "Mandala: 1", Icon: Layers },
    { label: "सूक्त : 1", labelEn: "Sukta: 1", Icon: Music },
    { label: "ऋषि : मधुच्छन्दा वैश्वामित्र", labelEn: "Rishi: Madhuchhanda Vaishvamitra", Icon: User },
    { label: "देवता : अग्नि", labelEn: "Devata: Agni", Icon: Flame },
    { label: "छन्द : गायत्री", labelEn: "Chhanda: Gayatri", Icon: Sparkles },
  ],
};

export default function DailyShlokaSection() {
  const navigate = useNavigate();
  const { isHindi } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const timerRef = useRef(null);
  const totalSeconds = 72; // 1:12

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

    setIsPlaying(true);
    try {
      playTempleChime();
    } catch {
      // Ignore Web Audio errors if blocked
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const text = `${FEATURED_MANTRA.sanskritLine1} ${FEATURED_MANTRA.sanskritLine2}`;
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

  const handleCopy = async () => {
    const text = `${FEATURED_MANTRA.sanskritLine1}\n${FEATURED_MANTRA.sanskritLine2}\n\n${isHindi ? FEATURED_MANTRA.meaningHi : FEATURED_MANTRA.meaningEn}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleShare = async () => {
    const text = `${FEATURED_MANTRA.sanskritLine1} ${FEATURED_MANTRA.sanskritLine2}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Featured Mantra — Veda Library",
          text,
          url: window.location.href,
        });
      } catch {
        // User cancelled
      }
    } else {
      handleCopy();
    }
  };

  const progressPct = Math.min(100, (elapsedSeconds / totalSeconds) * 100);

  return (
    <section className="mt-6 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <div className="rounded-[10px] border border-[#D9A441]/75 p-1 bg-[#FFF9EF] shadow-[0_2px_8px_rgba(120,60,10,0.08)]">
        <div className="rounded-[8px] border border-[#F1DDBB] bg-[#FFF9EF] p-4 sm:p-5">
          <div className="flex flex-col lg:flex-row gap-5 items-stretch">
            {/* LEFT (~28%): Manuscript & Diya Image with thin gold inner frame */}
            <div className="lg:w-[28%] shrink-0 rounded-[8px] overflow-hidden border border-[#D9A441]/80 p-0.5 bg-[#FFF6E0] min-h-[190px]">
              <img
                src={featuredMantraDiya}
                alt="Ancient Rigveda Manuscript with Lit Brass Diya"
                className="w-full h-full object-cover rounded-[6px]"
              />
            </div>

            {/* MIDDLE & RIGHT */}
            <div className="flex-1 flex flex-col justify-between gap-3">
              {/* Top Row: Mantra Text (left) + Metadata List (right) */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                {/* Mantra & Meaning */}
                <div className="md:col-span-7 space-y-2">
                  <h2 className="font-serif text-[20px] font-bold text-[#7E0F15] leading-snug">
                    Featured Mantra
                  </h2>

                  <div className="font-serif text-[20px] sm:text-[23px] font-bold text-[#7E0F15] leading-snug">
                    <p className="text-[#7E0F15] font-bold text-[20px] sm:text-[23px] leading-snug">{FEATURED_MANTRA.sanskritLine1}</p>
                    <p className="text-[#7E0F15] font-bold text-[20px] sm:text-[23px] leading-snug">{FEATURED_MANTRA.sanskritLine2}</p>
                  </div>

                  {isHindi ? (
                    <p className="font-devanagari text-[14px] sm:text-[15px] text-[#3A2A1E] leading-relaxed">
                      <span className="font-bold text-[#7E0F15]">अर्थ :</span> मैं अग्नि की स्तुति करता हूँ, जो यज्ञ के पुरोहित, देवता और ऋत्विज हैं तथा श्रेष्ठ रत्नों को प्रदान करने वाले हैं।
                    </p>
                  ) : (
                    <p className="text-[14px] sm:text-[15px] text-[#3A2A1E] leading-relaxed">
                      <span className="font-bold text-[#7E0F15]">Meaning:</span> {FEATURED_MANTRA.meaningEn}
                    </p>
                  )}

                  <div className="pt-0.5">
                    <button
                      type="button"
                      onClick={() => navigate(FEATURED_MANTRA.path)}
                      className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-xs sm:text-[13px] font-semibold shadow-xs transition-colors cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Right Metadata List */}
                <div className="md:col-span-5 md:border-l md:border-[#F1DDBB] md:pl-5 space-y-1.5 text-[13px] text-[#3A2A1E] font-devanagari">
                  {FEATURED_MANTRA.metadata.map(({ label, labelEn, Icon }) => (
                    <div key={label} className="flex items-center gap-2.5">
                      <Icon className="w-3.5 h-3.5 text-[#7E0F15] shrink-0" />
                      <span className="font-medium">{isHindi ? label : labelEn}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Row: Audio Player Bar + Action Icons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
                {/* Audio Player Pill */}
                <div className="flex-1 flex items-center gap-3 bg-[#FFF6E0] border border-[#F1DDBB] rounded-full px-3.5 py-1.5">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? "Pause mantra audio" : "Play mantra audio"}
                    className="w-8 h-8 rounded-full bg-[#3A2A1E] hover:bg-[#7E0F15] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5 ml-0.5" />
                    )}
                  </button>

                  <span className="text-[12px] font-medium text-[#3A2A1E] tabular-nums shrink-0">
                    {formatTime(elapsedSeconds)} / 1:12
                  </span>

                  {/* Progress Track */}
                  <div className="flex-1 h-1.5 bg-[#F1DDBB] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#7E0F15] rounded-full transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  <Volume2 className="w-4 h-4 text-[#6B5A48] shrink-0" />
                  <MoreVertical className="w-4 h-4 text-[#6B5A48] shrink-0" />
                </div>

                {/* Action Buttons: Listen, Copy, Share */}
                <div className="flex items-center justify-around sm:justify-end gap-3 px-1">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="flex flex-col items-center gap-0.5 text-[12px] font-medium text-[#6B5A48] hover:text-[#7E0F15] transition-colors cursor-pointer"
                  >
                    <span className="w-9 h-9 rounded-full border border-[#F1DDBB] bg-[#FFF9EF] flex items-center justify-center">
                      <Headphones className="w-3.5 h-3.5" />
                    </span>
                    <span>{isHindi ? "सुनें" : "Listen"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex flex-col items-center gap-0.5 text-[12px] font-medium text-[#6B5A48] hover:text-[#7E0F15] transition-colors cursor-pointer"
                  >
                    <span className="w-9 h-9 rounded-full border border-[#F1DDBB] bg-[#FFF9EF] flex items-center justify-center">
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </span>
                    <span>{copied ? (isHindi ? "कॉपी हुआ" : "Copied") : (isHindi ? "कॉपी" : "Copy")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex flex-col items-center gap-0.5 text-[12px] font-medium text-[#6B5A48] hover:text-[#7E0F15] transition-colors cursor-pointer"
                  >
                    <span className="w-9 h-9 rounded-full border border-[#F1DDBB] bg-[#FFF9EF] flex items-center justify-center">
                      <Share2 className="w-3.5 h-3.5" />
                    </span>
                    <span>{isHindi ? "शेयर" : "Share"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
