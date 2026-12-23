import { ReadingSection } from "../components/common/ResponsiveReading.jsx";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, ChevronDown, CheckCircle2, HeartHandshake, Scale, ShieldCheck, Users, Sparkles, Target } from "lucide-react";
import SEO from "../components/common/SEO.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { PageHero, RelatedPolicies } from "../components/legal/PolicyLayout.jsx";
import { InPageNav, OrnateHeading, PrimaryButton, SecondaryButton } from "../components/library/vedaSubjectShared.jsx";
import bannerHeritage from "../assets/images/library/banners/banner-vedas-heritage.jpg";
import bannerKashiGhat from "../assets/images/library/banners/banner-kashi-ghat.jpg";
import bannerMantraSunrise from "../assets/images/library/banners/banner-mantra-sunrise.jpg";

const PRINCIPLES = [
  {
    icon: BookOpen,
    hi: "मूल पाठ प्राथमिकता (Text-First)",
    en: "Original text first",
    dHi: "प्रत्येक श्लोक, मंत्र व सूक्त को शुद्ध देवनागरी लिपि में पदच्छेद (पद-पाठ), अन्वय और स्वर-चिह्नों के साथ संकलित किया जाता है। किसी भी प्रकार की विकृति से रहित मूल पाठ ही सर्वोच्च है।",
    dEn: "Every verse and mantra is set in clean Devanagari with word divisions (pada-patha), prose order (anvaya), and exact svara accents.",
  },
  {
    icon: Scale,
    hi: "त्रिविध भाषा प्रणाली",
    en: "Three languages",
    dHi: "मूल संस्कृत के साथ शास्त्रीय हिन्दी भावार्थ, विद्वत्तापूर्ण अंग्रेज़ी अनुवाद (IAST diacritics सहित) एवं जनसाधारण हेतु सरल हिंग्लिश व्याख्या उपलब्ध कराई जाती है।",
    dEn: "Original Sanskrit is accompanied by Hindi bhāvārtha, a scholarly English translation, and a simple Hinglish explanation for everyday readers.",
  },
  {
    icon: ShieldCheck,
    hi: "शत-प्रतिशत शास्त्रीय प्रमाण",
    en: "Every claim cited",
    dHi: "सायण भाष्य, महीधर भाष्य, आदि शंकराचार्य भाष्य एवं प्रामाणिक संहिताओं के मण्डल, काण्ड, सूक्त, अध्याय व श्लोक संख्या का प्रत्यक्ष उद्धरण दिया जाता है।",
    dEn: "Exact book, chapter and verse references matching the standard editions and commentaries (Sayana, Mahidhara, Shankaracharya).",
  },
];

const VIDYA = [
  {
    n: "४", nEn: "4", hi: "चार मुख्य वेद", en: "Four Vedas",
    items: [
      ["ऋग्वेद", "ज्ञान कांड (१०२८ सूक्त)", "Rigveda", "hymns of knowledge (1,028 suktas)"],
      ["यजुर्वेद", "कर्म कांड (शुक्ल व कृष्ण)", "Yajurveda", "ritual action (Shukla & Krishna)"],
      ["सामवेद", "उपासना कांड (सामगान)", "Samaveda", "worship through chant"],
      ["अथर्ववेद", "विज्ञान व समाज व्यवस्था", "Atharvaveda", "knowledge of life and society"],
    ],
  },
  {
    n: "६", nEn: "6", hi: "षडंग वेदाङ्ग", en: "Six Vedangas",
    items: [
      ["शिक्षा", "स्वर व उच्चारण शास्त्र", "Shiksha", "phonetics"],
      ["कल्प", "श्रौत, गृह्य व शुल्ब सूत्र", "Kalpa", "ritual sutras"],
      ["व्याकरण", "पाणिनि अष्टाध्यायी", "Vyakarana", "grammar (Panini)"],
      ["निरुक्त", "यास्क कृत शब्द-निर्वचन", "Nirukta", "etymology (Yaska)"],
      ["छन्द", "पिंगल वैदिक छंद शास्त्र", "Chandas", "metre (Pingala)"],
      ["ज्योतिष", "काल व खगोल विज्ञान", "Jyotisha", "time & astronomy"],
    ],
  },
  {
    n: "४", nEn: "4", hi: "चार उपवेद", en: "Four Upavedas",
    items: [
      ["आयुर्वेद", "चरक-सुश्रुत स्वास्थ्य विज्ञान", "Ayurveda", "health (Charaka, Sushruta)"],
      ["धनुर्वेद", "सामरिक व रक्षा विज्ञान", "Dhanurveda", "martial science"],
      ["गन्धर्ववेद", "संगीत व नाट्यशास्त्र", "Gandharvaveda", "music & drama"],
      ["स्थापत्यवेद (वास्तु)", "मानसार व मयमत", "Sthapatyaveda (Vastu)", "architecture"],
    ],
  },
  {
    n: "४", nEn: "4", hi: "चार मुख्य शास्त्र", en: "Four Shastras",
    items: [
      ["पुराण व इतिहास", "१८ महापुराण, रामायण, महाभारत", "Purana & Itihasa", "18 Puranas, Ramayana, Mahabharata"],
      ["न्याय व वैशेषिक", "तर्क व परमाणु दर्शन", "Nyaya & Vaisheshika", "logic & atomism"],
      ["मीमांसा व वेदांत", "धर्म व आत्मतत्व निर्णय", "Mimamsa & Vedanta", "dharma & the Self"],
      ["धर्मशास्त्र", "मनु, याज्ञवल्क्य व पराशर स्मृति", "Dharmashastra", "Manu, Yajnavalkya, Parashara smritis"],
    ],
  },
];

