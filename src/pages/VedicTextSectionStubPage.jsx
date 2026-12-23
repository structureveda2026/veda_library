import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, BookOpen, Flame, Scroll, Sparkles } from "lucide-react";
import SEO from "../components/common/SEO.jsx";
import Breadcrumb from "../components/library/Breadcrumb.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

import { ALL_VEDIC_MANTRAS } from "../data/vedicMantrasData.js";

const deityTags = {
  agni: /अग्नि|\bagni\b/i,
  indra: /इन्द्र|इंद्र|\bindra\b/i,
  varuna: /वरुण|\bvaruna\b/i,
  surya: /सूर्य|सविता|\b(surya|savitur)\b/i,
};

function RelatedMantras({ slug, isHindi }) {
  const tag = Object.hasOwn(deityTags, slug) ? deityTags[slug] : null;
  const matches = ALL_VEDIC_MANTRAS.filter((item) => tag?.test(item.devata));
  return (
    <section className="mt-6">
      <h2 className="font-serif text-xl font-bold text-[var(--veda-red-800)]">
        {isHindi ? "संबंधित मंत्र और सूक्त" : "Related mantras and suktas"}
      </h2>
      {matches.length ? (
        <ul className="mt-3 divide-y divide-[var(--veda-cream-300)]">
          {matches.map((item) => (
            <li key={item.id}>
              <Link className="block py-3 hover:underline" to={`/library/mantra-stotra/${item.id}`}>
                <strong>{item.textName}</strong> · {item.sectionRef || item.mantraNumber}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2">
          {isHindi ? "कोई संबंधित पाठ नहीं मिला। " : "No related texts found. "}
          <Link className="underline" to="/library/veda/rigveda">{isHindi ? "ऋग्वेद" : "Rigveda"}</Link>
          {" · "}
          <Link className="underline" to="/search">{isHindi ? "खोजें" : "Search"}</Link>
        </p>
      )}
    </section>
  );
}

const SECTION_CONTENT = {
  brahmana: {
    titleHi: "ब्राह्मण ग्रंथ (Brahmana Texts)",
    titleEn: "Brahmana Literature",
    subtitleHi: "वैदिक संहिताओं के याज्ञिक, कर्मकाण्डीय एवं प्रतीकात्मक भाष्य ग्रंथ।",
    subtitleEn: "Prose commentaries explaining Vedic rituals, yajna procedures, and symbolic meanings.",
    items: [
      { hi: "ऐतरेय ब्राह्मण (ऋग्वेद)", en: "Aitareya Brahmana (Rigveda)", descHi: "सोमयाग एवं राजसूय यज्ञों का विस्तृत वर्णन।", descEn: "Detailed exposition of Soma sacrifices and royal consecration.", path: "/library/veda/rigveda" },
      { hi: "शतपथ ब्राह्मण (शुक्ल यजुर्वेद)", en: "Shatapatha Brahmana (Shukla Yajurveda)", descHi: "१०० अध्यायों में अग्निचयन व अश्वमेध का प्रामाणिक ग्रंथ।", descEn: "100 chapters covering Agnichayana and Vedic cosmology.", path: "/library/veda/yajurveda" },
      { hi: "तैत्तिरीय ब्राह्मण (कृष्ण यजुर्वेद)", en: "Taittiriya Brahmana (Krishna Yajurveda)", descHi: "नक्षत्र, इष्टि एवं वैदिक मंत्र-विनियोग।", descEn: "Nakshatra-ishti and ritual mantra applications.", path: "/library/veda/yajurveda" },
      { hi: "ताण्ड्य महाब्राह्मण (सामवेद)", en: "Tandya Mahabrahmana (Samaveda)", descHi: "सामगान व स्तोम प्रयोग की मुख्य परंपरा।", descEn: "Core Samavedic chant and stoma ritual tradition.", path: "/library/veda/samaveda" },
    ],
  },
  aranyaka: {
    titleHi: "आरण्यक ग्रंथ (Aranyaka Texts)",
    titleEn: "Aranyaka Literature",
    subtitleHi: "कर्मकाण्ड से ज्ञानकाण्ड (उपनिषद) की ओर सेतु स्वरूप आध्यात्मिक ग्रंथ।",
    subtitleEn: "Contemplative forest treatises bridging Vedic ritual with Upanishadic philosophy.",
    items: [
      { hi: "ऐतरेय आरण्यक", en: "Aitareya Aranyaka", descHi: "प्राण-विद्या, महाव्रत एवं ऐतरेय उपनिषद की पीठिका।", descEn: "Prana-vidya and philosophical prelude to Aitareya Upanishad.", path: "/library/veda/rigveda" },
      { hi: "तैत्तिरीय आरण्यक", en: "Taittiriya Aranyaka", descHi: "सूर्य नमस्कार, अरुणप्रश्न एवं स्वाध्याय नियम।", descEn: "Includes Surya Namaskara hymns and daily svadhyaya.", path: "/library/veda/yajurveda" },
      { hi: "बृहदारण्यक परंपरा", en: "Brihadaranyaka Tradition", descHi: "शतपथ ब्राह्मण का दार्शनिक समापन।", descEn: "Philosophical culmination of Shatapatha Brahmana.", path: "/library/upanishad" },
    ],
  },
  shakha: {
    titleHi: "वैदिक शाखाएँ (Vedic Shakhas)",
    titleEn: "Vedic Shakhas (Recensions)",
    subtitleHi: "गुरु-शिष्य परंपरा से सुरक्षित चारों वेदों की प्रमुख पाठ-शाखाएँ।",
    subtitleEn: "Traditional recensions and regional schools preserving the four Vedas.",
    items: [
      { hi: "शाकल शाखा (ऋग्वेद)", en: "Shakala Shakha (Rigveda)", descHi: "१० मण्डल व १०२८ सूक्तों की प्रचलित मुख्य शाखा।", descEn: "Primary extant recension of Rigveda (10 Mandalas).", path: "/library/veda/rigveda" },
      { hi: "माध्यन्दिन एवं काण्व (शुक्ल यजुर्वेद)", en: "Madhyandina & Kanva (Shukla Yajurveda)", descHi: "४० अध्यायों वाली वाजसनेयि संहिता परंपरा।", descEn: "Vajasaneyi Samhita traditions of 40 chapters.", path: "/library/veda/yajurveda" },
      { hi: "कौथुम व राणायनीय (सामवेद)", en: "Kauthuma & Ranayaniya (Samaveda)", descHi: "आर्चिक एवं गान परंपरा की प्रमुख शाखाएँ।", descEn: "Principal Samaveda musical chant schools.", path: "/library/veda/samaveda" },
      { hi: "शौनक व पैप्पलाद (अथर्ववेद)", en: "Shaunaka & Paippalada (Atharvaveda)", descHi: "२० काण्डों में निबद्ध अथर्ववेद की दो जीवंत शाखाएँ।", descEn: "Two living recensions of the 20-Kanda Atharvaveda.", path: "/library/veda/atharvaveda" },
    ],
  },
  "charaka-samhita": {
    titleHi: "चरक संहिता (Charaka Samhita)",
    titleEn: "Charaka Samhita",
    subtitleHi: "महर्षि अग्निवेश प्रणीत एवं महर्षि चरक प्रतिसंस्कृत आयुर्वेद का मूल ग्रंथ — ८ स्थान, १२० अध्याय।",
    subtitleEn: "Foundational classical treatise on Ayurveda by Maharishi Charaka — 8 Sthanas, 120 Chapters.",
    items: [
      { hi: "सूत्रस्थान (३० अध्याय)", en: "Sutrasthana (30 Chapters)", descHi: "त्रिदोष, दिनचर्या, ऋतुचर्या व भेषज के आधारभूत सिद्धांत।", descEn: "Core principles of Tridosha, daily regimen, and therapeutics.", path: "/library/knowledge" },
      { hi: "निदान एवं विमानस्थान (८+८ अध्याय)", en: "Nidana & Vimanasthana (8+8 Chapters)", descHi: "रोग निदान, प्रकृति परीक्षण व प्रमाण विज्ञान।", descEn: "Pathology, constitution assessment, and clinical reasoning.", path: "/library/knowledge" },
      { hi: "शारीर एवं चिकित्सास्थान (८+३० अध्याय)", en: "Sharira & Chikitsasthana (8+30 Chapters)", descHi: "देह-मन संरचना, रसायन, वाजीकरण व कायचिकित्सा।", descEn: "Anatomy, rejuvenation (Rasayana), and internal medicine.", path: "/library/knowledge" },
    ],
  },
};

const DEVATA_CONTENT = {
  agni: { hi: "अग्नि देव (Agni Devata)", en: "Agni Devata", descHi: "यज्ञ के पुरोहित, ऋग्वेद के प्रथम सूक्त के देवता एवं दिव्य संदेशवाहक।", descEn: "Presiding deity of sacred fire, priest of the yajna, and Rigveda 1.1.", mantraPath: "/library/veda/rigveda" },
  indra: { hi: "इन्द्र देव (Indra Devata)", en: "Indra Devata", descHi: "ऋग्वेद में सर्वाधिक स्तुत देव, वज्रधर एवं प्राणात्मक ओज के प्रतीक।", descEn: "Most frequently invoked Rigvedic deity of strength, rain, and cosmic vitality.", mantraPath: "/library/veda/rigveda" },
  varuna: { hi: "वरुण देव (Varuna Devata)", en: "Varuna Devata", descHi: "ऋत (ब्रह्माण्डीय नियम), सत्य एवं जल के अधिष्ठाता देव।", descEn: "Guardian of Rta (cosmic order), truth, and the celestial waters.", mantraPath: "/library/mantra" },
  surya: { hi: "सूर्य / सविता देव (Surya Devata)", en: "Surya / Savitur Devata", descHi: "गायत्री महामंत्र के देवता, प्रकाश, ज्ञान और प्राण-ऊर्जा के स्रोत।", descEn: "Presiding deity of the Gayatri Mahamantra, solar radiance, and illumination.", mantraPath: "/library/mantra-stotra/gayatri-maha-mantra" },
};

export default function VedicTextSectionStubPage({ sectionKey }) {
  const { slug } = useParams();
  const { isHindi } = useLanguage();

  const isDevata = sectionKey === "devata";
  const devata = isDevata ? Object.hasOwn(DEVATA_CONTENT, slug) ? DEVATA_CONTENT[slug] : {
    hi: "देवता का विवरण उपलब्ध नहीं है",
    en: "Devata details unavailable",
    mantraPath: "/library/veda/rigveda",
  } : null;
  const section = !isDevata ? SECTION_CONTENT[sectionKey] || SECTION_CONTENT.brahmana : null;

  const pageTitle = isDevata
    ? isHindi ? devata.hi : devata.en
    : isHindi ? section.titleHi : section.titleEn;

  const pageDesc = isDevata
    ? isHindi ? devata.descHi : devata.descEn
    : isHindi ? section.subtitleHi : section.subtitleEn;

  return (
    <div className="min-h-screen bg-[var(--veda-cream-100)] text-[var(--veda-ink-700)] py-8 sm:py-12 px-4 sm:px-6">
      <SEO title={`${pageTitle} | Veda Library`} description={pageDesc} />

      <div className="max-w-[1000px] mx-auto">
        <div className="mb-5">
          <Breadcrumb
            items={[
              { label: isHindi ? "होम" : "Home", path: "/" },
              { label: isHindi ? "वेद" : "The Vedas", path: "/library/veda" },
              { label: pageTitle },
            ]}
          />
        </div>

        <div className="rounded-[12px] border border-[var(--veda-gold-500)]/70 bg-[var(--veda-surface)] p-6 sm:p-8 shadow-[0_4px_16px_rgba(120,60,10,0.08)]">
          <div className="flex items-center gap-2 text-[#8A5A00] text-[13px] font-bold uppercase tracking-wider mb-2">
            {isDevata ? <Flame className="w-4 h-4" /> : <Scroll className="w-4 h-4" />}
            <span>{isDevata ? (isHindi ? "वैदिक देवता संकलन" : "Vedic Devata Collection") : (isHindi ? "शास्त्रीय संदर्भ" : "Source texts")}</span>
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--veda-red-800)]">
            {pageTitle}
          </h1>
          <p className="mt-2 text-[15px] text-[#5A4634] leading-relaxed max-w-2xl">
            {pageDesc}
          </p>

          {isDevata ? (
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={devata.mantraPath}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>{isHindi ? "संबंधित पाठ देखें" : "Browse related texts"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={`/search?q=${encodeURIComponent(slug || "agni")}`}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-[var(--veda-cream-150)] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[14px] font-semibold hover:bg-[#F7E5B7] transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isHindi ? "खोज परिणाम देखें" : "Search All References"}</span>
              </Link>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {section.items.map((item) => (
                <Link
                  key={item.en}
                  to={item.path}
                  className="group rounded-[10px] border border-[var(--veda-cream-300)] bg-[var(--veda-cream-50)] hover:border-[var(--veda-gold-500)] p-4 transition-[color,background-color,border-color,box-shadow,transform] flex flex-col justify-between gap-2"
                >
                  <div>
                    <h2 className="font-serif text-[17px] font-bold text-[var(--veda-red-800)]">
                      {isHindi ? item.hi : item.en}
                    </h2>
                    <p className="text-[13.5px] text-[#5A4634] mt-1 leading-relaxed">
                      {isHindi ? item.descHi : item.descEn}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--veda-red-800)] mt-1">
                    <span>{isHindi ? "अध्ययन करें" : "Explore"}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
        {isDevata && <RelatedMantras slug={slug} isHindi={isHindi} />}
      </div>
    </div>
  );
}
