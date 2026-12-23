import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Play, Pause, ArrowRight } from "lucide-react";
import { OrnamentalSectionHeading } from "../common/VedaOrnaments.jsx";
import { usePhone } from "../common/ResponsiveReading.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";

const POPULAR_MANTRAS = [
  {
    id: "gayatri",
    path: "/library/mantra-stotra/gayatri-maha-mantra",
    titleHi: "गायत्री महामंत्र",
    titleEn: "Gayatri Mahamantra",
    sourceHi: "ऋग्वेद ३.६२.१०",
    sourceEn: "Rigveda 3.62.10",
    verse: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि ।",
    iast: "oṃ bhūr bhuvaḥ svaḥ tat savitur vareṇyaṃ bhargo devasya dhīmahi |",
    rishiHi: "विश्वामित्र",
    rishiEn: "Vishwamitra",
    devataHi: "सविता",
    devataEn: "Savitur",
  },
  {
    id: "mahamrityunjaya",
    path: "/library/mantra-stotra/maha-mrityunjaya-mantra",
    titleHi: "महामृत्युंजय मंत्र",
    titleEn: "Mahamrityunjaya Mantra",
    sourceHi: "ऋग्वेद ७.५९.१२",
    sourceEn: "Rigveda 7.59.12",
    verse: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।",
    iast: "oṃ tryambakaṃ yajāmahe sugandhiṃ puṣṭivardhanam |",
    rishiHi: "वसिष्ठ",
    rishiEn: "Vasishtha",
    devataHi: "रुद्र",
    devataEn: "Rudra",
  },
  {
    id: "shanti-path",
    path: "/library/mantra-stotra/vs-36-17",
    titleHi: "वैदिक शांति पाठ",
    titleEn: "Vedic Shanti Path",
    sourceHi: "यजुर्वेद ३६.१७",
    sourceEn: "Yajurveda 36.17",
    verse: "द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः ।",
    iast: "dyauḥ śāntir antarikṣaṃ śāntiḥ pṛthivī śāntir āpaḥ |",
    rishiHi: "वैदिक परंपरा",
    rishiEn: "Vedic Tradition",
    devataHi: "विश्वेदेवाः",
    devataEn: "Vishvedevas",
  },
  {
    id: "purusha-sukta",
    path: "/library/mantra-stotra/purusha-suktam",
    titleHi: "पुरुष सूक्तम्",
    titleEn: "Purusha Suktam",
    sourceHi: "ऋग्वेद १०.९०.१",
    sourceEn: "Rigveda 10.90.1",
    verse: "सहस्रशीर्षा पुरुषः सहस्राक्षः सहस्रपात् ।",
    iast: "sahasraśīrṣā puruṣaḥ sahasrākṣaḥ sahasrapāt |",
    rishiHi: "नारायण",
    rishiEn: "Narayana",
    devataHi: "विराट् पुरुष",
    devataEn: "Virat Purusha",
  },
  {
    id: "shiv-tandav",
    path: "/library/mantra-stotra/shiva-tandava-stotram",
    titleHi: "शिव ताण्डव स्तोत्रम्",
    titleEn: "Shiva Tandava Stotram",
    sourceHi: "शैव स्तोत्र परंपरा",
    sourceEn: "Shaiva Stotra Tradition",
    verse: "जटाटवीगलज्जलप्रवाहपावितस्थले गलेऽवलम्ब्य लम्बिताम् ।",
    iast: "jaṭāṭavī-galaj-jala-pravāha-pāvita-sthale gale’valambya lambitām |",
    rishiHi: "रावण",
    rishiEn: "Ravana",
    devataHi: "नटराज शिव",
    devataEn: "Shiva Nataraja",
  },
  {
    id: "shri-sukta",
    path: "/library/mantra-stotra/shri-suktam",
    titleHi: "श्री सूक्तम्",
    titleEn: "Sri Suktam",
    sourceHi: "ऋग्वेद खिल सूक्त",
    sourceEn: "Rigveda Khila",
    verse: "हिरण्यवर्णां हरिणीं सुवर्णरजतस्रजाम् ।",
    iast: "hiraṇyavarṇāṃ hariṇīṃ suvarṇa-rajata-srajām |",
    rishiHi: "आनन्द / कर्दम",
    rishiEn: "Ananda / Kardama",
    devataHi: "महालक्ष्मी",
    devataEn: "Mahalakshmi",
  },
];