const STRATA = [
  { num: "०१", hi: "संहिता", en: "Samhita", dHi: "अपौरुषेय मूल मंत्र, सूक्त एवं ऋचाएँ — विश्वामित्र, वसिष्ठ, अत्रि आदि महर्षियों द्वारा अनुभूत दिव्य चेतना।", dEn: "The mantra collections — hymns, prayers and invocations revealed to the ancient Rishis." },
  { num: "०२", hi: "ब्राह्मण", en: "Brahmana", dHi: "मंत्रों का यज्ञीय व अनुष्ठानिक विनियोग, वैज्ञानिक कालक्रम, इतिहास एवं गंभीर दार्शनिक व्याख्याएँ।", dEn: "Prose explaining the ritual use of the mantras and their meaning." },
  { num: "०३", hi: "आरण्यक", en: "Aranyaka", dHi: "यज्ञ का अंतर-रूपांतरण, प्राणोपासना, वानप्रस्थ साधना एवं प्रतीकात्मक आध्यात्मिक चिंतन।", dEn: "Forest treatises on inner meditation, prana-vidya and symbolic sacrifice." },
  { num: "०४", hi: "उपनिषद्", en: "Upanishad", dHi: "ब्रह्मविद्या, आत्मज्ञान, कैवल्य एवं प्रस्थानत्रयी का परम शिखर — 'अहं ब्रह्मास्मि' और 'तत्त्वमसि' का उद्घोष।", dEn: "The culmination (Vedanta): the identity of Atman and Brahman." },
];

const VEDAS = [
  { hi: "ऋग्वेद", en: "Rigveda", sHi: "१० मण्डल • १०२८ सूक्त", sEn: "10 Mandalas • 1,028 Suktas", priest: "होतृ (Hotri)", to: "/library/veda/rigveda" },
  { hi: "यजुर्वेद", en: "Yajurveda", sHi: "शुक्ल व कृष्ण शाखा", sEn: "Shukla & Krishna recensions", priest: "अध्वर्यु (Adhvaryu)", to: "/library/veda/yajurveda" },
  { hi: "सामवेद", en: "Samaveda", sHi: "गान एवं साम ऋचाएँ", sEn: "1,875 melodic samas", priest: "उद्गातृ (Udgatri)", to: "/library/veda/samaveda" },
  { hi: "अथर्ववेद", en: "Atharvaveda", sHi: "२० काण्ड • ७३० सूक्त", sEn: "20 Kandas • 730 Suktas", priest: "ब्रह्मा (Brahma)", to: "/library/veda/atharvaveda" },
];

