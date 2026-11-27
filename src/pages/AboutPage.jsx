import React from "react";
import { Link, useNavigate } from "react-router-dom";
import SEO from "../components/common/SEO.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import {
  BookOpen,
  Sparkles,
  ShieldCheck,
  Users,
  Feather,
  CheckCircle2,
  ArrowRight,
  Flame,
  Layers,
  HeartHandshake,
  Compass,
  FileText,
  Search,
  Scale,
  Home,
  GraduationCap,
  Scroll,
  Sun,
  Award,
  Globe2,
  Cpu
} from "lucide-react";
import bannerSanctum from "../assets/images/library/banners/banner-sanctum.png";
import bannerKashiGhat from "../assets/images/library/banners/banner-kashi-ghat.png";

export default function AboutPage({ onOpenSearch }) {
  const navigate = useNavigate();
  const { isHindi } = useLanguage();

  const aboutSchema = [
    {
      "@type": "AboutPage",
      name: "About Veda Structure — वेद संरचना परिचय एवं मिशन",
      url: "https://library.vedastructure.com/about",
      description:
        "वेद संरचना का उद्देश्य: वैदिक एवं सनातन ज्ञान परंपरा का डिजिटल संरक्षण, प्रामाणिक संदर्भ और शोध-आधारित सुलभता।",
      inLanguage: ["hi", "en", "sa"],
      publisher: {
        "@type": "Organization",
        name: "Veda Structure",
        url: "https://library.vedastructure.com/",
        logo: "https://library.vedastructure.com/veda-structure-icon.jpeg"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "होम (Home)",
          item: "https://library.vedastructure.com/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "परिचय (About Veda Structure)",
          item: "https://library.vedastructure.com/about"
        }
      ]
    }
  ];

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#111111] selection:bg-[#FFD21F] selection:text-[#111111]">
      <SEO
        title={isHindi ? "About Veda Structure — मिशन, शास्त्रीय दृष्टिकोण एवं अष्टादश विद्या परंपरा" : "About Veda Structure — Mission, Scholarly Lineage & Indic Knowledge Systems"}
        description={isHindi ? "वेद संरचना का ध्येय: चार वेद, उपनिषद, पुराण, षड् दर्शन, षोडश संस्कार एवं वैदिक मंत्रों का शुद्ध सस्वर देवनागरी पाठ, प्रामाणिक संदर्भ और शोध-आधारित डिजिटल संरक्षण।" : "Veda Structure Mission: Digital preservation of the 4 Vedas, Upanishads, Puranas, 6 Classical Darshanas, 16 Samskaras, and Vedic liturgies with rigorous canonical citations."}
        canonical="/about"
        schema={aboutSchema}
      />

      {/* Standardized Breadcrumbs Bar */}
      <div className="bg-white border-b border-[#E5E5E5] py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-[#555555]">
          <Link to="/library" className="hover:text-[#111111] flex items-center gap-1 font-medium transition-colors">
            <Home className="w-3.5 h-3.5 text-[#D9A441]" />
            <span>{isHindi ? "पुस्तकालय" : "Library"}</span>
          </Link>
          <span className="text-[#D9A441]">›</span>
          <span className="text-[#111111] font-bold">
            {isHindi ? "परिचय (About Veda Structure)" : "About Veda Structure"}
          </span>
        </div>
      </div>

      {/* 1. Scholarly Hero Banner */}
      <section className="relative bg-[#111111] text-white py-8 sm:py-12 px-3.5 sm:px-6 lg:px-8 border-b-2 border-[#D9A441] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={bannerSanctum}
            alt="Veda Structure Sanctum"
            className="w-full h-full object-cover object-center opacity-85 scale-102 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/70" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-black/80" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1F1F1F]/90 border border-[#D9A441]/60 text-[#FFD21F] text-xs font-bold uppercase tracking-widest shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD21F]" />
            <span>{isHindi ? "वेद संरचना डिजिटल ज्ञानकोष" : "Veda Structure Digital Knowledge Archive"}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight drop-shadow-md">
            {isHindi
              ? "वैदिक एवं भारतीय ज्ञान परंपरा का प्रामाणिक डिजिटल संग्रह"
              : "Preserving and Digitizing the Living Wisdom of Vedic Traditions"}
          </h1>

          <p className="max-w-3xl mx-auto font-devanagari text-sm sm:text-base md:text-lg text-stone-100 leading-relaxed font-normal">
            {isHindi
              ? "Veda Structure सनातन धर्म, चारों वेदों, उपनिषदों, दर्शनों, गृह्यसूत्रों एवं षोडश संस्कारों का एक ऐसा खुला डिजिटल संस्थान है, जहाँ प्रत्येक ऋचा अपने मूल सस्वर रूप, प्रामाणिक भाष्य और वैज्ञानिक संगति के साथ सुरक्षित है।"
              : "Veda Structure is an authentic, text-first, source-referenced digital knowledge archive dedicated to preserving India's eternal intellectual heritage with phonological precision and philosophical rigor."}
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <Link
              to="/library/veda"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-bold text-sm transition-all shadow-md cursor-pointer border border-[#FFD21F]"
            >
              <BookOpen className="w-4 h-4 text-[#111111]" />
              <span>{isHindi ? "चारों वेद अन्वेषण करें" : "Explore The 4 Vedas"}</span>
            </Link>
            <Link
              to="/library/samskaras"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/25 transition-all cursor-pointer backdrop-blur-xs"
            >
              <Flame className="w-4 h-4 text-[#FFD21F]" />
              <span>{isHindi ? "षोडश संस्कार वितान" : "16 Vedic Samskaras"}</span>
            </Link>
            <Link
              to="/editorial-policy"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/25 transition-all cursor-pointer backdrop-blur-xs"
            >
              <ShieldCheck className="w-4 h-4 text-[#FFD21F]" />
              <span>{isHindi ? "संपादकीय नीति" : "Editorial Policy"}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Foundational Philosophy & Purpose (तात्विक अधिष्ठान) */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="bg-stone-50 border border-[#E5E5E5] rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#111111] bg-[#FFD21F] px-3 py-1 rounded-full border border-[#FFD21F]">
              {isHindi ? "तात्विक अधिष्ठान एवं उत्पत्ति" : "Foundational Philosophy & Genesis"}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#111111] leading-snug">
              {isHindi
                ? "श्रुति परंपरा से डिजिटल काल तक: ज्ञान का सार्वभौमिक संरक्षण"
                : "From Oral Shruti Tradition to the Digital Age: Universal Preservation"}
            </h2>
            <p className="text-sm text-[#555555] font-devanagari leading-relaxed">
              {isHindi
                ? "प्राचीन काल में वेदों का संरक्षण 'श्रुति' (कर्ण-परंपरा) द्वारा किया गया। उदात्त, अनुदात्त और स्वरित के त्रि-स्तरीय स्वर-विधान ने सहस्रों वर्षों तक मंत्रों को बिना एक भी मात्रा बदले सुरक्षित रखा। Veda Structure का उद्देश्य उसी अपौरुषेय सत्य को आधुनिक डिजिटल युग में विशुद्ध रूप से पुनर्स्थापित करना है।"
                : "In antiquity, the Vedic corpus was preserved through an immaculate oral mnemonic science (Shruti) with exact pitch accents (Udatta, Anudatta, Svarita). Veda Structure bridges that unbroken oral lineage with modern digital precision."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#FFD21F]/20 border border-[#FFD21F] flex items-center justify-center text-[#111111]">
                <BookOpen className="w-5 h-5 text-[#D9A441]" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#111111]">
                {isHindi ? "१. मूल पाठ प्राथमिकता (Text-First)" : "1. Canonical Text-First"}
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] font-devanagari leading-relaxed">
                {isHindi
                  ? "प्रत्येक श्लोक, मंत्र व सूक्त को शुद्ध देवनागरी लिपि में पदच्छेद (पद-पाठ), अन्वय और स्वर-चिह्नों के साथ संकलित किया जाता है। किसी भी प्रकार की विकृति से रहित मूल पाठ ही सर्वोच्च है।"
                  : "Every verse and mantra is curated in pure Devanagari script with word divisions (pada-patha), logical syntax (anvaya), and exact svara accents."}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#FFD21F]/20 border border-[#FFD21F] flex items-center justify-center text-[#111111]">
                <Scale className="w-5 h-5 text-[#D9A441]" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#111111]">
                {isHindi ? "२. त्रिविध भाषा प्रणाली" : "2. Trilingual Precision"}
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] font-devanagari leading-relaxed">
                {isHindi
                  ? "मूल संस्कृत के साथ शास्त्रीय हिन्दी भावार्थ, विद्वत्तापूर्ण अंग्रेज़ी अनुवाद (IAST diacritics सहित) एवं जनसाधारण हेतु सरल हिंग्लिश व्याख्या उपलब्ध कराई जाती है।"
                  : "Original Sanskrit is accompanied by authoritative Hindi bhāvartha, international standard IAST transliteration, and scholarly English expositions."}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#FFD21F]/20 border border-[#FFD21F] flex items-center justify-center text-[#111111]">
                <ShieldCheck className="w-5 h-5 text-[#D9A441]" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#111111]">
                {isHindi ? "३. शत-प्रतिशत शास्त्रीय प्रमाण" : "3. 100% Canonical Verification"}
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] font-devanagari leading-relaxed">
                {isHindi
                  ? "सायण भाष्य, महीधर भाष्य, आदि शंकराचार्य भाष्य एवं प्रामाणिक संहिताओं के मण्डल, काण्ड, सूक्त, अध्याय व श्लोक संख्या का प्रत्यक्ष उद्धरण दिया जाता है।"
                  : "Complete citations with exact book, chapter, and verse references matching canonical recensions (Sayana, Mahidhara, and Shankaracharya Bhashyas)."}
              </p>
            </div>
          </div>
        </div>

        {/* 3. The 18 Canonical Disciplines (अष्टादश विद्याएं) */}
        <div className="space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#111111] bg-[#FFD21F] px-3 py-1 rounded-full border border-[#FFD21F]">
              {isHindi ? "अष्टादश विद्यास्थान — १८ ज्ञान-शाखाएं" : "The 18 Disciplines of Indian Knowledge (Ashtadasha Vidyasthana)"}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#111111]">
              {isHindi
                ? "समग्र वैदिक वाङ्मय का १८-आयामी वर्गीकरण"
                : "The Complete 18-Dimensional Taxonomy of Indic Wisdom"}
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] font-devanagari leading-relaxed">
              {isHindi
                ? "प्राचीन शास्त्रों (विष्णु पुराण ३.६ एवं याज्ञवल्क्य स्मृति १.३) के अनुसार सनातन ज्ञान १८ शाखाओं में विभाजित है। Veda Structure इन सभी १८ विधाओं को व्यवस्थित रूप से प्रस्तुत करता है:"
                : "Classical treatises classify universal knowledge into 18 foundational disciplines encompassing core revelation, auxiliary sciences, and practical technologies:"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#FFD21F] text-[#111111] font-bold text-xs flex items-center justify-center font-mono">४</span>
                <h3 className="font-serif text-base font-bold text-[#111111]">{isHindi ? "चार मुख्य वेद" : "4 Primary Vedas"}</h3>
              </div>
              <ul className="text-xs text-[#555555] space-y-1.5 font-medium">
                <li>• <strong>ऋग्वेद:</strong> ज्ञान कांड (१०२८ सूक्त)</li>
                <li>• <strong>यजुर्वेद:</strong> कर्म कांड (शुक्ल व कृष्ण)</li>
                <li>• <strong>सामवेद:</strong> उपासना कांड (सामगान)</li>
                <li>• <strong>अथर्ववेद:</strong> विज्ञान व समाज व्यवस्था</li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#FFD21F] text-[#111111] font-bold text-xs flex items-center justify-center font-mono">६</span>
                <h3 className="font-serif text-base font-bold text-[#111111]">{isHindi ? "षडंग वेदाङ्ग" : "6 Auxiliary Vedangas"}</h3>
              </div>
              <ul className="text-xs text-[#555555] space-y-1.5 font-medium">
                <li>• <strong>शिक्षा:</strong> स्वर व उच्चारण शास्त्र</li>
                <li>• <strong>कल्प:</strong> श्रौत, गृह्य व शुल्ब सूत्र</li>
                <li>• <strong>व्याकरण:</strong> पाणिनि अष्टाध्यायी</li>
                <li>• <strong>निरुक्त:</strong> यास्क कृत शब्द-निर्वचन</li>
                <li>• <strong>छन्द:</strong> पिंगल वैदिक छंद शास्त्र</li>
                <li>• <strong>ज्योतिष:</strong> काल व खगोल विज्ञान</li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#FFD21F] text-[#111111] font-bold text-xs flex items-center justify-center font-mono">४</span>
                <h3 className="font-serif text-base font-bold text-[#111111]">{isHindi ? "चार उपवेद" : "4 Applied Upavedas"}</h3>
              </div>
              <ul className="text-xs text-[#555555] space-y-1.5 font-medium">
                <li>• <strong>आयुर्वेद:</strong> चरक-सुश्रुत स्वास्थ्य विज्ञान</li>
                <li>• <strong>धनुर्वेद:</strong> सामरिक व रक्षा विज्ञान</li>
                <li>• <strong>गन्धर्ववेद:</strong> संगीत व नाट्यशास्त्र</li>
                <li>• <strong>स्थापत्यवेद (वास्तु):</strong> मानसार व मयमत</li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#FFD21F] text-[#111111] font-bold text-xs flex items-center justify-center font-mono">४</span>
                <h3 className="font-serif text-base font-bold text-[#111111]">{isHindi ? "चार मुख्य शास्त्र" : "4 Classical Shastras"}</h3>
              </div>
              <ul className="text-xs text-[#555555] space-y-1.5 font-medium">
                <li>• <strong>पुराण व इतिहास:</strong> १८ महापुराण, रामायण, महाभारत</li>
                <li>• <strong>न्याय व वैशेषिक:</strong> तर्क व परमाणु दर्शन</li>
                <li>• <strong>मीमांसा व वेदांत:</strong> धर्म व आत्मतत्व निर्णय</li>
                <li>• <strong>धर्मशास्त्र:</strong> मनु, याज्ञवल्क्य व पराशर स्मृति</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 4. Archival Architecture Overview — 4 Layers of Vedic Canon */}
        <div className="px-4 sm:px-8 py-6 sm:py-8 rounded-2xl bg-stone-50 border border-[#E5E5E5] space-y-6">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#111111] bg-[#FFD21F] px-3 py-1 rounded-full border border-[#FFD21F]">
              {isHindi ? "चतुर्विध वाङ्मय संरचना" : "The 4 Canonical Strata"}
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#111111]">
              {isHindi ? "संहिता, ब्राह्मण, आरण्यक एवं उपनिषद्" : "Samhita, Brahmana, Aranyaka & Upanishad"}
            </h3>
            <p className="text-sm text-[#555555] font-devanagari leading-relaxed">
              {isHindi
                ? "वैदिक साहित्य केवल मंत्रों का संकलन नहीं है, बल्कि प्रत्येक वेद-शाखा में चार सुव्यवस्थित आंतरिक स्तर विद्यमान हैं। Veda Structure इन चारों स्तरों को उनके मूल संबंध सहित प्रस्तुत करता है:"
                : "The Vedic canon is hierarchically arranged into four canonical layers across all traditional schools, each fulfilling a vital role from primeval hymns to non-dual realization."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: "०१",
                titleHi: "संहिता (Samhita)",
                titleEn: "Samhita (Mantra Canon)",
                descHi: "अपौरुषेय मूल मंत्र, सूक्त एवं ऋचाएँ — विश्वामित्र, वसिष्ठ, अत्रि आदि महर्षियों द्वारा अनुभूत दिव्य चेतना।",
                descEn: "The primeval mantra collections of sacred hymns, prayers, and invocations revealed to the ancient Rishis."
              },
              {
                num: "०२",
                titleHi: "ब्राह्मण (Brahmana)",
                titleEn: "Brahmana (Liturgical Exegesis)",
                descHi: "मंत्रों का यज्ञीय व अनुष्ठानिक विनियोग, वैज्ञानिक कालक्रम, इतिहास एवं गंभीर दार्शनिक व्याख्याएँ।",
                descEn: "Prose exegesis explaining the ritual context, sacrificial applications, and liturgical science of mantras."
              },
              {
                num: "०३",
                titleHi: "आरण्यक (Aranyaka)",
                titleEn: "Aranyaka (Forest Meditations)",
                descHi: "यज्ञ का अंतर-रूपांतरण, प्राणोपासना, वानप्रस्थ साधना एवं प्रतीकात्मक आध्यात्मिक चिंतन।",
                descEn: "Contemplative forest treatises detailing esoteric meditations, prana-vidya, and symbolic inner sacrifices."
              },
              {
                num: "०४",
                titleHi: "उपनिषद् (Upanishad)",
                titleEn: "Upanishad (Vedanta Metaphysics)",
                descHi: "ब्रह्मविद्या, आत्मज्ञान, कैवल्य एवं प्रस्थानत्रयी का परम शिखर — 'अहं ब्रह्मास्मि' और 'तत्त्वमसि' का उद्घोष।",
                descEn: "The culmination of Vedic wisdom (Vedanta) revealing the non-dual identity of Atman and Supreme Brahman."
              }
            ].map((layer) => (
              <div key={layer.num} className="p-4 rounded-xl bg-white border border-[#E5E5E5] space-y-1.5 shadow-2xs">
                <span className="text-xs font-mono font-bold text-[#D9A441]">{layer.num}</span>
                <h4 className="font-serif text-base font-bold text-[#111111]">
                  {isHindi ? layer.titleHi : layer.titleEn}
                </h4>
                <p className="text-xs text-[#555555] leading-relaxed">
                  {isHindi ? layer.descHi : layer.descEn}
                </p>
              </div>
            ))}
          </div>

          {/* Four Holy Vedas Grid */}
          <div className="pt-4 border-t border-[#E5E5E5]">
            <h4 className="font-serif text-lg font-bold text-[#111111] mb-3">
              {isHindi ? "चार प्रमुख वेद एवं उनके ऋत्विक" : "The Four Holy Vedas & Presiding Priests"}
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {[
                { title: "ऋग्वेद", enTitle: "Rigveda", subHi: "१० मण्डल • १०२८ सूक्त", subEn: "10 Mandalas • 1,028 Suktas", priest: "होतृ (Hotri)", link: "/library/veda?sub=rigveda" },
                { title: "यजुर्वेद", enTitle: "Yajurveda", subHi: "शुक्ल व कृष्ण शाखा", subEn: "Shukla & Krishna Recensions", priest: "अध्वर्यु (Adhvaryu)", link: "/library/veda?sub=yajurveda" },
                { title: "सामवेद", enTitle: "Samaveda", subHi: "गान एवं साम ऋचाएँ", subEn: "1,875 Melodic Samas", priest: "उद्गातृ (Udgatri)", link: "/library/veda?sub=samaveda" },
                { title: "अथर्ववेद", enTitle: "Atharvaveda", subHi: "२० काण्ड • ७३० सूक्त", subEn: "20 Kandas • 5,977 Mantras", priest: "ब्रह्मा (Brahma)", link: "/library/veda?sub=atharvaveda" },
              ].map((v) => (
                <Link
                  key={v.title}
                  to={v.link}
                  className="p-3.5 rounded-xl bg-white border border-[#E5E5E5] hover:border-[#D9A441] transition-all group shadow-2xs"
                >
                  <h5 className="font-serif text-base font-bold text-[#111111] group-hover:text-[#D9A441]">
                    {isHindi ? v.title : v.enTitle}
                  </h5>
                  <p className="text-xs text-[#555555] mt-0.5">{isHindi ? v.subHi : v.subEn}</p>
                  <span className="inline-block mt-1.5 text-[10px] font-bold text-[#111111] bg-[#FFD21F] px-2 py-0.5 rounded border border-[#FFD21F]">
                    {v.priest}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* 5. The Six Astika Darshanas (षड् आस्तिक दर्शन) */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#111111] bg-[#FFD21F] px-3 py-1 rounded-full border border-[#FFD21F]">
              {isHindi ? "षड् आस्तिक दर्शन — भारतीय तत्वमीमांसा" : "The 6 Astika Darshanas (Orthodox Philosophical Systems)"}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#111111]">
              {isHindi ? "प्रत्यक्ष प्रमाण, तर्क, सृष्टि-रचना एवं मोक्ष विचार" : "Epistemology, Logic, Cosmology & Liberation"}
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] font-devanagari leading-relaxed">
              {isHindi
                ? "वेदों को प्रमाण मानने वाले छह प्रमुख दर्शन जीवन, जगत और चेतना के गहनतम प्रश्नों का तार्किक व वैज्ञानिक उत्तर देते हैं:"
                : "The six orthodox schools of Indian philosophy providing rigorous logical, psychological, and metaphysical analyses of existence:"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                sutra: "महर्षि गौतम",
                nameHi: "न्याय दर्शन (Nyaya)",
                nameEn: "Nyaya (Epistemology & Logic)",
                descHi: "१६ पदार्थों का विवेचन — प्रत्यक्ष, अनुमान, उपमान व शब्द प्रमाण द्वारा यथार्थ ज्ञान की सिद्धि।",
                descEn: "Logical framework of 16 philosophical topics and 4 valid sources of knowledge."
              },
              {
                sutra: "महर्षि कणाद",
                nameHi: "वैशेषिक दर्शन (Vaisheshika)",
                nameEn: "Vaisheshika (Atomism & Metaphysics)",
                descHi: "परमाणुवाद एवं ७ पदार्थों (द्रव्य, गुण, कर्म, सामान्य, विशेष, समवाय, अभाव) का वैज्ञानिक विश्लेषण।",
                descEn: "Atomic cosmology postulating the physical composition and categories of the universe."
              },
              {
                sutra: "महर्षि कपिल",
                nameHi: "सांख्य दर्शन (Sankhya)",
                nameEn: "Sankhya (Dualistic Evolution)",
                descHi: "प्रकृति एवं पुरुष का विवेक — त्रिगुण (सत्व, रज, तम) एवं २४ भौतिक-मानसिक तत्वों की सृष्टि-प्रक्रिया।",
                descEn: "Systematic dualism distinguishing unmanifest Prakriti, eternal Purusha, and 24 evolutes."
              },
              {
                sutra: "महर्षि पतंजलि",
                nameHi: "योग दर्शन (Yoga)",
                nameEn: "Yoga (Psychology & Samadhi)",
                descHi: "चित्तवृत्ति निरोध — यम, नियम, आसन, प्राणायाम, प्रत्याहार, धारणा, ध्यान एवं समाधि (अष्टांग योग)।",
                descEn: "8-limbed path of consciousness purification and union with the transcendent Self."
              },
              {
                sutra: "महर्षि जैमिनि",
                nameHi: "पूर्व मीमांसा (Purva Mimamsa)",
                nameEn: "Purva Mimamsa (Dharma & Hermeneutics)",
                descHi: "वैदिक कर्मकांड, यज्ञीय विधि-विधान, मंत्रों का अपौरुषेयत्व एवं कर्तव्य (धर्म) का दार्शनिक औचित्य।",
                descEn: "Rules of Vedic interpretation, sacrificial karma, and the inviolable authority of Shruti."
              },
              {
                sutra: "महर्षि बादरायण व्यास",
                nameHi: "उत्तर मीमांसा (वेदांत)",
                nameEn: "Uttara Mimamsa (Vedanta)",
                descHi: "ब्रह्मसूत्र, उपनिषद एवं गीता (प्रस्थानत्रयी) — जीव, जगत और ब्रह्म का अद्वैत एवं विशिष्टाद्वैत साक्षात्कार।",
                descEn: "The supreme non-dual inquiry into ultimate Brahman, Maya, and Self-realization."
              }
            ].map((d, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-stone-50 border border-[#E5E5E5] space-y-1.5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-sm sm:text-base font-bold text-[#111111]">
                    {isHindi ? d.nameHi : d.nameEn}
                  </h4>
                  <span className="text-[10px] font-bold text-[#D9A441] bg-white px-2 py-0.5 rounded border border-[#E5E5E5]">
                    {d.sutra}
                  </span>
                </div>
                <p className="text-xs text-[#555555] leading-relaxed">
                  {isHindi ? d.descHi : d.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Research Quality & Academic Canonical Portals (८+ प्रमाण स्रोत) */}
        <div className="p-6 sm:p-8 rounded-3xl bg-stone-50 border border-[#E5E5E5] space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#111111] bg-[#FFD21F] px-3 py-1 rounded-full border border-[#FFD21F]">
              {isHindi ? "प्रमाण एवं अनुसंधान स्रोत" : "Canonical Research Authorities & Portals"}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#111111]">
              {isHindi
                ? "८+ प्रतिष्ठित राष्ट्रीय एवं अंतरराष्ट्रीय संदर्भ संस्थान"
                : "Cross-Verified Across 8+ Global Indological Canons"}
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] font-devanagari leading-relaxed">
              {isHindi
                ? "Veda Structure पर प्रस्तुत प्रत्येक मंत्र, श्लोक और विधि को निम्नलिखित ८ सर्वोच्च प्रामाणिक स्रोतों से मिलान करके प्रकाशित किया जाता है:"
                : "Every verse, ritual sequence, and bhashya is cross-referenced against authoritative national and scholarly archives:"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              { name: "वैदिक हेरिटेज पोर्टल (IGNCA)", enName: "Vedic Heritage Portal", tag: "संस्कृति मंत्रालय, भारत सरकार", desc: "सस्वर वैदिक संहिताएं, श्रौत सूत्र एवं पांडुलिपि डिजिटल आर्काइव।" },
              { name: "विजडम लाइब्रेरी (WisdomLib)", enName: "Wisdom Library", tag: "अंतरराष्ट्रीय संस्कृत आर्काइव", desc: "गृह्यसूत्र, सायण भाष्य, शतपथ ब्राह्मण व चरक संहिता शारीरस्थान।" },
              { name: "गीताप्रेस गोरखपुर", enName: "Gita Press Gorakhpur", tag: "प्रामाणिक सनातन प्रकाशन", desc: "नित्यकर्म पूजा प्रकाश, रुद्राष्टाध्यायी, संस्कार प्रकाश व उपनिषद भाष्य।" },
              { name: "भक्तिलोक (Bhaktilok)", enName: "Bhaktilok Portal", tag: "सनातन अनुष्ठान संग्रह", desc: "षोडश संस्कार विधि, दैनिक पूजा विधान, आरती, स्तोत्र एवं व्रत कथा संग्रह।" },
              { name: "दृक पंचांग (Drik Panchang)", enName: "Drik Panchang", tag: "खगोल एवं मुहूर्त ज्योतिष", desc: "षोडशोपचार क्रम, पंचामृत अभिषेक एवं वैदिक नक्षत्र कालगणना।" },
              { name: "शैवम् (Shaivam.org)", enName: "Shaivam.org Archive", tag: "शैव आगम एवं श्रीरुद्रम्", desc: "शुक्ल व कृष्ण यजुर्वेदीय नमकम्-चमकम्, बिल्वाष्टकम् व शिव उपासना।" },
              { name: "चौखम्भा संस्कृत प्रतिष्ठान", enName: "Chaukhamba Series", tag: "वाराणसी शास्त्रीय ग्रंथालय", desc: "कर्मकाण्ड भास्कर, संस्कार विधि, मानसार, मयमत एवं विश्वकर्मा प्रकाश।" },
              { name: "संस्कृत डॉक्यूमेंट्स एवं DSAL", enName: "SanskritDocuments / DSAL", tag: "शिकागो वि.वि. एवं डिजिटल पांडुलिपि", desc: "शुद्ध देवनागरी यूनिकोड, IAST लिप्यंतरण एवं पद-पाठ शुद्धि।" },
            ].map((s, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-white border border-[#E5E5E5] space-y-1 shadow-2xs">
                <span className="text-[10px] font-bold text-[#D9A441] block">{s.tag}</span>
                <h4 className="font-serif text-sm font-bold text-[#111111]">
                  {isHindi ? s.name : s.enName}
                </h4>
                <p className="text-xs text-[#666666] leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 7. Contribution and Volunteer Governance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-4">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#111111] bg-[#FFD21F] px-3 py-1 rounded-full border border-[#FFD21F]">
              {isHindi ? "विद्वान एवं स्वयंसेवक सहयोग" : "Scholars & Volunteers"}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#111111]">
              {isHindi
                ? "वैदिक विद्वानों और शोधार्थियों का खुला सहयोग"
                : "Open Scholarly Collaboration & Peer-Review Governance"}
            </h2>
            <p className="text-sm text-[#555555] font-devanagari leading-relaxed">
              {isHindi
                ? "Veda Structure पर कोई भी असत्यापित सामग्री सीधे प्रकाशित नहीं की जाती। सभी आलेख, मंत्र और अनुवाद एक कठोर ५-चरणीय समीक्षा प्रक्रिया (प्रारूप ➔ विद्वत समीक्षा ➔ शास्त्रीय सत्यापन ➔ प्रकाशन ➔ स्थायी संचयन) से होकर गुजरते हैं।"
                : "No unverified content is published directly. All submissions, translations, and manuscript transcriptions pass through a rigorous 5-stage editorial review workflow before going live."}
            </p>
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[#111111]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>{isHindi ? "प्रमाणित वैदिक पंडितों और संस्कृत शोधार्थियों द्वारा सत्यापन" : "Peer-reviewed by verified Vedic Pandits and Sanskrit scholars"}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#111111]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>{isHindi ? "निःशुल्क, सार्वभौमिक एवं सर्व-सुलभ डिजिटल ज्ञान का अधिकार" : "Free, universal open access for practitioners, students, and researchers"}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#111111]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>{isHindi ? "पाण्डुलिपि संरक्षण एवं दुर्लभ ग्रंथों का डिजिटलीकरण" : "Digital preservation of endangered palm-leaf manuscripts and rare commentaries"}</span>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                to="/contribute"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFD21F] hover:bg-[#D9A441] text-[#111111] font-bold text-xs transition-all shadow-xs border border-[#FFD21F]"
              >
                <HeartHandshake className="w-4 h-4 text-[#111111]" />
                <span>{isHindi ? "योगदान निर्देशिका पढ़ें" : "Contribution Guidelines"}</span>
              </Link>
              <Link
                to="/scholars"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#E5E5E5] hover:border-[#D9A441] text-[#111111] font-bold text-xs transition-colors"
              >
                <Users className="w-4 h-4 text-[#D9A441]" />
                <span>{isHindi ? "विद्वान मंडल देखें" : "Scholars & Editors"}</span>
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E5E5] overflow-hidden shadow-sm">
            <img
              src={bannerKashiGhat}
              alt="Sacred Tradition"
              className="w-full h-80 object-cover object-center"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