export default function PopularMantrasSection() {
  const { isHindi, t } = useLanguage();
  const phone = usePhone();
  const [playingId, setPlayingId] = useState(null);

  const togglePlay = (id, verse) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (playingId === id) {
      window.speechSynthesis.cancel();
      setPlayingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(verse);
    utterance.lang = "hi-IN";
    utterance.rate = 0.85;
    utterance.onend = () => setPlayingId(null);
    utterance.onerror = () => setPlayingId(null);
    setPlayingId(id);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section className="mt-8 sm:mt-10 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <div className="flex items-center justify-between gap-4 mb-1">
        <div className="flex-1">
          <OrnamentalSectionHeading title={t("home.popularMantrasHeading")} />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {POPULAR_MANTRAS.slice(0, phone ? 4 : 6).map((item) => {
          const isPlaying = playingId === item.id;
          return (
            <article
              key={item.id}
              className="rounded-[10px] border border-[var(--veda-cream-300)] bg-[var(--veda-surface)] p-3 sm:p-4 shadow-[0_2px_8px_rgba(120,60,10,0.08)] hover:border-[var(--veda-gold-500)] hover:shadow-[0_6px_16px_rgba(120,60,10,0.12)] transition-[color,background-color,border-color,box-shadow] flex flex-col justify-between gap-2.5 sm:gap-3"
            >
              <div>
                <div className="flex items-start justify-between gap-1.5 sm:gap-2">
                  <div className="min-w-0">
                    <h3 className="font-serif text-[15px] sm:text-[18px] font-bold text-[var(--veda-red-800)] leading-snug">
                      {isHindi ? item.titleHi : item.titleEn}
                    </h3>
                    <p className="text-[12px] sm:text-[13px] font-medium text-[#6B5A48] mt-0.5">
                      {isHindi ? item.sourceHi : item.sourceEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => togglePlay(item.id, item.verse)}
                    aria-label={isPlaying ? t("home.pauseLabel") : t("home.audioLabel")}
                    className={`min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                      isPlaying
                        ? "bg-[var(--veda-red-900)] text-white"
                        : "bg-[var(--veda-cream-150)] border border-[var(--veda-gold-500)]/70 text-[var(--veda-red-800)] hover:bg-[var(--veda-red-800)] hover:text-white"
                    }`}
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                  </button>
                </div>

                <p className="mt-2.5 font-shloka text-[16px] font-semibold text-[var(--veda-ink-700)] leading-relaxed">
                  {item.verse}
                </p>

                {!isHindi && (
                  <p className="mt-1 text-[13px] italic text-[#6B5A48] leading-snug">
                    {item.iast}
                  </p>
                )}
              </div>

              <div className="pt-2.5 border-t border-[var(--veda-cream-300)] flex flex-wrap items-center justify-between gap-2">
                <div className="text-[12px] sm:text-[13px] text-[#5A4634] truncate max-w-full">
                  <span>{isHindi ? `ऋषि: ${item.rishiHi}` : `Rishi: ${item.rishiEn}`}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{isHindi ? `देवता: ${item.devataHi}` : `Devata: ${item.devataEn}`}</span>
                </div>
                <Link
                  to={item.path}
                  className="inline-flex items-center gap-1 min-h-[36px] px-3.5 py-1 rounded-full bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[13px] font-semibold shrink-0 transition-colors"
                >
                  <span>{t("home.readMoreBtn")}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-4 text-center">
        <Link
          to="/library/mantra-stotra/all"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 text-[14px] font-bold text-[var(--veda-red-800)] hover:underline"
        >
          <span>{t("home.viewAllBtn")}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