const DARSHANAS = [
  { rishi: "महर्षि गौतम", rEn: "Gautama", hi: "न्याय", en: "Nyaya", dHi: "१६ पदार्थों का विवेचन — प्रत्यक्ष, अनुमान, उपमान व शब्द प्रमाण द्वारा यथार्थ ज्ञान की सिद्धि।", dEn: "Logic: 16 topics and 4 valid means of knowledge." },
  { rishi: "महर्षि कणाद", rEn: "Kanada", hi: "वैशेषिक", en: "Vaisheshika", dHi: "परमाणुवाद एवं ७ पदार्थों (द्रव्य, गुण, कर्म, सामान्य, विशेष, समवाय, अभाव) का वैज्ञानिक विश्लेषण।", dEn: "Atomism and the categories of the universe." },
  { rishi: "महर्षि कपिल", rEn: "Kapila", hi: "सांख्य", en: "Sankhya", dHi: "प्रकृति एवं पुरुष का विवेक — त्रिगुण (सत्व, रज, तम) एवं २४ भौतिक-मानसिक तत्वों की सृष्टि-प्रक्रिया।", dEn: "Prakriti and Purusha, the three gunas and 24 evolutes." },
  { rishi: "महर्षि पतंजलि", rEn: "Patanjali", hi: "योग", en: "Yoga", dHi: "चित्तवृत्ति निरोध — यम, नियम, आसन, प्राणायाम, प्रत्याहार, धारणा, ध्यान एवं समाधि (अष्टांग योग)।", dEn: "The eight-limbed path of stilling the mind." },
  { rishi: "महर्षि जैमिनि", rEn: "Jaimini", hi: "पूर्व मीमांसा", en: "Purva Mimamsa", dHi: "वैदिक कर्मकांड, यज्ञीय विधि-विधान, मंत्रों का अपौरुषेयत्व एवं कर्तव्य (धर्म) का दार्शनिक औचित्य।", dEn: "Rules of Vedic interpretation, ritual and dharma." },
  { rishi: "महर्षि बादरायण व्यास", rEn: "Badarayana Vyasa", hi: "उत्तर मीमांसा (वेदांत)", en: "Uttara Mimamsa (Vedanta)", dHi: "ब्रह्मसूत्र, उपनिषद एवं गीता (प्रस्थानत्रयी) — जीव, जगत और ब्रह्म का अद्वैत एवं विशिष्टाद्वैत साक्षात्कार।", dEn: "Inquiry into Brahman through the Brahma Sutras, Upanishads and Gita." },
];

const SOURCES = [
  { hi: "वैदिक हेरिटेज पोर्टल (IGNCA)", en: "Vedic Heritage Portal (IGNCA)", tHi: "संस्कृति मंत्रालय, भारत सरकार", tEn: "Ministry of Culture, Govt. of India", dHi: "सस्वर वैदिक संहिताएं, श्रौत सूत्र एवं पांडुलिपि डिजिटल आर्काइव।", dEn: "Accented Vedic samhitas, shrauta sutras and manuscript archive." },
  { hi: "विजडम लाइब्रेरी (WisdomLib)", en: "Wisdom Library", tHi: "अंतरराष्ट्रीय संस्कृत आर्काइव", tEn: "International Sanskrit archive", dHi: "गृह्यसूत्र, सायण भाष्य, शतपथ ब्राह्मण व चरक संहिता शारीरस्थान।", dEn: "Grihya sutras, Sayana bhashya, Shatapatha Brahmana, Charaka Samhita." },
  { hi: "गीताप्रेस गोरखपुर", en: "Gita Press Gorakhpur", tHi: "प्रामाणिक सनातन प्रकाशन", tEn: "Traditional publisher", dHi: "नित्यकर्म पूजा प्रकाश, रुद्राष्टाध्यायी, संस्कार प्रकाश व उपनिषद भाष्य।", dEn: "Nityakarma Puja Prakash, Rudrashtadhyayi, Upanishad commentaries." },
  { hi: "भक्तिलोक (Bhaktilok)", en: "Bhaktilok", tHi: "सनातन अनुष्ठान संग्रह", tEn: "Ritual collection", dHi: "षोडश संस्कार विधि, दैनिक पूजा विधान, आरती, स्तोत्र एवं व्रत कथा संग्रह।", dEn: "Samskara vidhi, daily puja, aartis, stotras and vrata kathas." },
  { hi: "दृक पंचांग (Drik Panchang)", en: "Drik Panchang", tHi: "खगोल एवं मुहूर्त ज्योतिष", tEn: "Astronomy & muhurta", dHi: "षोडशोपचार क्रम, पंचामृत अभिषेक एवं वैदिक नक्षत्र कालगणना।", dEn: "Shodashopachara order, abhisheka and nakshatra timekeeping." },
  { hi: "शैवम् (Shaivam.org)", en: "Shaivam.org", tHi: "शैव आगम एवं श्रीरुद्रम्", tEn: "Shaiva agama & Sri Rudram", dHi: "शुक्ल व कृष्ण यजुर्वेदीय नमकम्-चमकम्, बिल्वाष्टकम् व शिव उपासना।", dEn: "Namakam-Chamakam, Bilvashtakam and Shiva worship." },
  { hi: "चौखम्भा संस्कृत प्रतिष्ठान", en: "Chaukhamba Series", tHi: "वाराणसी शास्त्रीय ग्रंथालय", tEn: "Varanasi classical press", dHi: "कर्मकाण्ड भास्कर, संस्कार विधि, मानसार, मयमत एवं विश्वकर्मा प्रकाश।", dEn: "Karmakanda Bhaskar, Manasara, Mayamata, Vishvakarma Prakash." },
  { hi: "संस्कृत डॉक्यूमेंट्स एवं DSAL", en: "SanskritDocuments / DSAL", tHi: "शिकागो वि.वि. एवं डिजिटल पांडुलिपि", tEn: "Univ. of Chicago & digital texts", dHi: "शुद्ध देवनागरी यूनिकोड, IAST लिप्यंतरण एवं पद-पाठ शुद्धि।", dEn: "Clean Devanagari Unicode, IAST and pada-patha checks." },
];

