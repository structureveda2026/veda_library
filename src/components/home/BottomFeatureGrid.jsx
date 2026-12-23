import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Check, AlertCircle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import yagyaFireImg from "../../assets/images/library/cards/card-yagya-fire.jpg";
import templeGhatImg from "../../assets/images/library/banners/banner-temple-ghat.jpg";
import bannerSanctum from "../../assets/images/library/banners/banner-sanctum.jpg";
import bannerFireRitual from "../../assets/images/library/banners/banner-fire-ritual.jpg";
import bannerKashiGhat from "../../assets/images/library/banners/banner-kashi-ghat.jpg";

const RECENTLY_ADDED = [
  {
    id: "gayatri-mantra",
    titleHi: "गायत्री महामंत्र (पद-पाठ सहित)",
    titleEn: "Gayatri Mahamantra (with Pada-Patha)",
    metaHi: "ऋग्वेद ३.६२.१०",
    metaEn: "Rigveda 3.62.10",
    dateHi: "प्रमुख पाठ",
    dateEn: "Featured",
    image: yagyaFireImg,
    path: "/library/mantra-stotra/gayatri-maha-mantra",
  },
  {
    id: "shri-suktam",
    titleHi: "श्री सूक्तम् (१६ ऋचाएँ)",
    titleEn: "Sri Suktam (16 Verses)",
    metaHi: "ऋग्वेद खिल सूक्त",
    metaEn: "Rigveda Khila",
    dateHi: "ऋग्वेद सूक्त",
    dateEn: "Vedic Hymn",
    image: templeGhatImg,
    path: "/library/mantra-stotra/shri-suktam",
  },
  {
    id: "purusha-sukta",
    titleHi: "पुरुष सूक्तम् (भाष्य व अर्थ)",
    titleEn: "Purusha Suktam (Meaning & Notes)",
    metaHi: "ऋग्वेद १०.९०",
    metaEn: "Rigveda 10.90",
    dateHi: "मूल पाठ व अर्थ",
    dateEn: "Full Text",
    image: bannerSanctum,
    path: "/library/mantra-stotra/purusha-suktam",
  },
  {
    id: "shanti-path",
    titleHi: "शुक्ल यजुर्वेद शान्ति पाठ",
    titleEn: "Shukla Yajurveda Shanti Path",
    metaHi: "यजुर्वेद ३६.१७",
    metaEn: "Yajurveda 36.17",
    dateHi: "शान्ति पाठ",
    dateEn: "Vedic Prayer",
    image: bannerFireRitual,
    path: "/library/mantra-stotra/vs-36-17",
  },
  {
    id: "charaka-samhita",
    titleHi: "चरक संहिता परिचय एवं सूत्रस्थान",
    titleEn: "Charaka Samhita & Sutrasthana",
    metaHi: "आयुर्वेद ग्रंथ",
    metaEn: "Classical Ayurveda",
    dateHi: "परिचय पाठ",
    dateEn: "Overview",
    image: bannerKashiGhat,
    path: "/texts/charaka-samhita",
  },
];

