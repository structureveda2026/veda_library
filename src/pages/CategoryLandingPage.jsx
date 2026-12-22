import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams, Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import SEO from "../components/common/SEO.jsx";
import NotFoundPage from "./NotFoundPage.jsx";
import GlobalLoading from "../components/common/GlobalLoading.jsx";
import VedasCategoryView from "../components/library/VedasCategoryView.jsx";
import UpanishadsCategoryView from "../components/library/UpanishadsCategoryView.jsx";
import VedicEntityImage, {
  getVedicEntityType,
} from "../components/common/VedicEntityImage.jsx";
import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Sparkles,
  Home,
  CheckCircle2,
  Layers,
  Search,
  HelpCircle,
  FileText,
  Filter,
  X,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Bookmark
} from "lucide-react";
import { CATEGORIES_DATA } from "../data/templates/categoriesData.js";
import VedicLibraryService, {
  normalizeCategorySlugInput,
} from "../services/vedicLibraryService.js";
import {
  resolveLibraryImage,
  resolveCategoryBannerImage,
  handleImageError,
  DEFAULT_CARD_FALLBACK,
  DEFAULT_BANNER_FALLBACK,
  bannerAltar,
  cardShrautaImg,
  cardUpanishadImg,
  cardGitaImg,
  cardPuranaImg,
} from "../lib/libraryMedia.js";

function displayValue(value) {
  if (value === null || value === undefined) return "";
  const text = String(value).trim();
  return /^(undefined|null|nan)$/i.test(text) ? "" : text;
}

function resolveSageAndDeity(card, isHindi = true) {
  const name = (card.name || "").toLowerCase();
  const enName = (card.enName || "").toLowerCase();
  const desc = (card.desc || "").toLowerCase();
  let rishi = displayValue(card.rishi) || null;
  let devata = displayValue(card.devata) || null;
  let enRishi = displayValue(card.enRishi) || null;
  let enDevata = displayValue(card.enDevata) || null;

  if (name.includes("अग्नि") || desc.includes("अग्नि") || enName.includes("agni")) {
    rishi = rishi || "मधुच्छन्दा वैश्वामित्र";
    devata = devata || "अग्निदेव";
    enRishi = enRishi || "Madhuchhanda Vaishvamitra";
    enDevata = enDevata || "Agnideva";
  } else if (name.includes("गायत्री") || desc.includes("गायत्री") || enName.includes("gayatri")) {
    rishi = rishi || "महर्षि विश्वामित्र";
    devata = devata || "सविता (सूर्य देव)";
    enRishi = enRishi || "Maharshi Vishvamitra";
    enDevata = enDevata || "Savita (Solar Deity)";
  } else if (name.includes("पुरुष") || desc.includes("पुरुष सूक्त") || enName.includes("purusha")) {
    rishi = rishi || "नारायण ऋषि";
    devata = devata || "विराट् पुरुष";
    enRishi = enRishi || "Narayana Rishi";
    enDevata = enDevata || "Virat Purusha";
  } else if (name.includes("नासदीय") || desc.includes("नासदीय") || enName.includes("nasadiya")) {
    rishi = rishi || "प्रजापति परमेष्ठी";
    devata = devata || "भाववृत्त (परब्रह्म)";
    enRishi = enRishi || "Prajapati Parameshthi";
    enDevata = enDevata || "Bhavavritta (Supreme Brahman)";
  } else if (name.includes("संगठन") || name.includes("संज्ञान") || enName.includes("sangathan") || enName.includes("samgathan")) {
    rishi = rishi || "संवनन आंगिरस";
    devata = devata || "संज्ञान";
    enRishi = enRishi || "Samvanana Angirasa";
    enDevata = enDevata || "Samjnana (Universal Concord)";
  } else if (name.includes("रुद्र") || name.includes("शिव") || desc.includes("रुद्राध्याय") || enName.includes("rudra")) {
    rishi = rishi || "याज्ञवल्क्य / कण्व";
    devata = devata || "रुद्र शिव";
    enRishi = enRishi || "Yajnavalkya / Kanva";
    enDevata = enDevata || "Rudra Shiva";
  } else if (name.includes("भूमि") || name.includes("पृथ्वी") || enName.includes("prithvi")) {
    rishi = rishi || "महर्षि अथर्वा";
    devata = devata || "भूमि (पृथ्वी माता)";
    enRishi = enRishi || "Maharshi Atharva";
    enDevata = enDevata || "Bhumi (Mother Earth)";
  } else if (name.includes("मेधा") || desc.includes("मेधाजनन") || enName.includes("medha")) {
    rishi = rishi || "महर्षि अथर्वा";
    devata = devata || "वाचस्पति";
    enRishi = enRishi || "Maharshi Atharva";
    enDevata = enDevata || "Vachaspati";
  } else if (name.includes("ऐतरेय") || enName.includes("aitareya")) {
    rishi = rishi || "महीदास ऐतरेय";
    enRishi = enRishi || "Mahidasa Aitareya";
  } else if (name.includes("शतपथ") || name.includes("माध्यन्दिना") || name.includes("वाजसनेयि") || name.includes("बृहदारण्यक") || enName.includes("shatapatha")) {
    rishi = rishi || "महर्षि याज्ञवल्क्य";
    enRishi = enRishi || "Maharshi Yajnavalkya";
  } else if (name.includes("कठोपनिषद") || name.includes("कठ शाखा") || enName.includes("katha")) {
    rishi = rishi || "महर्षि कठ";
    devata = devata || "यमराज-नचिकेता संवाद";
    enRishi = enRishi || "Maharshi Katha";
    enDevata = enDevata || "Yamaraja-Nachiketa Dialogue";
  } else if (name.includes("पिप्पलाद") || name.includes("प्रश्नोपनिषद") || enName.includes("paippalada")) {
    rishi = rishi || "महर्षि पिप्पलाद";
    enRishi = enRishi || "Maharshi Pippalada";
  } else if (name.includes("मुण्डक") || enName.includes("mundaka")) {
    rishi = rishi || "अंगिरा-शौनक";
    enRishi = enRishi || "Angiras-Shaunaka";
  }
  return {
    rishi: isHindi ? rishi : (enRishi || rishi),
    devata: isHindi ? devata : (enDevata || devata)
  };
}

const BADGE_MAP = {
  "प्रधान श्रुति": "Primary Shruti",
  "वेद • प्रधान श्रुति": "Veda • Primary Shruti",
  "संहिता ग्रंथ": "Samhita Text",
  "पाठ संस्करण": "Text Edition",
  "पाठ क्रम": "Text Arrangement",
  "सूचना": "Information",
  "संहिता": "Samhita",
  "ब्राह्मण ग्रंथ": "Brahmana Text",
  "ब्राह्मण": "Brahmana",
  "आरण्यक ग्रंथ": "Aranyaka Text",
  "आरण्यक": "Aranyaka",
  "मुख्य उपनिषद": "Principal Upanishad",
  "उपनिषद": "Upanishad",
  "वैदिक शाखा": "Vedic Shakha",
  "शाखा": "Shakha",
  "वैदिक सूक्त": "Vedic Sukta",
  "सूक्त": "Sukta",
  "वेदमंत्र": "Vedic Mantra",
  "महामंत्र": "Sacred Mantra",
  "मंत्र": "Mantra",
  "सूत्र व वेदांग": "Sutra & Vedanga",
  "सूत्र ग्रंथ": "Sutra Text",
  "कल्पसूत्र": "Kalpasutra",
  "प्रातिशाख्य": "Pratishakhya",
  "पर्व": "Parva",
  "वांग्मय": "Corpus Literature",
  "विशेष संदर्भ": "Special Reference",
  "सूत्र व गान": "Sutras & Chants",
  "कर्मकाण्ड एवं ज्ञान": "Ritual & Knowledge",
  "संगीत एवं उपासना": "Chanting & Worship",
  "ब्रह्मवेद एवं विज्ञान": "Brahmaveda & Wisdom",
  "मुख्य परंपरा": "Primary Tradition",
  "दार्शनिक सूक्त": "Philosophical Sukta",
  "उप-विभाग": "Sub-division",
  "वैदिक ग्रंथ": "Vedic Text",
  "मूल श्रुति": "Primary Shruti",
  "यजुर्वेद वांग्मय": "Yajurveda Corpus",
  "प्रस्थानत्रयी": "Prasthanatrayi",
  "वेदों के ६ अंग": "6 Limbs of Vedas",
  "आत्मविद्या": "Self Knowledge",
  "सत्य मीमांसा": "Philosophical Inquiry",
  "वैदिक आख्यान": "Vedic Narratives",
  "उपासना संग्रह": "Worship Compendium",
  "काण्ड": "Kanda",
  "अध्याय": "Chapter",
  "रुद्राध्याय": "Rudradhyaya",
  "शुल्बसूत्र": "Shulbasutra",
  "गृह्यसूत्र": "Grihyasutra",
  "श्रौतसूत्र": "Shrautasutra",
  "भाष्य": "Commentary",
  "प्रधान शाखा": "Primary Recension",
  "प्राचीन शाखा": "Ancient Recension",
  "परम दार्शनिक सूक्त": "Supreme Philosophical Sukta",
  "विश्व एकता सूक्त": "Universal Unity Sukta",
  "कुल मण्डल": "Clan Mandala",
  "सृष्टि सूक्त": "Cosmological Sukta",
  "संजीवनी महामंत्र": "Life-Giving Mahamantra",
  "प्रथम मण्डल": "Mandala 1",
  "मण्डल": "Mandala",
  "दार्शनिक मण्डल": "Philosophical Mandala",
  "प्रथम सूक्त": "First Sukta",
  "विराट् पुरुष": "Virat Purusha",
  "पराशक्ति सूक्त": "Parashakti Sukta",
  "सूक्त / अध्याय": "Sukta / Chapter",
  "पूर्वार्चिक": "Purvarchika",
  "उत्तरार्चिक": "Uttararchika",
  "उपनिषद्": "Upanishad",
  "राष्ट्रीय सूक्त": "National Sukta",
  "शांति सूक्त": "Peace Hymn (Shanti Sukta)",
  "मेधा सूक्त": "Medha Sukta (Wisdom Hymn)",
  "भैषज्य सूक्त": "Bhaishajya Sukta (Healing Hymn)",
  "ब्रह्मविद्या सूक्त": "Brahmavidya Sukta",
  "तप एवं ज्ञान सूक्त": "Tapas & Knowledge Sukta",
  "राष्ट्र व पर्यावरण सूक्त": "Ecology & Nation Hymn",
  "गायत्री महामंत्र": "Gayatri Mahamantra"
};