const STEPS = [
  ["प्रारूप", "Draft"],
  ["विद्वत समीक्षा", "Scholar review"],
  ["शास्त्रीय सत्यापन", "Source verification"],
  ["प्रकाशन", "Publish"],
  ["स्थायी संचयन", "Archive"],
];

function Card({ children, className = "", to }) {
  const cls = `block rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] shadow-[0_2px_10px_rgba(120,60,10,0.06)] ${
    to ? "hover:border-[var(--veda-gold-500)] hover:shadow-[0_8px_22px_rgba(120,60,10,0.12)] transition-[color,background-color,border-color,box-shadow,transform]" : ""
  } ${className}`;
  return to ? <Link to={to} className={cls}>{children}</Link> : <div className={cls}>{children}</div>;
}

function Section({ id, label, alt, children }) {
  return (
    <ReadingSection id={id} label={label} initiallyOpen={id === "mission"}
      className={`scroll-mt-32 ${alt ? "bg-[#FFF5DE] border-y border-[#EFE2C6]" : ""}`}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 md:py-14">{children}</div>
    </ReadingSection>
  );
}

export default function AboutPage() {
  const { isHindi } = useLanguage();
  const t = (hi, en) => (isHindi ? hi : en);
  const [openVidya, setOpenVidya] = useState(null);

  const aboutSchema = [
    {
      "@type": "AboutPage",
      name: "About Veda Structure — वेद संरचना परिचय एवं मिशन",
      url: "https://library.vedastructure.com/about",
      description: "वेद संरचना का उद्देश्य: वैदिक एवं सनातन ज्ञान परंपरा का डिजिटल संरक्षण, प्रामाणिक संदर्भ और शोध-आधारित सुलभता।",
      inLanguage: ["hi", "en", "sa"],
      publisher: {
        "@type": "Organization",
        name: "Veda Structure",
        url: "https://library.vedastructure.com/",
        logo: "https://library.vedastructure.com/veda-structure-icon.jpeg",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "होम (Home)", item: "https://library.vedastructure.com/" },
        { "@type": "ListItem", position: 2, name: "परिचय (About Veda Structure)", item: "https://library.vedastructure.com/about" },
      ],
    },
  ];

  const nav = [
    { href: "#mission", label: t("उद्देश्य", "Mission") },
    { href: "#knowledge", label: t("१८ विद्याएँ", "18 disciplines") },
    { href: "#vedas", label: t("वेद", "Vedas") },
    { href: "#darshanas", label: t("दर्शन", "Darshanas") },
    { href: "#sources", label: t("स्रोत", "Sources") },
    { href: "#how-we-work", label: t("कार्यपद्धति", "How we work") },
  ];

  return (
    <div className="min-h-screen bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)]">
      <SEO
        title={t("About Veda Structure — मिशन, शास्त्रीय दृष्टिकोण एवं अष्टादश विद्या परंपरा", "About Veda Structure — Mission, Scholarly Lineage & Indic Knowledge Systems")}
        description={t(
          "वेद संरचना का ध्येय: चार वेद, उपनिषद, पुराण, षड् दर्शन, षोडश संस्कार एवं वैदिक मंत्रों का शुद्ध सस्वर देवनागरी पाठ, प्रामाणिक संदर्भ और शोध-आधारित डिजिटल संरक्षण।",
          "Veda Structure Mission: Digital preservation of the 4 Vedas, Upanishads, Puranas, 6 Classical Darshanas, 16 Samskaras, and Vedic liturgies with clear source references.",
        )}
        canonical="/about"
        schema={aboutSchema}
      />

      <PageHero
        image={bannerHeritage}
        crumbs={[{ label: t("पुस्तकालय", "Library"), path: "/library" }, { label: t("परिचय", "About") }]}
        tagline={t("वैदिक ज्ञान का संरक्षण, आने वाले कल के लिए", "Preserving Vedic wisdom for a better tomorrow")}
        title={t("वेद पुस्तकालय परिचय", "About Veda Library")}
        subtitle={t(
          "Veda Structure सनातन धर्म, चारों वेदों, उपनिषदों, दर्शनों, गृह्यसूत्रों एवं षोडश संस्कारों का एक खुला डिजिटल संस्थान है, जहाँ प्रत्येक ऋचा अपने मूल सस्वर रूप और प्रामाणिक भाष्य के साथ सुरक्षित है।",
          "Veda Structure is a free, text-first and source-referenced digital library of India's scriptures — the Vedas, Upanishads, Darshanas, Grihya Sutras and Samskaras — with accurate Sanskrit and clear translations.",
        )}
      >
        <div className="mt-5 flex flex-wrap gap-2">
          <PrimaryButton to="/library/veda">{t("चारों वेद देखें", "Explore the 4 Vedas")}</PrimaryButton>
          <SecondaryButton to="/library/samskaras">{t("षोडश संस्कार", "16 Samskaras")}</SecondaryButton>
          <SecondaryButton to="/editorial-policy">{t("संपादकीय नीति", "Editorial Policy")}</SecondaryButton>
        </div>
      </PageHero>

      <InPageNav items={nav} label={t("इस पृष्ठ पर", "On this page")} />

      {/* Mission */}
      <Section id="mission" label={nav.find((item) => item.href === "#mission")?.label}>
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-4 sm:gap-5 items-start">
          <Card className="divide-y divide-[#EFE2C6]">
            {[
              { icon: Sparkles, title: t("हमारी दृष्टि", "Our Vision"), text: t("वैदिक ज्ञान और आधुनिक जीवन में उसकी प्रासंगिकता की गहरी समझ जगाना।", "To inspire a deeper understanding of Vedic wisdom and its relevance in modern life.") },
              { icon: Target, title: t("हमारा लक्ष्य", "Our Mission"), text: t("प्रामाणिक वैदिक ज्ञान को सरल और सुलभ रूप में सुरक्षित, व्यवस्थित और साझा करना।", "To preserve, organise and share authentic Vedic knowledge in a simple and accessible way.") },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4 p-4 sm:p-5">
                <span className="w-12 h-12 rounded-full bg-[#FFE9B0] text-[var(--veda-red-800)] inline-flex items-center justify-center shrink-0" aria-hidden="true"><Icon className="w-6 h-6" /></span>
                <div>
                  <h2 className="font-serif text-[19px] font-bold text-[var(--veda-red-800)]">{title}</h2>
                  <p className="mt-1 text-[14.5px] text-[#4A3A2C] leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
            <div className="flex gap-4 p-4 sm:p-5">
              <span className="w-12 h-12 rounded-full bg-[#FFE9B0] text-[var(--veda-red-800)] inline-flex items-center justify-center shrink-0" aria-hidden="true"><BookOpen className="w-6 h-6" /></span>
              <div>
                <h2 className="font-serif text-[19px] font-bold text-[var(--veda-red-800)]">{t("हम क्या देते हैं", "What We Offer")}</h2>
                <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[14.5px] text-[var(--veda-ink-700)]">
                  {[
                    t("मूल संस्कृत पाठ (देवनागरी)", "Original Sanskrit texts"),
                    t("अर्थ एवं व्याख्या", "Meaning & explanation"),
                    t("लेख एवं शोध", "Articles & insights"),
                    t("ज्योतिष ज्ञान", "Astrological knowledge"),
                    t("ऑडियो पाठ एवं जप", "Audio chanting & japa"),
                    t("प्रामाणिक स्रोत संदर्भ", "Cited sources"),
                  ].map((x) => (
                    <li key={x} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B8893A] shrink-0" aria-hidden="true" />{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
          <div className="space-y-4">
            <Card className="p-4 sm:p-5">
              <h2 className="flex items-center gap-2 font-serif text-[19px] font-bold text-[var(--veda-red-800)]"><Scale className="w-5 h-5" aria-hidden="true" />{t("हमारा दृष्टिकोण", "Our Approach")}</h2>
              <p className="mt-1.5 text-[14.5px] text-[#4A3A2C] leading-relaxed">
                {t("हम विद्वत और सम्मानपूर्ण दृष्टि अपनाते हैं — पारंपरिक ज्ञान के साथ आधुनिक अध्ययन साधन, ताकि पढ़ना सरल और समृद्ध हो।", "We follow a scholarly and respectful approach, combining traditional wisdom with modern learning tools for a richer reading experience.")}
              </p>
            </Card>
            <img src={bannerMantraSunrise} alt={t("सूर्योदय में मंदिर", "Temple at sunrise")} loading="lazy" className="w-full h-36 sm:h-40 object-cover rounded-2xl border border-[#E8D4A8]" />
            <Card className="p-4 sm:p-5">
              <h2 className="font-serif text-[19px] font-bold text-[var(--veda-red-800)]">{t("हमारी प्रेरणा", "Our Inspiration")}</h2>
              <blockquote className="mt-2">
                <p className="font-shloka text-[18px] text-[var(--veda-ink-900)]" lang="sa">तमसो मा ज्योतिर्गमय</p>
                <p className="mt-1 text-[14.5px] italic text-[#4A3A2C]">{t("“अंधकार से प्रकाश की ओर ले चलो।”", "“Lead me from darkness to light.”")}</p>
                <footer className="mt-1 text-[13px] text-[#8A5A00]">— {t("बृहदारण्यक उपनिषद् 1.3.28", "Brihadaranyaka Upanishad 1.3.28")}</footer>
              </blockquote>
            </Card>
          </div>
        </div>
      </Section>

      {/* 18 disciplines */}
      <Section id="knowledge" label={nav.find((item) => item.href === "#knowledge")?.label} alt>
        <OrnateHeading
          title={t("अष्टादश विद्यास्थान", "The 18 disciplines of knowledge")}
          subtitle={t(
            "प्राचीन शास्त्रों (विष्णु पुराण ३.६ एवं याज्ञवल्क्य स्मृति १.३) के अनुसार सनातन ज्ञान १८ शाखाओं में विभाजित है। Veda Structure इन्हीं के अनुसार व्यवस्थित है।",
            "Classical texts (Vishnu Purana 3.6, Yajnavalkya Smriti 1.3) divide traditional knowledge into 18 branches. The library is organised along the same lines.",
          )}
        />
        <div className="phone-rail grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {VIDYA.map((g) => (
            <Card key={g.en} className="p-4 sm:p-5">
              <button
                type="button"
                onClick={() => setOpenVidya((cur) => (cur === g.en ? null : g.en))}
                aria-expanded={openVidya === g.en}
                className="sm:pointer-events-none w-full min-h-[44px] flex items-center gap-3 text-left"
              >
                <span className="w-10 h-10 rounded-full bg-[var(--veda-red-800)] text-white font-bold inline-flex items-center justify-center" aria-hidden="true">
                  {isHindi ? g.n : g.nEn}
                </span>
                <h3 className="flex-1 font-serif text-[18px] font-bold text-[var(--veda-red-800)]">{isHindi ? g.hi : g.en}</h3>
                <ChevronDown
                  className={`sm:hidden w-5 h-5 text-[var(--veda-red-800)] transition-transform ${openVidya === g.en ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              <ul className={`mt-4 space-y-2 ${openVidya === g.en ? "block" : "hidden"} sm:block`}>
                {g.items.map(([nHi, dHi, nEn, dEn]) => (
                  <li key={nEn} className="text-[14px] leading-snug">
                    <span className="font-semibold text-[var(--veda-ink-900)]">{isHindi ? nHi : nEn}</span>
                    <span className="text-[#6B5A4A]"> — {isHindi ? dHi : dEn}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* Vedas & strata */}
      <Section id="vedas" label={nav.find((item) => item.href === "#vedas")?.label}>
        <OrnateHeading
          title={t("चार वेद एवं चतुर्विध वाङ्मय", "The four Vedas and their four layers")}
          subtitle={t(
            "प्रत्येक वेद-शाखा में चार आंतरिक स्तर विद्यमान हैं — संहिता, ब्राह्मण, आरण्यक और उपनिषद्।",
            "Each Veda has four layers — Samhita, Brahmana, Aranyaka and Upanishad — each with its own role.",
          )}
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {VEDAS.map((v) => (
            <Card key={v.en} to={v.to} className="p-4 sm:p-5 group">
              <h3 className="font-serif text-[19px] sm:text-[22px] font-bold text-[var(--veda-red-800)]">{isHindi ? v.hi : v.en}</h3>
              <p className="mt-1 text-[14px] text-[#5A4636]">{isHindi ? v.sHi : v.sEn}</p>
              <p className="mt-3 text-[13px] text-[#6B5A4A]">
                {t("ऋत्विक", "Priest")}: <span className="font-semibold text-[var(--veda-ink-900)]">{v.priest}</span>
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--veda-red-800)]">
                {t("पढ़ें", "Open")} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Card>
          ))}
        </div>
        <ol className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {STRATA.map((s) => (
            <li key={s.en} className="rounded-[14px] border border-dashed border-[var(--veda-gold-500)] bg-[var(--veda-cream-100)] p-4">
              <span className="text-[12px] font-bold text-[#B8893A]">{s.num}</span>
              <h3 className="font-semibold text-[var(--veda-red-800)] text-[16px]">{isHindi ? s.hi : s.en}</h3>
              <p className="mt-1 text-[13.5px] text-[#4A3A2C] leading-relaxed line-clamp-3 sm:line-clamp-none">{isHindi ? s.dHi : s.dEn}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Darshanas */}
      <Section id="darshanas" label={nav.find((item) => item.href === "#darshanas")?.label} alt>
        <OrnateHeading
          title={t("षड् आस्तिक दर्शन", "The six Darshanas")}
          subtitle={t(
            "वेदों को प्रमाण मानने वाले छह प्रमुख दर्शन जीवन, जगत और चेतना के गहनतम प्रश्नों का उत्तर देते हैं।",
            "The six classical schools of Indian philosophy that accept the authority of the Vedas.",
          )}
          action={<SecondaryButton to="/library/darshana">{t("दर्शन पढ़ें", "Read the Darshanas")}</SecondaryButton>}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DARSHANAS.map((d) => (
            <Card key={d.en} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-[19px] font-bold text-[var(--veda-red-800)]">{isHindi ? d.hi : d.en}</h3>
                <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#FFE9B0] text-[var(--veda-red-800)] text-[12px] font-semibold">
                  {isHindi ? d.rishi : d.rEn}
                </span>
              </div>
              <p className="mt-2 text-[14px] text-[#4A3A2C] leading-relaxed line-clamp-2 sm:line-clamp-none">{isHindi ? d.dHi : d.dEn}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Sources */}
      <Section id="sources" label={nav.find((item) => item.href === "#sources")?.label}>
        <OrnateHeading
          title={t("हम किन स्रोतों से मिलान करते हैं", "Sources we cross-check against")}
          subtitle={t(
            "प्रस्तुत प्रत्येक मंत्र, श्लोक और विधि को इन प्रामाणिक स्रोतों से मिलान करके प्रकाशित किया जाता है।",
            "Every verse, ritual sequence and commentary is checked against these reference archives and publishers.",
          )}
          action={<SecondaryButton to="/source-attribution">{t("स्रोत नीति पढ़ें", "Read the source policy")}</SecondaryButton>}
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {SOURCES.map((s) => (
            <Card key={s.en} className="p-4">
              <span className="block text-[12px] font-bold text-[#B8893A]">{isHindi ? s.tHi : s.tEn}</span>
              <h3 className="mt-0.5 font-semibold text-[var(--veda-red-800)] text-[15.5px] leading-snug">{isHindi ? s.hi : s.en}</h3>
              <p className="mt-1 text-[13px] sm:text-[13.5px] text-[#4A3A2C] leading-relaxed line-clamp-3 sm:line-clamp-none">{isHindi ? s.dHi : s.dEn}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* How we work */}
      <Section id="how-we-work" label={nav.find((item) => item.href === "#how-we-work")?.label} alt>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-[12.5px] font-bold uppercase tracking-wide text-[#B8893A]">{t("विद्वान एवं स्वयंसेवक", "Scholars & volunteers")}</p>
            <h2 className="mt-2 font-serif text-[26px] sm:text-[32px] font-bold text-[var(--veda-red-800)] leading-tight">
              {t("कोई भी असत्यापित सामग्री सीधे प्रकाशित नहीं होती", "Nothing unverified goes live")}
            </h2>
            <p className="mt-3 text-[15.5px] text-[var(--veda-ink-700)] leading-relaxed">
              {t(
                "सभी आलेख, मंत्र और अनुवाद एक ५-चरणीय समीक्षा प्रक्रिया से होकर गुजरते हैं:",
                "All submissions, translations and manuscript transcriptions pass through a 5-stage review:",
              )}
            </p>
            <ol className="mt-4 flex flex-wrap gap-2">
              {STEPS.map(([hi, en], i) => (
                <li key={en} className="inline-flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-[var(--veda-surface)] border border-[#E3D3B3] text-[13.5px] font-semibold text-[var(--veda-ink-900)]">
                  <span className="w-6 h-6 rounded-full bg-[var(--veda-red-800)] text-white text-[12px] inline-flex items-center justify-center">{i + 1}</span>
                  {isHindi ? hi : en}
                </li>
              ))}
            </ol>
            <ul className="mt-5 space-y-2">
              {[
                t("प्रमाणित वैदिक पंडितों और संस्कृत शोधार्थियों द्वारा सत्यापन", "Peer-reviewed by Vedic pandits and Sanskrit scholars"),
                t("निःशुल्क, सार्वभौमिक एवं सर्व-सुलभ डिजिटल ज्ञान का अधिकार", "Free, open access for practitioners, students and researchers"),
                t("पाण्डुलिपि संरक्षण एवं दुर्लभ ग्रंथों का डिजिटलीकरण", "Digital preservation of rare manuscripts and commentaries"),
              ].map((x) => (
                <li key={x} className="flex gap-2 text-[14.5px] text-[var(--veda-ink-700)]">
                  <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link
                to="/contribute"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold"
              >
                <HeartHandshake className="w-4 h-4" aria-hidden="true" /> {t("योगदान करें", "Contribute")}
              </Link>
              <Link
                to="/scholars"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-[var(--veda-gold-500)] bg-[var(--veda-cream-150)] text-[var(--veda-red-800)] text-[14px] font-semibold hover:bg-[#F7E5B7]"
              >
                <Users className="w-4 h-4" aria-hidden="true" /> {t("विद्वान मंडल", "Scholars & editors")}
              </Link>
            </div>
          </div>
          <img
            src={bannerKashiGhat}
            alt={t("काशी घाट पर गंगा आरती", "Ganga aarti at a Kashi ghat")}
            loading="lazy"
            className="w-full h-[260px] sm:h-[360px] object-cover rounded-[20px] border border-[#E3D3B3] shadow-[0_10px_30px_rgba(120,60,10,0.15)]"
          />
        </div>
      </Section>

      <RelatedPolicies current="about" />
    </div>
  );
}