export default function BottomFeatureGrid() {
  const { isHindi, t } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | success | error

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setStatus("error");
      return;
    }
    try {
      localStorage.setItem("veda_newsletter_email", trimmed);
    } catch {}
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="mt-8 sm:mt-10 pb-10 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[42fr_58fr] gap-4 sm:gap-5 items-stretch">
        {/* LEFT (42%): Newsletter with inline email input, promise, and success/error states */}
        <div id="newsletter" className="relative rounded-[10px] border border-[var(--veda-gold-500)]/70 bg-gradient-to-b from-[var(--veda-cream-150)] to-[#F9E3C0] p-5 sm:p-6 shadow-[0_2px_8px_rgba(120,60,10,0.08)] overflow-hidden flex flex-col items-center justify-center text-center">
          <svg
            viewBox="0 0 100 70"
            className="pointer-events-none select-none absolute -left-3 -bottom-2 w-20 h-auto text-[var(--veda-gold-500)] opacity-25"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M50 10c-8 14-12 26-10 38 6-6 10-16 10-38zm-18 14c-10 8-16 20-16 32 10-4 18-14 16-32zm36 0c10 8 16 20 16 32-10-4-18-14-16-32zM8 46c10 4 22 10 30 18-14 0-26-8-30-18zm84 0c-10 4-22 10-30 18 14 0 26-8 30-18z" />
          </svg>
          <svg
            viewBox="0 0 100 70"
            className="pointer-events-none select-none absolute -right-3 -bottom-2 w-20 h-auto text-[var(--veda-gold-500)] opacity-25"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M50 10c-8 14-12 26-10 38 6-6 10-16 10-38zm-18 14c-10 8-16 20-16 32 10-4 18-14 16-32zm36 0c10 8 16 20 16 32-10-4-18-14-16-32zM8 46c10 4 22 10 30 18-14 0-26-8-30-18zm84 0c-10 4-22 10-30 18 14 0 26-8 30-18z" />
          </svg>

          <div className="relative z-10 flex flex-col items-center w-full max-w-[360px]">
            <BookOpen className="w-7 h-7 text-[var(--veda-red-800)] stroke-[1.8]" aria-hidden="true" />

            <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[var(--veda-red-800)] mt-2 leading-snug">
              {t("home.newsletterHeading")}
            </h2>

            <p className="text-[13.5px] text-[var(--veda-ink-700)] mt-1.5 leading-snug">
              {t("home.newsletterPromise")}
            </p>

            <form
              onSubmit={handleSubscribe}
              noValidate
              className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder={t("home.newsletterPlaceholder")}
                aria-label={t("home.newsletterPlaceholder")}
                className="flex-1 min-w-0 min-h-[44px] px-4 py-2 rounded-full bg-white border border-[var(--veda-gold-500)] text-[13.5px] text-[var(--veda-ink-700)] placeholder:text-[#7A6550] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25 focus:border-[var(--veda-red-800)]"
              />
              <button
                type="submit"
                className="min-h-[44px] px-5 py-2 rounded-full bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[13.5px] font-semibold shadow-xs transition-colors shrink-0 cursor-pointer"
              >
                {t("home.subscribeBtn")}
              </button>
            </form>

            {status === "success" && (
              <p
                role="status"
                className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-emerald-800"
              >
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t("home.subscribeSuccess")}</span>
              </p>
            )}
            {status === "error" && (
              <p
                role="alert"
                className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--veda-red-800)]"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t("home.subscribeError")}</span>
              </p>
            )}
          </div>
        </div>

        {/* RIGHT (58%): Recently Added (5 items with dates) */}
        <div className="rounded-[10px] border border-[var(--veda-cream-300)] bg-[var(--veda-surface)] p-4 sm:p-5 shadow-[0_2px_8px_rgba(120,60,10,0.08)] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-serif text-[19px] font-bold text-[var(--veda-red-800)]">
              {t("home.recentlyAddedHeading")}
            </h2>
            <Link
              to="/library/mantra-stotra/all"
              className="inline-flex items-center gap-1 min-h-[36px] text-[13.5px] font-bold text-[var(--veda-red-800)] hover:underline transition-colors"
            >
              <span>{t("home.viewAllBtn")}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[var(--veda-cream-300)] flex-1 flex flex-col justify-between">
            {RECENTLY_ADDED.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="group flex items-center justify-between gap-3 py-2.5 first:pt-1 last:pb-1 hover:bg-[var(--veda-cream-150)]/70 -mx-2 px-2 rounded-lg transition-colors min-h-[44px]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={isHindi ? item.titleHi : item.titleEn}
                    loading="lazy"
                    decoding="async"
                    className="w-[72px] sm:w-[88px] h-[48px] rounded-[6px] object-cover border border-[var(--veda-cream-300)] bg-[var(--veda-cream-200)] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-serif text-[14.5px] font-bold text-[var(--veda-ink-700)] group-hover:text-[var(--veda-red-800)] truncate">
                      {isHindi ? item.titleHi : item.titleEn}
                    </p>
                    <p className="text-[13px] text-[#5A4634] truncate">
                      {isHindi ? item.metaHi : item.metaEn}
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline text-[13px] font-medium text-[#6B5A48] shrink-0">
                  {isHindi ? item.dateHi : item.dateEn}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