function resolveContentTypeBadge(card, isVedaDrilled, isHindi = true) {
  if (card.badge) {
    const badge = displayValue(card.badge);
    if (badge && !isHindi && BADGE_MAP[badge]) return BADGE_MAP[badge];
    if (badge) return badge;
  }
  const name = (card.name || "").toLowerCase();
  const enName = (card.enName || "").toLowerCase();
  if (card.priest && !isVedaDrilled) return isHindi ? "वेद • प्रधान श्रुति" : "Veda • Primary Shruti";
  if (name.includes("संहिता") || enName.includes("samhita")) return isHindi ? "संहिता ग्रंथ" : "Samhita Text";
  if (name.includes("ब्राह्मण") || enName.includes("brahmana")) return isHindi ? "ब्राह्मण ग्रंथ" : "Brahmana Text";
  if (name.includes("आरण्यक") || enName.includes("aranyaka")) return isHindi ? "आरण्यक ग्रंथ" : "Aranyaka Text";
  if (name.includes("उपनिषद") || enName.includes("upanishad")) return isHindi ? "मुख्य उपनिषद" : "Principal Upanishad";
  if (name.includes("शाखा") || enName.includes("shakha")) return isHindi ? "वैदिक शाखा" : "Vedic Shakha";
  if (name.includes("सूक्त") || enName.includes("sukta")) return isHindi ? "वैदिक सूक्त" : "Vedic Sukta";
  if (name.includes("मंत्र") || card.mantraId) return isHindi ? "वेदमंत्र" : "Vedic Mantra";
  if (name.includes("सूत्र") || name.includes("प्रातिशाख्य") || enName.includes("sutra")) return isHindi ? "सूत्र व वेदांग" : "Sutra & Vedanga";
  if (card.children && card.children.length > 0) return isHindi ? "उप-विभाग" : "Sub-division";
  return isHindi ? "वैदिक ग्रंथ" : "Vedic Text";
}

function findHierarchyPath(nodes, targetId) {
  for (const node of nodes || []) {
    const nodeId = node.id || node.slug;
    if (node.id === targetId || node.slug === targetId) return [nodeId];
    const childPath = findHierarchyPath(node.children, targetId);
    if (childPath.length > 0) return [nodeId, ...childPath];
  }
  return [];
}

function resolveVedaHierarchyPath(targetId, vedas = []) {
  if (!targetId) return [];
  return findHierarchyPath(vedas, targetId);
}

const TYPE_TRANSLATIONS = {
  "संहिता": { hi: "संहिता", en: "Samhita" },
  "संहिता ग्रंथ": { hi: "संहिता ग्रंथ", en: "Samhita Texts" },
  "ब्राह्मण": { hi: "ब्राह्मण", en: "Brahmana" },
  "ब्राह्मण ग्रंथ": { hi: "ब्राह्मण ग्रंथ", en: "Brahmana Texts" },
  "आरण्यक": { hi: "आरण्यक", en: "Aranyaka" },
  "आरण्यक ग्रंथ": { hi: "आरण्यक ग्रंथ", en: "Aranyaka Texts" },
  "उपनिषद": { hi: "उपनिषद", en: "Upanishad" },
  "मुख्य उपनिषद": { hi: "मुख्य उपनिषद", en: "Principal Upanishads" },
  "सूत्र व वेदांग": { hi: "सूत्र व वेदांग", en: "Sutras & Vedanga" },
  "सूत्र ग्रंथ": { hi: "सूत्र ग्रंथ", en: "Sutra Texts" },
  "कल्पसूत्र": { hi: "कल्पसूत्र", en: "Kalpasutras" },
  "प्रातिशाख्य": { hi: "प्रातिशाख्य", en: "Pratishakhya" },
  "सूक्त": { hi: "सूक्त", en: "Suktas" },
  "दार्शनिक सूक्त": { hi: "दार्शनिक सूक्त", en: "Philosophical Suktas" },
  "वेदमंत्र": { hi: "वेदमंत्र", en: "Mantras" },
  "मण्डल": { hi: "मण्डल", en: "Mandala" },
  "वेद": { hi: "वेद", en: "Vedas" },
  "प्रधान श्रुति": { hi: "प्रधान श्रुति", en: "Primary Shruti" },
  "वेद • प्रधान श्रुति": { hi: "वेद • प्रधान श्रुति", en: "Veda • Shruti" },
  "शाखा": { hi: "शाखा", en: "Recensions" },
  "प्रधान शाखा": { hi: "प्रधान शाखा", en: "Primary Recension" },
  "प्राचीन शाखा": { hi: "प्राचीन शाखा", en: "Ancient Recension" },
  "कर्मकाण्ड एवं ज्ञान": { hi: "कर्मकाण्ड एवं ज्ञान", en: "Ritual & Knowledge" },
  "संगीत एवं उपासना": { hi: "संगीत एवं उपासना", en: "Chanting & Worship" },
  "ब्रह्मवेद एवं विज्ञान": { hi: "ब्रह्मवेद एवं विज्ञान", en: "Brahmaveda & Wisdom" },
  "मुख्य परंपरा": { hi: "मुख्य परंपरा", en: "Primary Tradition" },
  "पर्व": { hi: "पर्व", en: "Parva" },
  "वांग्मय": { hi: "वांग्मय", en: "Corpus Literature" },
  "विशेष संदर्भ": { hi: "विशेष संदर्भ", en: "Special Reference" },
  "सूत्र व गान": { hi: "सूत्र व गान", en: "Sutras & Chants" },
  "काण्ड": { hi: "काण्ड", en: "Kandas" },
  "अध्याय": { hi: "अध्याय", en: "Chapters" },
  "रुद्राध्याय": { hi: "रुद्राध्याय", en: "Rudradhyaya" },
  "शुल्बसूत्र": { hi: "शुल्बसूत्र", en: "Shulbasutras" },
  "गृह्यसूत्र": { hi: "गृह्यसूत्र", en: "Grihyasutras" },
  "श्रौतसूत्र": { hi: "श्रौतसूत्र", en: "Shrautasutras" },
  "भाष्य": { hi: "भाष्य", en: "Commentaries" },
  "परम दार्शनिक सूक्त": { hi: "परम दार्शनिक सूक्त", en: "Supreme Philosophical Suktas" },
  "विश्व एकता सूक्त": { hi: "विश्व एकता सूक्त", en: "Universal Unity Suktas" },
  "कुल मण्डल": { hi: "कुल मण्डल", en: "Clan Mandalas" },
  "सृष्टि सूक्त": { hi: "सृष्टि सूक्त", en: "Cosmological Suktas" },
  "संजीवनी महामंत्र": { hi: "संजीवनी महामंत्र", en: "Life-Giving Mahamantras" },
  "महामंत्र": { hi: "महामंत्र", en: "Sacred Mantra" },
  "गायत्री महामंत्र": { hi: "गायत्री महामंत्र", en: "Gayatri Mahamantra" },
  "प्रथम मण्डल": { hi: "प्रथम मण्डल", en: "Mandala 1" },
  "दार्शनिक मण्डल": { hi: "दार्शनिक मण्डल", en: "Philosophical Mandala" },
  "प्रथम सूक्त": { hi: "प्रथम सूक्त", en: "First Sukta" },
  "विराट् पुरुष": { hi: "विराट् पुरुष", en: "Virat Purusha" },
  "पराशक्ति सूक्त": { hi: "पराशक्ति सूक्त", en: "Parashakti Sukta" },
  "सूक्त / अध्याय": { hi: "सूक्त / अध्याय", en: "Sukta / Chapter" },
  "पूर्वार्चिक": { hi: "पूर्वार्चिक", en: "Purvarchika" },
  "उत्तरार्चिक": { hi: "उत्तरार्चिक", en: "Uttararchika" },
  "उपनिषद्": { hi: "उपनिषद्", en: "Upanishad" },
  "राष्ट्रीय सूक्त": { hi: "राष्ट्रीय सूक्त", en: "National Sukta" },
  "शांति सूक्त": { hi: "शांति सूक्त", en: "Peace Hymn (Shanti Sukta)" },
  "मेधा सूक्त": { hi: "मेधा सूक्त", en: "Medha Sukta (Wisdom Hymn)" },
  "भैषज्य सूक्त": { hi: "भैषज्य सूक्त", en: "Bhaishajya Sukta (Healing Hymn)" },
  "ब्रह्मविद्या सूक्त": { hi: "ब्रह्मविद्या सूक्त", en: "Brahmavidya Sukta" },
  "तप एवं ज्ञान सूक्त": { hi: "तप एवं ज्ञान सूक्त", en: "Tapas & Knowledge Sukta" },
  "राष्ट्र व पर्यावरण सूक्त": { hi: "राष्ट्र व पर्यावरण सूक्त", en: "Ecology & Nation Hymn" }
};

const RELATED_TRADITIONS = [
  {
    id: "vedanga",
    title: "वेदांग",
    enTitle: "Vedanga (Auxiliary Sciences)",
    subtitle: "षडंग ज्ञान",
    enSubtitle: "Six Limbs of Veda",
    badge: "वेदों के ६ अंग",
    enBadge: "6 Limbs of Veda",
    desc: "शिक्षा, कल्प, व्याकरण, निरुक्त, छंद एवं ज्योतिष — वेदों के शुद्ध पाठ, अर्थ एवं अनुष्ठान के मूल शास्त्र।",
    enDesc: "Shiksha, Kalpa, Vyakarana, Nirukta, Chhanda, and Jyotisha — the essential sciences for authentic chanting, grammar, and ritual.",
    link: "/library/vedanga",
    image: cardShrautaImg
  },
  {
    id: "upanishad",
    title: "उपनिषद",
    enTitle: "Upanishads (Vedanta)",
    subtitle: "वेदान्त ज्ञानकाण्ड",
    enSubtitle: "Jnana Kanda",
    badge: "आत्मविद्या",
    enBadge: "Self Knowledge",
    desc: "ईश, केन, कठ, प्रश्न, मुण्डक, माण्डूक्य, तैत्तिरीय, ऐतरेय, छान्दोग्य एवं बृहदारण्यक आदि १०८ उपनिषद।",
    enDesc: "Isha, Kena, Katha, Prashna, Mundaka, Mandukya, Taittiriya, Aitareya, Chandogya, and Brihadaranyaka — the 108 supreme philosophical texts.",
    link: "/library/upanishad",
    image: cardUpanishadImg
  },
  {
    id: "darshana",
    title: "षड्दर्शन",
    enTitle: "Shaddarshana (Six Systems)",
    subtitle: "दार्शनिक चिंतन",
    enSubtitle: "Philosophical Inquiry",
    badge: "सत्य मीमांसा",
    enBadge: "Epistemology",
    desc: "सांख्य, योग, न्याय, वैशेषिक, पूर्व मीमांसा एवं उत्तर मीमांसा (वेदान्त) — सनातन दर्शन का वैज्ञानिक अन्वेषण।",
    enDesc: "Samkhya, Yoga, Nyaya, Vaisheshika, Mimamsa, and Vedanta — the foundational philosophical inquiry of Vedic civilization.",
    link: "/library/darshana",
    image: cardGitaImg
  },
  {
    id: "purana-itihasa",
    title: "पुराण व इतिहास",
    enTitle: "Purana & Itihasa (Epics & Chronicles)",
    subtitle: "स्मृति परंपरा",
    enSubtitle: "Smriti Tradition",
    badge: "वैदिक आख्यान",
    enBadge: "Sacred Lore",
    desc: "१८ महापुराण, श्रीमद्भगवद्गीता, रामायण एवं महाभारत — वैदिक सिद्धांतों का लोक-कथात्मक व ऐतिहासिक रूप।",
    enDesc: "The 18 Mahapuranas, Shrimad Bhagavad Gita, Ramayana, and Mahabharata — expressing eternal Vedic truths through narrative chronicles.",
    link: "/library/purana-itihasa",
    image: cardPuranaImg
  },
  {
    id: "mantra-stotra",
    title: "मंत्र एवं स्तोत्र",
    enTitle: "Mantra & Stotra (Hymns & Prayers)",
    subtitle: "जप व स्तुति",
    enSubtitle: "Chants & Eulogies",
    badge: "उपासना संग्रह",
    enBadge: "Liturgical Chants",
    desc: "वैदिक ऋचाएँ, शांति पाठ, महामृत्युंजय, श्रीसूक्त, शिव ताण्डव एवं समस्त देवी-देवता के पावन स्तोत्र।",
    enDesc: "Vedic verses, Shanti Patha, Mahamrityunjaya, Shri Sukta, and sacred stotras for daily spiritual contemplation.",
    link: "/library/mantra-stotra/all",
    image: bannerAltar
  }
];

const CANONICAL_SCRIPTURES = [
  {
    id: "rigveda-samhita-rel",
    title: "ऋग्वेद संहिता (मूल मंत्र भाग)",
    enTitle: "Rigveda Samhita (Core Mantras)",
    badge: "मूल श्रुति",
    enBadge: "Primary Shruti",
    stats: "१०२८ सूक्त • १०,५५२ ऋचाएँ",
    enStats: "1,028 Suktas • 10,552 Verses",
    desc: "अग्नि सूक्त, पुरुष सूक्त, नासदीय सूक्त एवं गायत्री महामंत्र का मूल वैदिक संकलन।",
    enDesc: "The oldest collection, including Agni Sukta, Purusha Sukta, Nasadiya Sukta, and the Gayatri Mantra.",
    link: "/library/veda/rigveda"
  },
  {
    id: "isha-upanishad-rel",
    title: "ईशावास्योपनिषद (यजुर्वेद ४०वाँ अध्याय)",
    enTitle: "Isha Upanishad (Yajurveda Ch. 40)",
    badge: "यजुर्वेद वांग्मय",
    enBadge: "Yajurveda Corpus",
    stats: "१८ मंत्र • कर्म व त्याग",
    enStats: "18 Verses • Action & Renunciation",
    desc: "'ईशा वास्यमिदं सर्वम्' — संसार में त्यागपूर्वक उपभोग और आत्मैक्य का सर्वश्रेष्ठ दार्शनिक सूत्र।",
    enDesc: "'Isha Vasyam Idam Sarvam' — Timeless doctrine on living in the world with detachment and cosmic self-realization.",
    link: "/library/upanishad"
  },
  {
    id: "gita-rel",
    title: "श्रीमद्भगवद्गीता (महाभारत भीष्मपर्व)",
    enTitle: "Shrimad Bhagavad Gita",
    badge: "प्रस्थानत्रयी",
    enBadge: "Prasthanatrayi",
    stats: "१८ अध्याय • ७०० श्लोक",
    enStats: "18 Chapters • 700 Verses",
    desc: "कर्मण्येवाधिकारस्ते — निष्काम कर्मयोग, आत्मज्ञान एवं भक्तियोग का कालातीत अमर संवाद।",
    enDesc: "'Karmanye Vadhikaraste' — The immortal dialogue expounding selfless duty (Nishkama Karma), wisdom, and devotion.",
    link: "/library/purana-itihasa"
  },
  {
    id: "shatapatha-rel",
    title: "शतपथ ब्राह्मण (वाजसनेयि शुक्ल यजुर्वेद)",
    enTitle: "Shatapatha Brahmana",
    badge: "ब्राह्मण ग्रंथ",
    enBadge: "Brahmana Text",
    stats: "१०० अध्याय • १४ काण्ड",
    enStats: "100 Chapters • 14 Kandas",
    desc: "वैदिक वांग्मय का सबसे विशाल ब्राह्मण ग्रंथ — याज्ञवल्क्य, जनक संवाद एवं यज्ञ-वेदी का रहस्य।",
    enDesc: "The most expansive Brahmana of Vedic literature — preserving Yajnavalkya's dialogues, King Janaka, and ritual symbolism.",
    link: "/library/veda/yajurveda"
  }
];

export default function CategoryLandingPage({ onOpenSearch }) {
  const { isHindi } = useLanguage();
  const params = useParams();
  const category = params.category || params.categorySlug || "veda";
  const rawCategoryLower = String(category || "veda").trim().toLowerCase();
  const normalizedCategory = normalizeCategorySlugInput(rawCategoryLower);
  const isVedaCategory =
    rawCategoryLower === "veda" || rawCategoryLower === "vedas";
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [vedaHierarchyPath, setVedaHierarchyPath] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("curated"); // "curated" | "title" | "depth"
  const [currentPage, setCurrentPage] = useState(1);
  const [isViewAll, setIsViewAll] = useState(false);
  const [liveBranches, setLiveBranches] = useState([]);
  const [liveVedas, setLiveVedas] = useState([]);
  const [vedaLoading, setVedaLoading] = useState(isVedaCategory);
  const PAGE_SIZE = 8;

  const updateVedaHierarchyPath = (nextPathOrUpdater, { replace = false } = {}) => {
    const nextPath =
      typeof nextPathOrUpdater === "function"
        ? nextPathOrUpdater(vedaHierarchyPath)
        : nextPathOrUpdater;
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("veda");
    if (nextPath.length > 0) {
      nextParams.set("sub", nextPath[nextPath.length - 1]);
    } else {
      nextParams.delete("sub");
    }
    setVedaHierarchyPath(nextPath);
    setSearchParams(nextParams, { replace });
  };

  useEffect(() => {
    let isMounted = true;
    if (!isVedaCategory) {
      setLiveVedas([]);
      setVedaLoading(false);
      return () => { isMounted = false; };
    }

    const loadVedas = async (showLoading = false) => {
      if (showLoading) setVedaLoading(true);
      try {
        const result = await VedicLibraryService.getVedas();
        if (!result?.isLive || !Array.isArray(result.vedas)) {
          if (isMounted) setLiveVedas([]);
          return;
        }
        const detailedVedas = await Promise.all(result.vedas.map(async (veda) => {
          const detail = await VedicLibraryService.getVedaBySlug(veda.slug || veda.id);
          return detail?.isLive && detail.treeNode
            ? { ...veda, ...detail.treeNode, children: detail.treeNode.children || [] }
            : { ...veda, children: [] };
        }));
        if (isMounted) setLiveVedas(detailedVedas);
      } catch {
        if (isMounted) setLiveVedas([]);
      } finally {
        if (isMounted) setVedaLoading(false);
      }
    };

    void loadVedas();
    const refreshVedas = () => { void loadVedas(true); };
    window.addEventListener("focus", refreshVedas);
    return () => {
      isMounted = false;
      window.removeEventListener("focus", refreshVedas);
    };
  }, [isVedaCategory]);

  useEffect(() => {
    let isMounted = true;
    setLiveBranches([]);

    async function fetchCategoryBranches() {
      if (!normalizedCategory || isVedaCategory) return;
      if (!["mantra", "stotra", "mantra-stotra"].includes(normalizedCategory)) {
        return;
      }
      try {
        const res = await VedicLibraryService.getLibraryBranches(normalizedCategory);
        if (isMounted && res?.branches?.length > 0) {
          setLiveBranches(res.branches);
        }
      } catch {
        // Seamless fallback to static CATEGORIES_DATA
      }
    }
    fetchCategoryBranches();
    return () => {
      isMounted = false;
    };
  }, [normalizedCategory, isVedaCategory]);

  const vedaParam = searchParams.get("veda") || searchParams.get("sub");

  useEffect(() => {
    setVedaHierarchyPath(
      isVedaCategory && vedaParam
        ? resolveVedaHierarchyPath(vedaParam, liveVedas)
        : [],
    );
  }, [category, isVedaCategory, vedaParam, liveVedas]);

  useEffect(() => {
    setSearchQuery("");
    setFilterType("all");
    setSortBy("curated");
    setCurrentPage(1);
    setIsViewAll(false);
  }, [category]);

  // Reset page when filter, sort, search, or hierarchy changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterType, sortBy, vedaHierarchyPath]);

  const templateKey = [normalizedCategory, rawCategoryLower].find((key) =>
    Object.hasOwn(CATEGORIES_DATA, key),
  );
  const catData = CATEGORIES_DATA[templateKey] || CATEGORIES_DATA.veda;

  // Resolve current active hierarchical node for Category === "veda"
  let currentHierarchyNode = { id: "root", children: liveVedas };
  const hierarchyNodesPath = [];

  if (isVedaCategory && vedaHierarchyPath.length > 0) {
    for (const pathId of vedaHierarchyPath) {
      if (currentHierarchyNode && currentHierarchyNode.children) {
        const nextNode = currentHierarchyNode.children.find(
          (child) => child.id === pathId || child.slug === pathId
        );
        if (nextNode) {
          hierarchyNodesPath.push(nextNode);
          currentHierarchyNode = nextNode;
        }
      }
    }
  }

  const isVedaDrilled = isVedaCategory && vedaHierarchyPath.length > 0;

  // Veda cards and their hierarchy come only from the live API tree.
  const vedaRootCards = liveVedas;

  const staticSubCategories = isVedaCategory ? [] : (catData.subCategories || []);
  const effectiveSubCategories = isVedaCategory
    ? vedaRootCards
    : (liveBranches && liveBranches.length > 0) ? liveBranches : staticSubCategories;
  const rawCards = isVedaDrilled
    ? (currentHierarchyNode?.children || [])
    : effectiveSubCategories;
  const isRigvedaSamhitaIndex =
    isVedaCategory && currentHierarchyNode?.id === "rigveda-samhita";

  // Derive unique filter categories from available cards
  const availableTypes = Array.from(
    new Set(
      rawCards
        .map((c) => {
          if (c.badge) return c.badge;
          if (c.name.includes("संहिता") || (c.enName && c.enName.includes("Samhita"))) return "संहिता";
          if (c.name.includes("ब्राह्मण") || (c.enName && c.enName.includes("Brahmana"))) return "ब्राह्मण";
          if (c.name.includes("आरण्यक") || (c.enName && c.enName.includes("Aranyaka"))) return "आरण्यक";
          if (c.name.includes("उपनिषद") || (c.enName && c.enName.includes("Upanishad"))) return "उपनिषद";
          if (c.name.includes("सूत्र") || c.name.includes("प्रातिशाख्य")) return "सूत्र व वेदांग";
          if (c.name.includes("सूक्त")) return "सूक्त";
          if (c.priest) return "वेद";
          return null;
        })
        .filter(Boolean)
    )
  );

  // 1. Filtered Cards
  const filteredCards = rawCards.filter((card) => {
    if (filterType !== "all") {
      const b = (card.badge || "").toLowerCase();
      const n = (card.name || "").toLowerCase();
      const d = (card.desc || "").toLowerCase();
      const ft = filterType.toLowerCase();
      const matchesType = b.includes(ft) || n.includes(ft) || d.includes(ft);
      if (!matchesType) return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        (card.name && card.name.toLowerCase().includes(q)) ||
        (card.enName && card.enName.toLowerCase().includes(q)) ||
        (card.desc && card.desc.toLowerCase().includes(q)) ||
        (card.enDesc && card.enDesc.toLowerCase().includes(q)) ||
        (card.stats && card.stats.toLowerCase().includes(q)) ||
        (card.priest && card.priest.toLowerCase().includes(q)) ||
        (card.badge && card.badge.toLowerCase().includes(q));
      if (!matchesQuery) return false;
    }
    return true;
  });

  // 2. Sorted Cards
  const sortedCards = [...filteredCards].sort((a, b) => {
    if (sortBy === "title") {
      const cleanA = (a.name || "").replace(/^[०-९0-9A-Za-zक-हivxIVX\.\s\-]+/, "").trim();
      const cleanB = (b.name || "").replace(/^[०-९0-9A-Za-zक-हivxIVX\.\s\-]+/, "").trim();
      return cleanA.localeCompare(cleanB, "hi");
    }
    if (sortBy === "depth") {
      const devanagariDigits = { "०": 0, "१": 1, "२": 2, "३": 3, "४": 4, "५": 5, "६": 6, "७": 7, "८": 8, "९": 9 };
      const parseCount = (card) => {
        if (!card.stats) return 0;
        const str = card.stats.replace(/[०-९]/g, (d) => devanagariDigits[d]);
        const numbers = str.match(/\d[\d,]*/g);
        if (!numbers) return 0;
        return Math.max(...numbers.map((n) => parseInt(n.replace(/,/g, ""), 10) || 0));
      };
      const countA = parseCount(a);
      const countB = parseCount(b);
      if (countB !== countA) return countB - countA;
      return (b.children?.length || 0) - (a.children?.length || 0);
    }
    // "curated" maintains original editorial tree index
    return 0;
  });

  // 3. Paginated Cards
  const pageSize = isRigvedaSamhitaIndex ? 12 : PAGE_SIZE;
  const totalCards = sortedCards.length;
  const totalPages = Math.ceil(totalCards / pageSize) || 1;
  const displayCards = isViewAll || totalCards <= pageSize
    ? sortedCards
    : sortedCards.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const startItem = totalCards === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalCards);

  const handleCardClick = (card) => {
    if (card.nodeType === "INFO") return;
    if (isVedaCategory) {
      const hasMantraChildren = (card.children || []).some(
        (child) => child.mantraId || ["MANTRA", "VERSE"].includes(String(child.nodeType || "").toUpperCase()),
      );
      const isSukta =
        String(card.nodeType || "").toUpperCase() === "SUKTA" ||
        Boolean(card.mantraId) ||
        hasMantraChildren;
      if (isSukta) {
        const vedaSlug = currentVedaSlug || card.vedaSlug || "";
        const openReader = async () => {
          let mantraId = card.mantraId;
          if (!mantraId && card.id) {
            const node = await VedicLibraryService.getNodeById(card.id);
            const firstMantra = Array.isArray(node?.mantras) ? node.mantras[0] : null;
            mantraId = firstMantra?.id || firstMantra?.mantraId || null;
          }

          if (mantraId) {
            navigate(`/library/veda/${vedaSlug}/mantra/${mantraId}`);
            return;
          }

          // Keep existing deep-link behavior if this section has no reader data yet.
          navigate(`/library/veda/${vedaSlug}/${card.slug || card.id}`);
        };
        void openReader();
      } else if (card.nodeType === "MANDALA") {
        updateVedaHierarchyPath((prev) => [...prev, card.id]);
        const sectionEl = document.getElementById("sub-categories");
        if (sectionEl) {
          sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else if (card.children && card.children.length > 0) {
        updateVedaHierarchyPath((prev) => [...prev, card.id]);
        const sectionEl = document.getElementById("sub-categories");
        if (sectionEl) {
          sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        // Leaf item: Navigate to subject detail reader or subject page
        const targetSlug =
          card.slug ||
          (hierarchyNodesPath[0] && hierarchyNodesPath[0].slug) ||
          card.id;
        navigate(`/library/veda/${targetSlug}`);
      }
    } else if (normalizedCategory === "mantra-stotra") {
      const branchCat =
        card.categorySlug === "mantra" || card.categorySlug === "stotra"
          ? card.categorySlug
          : null;
      navigate(
        branchCat
          ? `/library/${branchCat}/${card.slug}`
          : `/category/${normalizedCategory}/${card.slug}`
      );
    } else {
      navigate(`/library/${normalizedCategory}/${card.slug}`);
    }
  };

  const currentVedaSlug = hierarchyNodesPath[0]?.slug || hierarchyNodesPath[0]?.id;

  const pageTitle = isVedaDrilled && hierarchyNodesPath.length > 0
    ? `${isRigvedaSamhitaIndex
        ? (isHindi ? "ऋग्वेद शाकल संहिता" : "Rigveda Shakala Samhita")
        : (isHindi ? hierarchyNodesPath[hierarchyNodesPath.length - 1].name : (hierarchyNodesPath[hierarchyNodesPath.length - 1].enName || hierarchyNodesPath[hierarchyNodesPath.length - 1].name))} — ${isHindi ? catData.name : (catData.enName || catData.name)} | Veda Library`
    : `${isHindi ? `${catData.name} (${catData.enName}) — सम्पूर्ण वैदिक शाखा व ग्रंथ संग्रह` : `${catData.enName || catData.name} — Authentic Vedic Shakhas & Sacred Texts`} | Veda Library`;

  const pageDesc = isVedaDrilled && hierarchyNodesPath.length > 0
    ? isRigvedaSamhitaIndex
      ? (isHindi
          ? "मण्डल क्रम के दस मण्डल और अष्टक क्रम देखें। प्रत्येक मण्डल में सूक्त और मंत्रों की संख्या दी गई है।"
          : "Browse the ten Mandalas and Ashtaka Krama of the Shakala Rigveda Samhita.")
      : (isHindi
        ? `${hierarchyNodesPath[hierarchyNodesPath.length - 1].name} का प्रामाणिक वैदिक संग्रह, शाखा, संहिता, ब्राह्मण, आरण्यक एवं उपनिषद विवरण।`
        : `A text-first archive of ${hierarchyNodesPath[hierarchyNodesPath.length - 1].enName || hierarchyNodesPath[hierarchyNodesPath.length - 1].name} — recensions, Samhitas, Brahmanas, Aranyakas, and Upanishads.`)
    : (isHindi
        ? (catData.desc || `${catData.name} (${catData.enName}) का प्रामाणिक, त्रिभाषी डिजिटल संग्रह।`)
        : (catData.enDescription || `A text-first library of ${catData.enName || catData.name}.`));

  const canonicalPath = isVedaDrilled && hierarchyNodesPath.length > 0
    ? `/library/${category}?sub=${hierarchyNodesPath[hierarchyNodesPath.length - 1].id}`
    : `/category/${category}`;

  const categorySchema = [
    {
      "@type": "CollectionPage",
      name: pageTitle,
      description: pageDesc,
      url: `https://library.vedastructure.com${canonicalPath}`,
      inLanguage: ["hi", "en", "sa"],
      publisher: {
        "@type": "Organization",
        name: "Veda Library",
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
          name: isHindi ? "होम" : "Home",
          item: "https://library.vedastructure.com/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: isHindi ? catData.name : (catData.enName || catData.name),
          item: `https://library.vedastructure.com/category/${category}`
        },
        ...(isVedaDrilled
          ? hierarchyNodesPath.map((node, idx) => ({
              "@type": "ListItem",
              position: 3 + idx,
              name: isHindi ? node.name : (node.enName || node.name),
              item: `https://library.vedastructure.com/library/${category}?sub=${node.id}`
            }))
          : [])
      ]
    }
  ];

  if (!templateKey && normalizedCategory !== "samhita") {
    return <NotFoundPage onOpenSearch={onOpenSearch} />;
  }

  if (isVedaCategory && vedaLoading) {
    return <GlobalLoading label={isHindi ? "वेद संरचना लोड हो रही है…" : "Loading Veda structure…"} />;
  }

  if (isVedaCategory && liveVedas.length === 0) {
    return (
      <div className="grid min-h-[60vh] place-items-center bg-[var(--veda-surface)] px-4 py-12 text-[var(--veda-ink-900)]">
        <section className="max-w-lg text-center" role="alert">
          <h1 className="font-serif text-2xl font-bold">
            {isHindi ? "वेद सामग्री उपलब्ध नहीं है" : "Veda content not available"}
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#5A4634]">
            {isHindi
              ? "वेदों की सूची लोड नहीं हो सकी। बाद में फिर कोशिश करें।"
              : "We couldn't load the Veda list. Try again later."}
          </p>
        </section>
      </div>
    );
  }

  if (isVedaCategory && !isVedaDrilled && rawCards.length > 0) {
    return (
      <>
        <SEO
          title={pageTitle}
          description={pageDesc}
          canonical={canonicalPath}
          schema={categorySchema}
        />
        <VedasCategoryView
          catData={catData}
          cards={rawCards}
          isHindi={isHindi}
          onSelectCard={(card) =>
            navigate(`/library/veda/${card.slug || card.id}`)
          }
        />
      </>
    );
  }

  if (normalizedCategory === "upanishad" || normalizedCategory === "upanishads") {
    return (
      <>
        <SEO
          title={pageTitle}
          description={pageDesc}
          canonical={canonicalPath}
          schema={categorySchema}
        />
        <UpanishadsCategoryView isHindi={isHindi} />
      </>
    );
  }

  return (
    <div className="bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)] min-h-screen selection:bg-[var(--veda-red-800)]/20 selection:text-[var(--veda-ink-900)]">
      <SEO
        title={pageTitle}
        description={pageDesc}
        canonical={canonicalPath}
        schema={categorySchema}
      />

      {/* 1 & 2. Breadcrumb + Clean 2-Column Parchment Hero (Vedas/Upanishads Family) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-5 pb-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-[13px] font-medium text-[#6B5A4A] flex-wrap mb-5">
          <Link to="/" className="hover:text-[var(--veda-red-800)] transition-colors flex items-center gap-1">
            <Home className="w-3.5 h-3.5 text-[#B8893A]" />
            <span>{isHindi ? "मुख्य पृष्ठ" : "Home"}</span>
          </Link>
          <span className="text-[#B8893A]">›</span>
          <Link to="/library" className="hover:text-[var(--veda-red-800)] transition-colors">
            {isHindi ? "वेद पुस्तकालय" : "Veda Library"}
          </Link>
          <span className="text-[#B8893A]">›</span>
          <button
            type="button"
            onClick={() => {
              if (isVedaDrilled) {
                updateVedaHierarchyPath([], { replace: true });
              }
            }}
            className={`text-[13px] transition-colors ${
              !isVedaDrilled
                ? "text-[var(--veda-red-800)] font-bold cursor-default"
                : "text-[#6B5A4A] hover:text-[var(--veda-red-800)] cursor-pointer"
            }`}
          >
            {isHindi ? catData.name : (catData.enName || catData.name)}
          </button>
          {isVedaDrilled && hierarchyNodesPath.map((node, i) => {
            const isLast = i === hierarchyNodesPath.length - 1;
            const nodeLabel = isHindi ? node.name : (node.enName || node.name);
            return (
              <React.Fragment key={node.id || i}>
                <span className="text-[#B8893A]">›</span>
                {isLast ? (
                  <span className="text-[var(--veda-red-800)] font-bold">{nodeLabel}</span>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      updateVedaHierarchyPath(vedaHierarchyPath.slice(0, i + 1), { replace: true })
                    }
                    className="text-[#6B5A4A] hover:text-[var(--veda-red-800)] hover:underline cursor-pointer"
                  >
                    {nodeLabel}
                  </button>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 space-y-3.5">
            <div className="font-devanagari text-[22px] md:text-[26px] font-bold text-[var(--veda-red-800)] leading-snug">
              {isHindi ? catData.enName : catData.name}
            </div>
            <h1 className="font-serif-title text-[34px] md:text-[44px] font-bold text-[var(--veda-ink-900)] leading-[1.12] tracking-tight">
              {isHindi ? catData.name : (catData.enName || catData.name)}
            </h1>
            <p className="text-[15px] md:text-[16px] text-[#4A3828] leading-relaxed line-clamp-2 max-w-[520px]">
              {isHindi ? catData.description : (catData.enDescription || catData.description)}
            </p>
            {catData.quickStats && (
              <p className="text-[13.5px] font-medium text-[#6B5A4A]">
                {catData.quickStats}
              </p>
            )}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#sub-categories"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold transition-colors"
              >
                <span>{String(isHindi ? (catData.primaryCta || "उप-विभाग देखें") : (catData.enPrimaryCta || "Explore Sub-Categories")).replace(/\s*→\s*$/, "")}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#featured"
                className="text-[14px] font-medium text-[var(--veda-red-800)] hover:underline underline-offset-4"
              >
                {isHindi ? (catData.secondaryCta || "प्रमुख ज्ञान एवं आलेख") : (catData.enSecondaryCta || "Featured Knowledge & Articles")}
              </a>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="rounded-[12px] overflow-hidden border border-[#E3D3B3] bg-[#FFFAF0] shadow-[0_2px_10px_rgba(60,30,10,0.07)]">
              <img
                src={resolveCategoryBannerImage(category)}
                onError={handleImageError(DEFAULT_BANNER_FALLBACK)}
                alt={`${catData.name} (${catData.enName}) — Veda Library`}
                className="w-full aspect-[16/10] object-cover block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Category Quick Info Strip */}
      <div className="bg-[var(--veda-surface)] border-b border-[#E3D3B3] py-3.5 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 font-serif font-bold text-[var(--veda-red-800)]">
            <span className="w-2 h-2 rounded-full bg-[var(--veda-gold-500)]" />
            <span className="text-sm">{isHindi ? catData.quickStats : (catData.enQuickStats || catData.quickStats)}</span>
          </div>
          <div className="text-[#6B5A4A] font-medium text-xs flex items-center gap-1.5">
            <strong className="text-[var(--veda-ink-900)] font-bold">{isHindi ? "विषयवार अन्वेषण:" : "Explore by Topic:"}</strong>
            <span>{isHindi ? catData.exploreBy : (catData.enExploreBy || catData.exploreBy)}</span>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* 5. Main Sub-Categories / Four Vedas Cards */}
        <section id="sub-categories" className="scroll-mt-24 space-y-6">
          {/* Breadcrumb & Back navigation when drilled into Veda hierarchy */}
          {isVedaDrilled && (
            <div className="p-4 rounded-2xl bg-[var(--veda-cream-150)] border border-[#E3D3B3] flex flex-wrap items-center justify-between gap-3 shadow-xs">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() =>
                    updateVedaHierarchyPath((prev) => prev.slice(0, -1), {
                      replace: true,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--veda-surface)] hover:bg-stone-100 text-[var(--veda-ink-900)] font-bold text-xs border border-[#E3D3B3] shadow-xs transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer hover:-translate-y-0.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                  <span>{isHindi ? "पीछे जाएं" : "Back"}</span>
                </button>

                <span className="text-stone-300">|</span>

                <button
                  type="button"
                  onClick={() => updateVedaHierarchyPath([], { replace: true })}
                  className="font-bold text-[var(--veda-ink-900)] hover:text-[var(--veda-red-800)] hover:underline cursor-pointer"
                >
                  {isHindi ? "चारों वेद" : "All 4 Vedas"}
                </button>

                {hierarchyNodesPath.map((node, index) => {
                  const isLast = index === hierarchyNodesPath.length - 1;
                  const nodeTitle = isHindi ? node.name : (node.enName || node.name);
                  return (
                    <React.Fragment key={node.id || index}>
                      <span className="text-[var(--veda-gold-500)]">›</span>
                      {isLast ? (
                        <span className="font-bold text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white px-3 py-1 rounded-lg border border-[var(--veda-gold-500)] shadow-xs">
                          {nodeTitle}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            updateVedaHierarchyPath(
                              vedaHierarchyPath.slice(0, index + 1),
                              { replace: true }
                            )
                          }
                          className="text-[#5A4634] hover:text-[var(--veda-ink-900)] hover:underline cursor-pointer font-medium"
                        >
                          {nodeTitle}
                        </button>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                {currentVedaSlug && (
                  <Link
                    to={`/library/veda/${currentVedaSlug}`}
                    className="inline-flex items-center gap-1 text-[13px] font-bold text-[var(--veda-ink-900)] bg-[var(--veda-surface)] hover:bg-stone-100 px-3 py-1 rounded-lg border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] transition-[color,background-color,border-color,box-shadow,transform] shadow-xs"
                  >
                    <span>{isHindi ? "इस वेद का सम्पूर्ण परिचय पेज देखें" : "View Comprehensive Overview Page"}</span>
                    <ArrowRight className="w-3 h-3 text-[var(--veda-gold-500)]" />
                  </Link>
                )}
                <span className="text-[13px] font-semibold text-[#5A4634] bg-[var(--veda-surface)] px-2.5 py-1 rounded-lg border border-[#E3D3B3]">
                  {isHindi
                    ? isRigvedaSamhitaIndex
                      ? "१० मण्डल • अष्टक क्रम"
                      : `स्तर ${vedaHierarchyPath.length + 1} • ${sortedCards.length} उपलब्ध`
                    : isRigvedaSamhitaIndex
                      ? "10 Mandalas • Ashtaka Krama"
                      : `Level ${vedaHierarchyPath.length + 1} • ${sortedCards.length} available`}
                </span>
                <button
                  type="button"
                  onClick={() => updateVedaHierarchyPath([], { replace: true })}
                  className="text-[13px] font-bold text-[var(--veda-ink-900)] hover:text-[var(--veda-red-800)] underline cursor-pointer"
                >
                  {isHindi ? "रीसेट करें" : "Reset"}
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--veda-ink-900)]">
                {isVedaDrilled
                  ? isRigvedaSamhitaIndex
                    ? (isHindi ? "ऋग्वेद शाकल संहिता" : "Rigveda Shakala Samhita")
                    : (isHindi ? currentHierarchyNode.name : (currentHierarchyNode.enName || currentHierarchyNode.name))
                  : (isHindi ? `${catData.name} के प्रमुख उप-विभाग एवं शाखाएँ` : `Primary Recensions & Shakhas of ${catData.enName || catData.name}`)}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A4634] font-devanagari mt-1">
                {isVedaDrilled
                  ? isRigvedaSamhitaIndex
                    ? (isHindi
                        ? "मण्डल क्रम में मण्डल चुनें या अष्टक क्रम खोलें।"
                        : "Choose a Mandala from Mandala Krama or open the Ashtaka Krama.")
                    : (isHindi
                      ? `${currentHierarchyNode.enName || ""} — नीचे दिए गए उप-विभागों, शाखाओं व ग्रंथों में से चुनें।`
                      : "Select from the recensions, branches and texts below.")
                  : (isHindi
                      ? "अपनी रुचि के अनुसार किसी भी शाखा, संहिता या ग्रंथ से शुरुआत करें।"
                      : "Begin your exploration with any branch, Samhita, or sacred text.")}
              </p>
            </div>

            {/* Quick Result Counter */}
            <div className="text-xs font-semibold text-[#5A4634] bg-[var(--veda-cream-150)] border border-[#E3D3B3] px-3.5 py-1.5 rounded-xl shrink-0 self-start md:self-auto shadow-xs">
              <span className="text-[var(--veda-ink-900)] font-bold">{sortedCards.length}</span> / {rawCards.length} {isHindi ? "उपलब्ध" : "available"}
            </div>
          </div>

          {isVedaDrilled && currentHierarchyNode?.nodeType === "MANDALA" && (
            <p className="rounded-xl border border-[#E3D3B3] bg-[var(--veda-surface)] px-4 py-3 text-xs text-[#555]">
              {isHindi
                ? `इस मण्डल के ${currentHierarchyNode.totalSuktas ?? "?"} सूक्तों में से ${currentHierarchyNode.children.length} सूक्त पाठ यहाँ उपलब्ध हैं।`
                : `${currentHierarchyNode.children.length} of ${currentHierarchyNode.totalSuktas ?? "N/A"} Suktas in this Mandala currently have reading pages here.`}
            </p>
          )}

          {/* Dedicated Search, Filter & Sort Controls */}
          {rawCards.length > 1 && (
            <div className="p-3 sm:p-4 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] shadow-xs space-y-3">
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5">
                {/* Filter Pills with Smooth Active Transitions */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none text-xs">
                  <span className="text-[#5A4634] mr-1.5 flex items-center gap-1.5 text-xs font-bold shrink-0">
                    <Filter className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                    <span>{isHindi ? "फ़िल्टर:" : "Filter:"}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setFilterType("all")}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-[color,background-color,border-color,box-shadow,transform] duration-200 cursor-pointer whitespace-nowrap ${
                      filterType === "all"
                        ? "bg-[var(--veda-red-800)] text-white font-bold shadow-xs border border-[var(--veda-gold-500)] ring-2 ring-[var(--veda-gold-500)]/30"
                        : "bg-[var(--veda-surface)] text-[#5A4634] hover:bg-[var(--veda-cream-150)] hover:text-[var(--veda-ink-900)] hover:border-[var(--veda-gold-500)] border border-[#E3D3B3]"
                    }`}
                  >
                    {isHindi ? "सभी" : "All"} ({rawCards.length})
                  </button>
                  {availableTypes.map((t) => {
                    const label = TYPE_TRANSLATIONS[t]
                      ? (isHindi ? TYPE_TRANSLATIONS[t].hi : TYPE_TRANSLATIONS[t].en)
                      : (!isHindi && BADGE_MAP[t] ? BADGE_MAP[t] : t);
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setFilterType(t)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-[color,background-color,border-color,box-shadow,transform] duration-200 cursor-pointer whitespace-nowrap ${
                          filterType === t
                            ? "bg-[var(--veda-red-800)] text-white font-bold shadow-xs border border-[var(--veda-gold-500)] ring-2 ring-[var(--veda-gold-500)]/30"
                            : "bg-[var(--veda-surface)] text-[#5A4634] hover:bg-[var(--veda-cream-150)] hover:text-[var(--veda-ink-900)] hover:border-[var(--veda-gold-500)] border border-[#E3D3B3]"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {/* Search Box */}
                <div className="relative w-full md:w-auto min-w-[220px] sm:min-w-[280px]">
                  <Search className="w-4 h-4 text-[var(--veda-gold-500)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isHindi ? "शाखा, ग्रंथ या विषय खोजें..." : "Search shakhas, texts or topics..."}
                    className="w-full pl-9 pr-8 py-2 rounded-xl text-xs bg-[var(--veda-surface)] border border-[#E3D3B3] focus:border-[var(--veda-gold-500)] focus:bg-[var(--veda-surface)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25 placeholder:text-[#5A4634]/60 font-devanagari text-[var(--veda-ink-900)] shadow-2xs transition-[color,background-color,border-color,box-shadow,transform]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="p-1 text-[#5A4634] hover:text-[var(--veda-ink-900)] absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Sorting Bar with Bento Segmented Pills */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3.5 border-t border-[#E3D3B3]">
                <div className="flex items-center gap-2 text-xs flex-wrap w-full sm:w-auto">
                  <span className="font-bold text-[var(--veda-ink-900)] flex items-center gap-1.5 shrink-0">
                    <ArrowUpDown className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                    <span>{isHindi ? "क्रमबद्ध करें:" : "Sort by:"}</span>
                  </span>
                  <div className="flex flex-wrap sm:inline-flex w-full sm:w-auto rounded-xl bg-[var(--veda-cream-150)] p-1 border border-[#E3D3B3] gap-1" role="radiogroup" aria-label="Sort Order">
                    <button
                      type="button"
                      onClick={() => setSortBy("curated")}
                      className={`flex-1 sm:flex-initial min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-[color,background-color,border-color,box-shadow,transform] duration-200 cursor-pointer text-center justify-center flex items-center ${
                        sortBy === "curated"
                          ? "bg-[var(--veda-red-800)] text-white font-bold shadow-2xs border border-[var(--veda-gold-500)]"
                          : "text-[#5A4634] hover:text-[var(--veda-ink-900)] hover:bg-[var(--veda-surface)]"
                      }`}
                      role="radio"
                      aria-checked={sortBy === "curated"}
                    >
                      <span className="sm:hidden">{isHindi ? "पारंपरिक" : "Traditional"}</span>
                      <span className="hidden sm:inline">{isHindi ? "पारंपरिक क्रम" : "Traditional order"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSortBy("title")}
                      className={`flex-1 sm:flex-initial min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-[color,background-color,border-color,box-shadow,transform] duration-200 cursor-pointer text-center justify-center flex items-center ${
                        sortBy === "title"
                          ? "bg-[var(--veda-red-800)] text-white font-bold shadow-2xs border border-[var(--veda-gold-500)]"
                          : "text-[#5A4634] hover:text-[var(--veda-ink-900)] hover:bg-[var(--veda-surface)]"
                      }`}
                      role="radio"
                      aria-checked={sortBy === "title"}
                    >
                      <span>{isHindi ? "शीर्षक (A-Z)" : "Title (A-Z)"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSortBy("depth")}
                      className={`flex-1 sm:flex-initial min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-[color,background-color,border-color,box-shadow,transform] duration-200 cursor-pointer text-center justify-center flex items-center ${
                        sortBy === "depth"
                          ? "bg-[var(--veda-red-800)] text-white font-bold shadow-2xs border border-[var(--veda-gold-500)]"
                          : "text-[#5A4634] hover:text-[var(--veda-ink-900)] hover:bg-[var(--veda-surface)]"
                      }`}
                      role="radio"
                      aria-checked={sortBy === "depth"}
                    >
                      <span className="sm:hidden">{isHindi ? "विस्तार" : "Depth"}</span>
                      <span className="hidden sm:inline">{isHindi ? "शाखा व विस्तार" : "Branches & Depth"}</span>
                    </button>
                  </div>
                </div>

                <div className="text-[13px] text-[#5A4634] font-devanagari flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--veda-gold-500)]" />
                  <span>
                    {sortBy === "curated" && (isHindi ? "पारंपरिक वैदिक श्रुति क्रम अनुसार" : "Traditional order")}
                    {sortBy === "title" && (isHindi ? "वर्णमाला (अ-ज्ञ / A-Z) अनुसार" : "Alphabetical order (A-Z)")}
                    {sortBy === "depth" && (isHindi ? "सर्वाधिक मंत्र, शाखा व सामग्री विस्तार अनुसार" : "Ranked by depth of contents & branches")}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Empty State when no results match */}
          {sortedCards.length === 0 ? (
            <div className="p-6 sm:p-8 text-center bg-[var(--veda-surface)] rounded-2xl border border-[#E3D3B3] shadow-xs space-y-3">
              <p className="font-serif text-lg font-bold text-[var(--veda-ink-900)]">
                {isVedaDrilled && currentHierarchyNode?.nodeType === "MANDALA"
                  ? isHindi
                    ? `${currentHierarchyNode.name} की सूक्त सूची अभी उपलब्ध नहीं है।`
                    : `Sukta listings for ${currentHierarchyNode.enName} are not available yet.`
                  : isHindi
                    ? "चयनित फ़िल्टर अथवा खोज के अनुसार कोई उप-विभाग नहीं मिला।"
                    : "No sections found matching your filter or search query."}
              </p>
              <p className="text-xs text-[#5A4634] font-devanagari">
                {isVedaDrilled && currentHierarchyNode?.nodeType === "MANDALA"
                  ? isHindi
                    ? `इस मण्डल में ${currentHierarchyNode.totalSuktas ?? "N/A"} सूक्त और ${currentHierarchyNode.totalMantras != null ? Number(currentHierarchyNode.totalMantras).toLocaleString("en-IN") : "?"} मंत्र हैं।`
                    : `This Mandala contains ${currentHierarchyNode.totalSuktas ?? "N/A"} Suktas and ${currentHierarchyNode.totalMantras != null ? Number(currentHierarchyNode.totalMantras).toLocaleString("en-IN") : "N/A"} mantras.`
                  : isHindi
                    ? "कृपया फ़िल्टर रीसेट करें या भिन्न कीवर्ड टाइप करें।"
                    : "Please reset the filter or try a different search term."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilterType("all");
                  setSearchQuery("");
                  setSortBy("curated");
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--veda-red-800)] text-white text-xs font-bold shadow-xs hover:bg-[var(--veda-red-900)] cursor-pointer transition-[color,background-color,border-color,box-shadow,transform] border border-[var(--veda-gold-500)]"
              >
                {isHindi ? "फ़िल्टर रीसेट करें" : "Reset Filter"}
              </button>
            </div>
          ) : (
            <>
              {/* Content Cards Grid (Pure White surface, subtle #E3D3B3 borders, #D9A441 hover accents) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {displayCards.map((sub, idx) => {
                  const imgSrc = resolveLibraryImage(
                    [sub.resolvedImageUrl, sub.imageKey, sub.featuredImage, sub.nodeType === "MANDALA" ? ({ rigveda: "card-rigveda.jpg", yajurveda: "card-yajurveda.jpg", samaveda: "card-samaveda.jpg", atharvaveda: "card-atharvaveda.jpg" }[currentVedaSlug]) : null],
                    sub.enName || sub.name,
                    sub.badge,
                    DEFAULT_CARD_FALLBACK
                  );
                  const hasChildren = sub.children && sub.children.length > 0;
                  const isInfoCard = sub.nodeType === "INFO";
                  const isMandalaCard = sub.nodeType === "MANDALA";
                  const { rishi, devata } = resolveSageAndDeity(sub, isHindi);
                  const contentTypeBadge = resolveContentTypeBadge(sub, isVedaDrilled, isHindi);
                  const totalSuktas = displayValue(sub.totalSuktas);
                  const statsText = displayValue(isHindi ? sub.stats : (sub.enStats || sub.stats));
                  const priest = displayValue(isHindi ? sub.priest : (sub.enPriest || sub.priest));
                  const mandalaNumber = displayValue(sub.number || sub.orderIndex) ||
                    String(sub.enName || sub.name || "").match(/\d+/)?.[0] || "";

                  return (
                    <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                      key={sub.id || idx}
                      onClick={sub.nodeType === "INFO" ? undefined : () => handleCardClick(sub)}
                      aria-disabled={sub.nodeType === "INFO" || undefined}
                      className={`group flex flex-col bg-[var(--veda-cream-100)] rounded-2xl border border-[#E3D3B3] shadow-xs transition-[color,background-color,border-color,box-shadow,transform] duration-300 overflow-hidden relative ${
                        sub.nodeType === "INFO"
                          ? "cursor-default"
                          : "hover:shadow-md hover:border-[var(--veda-gold-500)] hover:-translate-y-1.5 cursor-pointer"
                      }`}
                    >
                      {/* Top Golden Accent indicator on hover */}
                      <div className="absolute top-0 left-0 right-0 h-0.5 bg-transparent group-hover:bg-[var(--veda-gold-500)] transition-colors z-10" />

                      {/* Image header with authentic badges */}
                      <div className="relative aspect-16/10 overflow-hidden bg-stone-900">
                        <img
                          src={imgSrc}
                          onError={handleImageError(DEFAULT_CARD_FALLBACK)}
                          alt={`${sub.name} (${sub.enName || ""}) — ${catData.name} | Veda Library`}
                          loading="lazy"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                        {/* Content Type Badge */}
                        <span className="absolute top-2.5 left-2.5 text-[13px] font-bold text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] px-2.5 py-0.5 rounded-full shadow-2xs uppercase tracking-wide">
                          {contentTypeBadge}
                        </span>

                        {/* Hierarchy count Badge */}
                        {(hasChildren || (isMandalaCard && totalSuktas)) && (
                          <span className="absolute top-2.5 right-2.5 text-[13px] font-bold text-[var(--veda-ink-900)] bg-white/95 border border-[#E3D3B3] px-2.5 py-0.5 rounded-full shadow-2xs flex items-center gap-1 backdrop-blur-xs">
                            <Layers className="w-3 h-3 text-[var(--veda-gold-500)]" />
                            <span>
                              {isMandalaCard && totalSuktas
                                ? isHindi
                                  ? `${totalSuktas} सूक्त`
                                  : `${totalSuktas} Suktas`
                                : `${sub.children.length} ${isHindi ? "शाखाएँ / भाग" : "Branches"}`}
                            </span>
                          </span>
                        )}

                        {isMandalaCard && mandalaNumber && (
                          <span className="absolute inset-0 flex items-center justify-center text-5xl font-black text-[var(--veda-gold-500)]/90 drop-shadow-lg pointer-events-none">
                            {String(mandalaNumber).padStart(2, "0")}
                          </span>
                        )}

                        {/* Priest Attribution Tag */}
                        {priest && (
                          <span className="absolute bottom-2.5 left-2.5 text-[13px] font-semibold text-white bg-black/75 border border-white/20 px-2.5 py-0.5 rounded-md backdrop-blur-xs flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--veda-red-800)] text-white" />
                            <span>{isHindi ? "ऋत्विक:" : "Priest:"} {priest}</span>
                          </span>
                        )}

                        {/* Devata Tag if known */}
                        {devata && (
                          <span className="absolute bottom-2.5 right-2.5 text-[13px] font-semibold text-[var(--veda-gold-500)] bg-black/75 border border-[var(--veda-gold-500)]/40 px-2 py-0.5 rounded-md backdrop-blur-xs truncate max-w-[130px]">
                            {isHindi ? "देवता:" : "Deity:"} {devata}
                          </span>
                        )}
                      </div>

                      {/* Card Content with Clean Typography */}
                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h3 className="font-serif text-base sm:text-lg font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] transition-colors leading-snug">
                              {isHindi ? sub.name : (sub.enName || sub.name)}
                            </h3>
                          </div>
                          {(() => {
                            const titleStr = ((isHindi ? sub.name : (sub.enName || sub.name)) || "").trim();
                            const subStr = ((isHindi ? sub.enName : sub.name) || "").trim();
                            if (!subStr || subStr.toLowerCase() === titleStr.toLowerCase()) {
                              return null;
                            }
                            // Don't show if title already includes subtitle (prevents duplicate text)
                            if (titleStr.toLowerCase().includes(subStr.toLowerCase())) {
                              return null;
                            }
                            return (
                              <p className="text-[13px] font-medium text-[#5A4634] tracking-wide mb-2 truncate">
                                {subStr}
                              </p>
                            );
                          })()}

                          {(sub.desc || sub.enDesc) && (
                            <p className="text-xs text-[#5A4634] font-devanagari line-clamp-2 leading-relaxed">
                              {isHindi ? sub.desc : (sub.enDesc || sub.desc)}
                            </p>
                          )}

                          {/* Attribution chips (Sage & Priest) */}
                          {(rishi || devata) && (
                            <div className="flex flex-wrap items-center gap-1.5 mt-2.5 pt-2 border-t border-[#E3D3B3]">
                               {rishi && (
                                 <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--veda-ink-900)] bg-[var(--veda-cream-150)] border border-[#E3D3B3] px-2 py-0.5 rounded-md">
                                   <img
                                     src="/veda-structure-icon.jpeg"
                                     alt=""
                                     className="w-4 h-4 rounded-full object-cover flex-shrink-0"
                                   />
                                   <span>{isHindi ? "ऋषि:" : "Rishi:"} {rishi}</span>
                                 </span>
                               )}
                            </div>
                          )}

                          {/* Scope & Stats Row */}
                          <div className="mt-2.5 pt-2 border-t border-[#E3D3B3] space-y-1">
                            {statsText && (
                              <div className="flex items-center justify-between text-[13px]">
                                <span className="text-[#5A4634] font-medium flex items-center gap-1 shrink-0">
                                  <Sparkles className="w-3 h-3 text-[var(--veda-gold-500)]" />
                                  <span>{isHindi ? "संख्या / विस्तार:" : "Scope / Verses:"}</span>
                                </span>
                                <span className="font-semibold text-[#8A5A00] truncate max-w-[170px] text-right">
                                  {statsText}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Action Link Footer */}
                        <div className={`mt-4 pt-3 border-t border-[#E3D3B3] flex items-center justify-between text-xs font-bold text-[var(--veda-ink-900)] ${isInfoCard ? "" : "group-hover:text-[var(--veda-red-800)]"}`}>
                          <span className="flex items-center gap-1.5">
                            {isInfoCard ? (
                              <span>{isHindi ? "केवल जानकारी" : "Information only"}</span>
                            ) : hasChildren ? (
                              <>
                                <Layers className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                                <span>{isHindi ? `शाखाएँ एवं ग्रंथ देखें (${sub.children.length})` : `View Shakhas & Texts (${sub.children.length})`}</span>
                              </>
                            ) : sub.mantraId ? (
                              <>
                                <BookOpen className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                                <span>{isHindi ? "मूल मंत्र व अर्थ पढ़ें" : "Read Mantra & Meaning"}</span>
                              </>
                            ) : (
                              <>
                                <FileText className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                                <span>{isHindi ? "ग्रंथ का अध्ययन करें" : "Read Sacred Text"}</span>
                              </>
                            )}
                          </span>
                          {!isInfoCard && (
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-[var(--veda-gold-500)]" />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 4. Accessible Pagination & Load More Control (When cards exceed 8 items) */}
              {totalCards > pageSize && (
                <nav
                  aria-label="Pagination Navigation"
                  className="mt-8 p-4 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4"
                >
                  <div className="text-xs text-[#5A4634] font-medium flex items-center gap-2">
                    <span className="font-bold text-[var(--veda-ink-900)]">
                      {isViewAll
                        ? (isHindi ? `सभी ${totalCards} प्रदर्शित` : `Showing all ${totalCards}`)
                        : (isHindi ? `${totalCards} में से ${startItem}–${endItem} प्रदर्शित` : `Showing ${startItem}–${endItem} of ${totalCards}`)}
                    </span>
                    <span>•</span>
                    <span>{isHindi ? `पृष्ठ ${currentPage} / ${totalPages}` : `Page ${currentPage} of ${totalPages}`}</span>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        if (currentPage > 1) {
                          setCurrentPage((prev) => prev - 1);
                          document.getElementById("sub-categories")?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      disabled={currentPage === 1 || isViewAll}
                      aria-label="Previous Page"
                      className="inline-flex items-center gap-1 min-h-[40px] px-3.5 py-2 rounded-xl border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] text-xs font-semibold text-[var(--veda-ink-900)] bg-[var(--veda-surface)] hover:bg-[var(--veda-cream-150)] disabled:opacity-40 disabled:cursor-not-allowed transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer shadow-2xs"
                    >
                      <ChevronLeft className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                      <span>{isHindi ? "पिछला" : "Previous"}</span>
                    </button>

                    {!isViewAll &&
                      Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                        <button
                          key={pg}
                          type="button"
                          onClick={() => {
                            setCurrentPage(pg);
                            document.getElementById("sub-categories")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          aria-current={currentPage === pg ? "page" : undefined}
                          aria-label={`Page ${pg}`}
                          className={`min-w-[38px] min-h-[38px] rounded-xl text-xs font-bold transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer flex items-center justify-center ${
                            currentPage === pg
                              ? "bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] shadow-2xs font-extrabold"
                              : "bg-[var(--veda-surface)] text-[#5A4634] hover:text-[var(--veda-ink-900)] hover:bg-[var(--veda-cream-150)] hover:border-[var(--veda-gold-500)] border border-[#E3D3B3]"
                          }`}
                        >
                          {pg}
                        </button>
                      ))}

                    <button
                      type="button"
                      onClick={() => {
                        if (currentPage < totalPages) {
                          setCurrentPage((prev) => prev + 1);
                          document.getElementById("sub-categories")?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      disabled={currentPage === totalPages || isViewAll}
                      aria-label="Next Page"
                      className="inline-flex items-center gap-1 min-h-[40px] px-3.5 py-2 rounded-xl border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] text-xs font-semibold text-[var(--veda-ink-900)] bg-[var(--veda-surface)] hover:bg-[var(--veda-cream-150)] disabled:opacity-40 disabled:cursor-not-allowed transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer shadow-2xs"
                    >
                      <span>{isHindi ? "अगला" : "Next"}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setIsViewAll((prev) => !prev);
                      setCurrentPage(1);
                    }}
                    className="text-xs font-bold text-[var(--veda-ink-900)] hover:text-[var(--veda-red-800)] underline cursor-pointer"
                  >
                    {isViewAll
                      ? (isHindi ? "पृष्ठवार देखें (8 प्रति पृष्ठ)" : "Paginate (8 per page)")
                      : (isHindi ? `सभी ${totalCards} एक साथ देखें` : `Show All (${totalCards})`)}
                  </button>
                </nav>
              )}
            </>
          )}
        </section>

        {/* 6. Category Structure */}
        {catData.structureHierarchy && (
          <section className="bg-[var(--veda-surface)] px-3 sm:px-8 py-5 sm:py-8 rounded-xl sm:rounded-2xl border border-[#E3D3B3] shadow-xs">
            <div className="text-center max-w-2xl mx-auto mb-8 px-3 sm:px-0">
              <span className="text-[13px] font-bold uppercase tracking-widest text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] px-3 py-1 rounded-full">
                HIERARCHY & STRUCTURE
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--veda-ink-900)] mt-2">
                {isHindi ? `${catData.name} की संरचना को समझें` : `Understanding the Structure of ${catData.enName || catData.name}`}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A4634] font-devanagari mt-1">
                {isHindi
                  ? "वैदिक सामग्री को उसके मूल शास्त्रीय एवं संरचनात्मक स्तरों के अनुसार explore करें।"
                  : "Explore sacred texts by text, section and chapter."}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3 px-1.5 sm:px-0">
              {catData.structureHierarchy.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3] text-center shadow-xs hover:border-[var(--veda-gold-500)] hover:shadow-sm transition-[color,background-color,border-color,box-shadow,transform] flex flex-col justify-between"
                >
                  <span className="w-6 h-6 rounded-full bg-[var(--veda-red-800)] text-white text-[13px] font-bold flex items-center justify-center mx-auto mb-1.5 border border-[var(--veda-gold-500)]">
                    {idx + 1}
                  </span>
                  <p className="text-xs font-serif font-bold text-[var(--veda-ink-900)]">
                    {isHindi ? item.level : (item.en || item.level)}
                  </p>
                  <p className="text-[13px] text-[#5A4634] mt-0.5">
                    {isHindi ? item.desc : (item.enDesc || item.desc || item.en)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 7. Explore by Topic */}
        <section className="text-center">
          <div className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-wider text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] px-3 py-1 rounded-full mb-2">
            <span>{isHindi ? "विषयवार अन्वेषण" : "Topic Exploration"}</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--veda-ink-900)] mb-2">
            {isHindi ? "वेदों में विषय खोजें" : "Explore Topics in Sacred Texts"}
          </h2>
          <p className="text-xs sm:text-sm text-[#5A4634] font-devanagari mb-6">
            {isHindi
              ? "यदि आपको किसी विशेष वेद का नाम नहीं पता, तो अपने रुचि के विषय से शुरुआत करें।"
              : "Explore Vedic verses and hymns by themes and topics of your interest."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-3xl mx-auto">
            {catData.topics.map((t, idx) => {
              const topicLabel = isHindi ? t : (catData.enTopics?.[idx] || t);
              const entityType =
                getVedicEntityType(topicLabel) || getVedicEntityType(t);
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSearchQuery(topicLabel)}
                  className="min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--veda-surface)] border border-[#E3D3B3] text-xs font-semibold text-[var(--veda-ink-900)] hover:border-[var(--veda-red-800)] hover:bg-[var(--veda-cream-150)] hover:text-[var(--veda-red-800)] cursor-pointer transition-[color,background-color,border-color,box-shadow,transform] shadow-xs hover:-translate-y-0.5"
                >
                  {entityType ? (
                    <VedicEntityImage
                      name={topicLabel}
                      type={entityType}
                      className="h-6 w-6 rounded-full"
                    />
                  ) : (
                    <span className="w-5 h-5 rounded-full bg-[var(--veda-cream-150)] flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-3.5 h-3.5 text-[var(--veda-red-800)]" aria-hidden="true" />
                    </span>
                  )}
                  #{topicLabel}
                </button>
              );
            })}
          </div>
        </section>

        {/* 8. Featured Knowledge Cards */}
        <section id="featured">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <span className="text-[13px] font-bold uppercase tracking-wider text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] px-3 py-1 rounded-full">
                {isHindi ? "विशेष संग्रह" : "Featured Collection"}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--veda-ink-900)] mt-1.5">
                {isHindi ? "प्रमुख वैदिक संदर्भ एवं आलेख" : "Featured Knowledge & Articles"}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A4634] font-devanagari mt-0.5">
                {isHindi
                  ? `${catData.name} से जुड़े प्रमुख लेख, मंत्र, सूक्त एवं शास्त्रीय विषय।`
                  : `Essential texts, hymns, suktas and philosophical treatises related to ${catData.enName || catData.name}.`}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {catData.featuredKnowledge.map((feat) => (
              <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                key={feat.id}
                onClick={() =>
                  navigate(
                    ["mantra", "stotra", "mantra-stotra"].includes(normalizedCategory)
                      ? `/library/mantra-stotra/item/${feat.articleSlug}`
                      : `/library/${category}/${feat.subjectSlug}/${feat.articleSlug}`
                  )
                }
                className="p-6 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] shadow-xs hover:shadow-sm hover:border-[var(--veda-gold-500)] hover:-translate-y-0.5 transition-[color,background-color,border-color,box-shadow,transform] duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <span className="text-[13px] font-bold uppercase tracking-wider text-[var(--veda-ink-900)] px-2.5 py-0.5 rounded-full bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)]">
                    {isHindi ? feat.type : (feat.enType || feat.type)}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[var(--veda-ink-900)] mt-2.5 group-hover:text-[var(--veda-red-800)] transition-colors">
                    {isHindi ? feat.title : (feat.enTitle || feat.title)}
                  </h3>
                  <p className="text-xs text-[#5A4634] font-devanagari mt-2 leading-relaxed">
                    {isHindi ? feat.desc : (feat.enDesc || feat.desc)}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E3D3B3] text-xs font-bold text-[var(--veda-ink-900)] flex items-center justify-between">
                  <span>{isHindi ? "विस्तार से पढ़ें" : "Read More"}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. Category FAQ */}
        {catData.faqs && (
          <section className="bg-[var(--veda-surface)] px-3 sm:px-8 py-5 sm:py-8 rounded-xl sm:rounded-2xl border border-[#E3D3B3] shadow-xs">
            <h2 className="font-serif text-2xl font-bold text-[var(--veda-ink-900)] mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[var(--veda-gold-500)]" />
              <span>{isHindi ? "प्रायः पूछे जाने वाले प्रश्न" : "Frequently Asked Questions"}</span>
            </h2>
            <div className="space-y-4">
              {catData.faqs.map((faq, idx) => (
                <div key={idx} className="p-3.5 sm:p-5 rounded-xl bg-[var(--veda-cream-150)]/60 border border-[#E3D3B3] shadow-xs">
                  <h3 className="text-sm font-bold text-[var(--veda-ink-900)] mb-1.5 flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-[var(--veda-red-800)] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      Q
                    </span>
                    <span>{isHindi ? faq.q : (faq.enQ || faq.q)}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A4634] font-devanagari leading-relaxed pl-7">
                    {isHindi ? faq.a : (faq.enA || faq.a)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {!isVedaCategory && (
        <section className="bg-[var(--veda-surface)] px-3 sm:px-10 py-5 sm:py-10 rounded-xl sm:rounded-2xl border border-[#E3D3B3] shadow-xs space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 px-3 sm:px-0">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-wider text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] px-3 py-1 rounded-full shadow-xs mb-2">
                <Sparkles className="w-3 h-3 text-[var(--veda-ink-900)]" />
                <span>{isHindi ? "सम्बद्ध ज्ञान परंपरा" : "RELATED TRADITIONS"}</span>
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--veda-ink-900)]">
                {isHindi
                  ? "सम्बद्ध श्रेणियाँ एवं ग्रंथ"
                  : "Related Traditions & Relevant Scriptures"}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A4634] font-devanagari mt-1">
                {isHindi
                  ? "वेदों के गूढ़ अध्ययन को पूर्णता प्रदान करने वाले षडंग, वेदान्त उपनिषद, षड्दर्शन, पुराण-इतिहास एवं पावन स्तोत्र।"
                  : "Auxiliary sciences, Upanishads, Darshana schools, Puranas, Epics, and sacred stotras complementing Vedic study."}
              </p>
            </div>
            <Link
              to="/library"
              className="text-xs font-bold text-[var(--veda-ink-900)] hover:text-[var(--veda-red-800)] flex items-center gap-1 hover:underline shrink-0"
            >
              <span>{isHindi ? "सम्पूर्ण लाइब्रेरी देखें" : "View Entire Library"}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
            </Link>
          </div>

          {/* 5 Linked Major Tradition Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 px-1.5 sm:px-0">
            {RELATED_TRADITIONS.map((trad) => (
              <Link
                key={trad.id}
                to={trad.link}
                className="group flex flex-col bg-[var(--veda-surface)] rounded-2xl border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-xs hover:shadow-md hover:-translate-y-1 transition-[color,background-color,border-color,box-shadow,transform] duration-300 overflow-hidden"
              >
                <div className="relative aspect-16/10 overflow-hidden bg-stone-900">
                  <img
                    src={trad.image}
                    alt={isHindi ? trad.title : (trad.enTitle || trad.title)}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <span className="absolute bottom-2 left-2 text-[13px] font-bold text-white bg-black/60 border border-white/20 px-2 py-0.5 rounded backdrop-blur-xs">
                    {isHindi ? trad.badge : (trad.enBadge || trad.badge)}
                  </span>
                </div>
                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-sm font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] transition-colors leading-snug">
                      {isHindi ? trad.title : (trad.enTitle || trad.title)}
                    </h3>
                    <p className="text-[13px] font-medium text-[#8A5A00] mt-0.5">
                      {isHindi ? trad.subtitle : (trad.enSubtitle || trad.subtitle)}
                    </p>
                    <p className="text-xs text-[#5A4634] font-devanagari mt-1.5 line-clamp-2 leading-relaxed">
                      {isHindi ? trad.desc : (trad.enDesc || trad.desc)}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#E3D3B3] flex items-center justify-between text-[13px] font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)]">
                    <span>{isHindi ? "अन्वेषण करें" : "Explore"}</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1 text-[var(--veda-gold-500)]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Canonical Scripture Highlights */}
          <div className="pt-6 border-t border-[#E3D3B3]">
            <div className="flex items-center justify-between mb-4 px-3 sm:px-0">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[var(--veda-ink-900)] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[var(--veda-gold-500)]" />
                <span>
                  {isHindi
                    ? "प्रमुख प्रामाणिक ग्रंथ एवं संहिताएँ"
                    : "Related scriptures"}
                </span>
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 px-1.5 sm:px-0">
              {CANONICAL_SCRIPTURES.map((grantha) => (
                <Link
                  key={grantha.id}
                  to={grantha.link}
                  className="p-4 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] hover:shadow-xs transition-[color,background-color,border-color,box-shadow,transform] flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] mb-2">
                      <span className="font-bold px-2.5 py-0.5 rounded-full bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] shrink-0">
                        {isHindi ? grantha.badge : (grantha.enBadge || grantha.badge)}
                      </span>
                      <span className="text-[#5A4634] font-medium leading-snug">
                        {isHindi ? grantha.stats : (grantha.enStats || grantha.stats)}
                      </span>
                    </div>
                    <h4 className="font-serif text-[15px] font-bold text-[var(--veda-red-800)] group-hover:text-[var(--veda-red-900)] transition-colors">
                      {isHindi ? grantha.title : (grantha.enTitle || grantha.title)}
                    </h4>
                    <p className="text-[13px] text-[#5A4634] font-devanagari mt-1 leading-relaxed line-clamp-2">
                      {isHindi ? grantha.desc : (grantha.enDesc || grantha.desc)}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#E3D3B3] text-[13px] font-bold text-[var(--veda-red-800)] flex items-center justify-between min-h-[36px]">
                    <span>{isHindi ? "अध्ययन करें" : "Read Text"}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--veda-red-800)] transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        )}
      </div>
    </div>
  );
}
