import React, { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";
import SEO from "../common/SEO.jsx";
import GlobalLoading from "../common/GlobalLoading.jsx";
import {
  Home,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Share2,
  Bookmark,
  Printer,
  Sparkles,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Flame,
  Layers,
  Copy,
  Check,
  Search,
  X,
  Filter,
  SlidersHorizontal,
  ArrowUp,
  Menu,
  FileText,
  LayoutGrid,
  List,
  Maximize2,
  Minimize2,
  BookMarked
} from "lucide-react";
import { CATEGORIES_DATA } from "../../data/templates/categoriesData.js";
import { SUBJECTS_DATA } from "../../data/templates/subjectsData.js";
import { ARTICLES_DATA } from "../../data/templates/articlesData.js";
import { COMPREHENSIVE_ARTICLES_DATA } from "../../data/vedicArticlesData.js";
import { findNodeById } from "../../data/vedaHierarchyTree.js";
import VedicLibraryService from "../../services/vedicLibraryService.js";
import cardPujaImg from "../../assets/images/library/cards/card-puja.jpg";
import cardRigvedaImg from "../../assets/images/library/cards/card-rigveda.jpg";
import cardYajurvedaImg from "../../assets/images/library/cards/card-yajurveda.jpg";
import cardSamavedaImg from "../../assets/images/library/cards/card-samaveda.jpg";
import cardAtharvavedaImg from "../../assets/images/library/cards/card-atharvaveda.jpg";
import cardShrautaImg from "../../assets/images/library/cards/card-shrautasutra.jpg";
import cardGrihyaImg from "../../assets/images/library/cards/card-grihyasutra.jpg";
import cardPratiImg from "../../assets/images/library/cards/card-pratishakhya.jpg";
import cardBrahmanaImg from "../../assets/images/library/cards/card-brahmana.jpg";
import cardAranyakaImg from "../../assets/images/library/cards/card-aranyaka.jpg";
import cardUpanishadImg from "../../assets/images/library/cards/card-upanishad.jpg";
import bannerRigveda from "../../assets/images/library/banners/banner-rigveda.jpg";
import bannerYajurveda from "../../assets/images/library/banners/banner-yajurveda.jpg";
import bannerSamaveda from "../../assets/images/library/banners/banner-samaveda.jpg";
import bannerAtharvaveda from "../../assets/images/library/banners/banner-atharvaveda.jpg";
import bannerSanctum from "../../assets/images/library/banners/banner-sanctum.jpg";
import bannerFireRitual from "../../assets/images/library/banners/banner-fire-ritual.jpg";
import bannerKashiGhat from "../../assets/images/library/banners/banner-kashi-ghat.jpg";
import bannerSacredDetails from "../../assets/images/library/banners/banner-sacred-details.jpg";

const CARD_IMAGES = {
  "card-rigveda.jpg": cardRigvedaImg,
  "card-yajurveda.jpg": cardYajurvedaImg,
  "card-samaveda.jpg": cardSamavedaImg,
  "card-atharvaveda.jpg": cardAtharvavedaImg,
  "card-shrautasutra.jpg": cardShrautaImg,
  "card-grihyasutra.jpg": cardGrihyaImg,
  "card-pratishakhya.jpg": cardPratiImg,
  "card-brahmana.jpg": cardBrahmanaImg,
  "card-aranyaka.jpg": cardAranyakaImg,
  "card-upanishad.jpg": cardUpanishadImg,
  "card-puja.jpg": cardPujaImg
};

const THEMATIC_BANNERS = {
  rigveda: bannerRigveda,
  yajurveda: bannerYajurveda,
  samaveda: bannerSamaveda,
  atharvaveda: bannerAtharvaveda,
  shaiva: bannerYajurveda,
  shodashopachara: bannerYajurveda
};

export default function ArticleDetailPage({ onNavigateHome, onNavigateKnowledge }) {
  const { isHindi, isEnglish } = useLanguage();
  const { category = "puja", subject = "shaiva", article = "rudrabhisheka" } = useParams();
  const navigate = useNavigate();
  const isVedaRoute = ["veda", "vedas", "samhita", "samhitas"].includes(category);
  const [liveVedaNode, setLiveVedaNode] = useState(null);
  const [liveVedaLoading, setLiveVedaLoading] = useState(false);
  const [linkedVedaMantras, setLinkedVedaMantras] = useState([]);

  useEffect(() => {
    if (!isVedaRoute) {
      setLiveVedaNode(null);
      setLiveVedaLoading(false);
      return undefined;
    }

    let active = true;
    setLiveVedaNode(null);
    setLiveVedaLoading(true);
    const loadNode = async () => {
      let node = await VedicLibraryService.getNodeById(article);
      if (!node) {
        const veda = await VedicLibraryService.getVedaBySlug(subject);
        const findNode = (current, id) => {
          if (!current) return null;
          if (current.id === id || current.slug === id) return current;
          for (const child of current.children || []) {
            const match = findNode(child, id);
            if (match) return match;
          }
          return null;
        };
        const match = findNode(veda?.treeNode, article);
        if (match) node = await VedicLibraryService.getNodeById(match.id) || match;
      }
      if (!node) {
        const result = await VedicLibraryService.getMantraById(article, { apiOnly: true });
        if (result?.mantra) {
          node = {
            ...result.mantra,
            id: result.mantra.id,
            name: result.mantra.textName,
            enName: result.mantra.textName,
            mantras: [result.mantra],
          };
        }
      }
      if (active) {
        setLiveVedaNode(node || null);
        setLiveVedaLoading(false);
      }
    };
    loadNode().catch(() => {
      if (active) {
        setLiveVedaNode(null);
        setLiveVedaLoading(false);
      }
    });
    return () => { active = false; };
  }, [article, category, subject, isVedaRoute]);

  const [activeTab, setActiveTab] = useState("content-1");
  const [saved, setSaved] = useState(false);
  const [selectedMantraIdx, setSelectedMantraIdx] = useState(0);
  const [showAllMantrasView, setShowAllMantrasView] = useState(false);
  const [copiedMantraIndex, setCopiedMantraIndex] = useState(null);
  const [verseSearch, setVerseSearch] = useState("");
  const [viewMode, setViewMode] = useState("classic"); // "classic", "hymns", "analysis"
  const [isTocDrawerOpen, setIsTocDrawerOpen] = useState(false);
  const [isWideReadingMode, setIsWideReadingMode] = useState(false);
  const [fontSize, setFontSize] = useState("md"); // "sm", "md", "lg"
  const [selectedLanguage, setSelectedLanguage] = useState(() => (isHindi ? "hindi" : "english"));
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [adhyayaCategory, setAdhyayaCategory] = useState("all");
  const [adhyayaSearch, setAdhyayaSearch] = useState("");
  const [expandedAdhyayaNum, setExpandedAdhyayaNum] = useState(null);
  const [adhyayaViewLayout, setAdhyayaViewLayout] = useState("grid"); // "grid" | "list"

  useEffect(() => {
    setSelectedLanguage(isHindi ? "hindi" : "english");
  }, [isHindi]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      }
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Helper to identify spiritual categories for Red #7E0F15 compliance
  const isSpiritualTag = (t = "") => {
    const s = String(t).toLowerCase();
    return (
      s.includes("puja") ||
      s.includes("ritual") ||
      s.includes("mantra") ||
      s.includes("stotra") ||
      s.includes("shaiva") ||
      s.includes("yagya") ||
      s.includes("sadhana") ||
      s.includes("upanishad") ||
      s.includes("devata")
    );
  };

  const subjectKey = `${category}/${subject}`;
  const subjectData =
    SUBJECTS_DATA[subjectKey] ||
    (subject === "shaiva"
      ? { name: "शैव परंपरा", enName: "Shaiva Tradition" }
      : subject === "yajurveda"
      ? { name: "यजुर्वेद", enName: "Yajurveda" }
      : subject === "rigveda"
      ? { name: "ऋग्वेद", enName: "Rigveda" }
      : subject === "samaveda"
      ? { name: "सामवेद", enName: "Samaveda" }
      : subject === "atharvaveda"
      ? { name: "अथर्ववेद", enName: "Atharvaveda" }
      : null);

  const catData = CATEGORIES_DATA[category] || { name: "वेद", enName: "Veda" };
  const isRigvedaPratishakhya =
    category === "veda" &&
    subject === "rigveda" &&
    article === "rigveda-pratishakhya";

  // Resolve node from master Veda tree if applicable
  const treeMatch = isVedaRoute ? null : findNodeById(article);
  const foundNode = treeMatch?.node;
  const ancestors = treeMatch?.ancestors || [];
  const vedaAncestor = ancestors.find((a) => a.id !== "root");
  const branchAncestors = ancestors.filter(
    (a) => a.id !== "root" && a.id !== subject && a.id !== vedaAncestor?.id
  );

  useEffect(() => {
    if (!isVedaRoute) {
      setLinkedVedaMantras([]);
      return undefined;
    }

    const node = liveVedaNode;
    if (Array.isArray(node?.mantras) && node.mantras.length) {
      setLinkedVedaMantras(node.mantras);
      return undefined;
    }

    const ids = [...new Set([
      node?.mantraId,
      ...(node?.children || []).map((child) => child.mantraId),
    ].filter(Boolean))];
    if (!ids.length) {
      setLinkedVedaMantras([]);
      return undefined;
    }

    let active = true;
    Promise.all(ids.map((id) => VedicLibraryService.getMantraById(id, { apiOnly: true })))
      .then((results) => {
        if (active) {
          setLinkedVedaMantras(results.map((result) => result?.mantra).filter(Boolean));
        }
      })
      .catch(() => {
        if (active) setLinkedVedaMantras([]);
      });
    return () => { active = false; };
  }, [article, category, isVedaRoute, liveVedaNode]);

  // Dynamic Lookup with priority:
  // 1. Explicit in COMPREHENSIVE_ARTICLES_DATA or ARTICLES_DATA
  // 2. Rudrabhisheka canonical match
  // 3. Tree Node dynamically synthesized
  // 4. Scholarly synthesis based on subject & category
  let articleData = isVedaRoute ? {} :
    COMPREHENSIVE_ARTICLES_DATA[article] ||
    ARTICLES_DATA[article] ||
    (article === "rudrabhisheka" || subject === "rudrabhisheka"
      ? COMPREHENSIVE_ARTICLES_DATA["rudrabhisheka"]
      : null);

  if (!articleData && foundNode) {
    articleData = {
      id: foundNode.id,
      slug: foundNode.slug || foundNode.id,
      title: foundNode.enName || foundNode.name,
      hindiTitle: foundNode.name,
      contentType: "VEDIC TEXT & LITERATURE",
      tags: [
        "Veda",
        vedaAncestor?.name || "Vedic Heritage",
        foundNode.badge || "Grantha",
        "Source Verified"
      ],
      badges: [
        { label: "Source Verified", type: "verified" },
        { label: "Tradition Verified", type: "neutral" },
        { label: "Library Approved", type: "approved" }
      ],
      intro: `${foundNode.name} (${foundNode.enName || ""}) — ${foundNode.desc || "वैदिक वांग्मय का अत्यंत महत्वपूर्ण एवं प्रामाणिक ग्रंथ।"}\n\nयह ग्रंथ प्राचीन वैदिक ज्ञान, ऋषि परंपरा, मंत्र, छंद, देवता और दार्शनिक रहस्यों का विशद प्रतिपादन करता है। Veda Library में इसके मूल स्वरूप, भाष्य, अनुवाद और शास्त्रीय संदर्भों का अध्ययन उपलब्ध है।`,
      etymology: [
        {
          term: foundNode.name.split(" ")[0] || "पद",
          meaning: "वैदिक संस्कृत व्याकरण एवं निरुक्त के अनुसार विशिष्ट व्युत्पत्ति एवं शास्त्रीय अर्थ।"
        },
        {
          term: "शास्त्रीय संज्ञा",
          meaning: "श्रुति-परंपरा में स्वीकृत प्रामाणिक पारिभाषिक नामकरण।"
        }
      ],
      shastricBase: `वैदिक संहिताओं, ब्राह्मण ग्रंथों, आरण्यकों और उपनिषदों में ${foundNode.name} का विशद संदर्भ प्राप्त होता है। महर्षि सायण, यास्क और शंकराचार्य की भाष्य परंपरा में इसकी प्रामाणिक व्याख्या की गई है।`,
      sourceMeta: {
        grantha: foundNode.name,
        shakha: vedaAncestor?.name ? `${vedaAncestor.name} शाखा परंपरा` : "प्रामाणिक वैदिक शाखा",
        kanda: foundNode.stats || "वैदिक ग्रंथ संग्रह",
        anuvaka: "प्रामाणिक प्रकरण",
        rishi: "प्राचीन वैदिक ऋषि परंपरा",
        devata: "वैदिक देव चेतना",
        chandas: "वैदिक छंद विधान"
      },
      primaryMantra: {
        sanskrit: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्॥",
        ref: "वैदिक मंगलाचरण",
        translation: "हम उस सृष्टिकर्ता प्रकाशमान परमात्मा के वरेण्य तेज का ध्यान करते हैं, जो हमारी बुद्धि को सन्मार्ग की ओर प्रेरित करे।"
      },
      deitiesSymbols: "वैदिक वांग्मय में वर्णित समस्त देवता ब्रह्मांडीय शक्तियों और आत्म-चेतना के विभिन्न आयामों का प्रतिनिधित्व करते हैं।",
      traditionPlaces: "सप्तसिंधु, कुरु-पांचाल, नैमिषारण्य, मिथिला और संपूर्ण भारतवर्ष की तपोभूमियाँ।",
      vidhiUsage: "श्रौत-स्मार्त कर्म, दैनिक संध्यावंदन, ब्रह्मयज्ञ, स्वाध्याय और एकांत ध्यान साधना।",
      traditionsDifferences: "विभिन्न शाखाओं में मंत्रों के क्रम, स्वर-विधान और विनियोग में सूक्ष्म पाठ-भेद प्राप्त होते हैं।",
      historyResearch: "प्राचीन तालपत्र पांडुलिपियों, शिलालेखों और आधुनिक आलोचनात्मक संस्करणों में इसका विशद अध्ययन उपलब्ध है।",
      relatedArticles: (foundNode.children || []).slice(0, 4).map((c) => ({
        title: c.name,
        enTitle: c.enName,
        tag: c.badge || "Grantha",
        slug: c.slug || c.id
      })),
      relatedGrantha: {
        name: foundNode.name,
        enName: foundNode.enName,
        desc: foundNode.desc || "Vedic Grantha Archive",
        enDesc: foundNode.enDesc
      },
      relatedTopics: [
        vedaAncestor?.name || "Veda",
        foundNode.badge || "Grantha",
        "Shruti",
        "Vedic Studies"
      ]
    };
  }

  if (!articleData) {
    if (article === "rudrabhisheka" || subject === "rudrabhisheka" || category === "puja-vidhi") {
      articleData = COMPREHENSIVE_ARTICLES_DATA["rudrabhisheka"];
    } else {
      const subjectName = subjectData?.name || subject || "वैदिक ग्रंथ";
      articleData = {
        title: `${subjectName} शास्त्रीय विमर्श एवं प्रामाणिक अध्ययन`,
        hindiTitle: `${subjectName} शास्त्रीय विमर्श एवं प्रामाणिक अध्ययन`,
        contentType: "VEDIC GRANTHA & SHASTRIC STUDY",
        tags: [category, subject, "Veda Library", "Source Verified"],
        badges: [
          { label: "Source Verified", type: "verified" },
          { label: "Tradition Verified", type: "neutral" },
          { label: "Library Approved", type: "approved" }
        ],
        intro: `${subjectName} — सनातन वैदिक वांग्मय का अत्यंत महत्वपूर्ण एवं प्रामाणिक ग्रंथ है। इस ग्रंथ में आध्यात्मिक तत्वज्ञान, ऋषियों के साक्षात्कार, ब्रह्मांडीय विज्ञान, नैतिक आचरण एवं मोक्ष-साधना का सांगोपांग शास्त्रीय प्रतिपादन प्राप्त होता है।\n\nVeda Library में इसके मूल पाठ, सस्वर मंत्र, पदच्छेद, प्रामाणिक भाष्य (सायण, यास्क, शंकराचार्य) तथा आधुनिक शोध संदर्भों का गहन अनुशीलन प्रस्तुत किया गया है।`,
        etymology: [
          {
            term: subjectName.split(" ")[0] || "शास्त्रीय संज्ञा",
            meaning: "पाणिनीय व्याकरण एवं निरुक्त के अनुसार यौगिक एवं रूढ़ व्युत्पत्ति — वैदिक परंपरा में स्वीकृत प्रामाणिक पारिभाषिक स्वरूप।"
          },
          {
            term: "श्रुति-प्रामाण्य",
            meaning: "अपौरुषेय वैदिक ज्ञान परंपरा द्वारा अधिप्रमाणित सनातन तत्व-प्रतिपादन।"
          }
        ],
        shastricBase: `वैदिक संहिताओं, ब्राह्मण ग्रंथों, आरण्यकों एवं उपनिषदों में ${subjectName} का मूलभूत शास्त्रीय आधार सुदृढ़ रूप से प्रतिष्ठित है। विभिन्न दर्शनों और धर्मशास्त्रों में इसके सिद्धांतों को अकाट्य प्रमाण के रूप में उद्धृत किया गया है।`,
        sourceMeta: {
          grantha: subjectName,
          shakha: "प्रामाणिक वैदिक शाखा परंपरा",
          kanda: "संपूर्ण canonical प्रभाग",
          anuvaka: "प्रामाणिक प्रकरण व अध्याय",
          rishi: "वैदिक ऋषि परंपरा",
          devata: "परमेश्वर / ब्रह्मांडीय चेतना",
          chandas: "वैदिक छंद विधान"
        },
        primaryMantra: {
          sanskrit: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्॥",
          ref: "वैदिक मंगलाचरण एवं ध्येय मंत्र",
          translation: "हम उस परमपिता सृष्टिकर्ता प्रकाशमान सविता देव के वरेण्य तेज का ध्यान करते हैं, जो हमारी बुद्धियों को सन्मार्ग की ओर प्रेरित करे।"
        },
        deitiesSymbols: "ग्रंथ में वर्णित देवी-देवता एवं प्रतीक बाह्य शक्तियों के साथ-साथ मानव चेतना के आंतरिक सोपानों और आत्म-साक्षात्कार का प्रतिनिधित्व करते हैं।",
        traditionPlaces: "सप्तसिंधु, कुरु-पांचाल, नैमिषारण्य, काशी, मिथिला और संपूर्ण भारतवर्ष के प्राचीन गुरुकुल आश्रम।",
        vidhiUsage: "नित्य स्वाध्याय, ब्रह्मयज्ञ, देवयज्ञ, संध्यावंदन, शास्त्रीय मीमांसा एवं एकांत ध्यान साधना में इस ज्ञान का प्रयोग विहित है।",
        traditionsDifferences: "प्राचीन शाखाओं और विभिन्न भाष्यकारों (शांकर, रामानुज, मध्व आदि) के दृष्टिकोण में सूक्ष्म दार्शनिक पाठ-भेद एवं अर्थ-भेद प्राप्त होते हैं।",
        historyResearch: "यूनेस्को विश्व धरोहर संरक्षण, प्राचीन तालपत्र पांडुलिपियों, शिलालेखीय साक्ष्यों तथा आधुनिक भाषावैज्ञानिक शोधों द्वारा इसके कालजयी महत्व की पुष्टि होती है।",
        relatedArticles: [
          { title: "Gayatri Mantra", tag: "Mantra", slug: "gayatri-mantra" },
          { title: "Mahamrityunjaya Mantra", tag: "Mantra", slug: "mahamrityunjaya-mantra" }
        ],
        relatedGrantha: { name: subjectName, desc: subjectData?.desc || catData.name }
      };
    }
  }

  if (liveVedaNode) {
    articleData = {
      ...articleData,
      id: liveVedaNode.id,
      slug: liveVedaNode.slug || liveVedaNode.id,
      title: liveVedaNode.enName || liveVedaNode.name,
      hindiTitle: liveVedaNode.name || liveVedaNode.enName,
      intro: liveVedaNode.enDesc || liveVedaNode.desc || articleData.intro,
      allMantras: (liveVedaNode.mantras || []).flatMap((mantra) => {
        const verses = Array.isArray(mantra.verses) && mantra.verses.length
          ? mantra.verses
          : [{
              verseNumber: mantra.mantraNumber,
              mantraNumber: mantra.mantraNumber,
              sanskrit: mantra.sanskrit,
              hindiTranslation: mantra.hindiTranslation,
              englishTranslation: mantra.englishTranslation,
              transliteration: mantra.transliteration,
              padapatha: mantra.padapatha,
            }];
        return verses.map((verse) => ({
          id: `${mantra.id}-${verse.verseNumber || verse.mantraNumber}`,
          number: verse.mantraNumber || `${mantra.sectionRef || ""}.${verse.verseNumber || ""}`,
          sanskrit: verse.sanskrit,
          hindiTranslation: verse.hindiTranslation || mantra.hindiTranslation,
          englishTranslation: verse.englishTranslation || mantra.englishTranslation,
          transliteration: verse.transliteration || mantra.transliteration,
          padapatha: verse.padapatha || mantra.padapatha || [],
          rishi: verse.rishi || mantra.rishi,
          devata: verse.devata || mantra.devata,
          chhanda: verse.chhanda || mantra.chhanda,
          svara: verse.svara || mantra.svara,
          ref: mantra.sectionRef,
        }));
      }),
    };
  }

  const effectiveCategory = articleData?.categorySlug || category;
  const effectiveSubject = articleData?.subjectSlug || subject;
  const effectiveSubjectKey = `${effectiveCategory}/${effectiveSubject}`;
  const effectiveSubjectData =
    SUBJECTS_DATA[effectiveSubjectKey] ||
    SUBJECTS_DATA[effectiveSubject] ||
    subjectData;
  const effectiveCatData = CATEGORIES_DATA[effectiveCategory] || catData;

  const hasAllMantras = articleData.allMantras && articleData.allMantras.length > 0;

  const filteredAllMantras = useMemo(() => {
    if (!hasAllMantras) return [];
    if (!verseSearch.trim()) return articleData.allMantras;
    const q = verseSearch.toLowerCase().trim();
    return articleData.allMantras.filter((m) => {
      const matchSanskrit = (m.sanskrit || "").toLowerCase().includes(q);
      const matchHindi = (m.hindiTranslation || m.translation || "").toLowerCase().includes(q);
      const matchEnglish = (m.englishTranslation || m.english || "").toLowerCase().includes(q);
      const matchPadapatha = (m.padapathaBadges || m.padapatha || []).some((p) => {
        const word = (typeof p === "string" ? p : p.word || "").toLowerCase();
        const mean = (typeof p === "string" ? "" : p.meaning || "").toLowerCase();
        return word.includes(q) || mean.includes(q);
      });
      const matchNum = String(m.number || "").includes(q);
      return matchSanskrit || matchHindi || matchEnglish || matchPadapatha || matchNum;
    });
  }, [articleData.allMantras, verseSearch, hasAllMantras]);

  const filteredAdhyayas = useMemo(() => {
    if (!articleData.adhyayas30) return [];
    return articleData.adhyayas30.filter((adh) => {
      const matchCategory =
        adhyayaCategory === "all" ||
        (adh.category && adh.category.includes(adhyayaCategory));
      if (!matchCategory) return false;
      if (!adhyayaSearch.trim()) return true;
      const q = adhyayaSearch.toLowerCase().trim();
      return (
        String(adh.num).includes(q) ||
        adh.name.toLowerCase().includes(q) ||
        adh.desc.toLowerCase().includes(q) ||
        (adh.category || "").toLowerCase().includes(q)
      );
    });
  }, [articleData.adhyayas30, adhyayaCategory, adhyayaSearch]);

  const currentMantra = hasAllMantras
    ? (filteredAllMantras[selectedMantraIdx] || filteredAllMantras[0] || articleData.allMantras[0])
    : null;

  const handleCopyMantraText = (mantraText, index) => {
    navigator.clipboard.writeText(mantraText);
    setCopiedMantraIndex(index);
    setTimeout(() => setCopiedMantraIndex(null), 2000);
  };

  const scrollToSection = (id) => {
    setActiveTab(id);
    setIsTocDrawerOpen(false);
    if (viewMode === "hymns" && id !== "content-5") {
      setViewMode("classic");
    }
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  const contentsList = [
    { id: "content-1", title: isHindi ? "१. विषय परिचय" : "1. Introduction", shortTitle: isHindi ? "१. परिचय" : "1. Introduction" },
    { id: "content-2", title: isHindi ? "२. शब्द का अर्थ एवं व्युत्पत्ति" : "2. Meaning & Etymology", shortTitle: isHindi ? "२. व्युत्पत्ति" : "2. Etymology" },
    { id: "content-3", title: isHindi ? "३. शास्त्रीय आधार" : "3. Shastric Basis", shortTitle: isHindi ? "३. आधार" : "3. Basis" },
    { id: "content-4", title: isHindi ? "४. मूल स्रोत एवं संदर्भ" : "4. Sources & References", shortTitle: isHindi ? "४. स्रोत" : "4. Sources" },
    { id: "content-5", title: hasAllMantras ? (isHindi ? `५. समस्त ऋचाएँ (${articleData.allMantras.length})` : `5. All verses (${articleData.allMantras.length})`) : (isHindi ? "५. संबंधित मंत्र / श्लोक" : "5. Related mantras / verses"), shortTitle: isHindi ? "५. मंत्र/ऋचाएँ" : "5. Mantras / Verses", badge: hasAllMantras ? articleData.allMantras.length : null },
    ...(foundNode?.children && foundNode.children.length > 0
      ? [{ id: "content-subtexts", title: isHindi ? `उप-ग्रंथ एवं शाखाएँ (${foundNode.children.length})` : `Sub-texts & branches (${foundNode.children.length})`, shortTitle: isHindi ? "उप-ग्रंथ" : "Sub-texts" }]
      : []),
    { id: "content-6", title: isHindi ? "६. संबंधित देव एवं दार्शनिक प्रतीक" : "6. Related Deities & Symbols", shortTitle: isHindi ? "६. देव/प्रतीक" : "6. Deities" },
    { id: "content-7", title: isHindi ? "७. परंपरा, शाखा एवं भौगोलिक संदर्भ" : "7. Tradition, Recension & Geography", shortTitle: isHindi ? "७. परंपरा" : "7. Tradition" },
    { id: "content-8", title: isHindi ? "८. शास्त्रीय विधि एवं प्रयोग" : "8. Ritual Application", shortTitle: isHindi ? "८. विधि/प्रयोग" : "8. Application", badge: articleData.adhyayas30 ? (isHindi ? "३० अध्याय" : "30 chapters") : articleData.abhishekaDravyas ? (isHindi ? "१२ द्रव्य" : "12 items") : articleData.prashna6Summary ? (isHindi ? "६ प्रश्न" : "6 questions") : null },
    { id: "content-9", title: isHindi ? "९. विभिन्न परंपराओं में अंतर" : "9. Comparative Perspectives", shortTitle: isHindi ? "९. तुलना" : "9. Comparison" },
    { id: "content-10", title: isHindi ? "१०. इतिहास, पांडुलिपि एवं शोध" : "10. History, Manuscripts & Research", shortTitle: isHindi ? "१०. इतिहास" : "10. History" }
  ];

  const heroImage =
    articleData?.image ||
    (foundNode?.imageKey && CARD_IMAGES[foundNode.imageKey]) ||
    THEMATIC_BANNERS[subject] ||
    (category === "veda" && (subject === "rigveda" || article?.includes("rigveda") || article?.includes("mandala") || article?.includes("aitareya") || article?.includes("shakala") || article?.includes("kaushitaki"))
      ? bannerSanctum
      : category === "veda" && (subject === "yajurveda" || article?.includes("yajurveda") || article?.includes("taittiriya") || article?.includes("shatapatha") || article?.includes("isha"))
      ? bannerFireRitual
      : category === "veda" && (subject === "samaveda" || article?.includes("samaveda") || article?.includes("chandogya") || article?.includes("kena") || article?.includes("tandya"))
      ? bannerKashiGhat
      : category === "veda" && (subject === "atharvaveda" || article?.includes("atharvaveda") || article?.includes("mundaka") || article?.includes("mandukya") || article?.includes("prithvi") || article?.includes("gopatha"))
      ? bannerSacredDetails
      : bannerSanctum);

  const getSanskritFontSize = () => {
    switch (fontSize) {
      case "sm": return "text-base sm:text-lg leading-[1.7]";
      case "lg": return "text-xl sm:text-2xl lg:text-3xl leading-[1.85]";
      default: return "text-lg sm:text-xl lg:text-2xl leading-[1.75]";
    }
  };

  // Dynamic SEO metadata calculation (Document Section 11 & Section 4)
  const articleHeading = isHindi
    ? articleData?.hindiTitle || articleData?.title || "वैदिक ग्रंथ"
    : articleData?.title || articleData?.hindiTitle || "Vedic text";
  const seoTitle = isHindi
    ? `${articleHeading} — ${effectiveSubjectData?.name || effectiveCatData?.name} | Veda Library`
    : `${articleHeading} — ${effectiveSubjectData?.enName || effectiveCatData?.enName || effectiveCatData?.name} | Veda Library`;
  const seoDescription =
    (articleData?.intro
      ? `${articleHeading}: ${articleData.intro.slice(0, 140).replace(/\n/g, " ")}`
      : `${articleHeading} — वैदिक ज्ञान परंपरा का प्रामाणिक ग्रंथ एवं विस्तृत भाष्य। Veda Library`
    ).trim();

  const canonicalPath = `/library/${effectiveCategory}/${effectiveSubject}/${article}`;

  const breadcrumbElements = [
    {
      "@type": "ListItem",
      position: 1,
      name: "होम (Home)",
      item: "https://library.vedastructure.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "वेद लाइब्रेरी (Veda Library)",
      item: "https://library.vedastructure.com/library",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: effectiveCatData?.name || "Category",
      item: `https://library.vedastructure.com/library/${effectiveCategory}`,
    },
  ];

  if (effectiveSubject) {
    breadcrumbElements.push({
      "@type": "ListItem",
      position: 4,
      name: effectiveSubjectData ? `${effectiveSubjectData.name} (${effectiveSubjectData.enName})` : effectiveSubject,
      item: `https://library.vedastructure.com/library/${effectiveCategory}/${effectiveSubject}`,
    });
  }

  breadcrumbElements.push({
    "@type": "ListItem",
    position: effectiveSubject ? 5 : 4,
    name: articleHeading,
    item: `https://library.vedastructure.com${canonicalPath}`,
  });

  const jsonLdSchema = [
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbElements,
    },
    {
      "@type": "Article",
      headline: articleHeading,
      alternativeHeadline: articleData?.title,
      name: articleHeading,
      description: seoDescription,
      url: `https://library.vedastructure.com${canonicalPath}`,
      inLanguage: ["hi", "en", "sa"],
      articleSection: effectiveCatData?.name,
      keywords: [
        articleData?.hindiTitle,
        articleData?.title,
        effectiveSubjectData?.name,
        effectiveCatData?.name,
        "वैदिक ग्रंथ",
        "Veda Library",
      ].filter(Boolean),
      publisher: {
        "@type": "Organization",
        name: "Veda Library",
        url: "https://library.vedastructure.com/",
        logo: {
          "@type": "ImageObject",
          url: "https://library.vedastructure.com/veda-structure-icon.jpeg",
        },
      },
      isPartOf: {
        "@type": "WebSite",
        name: "Veda Library",
        url: "https://library.vedastructure.com/",
      },
    },
    {
      "@type": "ItemPage",
      name: articleHeading,
      url: `https://library.vedastructure.com${canonicalPath}`,
      description: seoDescription,
    },
    {
      "@type": "CreativeWork",
      name: articleHeading,
      inLanguage: ["hi", "en", "sa"],
      genre: "Vedic Scripture / Grantha",
      url: `https://library.vedastructure.com${canonicalPath}`,
    },
  ];

  if (isRigvedaPratishakhya) {
    const title = "Rigveda-Pratishakhya";
    const hindiTitle = "ऋग्वेद प्रातिशाख्य";
    const sourceUrl = "https://vedicheritage.gov.in/vedangas/shiksha/";
    const description = isHindi
      ? "Vedic Heritage पोर्टल शिक्षा वेदांग के अंतर्गत ऋग्वेद प्रातिशाख्य का उल्लेख करता है। शिक्षा वैदिक मंत्रों के सही उच्चारण और स्वरों के अध्ययन से संबंधित है।"
      : "The Vedic Heritage Portal lists Rigveda-Pratishakhya under Shiksha, the Vedanga concerned with correct pronunciation and Vedic accents.";
    const scopeNote = isHindi
      ? "पोर्टल इस ग्रंथ का अलग विस्तृत विवरण नहीं देता। इसलिए यहाँ लेखक, अध्याय-संरचना, मंत्र या अतिरिक्त ग्रंथ-संदर्भ का अनुमान नहीं जोड़ा गया है।"
      : "The portal does not provide a separate detailed entry for this text. No author, chapter structure, mantras, or additional bibliographic claims are inferred here.";

    return (
      <div className="min-h-screen bg-[var(--veda-surface)] px-4 py-6 text-[var(--veda-ink-900)] sm:px-6 lg:px-8">
        <SEO
          title={`${isHindi ? hindiTitle : title} | Veda Library`}
          description={description}
          canonical={canonicalPath}
          schema={[
            {
              "@type": "WebPage",
              name: title,
              description,
              url: `https://library.vedastructure.com${canonicalPath}`,
              isPartOf: {
                "@type": "WebSite",
                name: "Veda Library",
                url: "https://library.vedastructure.com/",
              },
            },
          ]}
        />
        <div className="mx-auto max-w-5xl">
          <nav aria-label={isHindi ? "पृष्ठ नेविगेशन" : "Breadcrumb"} className="mb-6 flex flex-wrap items-center gap-2 text-sm text-[#6B5A4A]">
            <Link to="/" className="hover:text-[var(--veda-ink-900)]">{isHindi ? "होम" : "Home"}</Link>
            <span aria-hidden="true">›</span>
            <Link to="/library" className="hover:text-[var(--veda-ink-900)]">{isHindi ? "वेद लाइब्रेरी" : "Veda Library"}</Link>
            <span aria-hidden="true">›</span>
            <Link to="/library/veda" className="hover:text-[var(--veda-ink-900)]">{isHindi ? "वेद" : "The Vedas"}</Link>
            <span aria-hidden="true">›</span>
            <Link to="/library/veda/rigveda" className="hover:text-[var(--veda-ink-900)]">{isHindi ? "ऋग्वेद" : "Rigveda"}</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page" className="font-semibold text-[var(--veda-ink-900)]">{isHindi ? hindiTitle : title}</span>
          </nav>

          <header className="mb-8 border-b border-[#E3D3B3] pb-6">
            <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              {isHindi ? "आधिकारिक पोर्टल प्रविष्टि" : "Official portal listing"}
            </span>
            <h1 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
              {isHindi ? hindiTitle : title}
            </h1>
          </header>

          <section className="rounded-2xl border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 shadow-xs sm:p-8">
            <h2 className="font-serif text-xl font-bold sm:text-2xl">
              {isHindi ? "शिक्षा वेदांग में प्रातिशाख्य" : "Pratishakhya in the Vedanga of Shiksha"}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#333333] sm:text-base">
              {description}
            </p>
            <div className="mt-6 rounded-xl bg-[var(--veda-cream-150)] p-4">
              <h3 className="font-semibold">
                {isHindi ? "स्रोत-सीमा" : "Source scope"}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#6B5A4A]">{scopeNote}</p>
            </div>
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--veda-red-800)] text-white px-4 py-2 text-sm font-bold hover:bg-[var(--veda-red-900)] transition-colors"
            >
              {isHindi ? "Vedic Heritage का आधिकारिक स्रोत देखें" : "View the official Vedic Heritage source"}
              <ExternalLink className="h-4 w-4" />
            </a>
          </section>
        </div>
      </div>
    );
  }

  const isVedaTextDetail = isVedaRoute;
  if (isVedaTextDetail) {
    const textNode = liveVedaNode;
    if (!textNode && liveVedaLoading) {
      return <GlobalLoading label={isHindi ? "वेद पाठ लोड हो रहा है…" : "Loading Veda text…"} />;
    }
    if (!textNode) {
      return (
        <div className="grid min-h-[60vh] place-items-center bg-[var(--veda-surface)] px-4 py-12 text-[var(--veda-ink-900)]">
          <section className="max-w-lg text-center" role={liveVedaLoading ? "status" : "alert"}>
            <h1 className="font-serif text-2xl font-bold">
              {liveVedaLoading
                ? (isHindi ? "वेद पाठ लोड हो रहा है…" : "Loading Veda text…")
                : (isHindi ? "यह पाठ उपलब्ध नहीं है" : "This text is unavailable")}
            </h1>
            {!liveVedaLoading && (
              <p className="mt-2 text-sm leading-6 text-[#6B5A4A]">
                {isHindi
                  ? "इस वेद की पाठ सूची से कोई दूसरा पाठ चुनें।"
                  : "Choose another text from this Veda's index."}
              </p>
            )}
            <Link to={`/library/veda/${subject}`} className="mt-5 inline-flex rounded-lg bg-[var(--veda-red-800)] text-white px-4 py-2 text-sm font-bold hover:bg-[var(--veda-red-900)] transition-colors">
              {isHindi ? "वेद की पाठ सूची देखें" : "Browse this Veda"}
            </Link>
          </section>
        </div>
      );
    }
    const linkedVerses = linkedVedaMantras.flatMap((mantra) => {
      const records = Array.isArray(mantra.verses) && mantra.verses.length
        ? mantra.verses
        : [mantra];
      return records.filter((verse) => verse?.sanskrit).map((verse) => ({
        ...verse,
        id: verse.id || `${mantra.id || "veda-text"}-${verse.verseNumber || verse.mantraNumber || "verse"}`,
        number: verse.mantraNumber || mantra.mantraNumber || verse.verseNumber || mantra.sectionRef || "",
        hindiTranslation: verse.hindiTranslation || mantra.hindiTranslation,
        englishTranslation: verse.englishTranslation || mantra.englishTranslation,
        rishi: verse.rishi || mantra.rishi,
        devata: verse.devata || mantra.devata,
        chhanda: verse.chhanda || mantra.chhanda,
      }));
    });
    const articleVerses = Array.isArray(articleData?.allMantras)
      ? articleData.allMantras.filter((verse) => verse?.sanskrit)
      : [];
    const verses = linkedVerses.length
      ? linkedVerses.map((verse) => {
          const fallback = articleVerses.find(
            (item) => item.number === verse.number || item.sanskrit === verse.sanskrit,
          );
          return {
            ...verse,
            hindiTranslation: verse.hindiTranslation || fallback?.hindiTranslation || fallback?.translation,
            englishTranslation: verse.englishTranslation || fallback?.englishTranslation || fallback?.english,
          };
        })
      : articleVerses.length
        ? articleVerses
        : articleData?.primaryMantra?.sanskrit
        ? [{
            id: articleData.id,
            number: articleData.sourceMeta?.kanda || articleData.primaryMantra.ref || "",
            sanskrit: articleData.primaryMantra.sanskrit,
            hindiTranslation: articleData.primaryMantra.translation,
            englishTranslation: articleData.primaryMantra.englishTranslation,
            rishi: articleData.sourceMeta?.rishi,
            devata: articleData.sourceMeta?.devata,
            chhanda: articleData.sourceMeta?.chandas,
          }]
        : [];
    const exactReference = verses.length === 1
      ? verses[0].number || verses[0].ref || articleData?.sourceMeta?.kanda || ""
      : "";
    const pageTitle = textNode.enName || textNode.title || textNode.name || "Vedic text";
    const pageHindiTitle = textNode?.name || articleData?.hindiTitle || pageTitle;
    const childNodes = Array.isArray(textNode?.children) ? textNode.children : [];

    return (
      <div className="min-h-screen bg-[var(--veda-surface)] px-4 py-6 text-[var(--veda-ink-900)] sm:px-6 lg:px-8">
        <SEO
          title={`${isHindi ? pageHindiTitle : pageTitle}${exactReference ? ` • ${exactReference}` : ""} | Veda Library`}
          description={textNode?.enDesc || textNode?.desc || "Veda Library text reader"}
          canonical={canonicalPath}
        />
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-[#6B5A4A]">
            <Link to="/">Home</Link><span aria-hidden="true">›</span>
            <Link to="/library">Veda Library</Link><span aria-hidden="true">›</span>
            <Link to="/library/veda">The Vedas</Link><span aria-hidden="true">›</span>
            <Link to={`/library/veda/${subject}`}>{subjectData?.enName || subject}</Link><span aria-hidden="true">›</span>
            <span aria-current="page" className="font-semibold text-[var(--veda-ink-900)]">{isHindi ? pageHindiTitle : pageTitle}</span>
          </nav>

          <header className="mb-6 border-b border-[#E3D3B3] pb-5">
            <h1 className="font-serif text-3xl font-bold sm:text-4xl">
              {isHindi ? pageHindiTitle : pageTitle}
            </h1>
            {(textNode?.enName || exactReference) && (
              <p className="mt-2 text-sm text-[#6B5A4A]">
                {isHindi ? textNode?.enName : exactReference ? `${subjectData?.enName || subject} • ${exactReference}` : textNode?.enName}
              </p>
            )}
            {textNode?.desc && (
              <p className="mt-3 max-w-3xl text-sm leading-6 text-[#6B5A4A]">
                {isHindi ? textNode.desc : textNode.enDesc || textNode.desc}
              </p>
            )}
          </header>

          {verses.length > 0 ? (
            <section aria-label={isHindi ? "उपलब्ध मंत्र" : "Available verses"} className="space-y-3">
              {verses.map((verse, index) => (
                <article key={verse.id || `${verse.number || "verse"}-${index}`} className="rounded-xl border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 sm:p-6">
                  <p className="whitespace-pre-line text-xl leading-relaxed sm:text-2xl" lang="sa">
                    {verse.sanskrit}
                  </p>
                  {(isHindi ? verse.hindiTranslation || verse.translation : verse.englishTranslation || verse.english) && (
                    <p className="mt-3 border-t border-[#E3D3B3] pt-3 text-sm leading-6 text-[#6B5A4A]">
                      {isHindi ? verse.hindiTranslation || verse.translation : verse.englishTranslation || verse.english}
                    </p>
                  )}
                  {(verse.rishi || verse.devata || verse.chhanda) && (
                    <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#6B5A4A]">
                      {verse.rishi && <div><dt className="inline font-semibold">Rishi: </dt><dd className="inline">{verse.rishi}</dd></div>}
                      {verse.devata && <div><dt className="inline font-semibold">Devata: </dt><dd className="inline">{verse.devata}</dd></div>}
                      {verse.chhanda && <div><dt className="inline font-semibold">Chandas: </dt><dd className="inline">{verse.chhanda}</dd></div>}
                    </dl>
                  )}
                </article>
              ))}
            </section>
          ) : childNodes.length > 0 ? (
            <section aria-label={isHindi ? "उप-विभाग" : "Subdivisions"} className="grid gap-3 sm:grid-cols-2">
              {childNodes.map((child) => (
                <Link key={child.id} to={`/library/${category}/${subject}/${child.slug || child.id}`} className="rounded-xl border border-[#E3D3B3] p-4 transition hover:border-[var(--veda-gold-500)] hover:bg-amber-50/30">
                  <span className="font-semibold">{isHindi ? child.name : child.enName || child.name}</span>
                  {(isHindi ? child.desc : child.enDesc || child.desc) && (
                    <span className="mt-1 block text-sm text-[#6B5A4A]">{isHindi ? child.desc : child.enDesc || child.desc}</span>
                  )}
                </Link>
              ))}
            </section>
          ) : (
            <p className="rounded-xl border border-[#E3D3B3] bg-[var(--veda-cream-150)] p-4 text-sm text-[#6B5A4A]">
              {isHindi ? "इस पाठ का मंत्र-पाठ अभी लाइब्रेरी में उपलब्ध नहीं है।" : "Mantra text for this item is not available in the library yet."}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[var(--veda-cream-100)] min-h-screen pb-20 lg:pb-12 text-[var(--veda-ink-900)] overflow-x-hidden">
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonical={canonicalPath}
        schema={jsonLdSchema}
        keywords={[
          articleHeading,
          articleData?.title,
          effectiveSubjectData?.name,
          effectiveCatData?.name,
          "वेद",
          "वैदिक संहिता",
          "Veda Library",
        ].filter(Boolean)}
      />
      {/* 0. Top Reading Progress Indicator (Section 28 Compliance) */}
      <div
        className="fixed top-0 left-0 right-0 h-1 bg-[#E3D3B3] z-50 pointer-events-none"
        role="progressbar"
        aria-valuenow={scrollProgress}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <div
          className="h-full bg-[var(--veda-red-800)] text-white transition-[color,background-color,border-color,box-shadow,transform] duration-150 ease-out shadow-xs"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Top Breadcrumb & Article Header */}
      <div className="bg-[var(--veda-surface)] border-b border-[#E3D3B3] py-4 sm:py-5 px-3 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 sm:gap-2 text-[13px] sm:text-xs font-medium text-[#6B5A4A] mb-3 flex-wrap leading-tight">
            <Link
              to="/"
              className="hover:text-[var(--veda-ink-900)] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
              <span>{isHindi ? "होम" : "Home"}</span>
            </Link>
            <span className="text-[var(--veda-gold-500)]">›</span>
            <Link
              to="/library"
              className="hover:text-[var(--veda-ink-900)] transition-colors cursor-pointer"
            >
              {isHindi ? "वेद लाइब्रेरी" : "Veda Library"}
            </Link>
            <span className="text-[var(--veda-gold-500)]">›</span>
            <Link
              to={`/library/${effectiveCategory}`}
              className="hover:text-[var(--veda-ink-900)] transition-colors cursor-pointer"
            >
              {isHindi ? effectiveCatData.name : (effectiveCatData.enName || effectiveCatData.name)}
            </Link>
            {effectiveSubject && (
              <>
                <span className="text-[var(--veda-gold-500)]">›</span>
                <Link
                  to={`/library/${effectiveCategory}/${effectiveSubject}`}
                  className="hover:text-[var(--veda-ink-900)] transition-colors cursor-pointer truncate max-w-[120px] sm:max-w-none"
                >
                  {effectiveSubjectData
                    ? isHindi
                      ? effectiveSubjectData.name
                      : effectiveSubjectData.enName || effectiveSubjectData.name
                    : effectiveSubject}
                </Link>
              </>
            )}
            {branchAncestors.map((branch) => (
              <React.Fragment key={branch.id}>
                <span className="text-[var(--veda-gold-500)]">›</span>
                <span className="text-[#6B5A4A] font-medium truncate max-w-[100px] sm:max-w-none">{isHindi ? branch.name : branch.enName || branch.name}</span>
              </React.Fragment>
            ))}
            <span className="text-[var(--veda-gold-500)]">›</span>
            <span className="text-[var(--veda-ink-900)] font-semibold truncate max-w-[150px] sm:max-w-none">
              {isHindi ? articleData.hindiTitle || articleData.title : articleData.title}
            </span>
          </div>

          {/* Title & Status Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--veda-ink-900)] break-words">
                  {isHindi ? articleData.hindiTitle || articleData.title : articleData.title}
                </h1>
                {isHindi && articleData.title !== articleData.hindiTitle && (
                  <span className="text-lg font-bold text-[#8A5A00]">
                    {articleData.title}
                  </span>
                )}
              </div>

              {/* Tags: Yellow #D9A441 with #2A1A12 text, Spiritual category: Red #7E0F15 */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {articleData.tags?.map((t) => {
                  const spiritual = isSpiritualTag(t);
                  return (
                    <span
                      key={t}
                      className={`text-[13px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full shadow-2xs ${
                        spiritual
                          ? "bg-[var(--veda-red-800)] text-white"
                          : "bg-[var(--veda-red-800)] text-white"
                      }`}
                    >
                      {t}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Right Status Badges */}
            <div className="flex flex-wrap items-center gap-1.5 self-start lg:self-auto">
              <span className="inline-flex items-center gap-1 text-[13px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Source Verified
              </span>
              <span className="inline-flex items-center gap-1 text-[13px] font-medium px-2 py-1 rounded-full bg-stone-100 text-[#6B5A4A] border border-[#E3D3B3]">
                • Collected
              </span>
              <span className="inline-flex items-center gap-1 text-[13px] font-semibold px-2 py-1 rounded-full bg-[var(--veda-cream-150)] text-[var(--veda-ink-900)] border border-[var(--veda-gold-500)]">
                • Under Review
              </span>
              <span className="inline-flex items-center gap-1 text-[13px] font-medium px-2 py-1 rounded-full bg-stone-100 text-[#6B5A4A] border border-[#E3D3B3]">
                • Tradition Verified
              </span>
              <span className="inline-flex items-center gap-1 text-[13px] font-medium px-2 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                • Library Approved
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* TOP VIEW MODE TABS & CONTROLS (Dual-Mode UX: Hymns vs 10-Section Scholarly Analysis vs All-in-One) */}
      <div className="bg-white/95 backdrop-blur-md border-b border-[#E3D3B3] sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          {/* View Mode Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {hasAllMantras && (
              <button
                type="button" onClick={() => setViewMode("hymns")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer ${
                  viewMode === "hymns"
                    ? "bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] shadow-xs"
                    : "bg-[var(--veda-surface)] text-[#6B5A4A] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)]"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{isHindi ? `📜 समस्त ऋचाएँ (${articleData.allMantras.length})` : `📜 All verses (${articleData.allMantras.length})`}</span>
              </button>
            )}

            <button
              type="button" onClick={() => setViewMode("analysis")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer ${
                viewMode === "analysis"
                  ? "bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] shadow-xs"
                  : "bg-[var(--veda-surface)] text-[#6B5A4A] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)]"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{isHindi ? "📖 १० शास्त्रीय अनुभाग" : "📖 10 Study Sections"}</span>
            </button>

            <button
              type="button" onClick={() => setViewMode("classic")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer ${
                viewMode === "classic"
                  ? "bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] shadow-xs"
                  : "bg-[var(--veda-surface)] text-[#6B5A4A] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)]"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isHindi ? "🌟 समग्र दृष्टिकोण" : "🌟 All-in-One View"}</span>
            </button>
          </div>

          {/* Reading Preferences (TOC Drawer, Focus Mode, Language, Font Size) */}
          <div className="flex items-center justify-between sm:justify-end gap-2 border-t sm:border-t-0 pt-1.5 sm:pt-0 border-stone-100 flex-wrap">
            {/* Table of Contents Drawer Trigger (Available on Desktop and Mobile) */}
            <button
              type="button"
              onClick={() => setIsTocDrawerOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--veda-surface)] hover:bg-[var(--veda-cream-150)] text-[var(--veda-ink-900)] font-bold text-xs border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] transition-colors cursor-pointer shadow-xs"
              title={isHindi ? "अनुक्रमणिका" : "Table of Contents"}
            >
              <Menu className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
              <span>{isHindi ? "अनुक्रमणिका" : "Contents"}</span>
              <span className="text-[13px] bg-[var(--veda-red-800)] text-white px-1.5 py-0.2 rounded-full font-sans font-bold">10</span>
            </button>

            {/* Wide Reading / Focus Mode Toggle (Desktop) */}
            <button
              type="button"
              onClick={() => setIsWideReadingMode(!isWideReadingMode)}
              className={`hidden md:flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer border ${
                isWideReadingMode
                  ? "bg-[var(--veda-red-800)] text-white border-[var(--veda-gold-500)] shadow-xs"
                  : "bg-[var(--veda-surface)] text-[#6B5A4A] border-[#E3D3B3] hover:border-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)]"
              }`}
              title={isHindi
                ? isWideReadingMode ? "सामान्य दृश्य" : "विस्तृत वाचन मोड"
                : isWideReadingMode ? "Standard layout" : "Wide reading mode"}
            >
              {isWideReadingMode ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>{isHindi ? "मानक दृश्य" : "Standard view"}</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{isHindi ? "विस्तृत वाचन" : "Wide reading"}</span>
                </>
              )}
            </button>

            {/* Unified 3-Language Selector: हिंदी / English / Hinglish */}
            <div className="flex items-center gap-1 bg-[var(--veda-cream-150)] p-0.5 rounded-lg border border-[#E3D3B3] text-[13px] font-bold text-[#6B5A4A]">
              <button
                type="button"
                onClick={() => setSelectedLanguage("hindi")}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  selectedLanguage === "hindi"
                    ? "bg-[var(--veda-red-800)] text-white shadow-xs font-bold"
                    : "text-[#6B5A4A] hover:text-[var(--veda-ink-900)]"
                }`}
              >
                हिंदी
              </button>
              <button
                type="button"
                onClick={() => setSelectedLanguage("english")}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  selectedLanguage === "english"
                    ? "bg-[var(--veda-red-800)] text-white shadow-xs font-bold"
                    : "text-[#6B5A4A] hover:text-[var(--veda-ink-900)]"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setSelectedLanguage("hinglish")}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  selectedLanguage === "hinglish"
                    ? "bg-[var(--veda-red-800)] text-white shadow-xs font-bold"
                    : "text-[#6B5A4A] hover:text-[var(--veda-ink-900)]"
                }`}
              >
                Hinglish
              </button>
            </div>

            {/* Font Size Adjuster */}
            <div className="flex items-center gap-1 bg-[var(--veda-cream-150)] p-0.5 rounded-lg border border-[#E3D3B3] text-[13px] font-bold text-[#6B5A4A]">
              <button
                type="button" onClick={() => setFontSize("sm")}
                className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                  fontSize === "sm" ? "bg-[var(--veda-red-800)] text-white shadow-xs font-extrabold" : "hover:text-[var(--veda-ink-900)]"
                }`}
                title="Small text"
              >
                A-
              </button>
              <button
                type="button" onClick={() => setFontSize("md")}
                className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                  fontSize === "md" ? "bg-[var(--veda-red-800)] text-white shadow-xs font-extrabold" : "hover:text-[var(--veda-ink-900)]"
                }`}
                title="Normal text"
              >
                A
              </button>
              <button
                type="button" onClick={() => setFontSize("lg")}
                className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                  fontSize === "lg" ? "bg-[var(--veda-red-800)] text-white shadow-xs font-extrabold" : "hover:text-[var(--veda-ink-900)]"
                }`}
                title="Large text"
              >
                A+
              </button>
            </div>
          </div>
        </div>

        {/* Quick Horizontal Jump Bar (Quick Section Pills across Desktop & Mobile) */}
        {viewMode !== "hymns" && (
          <div className="border-t border-[#E3D3B3] bg-[var(--veda-surface)] px-3 sm:px-6 lg:px-8 py-1.5 overflow-x-auto scrollbar-thin">
            <div className="max-w-7xl mx-auto flex items-center gap-1.5 min-w-max">
              <span className="text-[13px] font-bold text-[#888888] uppercase tracking-wider flex items-center gap-1 mr-1">
                <BookMarked className="w-3 h-3 text-[var(--veda-gold-500)]" />
                अनुभाग:
              </span>
              {contentsList.map((item) => (
                <button
                  type="button" key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-2.5 py-1 rounded-lg text-[13px] font-bold whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer font-devanagari flex items-center gap-1 ${
                    activeTab === item.id
                      ? "bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] shadow-xs"
                      : "bg-[var(--veda-surface)] text-[#6B5A4A] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)]"
                  }`}
                >
                  <span>{item.shortTitle || item.title}</span>
                  {item.badge && (
                    <span
                      className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                        activeTab === item.id ? "bg-white/80 text-[var(--veda-ink-900)]" : "bg-[#F9F9F9] text-[#6B5A4A] border border-[#E3D3B3]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Spacious Content Layout (Spacious Central Canvas + Right Contextual Rail) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10">
        <div
          className={`grid grid-cols-1 ${
            isWideReadingMode || viewMode === "hymns" ? "lg:grid-cols-1" : "lg:grid-cols-12"
          } gap-6 lg:gap-8 items-start`}
        >
          {/* Main Reading Canvas (Expanded Width) */}
          <div
            className={`${
              isWideReadingMode || viewMode === "hymns"
                ? "max-w-5xl mx-auto w-full"
                : "lg:col-span-8 xl:col-span-9"
            } bg-[var(--veda-surface)] p-4 sm:p-7 lg:p-9 rounded-xl sm:rounded-3xl border border-stone-200/90 shadow-2xs space-y-6 sm:space-y-8 w-full overflow-hidden`}
          >
            {/* Hero Image in Article - Clearly visible (0.80 - 0.85 opacity with subtle luminous overlay) */}
            <div className="relative aspect-16/9 rounded-xl sm:rounded-2xl overflow-hidden shadow-xs bg-stone-900 border border-[#E3D3B3]">
              <img
                src={heroImage}
                alt={`${articleHeading} (${articleData.title || ""}) — ${effectiveSubjectData?.name || effectiveCatData?.name} | Veda Library`}
                className="w-full h-full object-cover object-center opacity-85 hover:opacity-100 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 right-2 sm:right-3 flex items-center justify-between gap-2">
                <span className="text-[13px] sm:text-xs font-semibold text-white bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-xs font-devanagari truncate">
                  {articleData.hindiTitle} — मूल शास्त्रीय संदर्भ एवं विशद व्याख्या
                </span>
                {hasAllMantras && (
                  <span className="shrink-0 text-[13px] sm:text-xs font-bold text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white px-2 py-0.5 rounded border border-[var(--veda-gold-500)]">
                    {articleData.allMantras.length} ऋचाएँ
                  </span>
                )}
              </div>
            </div>

            {/* Quick Hymn Reader Showcase / Fast Jump Pill on Classic/Analysis Mode */}
            {hasAllMantras && viewMode !== "hymns" && (
              <div className="p-3 sm:p-4 rounded-xl bg-[var(--veda-cream-150)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] transition-colors flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-2xs">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--veda-ink-900)]">
                    <BookOpen className="w-4 h-4 text-[var(--veda-gold-500)]" />
                    <span>{isHindi ? `समस्त ${articleData.allMantras.length} ऋचाओं का पावन पाठ उपलब्ध` : `Full text of all ${articleData.allMantras.length} verses is available`}</span>
                  </div>
                  <p className="text-[13px] sm:text-xs text-[#6B5A4A] font-devanagari">
                    स्वर चिह्नों, पदच्छेद, हिन्दी भावार्थ एवं सायणाचार्य भाष्य सहित अध्ययन करें।
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button" onClick={() => setViewMode("hymns")}
                    className="flex-1 sm:flex-none px-3.5 py-1.5 rounded-lg bg-[var(--veda-red-800)] text-white hover:bg-[var(--veda-red-900)] font-bold text-xs shadow-2xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer border border-[var(--veda-gold-500)]"
                  >
                    <span>{isHindi ? "📜 ऋचाएँ पढ़ें" : "📜 Read verses"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button" onClick={() => scrollToSection("content-5")}
                    className="px-3 py-1.5 rounded-lg bg-[var(--veda-surface)] hover:bg-stone-100 text-[var(--veda-ink-900)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] font-semibold text-xs transition-colors cursor-pointer"
                  >
                    अनुभाग ५ देखें ↓
                  </button>
                </div>
              </div>
            )}

            {/* HYMNS MODE: Renders Section 5 at the very top */}
            {(viewMode === "hymns" || viewMode === "classic") && (
              <div id="content-5" className="space-y-4 pt-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E3D3B3] pb-2.5 gap-2">
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[var(--veda-ink-900)] flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[var(--veda-gold-500)]" />
                    <span>{isHindi ? "५. संबंधित मंत्र एवं ऋचाएँ" : "5. Related Mantras & Verses"}</span>
                    {hasAllMantras && (
                      <span className="text-xs bg-[var(--veda-red-800)] text-white font-bold px-2.5 py-0.5 rounded-full border border-[var(--veda-gold-500)]">
                        समस्त {articleData.allMantras.length} ऋचाएँ
                      </span>
                    )}
                  </h2>

                  {hasAllMantras && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button" onClick={() => setShowAllMantrasView(!showAllMantrasView)}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[var(--veda-surface)] text-[var(--veda-ink-900)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] transition-colors cursor-pointer"
                      >
                        {showAllMantrasView ? "एकल ऋचा वाचन" : "समग्र पाठ (Show All)"}
                      </button>
                    </div>
                  )}
                </div>

                {/* Rich All Mantras Interactive Experience */}
                {hasAllMantras ? (
                  <div className="space-y-4">
                    {/* Verse Search Bar */}
                    <div className="p-2.5 sm:p-3 rounded-xl bg-[var(--veda-cream-150)] border border-[#E3D3B3] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 shadow-2xs">
                      <div className="relative flex-1">
                        <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={verseSearch}
                          onChange={(e) => {
                            setVerseSearch(e.target.value);
                            setSelectedMantraIdx(0);
                          }}
                          placeholder="ऋचा में खोजें (संस्कृत पद, भावार्थ या संख्या)..."
                          className="w-full pl-8 pr-7 py-1.5 rounded-lg text-xs bg-[var(--veda-surface)] border border-[#E3D3B3] focus:border-[var(--veda-gold-500)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25 placeholder:text-stone-400 font-devanagari text-[var(--veda-ink-900)]"
                        />
                        {verseSearch && (
                          <button
                            type="button"
                            onClick={() => {
                              setVerseSearch("");
                              setSelectedMantraIdx(0);
                            }}
                            className="p-1 text-stone-400 hover:text-stone-700 absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="text-[13px] font-semibold text-[#6B5A4A] shrink-0 text-right">
                        <span className="text-[var(--veda-ink-900)] font-bold">{filteredAllMantras.length}</span> / {articleData.allMantras.length} {isHindi ? "ऋचाएँ" : "verses"}
                      </div>
                    </div>

                    {filteredAllMantras.length === 0 ? (
                      <div className="p-8 text-center bg-[var(--veda-surface)] rounded-2xl border border-stone-200 shadow-2xs space-y-2">
                        <p className="text-sm font-semibold text-stone-700 font-devanagari">
                          खोजे गए शब्द के अनुसार कोई ऋचा नहीं मिली।
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setVerseSearch("");
                            setSelectedMantraIdx(0);
                          }}
                          className="text-xs text-amber-700 hover:text-amber-900 underline font-bold cursor-pointer"
                        >
                          खोज साफ़ करें (Reset Search)
                        </button>
                      </div>
                    ) : (
                      <>
                        {/* Mantra Selector Pills (Responsive horizontal scroll with touch support) */}
                        {!showAllMantrasView && (
                          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin">
                            {filteredAllMantras.map((m, idx) => (
                              <button
                                type="button" key={idx}
                                onClick={() => setSelectedMantraIdx(idx)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] shrink-0 cursor-pointer ${
                                  selectedMantraIdx === idx
                                    ? "bg-[var(--veda-red-800)] text-white border border-[var(--veda-gold-500)] shadow-xs scale-105"
                                    : "bg-[var(--veda-surface)] text-[#6B5A4A] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)]"
                                }`}
                              >
                                ऋचा {m.number || idx + 1}
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Render Single Mantra or All Mantras */}
                        {(showAllMantrasView ? filteredAllMantras : [currentMantra]).filter(Boolean).map((m, idx) => {
                          const actualIdx = showAllMantrasView ? idx : selectedMantraIdx;
                          return (
                            <div
                              key={actualIdx}
                              className="p-4 sm:p-6 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-xs space-y-4 transition-[color,background-color,border-color,box-shadow,transform] w-full overflow-hidden"
                            >
                              {/* Top Header of the Mantra Card */}
                              <div className="flex items-center justify-between border-b border-[#E3D3B3] pb-2.5 flex-wrap gap-2">
                                <span className="text-xs font-bold text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white px-2.5 py-1 rounded-md border border-[var(--veda-gold-500)] font-devanagari">
                                  {isHindi ? "ऋचा" : "Verse"} {m.number || actualIdx + 1}
                                </span>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button" onClick={() => handleCopyMantraText(m.sanskrit, actualIdx)}
                                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--veda-ink-900)] bg-[var(--veda-surface)] hover:bg-[var(--veda-cream-150)] px-2.5 py-1 rounded border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] transition-colors cursor-pointer"
                                    title={isHindi ? "मंत्र कॉपी करें" : "Copy mantra"}
                                  >
                                    {copiedMantraIndex === actualIdx ? (
                                      <>
                                        <Check className="w-3 h-3 text-emerald-600" />
                                        <span className="text-emerald-700">{isHindi ? "कॉपी हुआ" : "Copied"}</span>
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3 h-3 text-[#6B5A4A]" />
                                        <span>{isHindi ? "कॉपी" : "Copy"}</span>
                                      </>
                                    )}
                                  </button>
                                  {m.readerId && (
                                    <Link
                                      to={`/library/mantra/${m.readerId}`}
                                      className="inline-flex items-center gap-1 text-[13px] font-bold text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white hover:bg-[var(--veda-gold-500)] px-2.5 py-1 rounded border border-[var(--veda-gold-500)] transition-colors cursor-pointer"
                                    >
                                      <BookOpen className="w-3 h-3" />
                                      <span>{isHindi ? "मंत्र पाठक" : "Mantra reader"}</span>
                                      <ExternalLink className="w-2.5 h-2.5" />
                                    </Link>
                                  )}
                                </div>
                              </div>

                              {/* Sanskrit Svara Accent Text (Fully Responsive with word break) */}
                              <div className="text-center py-2 px-1">
                                <p
                                  className={`font-devanagari font-bold text-[var(--veda-ink-900)] leading-[1.75] tracking-wide break-words whitespace-pre-wrap ${getSanskritFontSize()}`}
                                  style={{ overflowWrap: "anywhere" }}
                                >
                                  {m.sanskrit}
                                </p>
                              </div>

                              {/* Padapatha Badges Grid (Responsive Grid) */}
                              {m.padapathaBadges && m.padapathaBadges.length > 0 && (
                                <div className="pt-2 border-t border-[#E3D3B3]">
                                  <span className="text-[13px] sm:text-xs font-bold text-[var(--veda-ink-900)] block mb-1.5 font-devanagari">
                                    {selectedLanguage === "english" ? "Word-by-Word Analysis:" : "पदच्छेद एवं पदार्थ (Word Meanings):"}
                                  </span>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                                    {m.padapathaBadges.map((p, pIdx) => (
                                      <div
                                        key={pIdx}
                                        className="p-1.5 bg-[var(--veda-surface)] border border-[#E3D3B3] rounded-lg shadow-xs text-[13px] font-devanagari flex flex-col justify-between"
                                      >
                                        <strong className="text-[var(--veda-ink-900)] font-bold break-words">{p.word}:</strong>
                                        <span className="text-[#6B5A4A] break-words">{p.meaning}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Hindi Translation (shown for hindi & hinglish) */}
                              {(selectedLanguage === "hindi" || selectedLanguage === "hinglish") && (m.hindiTranslation || m.translation) && (
                                <div className="pt-2 border-t border-[#E3D3B3] text-xs sm:text-sm font-devanagari text-[#6B5A4A] leading-relaxed">
                                  <strong className="text-[var(--veda-ink-900)]">{isHindi ? "भावार्थ: " : "Meaning: "}</strong>
                                  <span className="break-words">{m.hindiTranslation || m.translation}</span>
                                </div>
                              )}

                              {/* English Translation (shown for english & hinglish) */}
                              {(selectedLanguage === "english" || selectedLanguage === "hinglish") && (m.englishTranslation || m.english) && (
                                <div className="text-[13px] sm:text-xs text-[#6B5A4A] leading-relaxed font-sans bg-[var(--veda-surface)] p-2.5 rounded-lg border border-[#E3D3B3]">
                                  <strong className="text-[var(--veda-ink-900)] font-bold">English Meaning: </strong>
                                  <span className="break-words">{m.englishTranslation || m.english}</span>
                                </div>
                              )}

                              {/* Hinglish Translation (shown for hinglish) */}
                              {selectedLanguage === "hinglish" && (m.hinglishTranslation || m.hinglish) && (
                                <div className="text-[13px] sm:text-xs text-[#6B5A4A] leading-relaxed font-sans bg-[var(--veda-surface)] p-2.5 rounded-lg border border-[#E3D3B3]">
                                  <strong className="text-[var(--veda-ink-900)] font-bold">{isHindi ? "सरल हिंग्लिश: " : "Hinglish: "}</strong>
                                  <span className="break-words">{m.hinglishTranslation || m.hinglish}</span>
                                </div>
                              )}

                              {/* Sayana Bhashya */}
                              {m.sayanaBhashya && (
                                <div className="text-[13px] sm:text-xs font-devanagari text-[var(--veda-ink-900)] bg-[var(--veda-surface)] p-2.5 rounded-lg border border-[#E3D3B3] leading-relaxed">
                                  <strong className="text-[#8A5A00]">
                                    {selectedLanguage === "english" ? "Shastric Commentary: " : "शास्त्रीय भाष्य / सायण रहस्य: "}
                                  </strong>
                                  <span className="break-words">{m.sayanaBhashya}</span>
                                </div>
                              )}
                            </div>
                          );
                        })}

                        {/* Navigation Footer for Single Mantra View */}
                        {!showAllMantrasView && filteredAllMantras.length > 1 && (
                          <div className="flex items-center justify-between pt-2 border-t border-[#E3D3B3]">
                            <button
                              type="button" disabled={selectedMantraIdx === 0}
                              onClick={() => setSelectedMantraIdx(Math.max(0, selectedMantraIdx - 1))}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[var(--veda-surface)] text-[#6B5A4A] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] hover:text-[var(--veda-ink-900)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                            >
                              {isHindi ? "← पिछली ऋचा" : "← Previous verse"}
                            </button>
                            <span className="text-xs font-bold text-[var(--veda-ink-900)] font-devanagari">
                              {isHindi ? "ऋचा" : "Verse"} {selectedMantraIdx + 1} / {filteredAllMantras.length}
                            </span>
                            <button
                              type="button" disabled={selectedMantraIdx >= filteredAllMantras.length - 1}
                              onClick={() => setSelectedMantraIdx(Math.min(filteredAllMantras.length - 1, selectedMantraIdx + 1))}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[var(--veda-red-800)] text-white hover:bg-[var(--veda-red-900)] border border-[var(--veda-gold-500)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                            >
                              {isHindi ? "अगली ऋचा →" : "Next verse →"}
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                ) : articleData.primaryMantra ? (
                  <div className="p-4 sm:p-5 rounded-2xl bg-[var(--veda-surface)] border-l-4 border-[var(--veda-gold-500)] border-y border-r border-[#E3D3B3] text-center space-y-2 shadow-xs">
                    <p
                      className={`font-devanagari font-bold text-[var(--veda-ink-900)] leading-relaxed whitespace-pre-wrap break-words ${getSanskritFontSize()}`}
                      style={{ overflowWrap: "anywhere" }}
                    >
                      {articleData.primaryMantra.sanskrit}
                    </p>
                    <p className="text-xs text-[#6B5A4A] font-devanagari">
                      — {articleData.primaryMantra.ref}
                    </p>
                    {articleData.primaryMantra.translation && (
                      <p className="text-xs sm:text-sm text-[var(--veda-ink-900)] font-devanagari pt-2 border-t border-[#E3D3B3] leading-relaxed break-words">
                        <strong className="text-[#8A5A00]">{isHindi ? "भावार्थ:" : "Meaning:"}</strong> {articleData.primaryMantra.translation}
                      </p>
                    )}
                  </div>
                ) : null}
              </div>
            )}

            {/* SCHOLARLY 10 SECTIONS (Visible in Analysis and Classic modes) */}
            {(viewMode === "analysis" || viewMode === "classic") && (
              <>
                {/* Section 1: विषय परिचय */}
                <div id="content-1" className="space-y-3 pt-2">
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[var(--veda-ink-900)] border-b border-[#E3D3B3] pb-2 flex items-center justify-between">
                    <span>{isHindi ? "१. विषय परिचय" : "1. Introduction"}</span>
                    <span className="text-[13px] font-normal text-[#6B5A4A]">Introduction</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--veda-ink-900)] font-devanagari leading-[1.75] break-words whitespace-pre-wrap">
                    {articleData.intro}
                  </p>
                </div>

                {/* Section 2: शब्द का अर्थ एवं व्युत्पत्ति */}
                <div id="content-2" className="space-y-3">
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[var(--veda-ink-900)] border-b border-[#E3D3B3] pb-2 flex items-center justify-between">
                    <span>{isHindi ? "२. शब्द का अर्थ एवं व्युत्पत्ति" : "2. Meaning & Etymology"}</span>
                    <span className="text-[13px] font-normal text-[#6B5A4A]">Etymology</span>
                  </h2>
                  <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--veda-cream-150)] border border-[#E3D3B3] text-xs sm:text-sm font-devanagari space-y-2.5 text-[var(--veda-ink-900)]">
                    {articleData.etymology && articleData.etymology.length > 0 ? (
                      articleData.etymology.map((et, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-2.5 pb-2 border-b border-[#E3D3B3] last:border-0 last:pb-0"
                        >
                          <span className="font-bold text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white px-2 py-0.5 rounded text-xs shrink-0 self-start border border-[var(--veda-gold-500)]">
                            {et.term}
                          </span>
                          <span className="text-[var(--veda-ink-900)] leading-[1.75] break-words">
                            {et.meaning}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="break-words text-[#6B5A4A]">
                        वैदिक संस्कृत व्याकरण (पाणिनीय अष्टाध्यायी) एवं यास्क मुनि कृत निरुक्त के अनुसार विशिष्ट नामकरण एवं शास्त्रीय व्युत्पत्ति।
                      </p>
                    )}
                  </div>
                </div>

                {/* Section 3: शास्त्रीय आधार */}
                <div id="content-3" className="space-y-3">
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[var(--veda-ink-900)] border-b border-[#E3D3B3] pb-2 flex items-center justify-between">
                    <span>{isHindi ? "३. शास्त्रीय आधार" : "3. Shastric Basis"}</span>
                    <span className="text-[13px] font-normal text-[#6B5A4A]">Shastric Basis</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--veda-ink-900)] font-devanagari leading-[1.75] break-words">
                    {articleData.shastricBase || "प्रामाणिक वैदिक संहिताओं, ब्राह्मण ग्रंथों और उपनिषदों में विशद व्याख्या।"}
                  </p>
                </div>

                {/* Section 4: मूल स्रोत (Source & Bibliographic Metadata Card) */}
                <div id="content-4" className="space-y-3">
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[var(--veda-ink-900)] border-b border-[#E3D3B3] pb-2 flex items-center justify-between">
                    <span>{isHindi ? "४. मूल स्रोत एवं संदर्भ" : "4. Sources & References"}</span>
                    <span className="text-[13px] font-normal text-[#888888]">Original sources</span>
                  </h2>
                  <div className="border border-[#E3D3B3] rounded-xl overflow-x-auto shadow-xs bg-[var(--veda-surface)]">
                    <table className="w-full text-xs font-devanagari divide-y divide-[#E3D3B3] min-w-[280px]">
                      <tbody className="divide-y divide-[#E3D3B3]">
                        <tr className="bg-[#F9F9F9]">
                          <td className="px-3.5 py-2.5 font-bold text-[#6B5A4A] w-1/3 shrink-0">{isHindi ? "मूल ग्रंथ / शीर्षक" : "Text / Title"}</td>
                          <td className="px-3.5 py-2.5 text-[var(--veda-ink-900)] font-bold break-words">
                            {articleData.sourceMeta?.grantha || articleData.title || "वैदिक संहिता"}
                          </td>
                        </tr>
                        <tr>
                          <td className="px-3.5 py-2.5 font-bold text-[#6B5A4A]">{isHindi ? "शाखा / संस्करण" : "Recension / Edition"}</td>
                          <td className="px-3.5 py-2.5 text-[var(--veda-ink-900)] break-words">
                            {articleData.sourceMeta?.shakha || "प्रामाणिक वैदिक शाखा परंपरा"}
                          </td>
                        </tr>
                        <tr className="bg-[#F9F9F9]">
                          <td className="px-3.5 py-2.5 font-bold text-[#6B5A4A]">{isHindi ? "काण्ड / मण्डल / अध्याय" : "Book / Mandala / Chapter"}</td>
                          <td className="px-3.5 py-2.5 text-[var(--veda-ink-900)] break-words">
                            {articleData.sourceMeta?.kanda || "काण्ड / मण्डल संदर्भ"}
                          </td>
                        </tr>
                        {articleData.sourceMeta?.anuvaka && (
                          <tr>
                            <td className="px-3.5 py-2.5 font-bold text-[#6B5A4A]">{isHindi ? "अनुवाक / सूक्त / मंत्र संख्या" : "Anuvaka / Sukta / Verse"}</td>
                            <td className="px-3.5 py-2.5 text-[var(--veda-ink-900)] break-words">
                              {articleData.sourceMeta.anuvaka}
                            </td>
                          </tr>
                        )}
                        <tr className="bg-[#F9F9F9]">
                          <td className="px-3.5 py-2.5 font-bold text-[#6B5A4A]">{isHindi ? "ऋषि व देवता" : "Seer & Deity"}</td>
                          <td className="px-3.5 py-2.5 text-[var(--veda-ink-900)] break-words">
                            {articleData.sourceMeta?.rishi || "ऋषि परंपरा"} • {articleData.sourceMeta?.devata || "देवता"}
                          </td>
                        </tr>
                        {articleData.sourceMeta?.chandas && (
                          <tr>
                            <td className="px-3.5 py-2.5 font-bold text-[#6B5A4A]">{isHindi ? "वैदिक छंद विधान" : "Vedic Metre"}</td>
                            <td className="px-3.5 py-2.5 text-[var(--veda-gold-500)] font-bold break-words">
                              {articleData.sourceMeta.chandas}
                            </td>
                          </tr>
                        )}
                        <tr className="bg-[#F9F9F9]">
                          <td className="px-3.5 py-2.5 font-bold text-[#6B5A4A]">{isHindi ? "समीक्षक एवं संपादन" : "Review & Editing"}</td>
                          <td className="px-3.5 py-2.5 text-[var(--veda-ink-900)] font-semibold break-words flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{isHindi ? "Veda Library Editorial Board (विद्वत परिषद द्वारा सत्यापित)" : "Veda Library Editorial Board"}</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Researched Children / Sub-Texts Cards */}
                {foundNode?.children && foundNode.children.length > 0 && (
                  <div id="content-subtexts" className="space-y-4 pt-2">
                    <div className="flex items-center justify-between flex-wrap gap-2 border-b border-[#E3D3B3] pb-2">
                      <h2 className="font-serif text-lg sm:text-xl font-bold text-[var(--veda-ink-900)]">
                        {isHindi ? `संबंधित उप-ग्रंथ, शाखाएँ एवं प्रभाग (${foundNode.children.length})` : `Related sub-texts, branches & divisions (${foundNode.children.length})`}
                      </h2>
                      <span className="text-xs text-[var(--veda-ink-900)] font-semibold bg-stone-100 px-2.5 py-1 rounded-full border border-[#E3D3B3]">
                        {isHindi ? "शोध-संदर्भ कार्ड" : "Research references"}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      {foundNode.children.map((child, cIdx) => (
                        <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                          key={child.id || cIdx}
                          onClick={() => navigate(`/library/${category}/${subject}/${child.slug || child.id}`)}
                          className="group p-3.5 sm:p-4 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] hover:shadow-md transition-[color,background-color,border-color,box-shadow,transform] duration-300 cursor-pointer flex flex-col justify-between space-y-2.5"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <h3 className="font-serif font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] transition-colors text-xs sm:text-sm">
                                {child.name}
                              </h3>
                              {child.stats && (
                                <span className="text-[13px] font-semibold text-[var(--veda-ink-900)] bg-[var(--veda-cream-150)] px-2 py-0.5 rounded border border-[#E3D3B3] shrink-0">
                                  {child.stats}
                                </span>
                              )}
                            </div>
                            {child.enName && (
                              <p className="text-[13px] text-[#6B5A4A] font-medium mt-0.5">
                                {child.enName}
                              </p>
                            )}
                            <p className="text-xs text-[#6B5A4A] font-devanagari mt-1.5 line-clamp-2 leading-[1.75]">
                              {child.desc}
                            </p>
                          </div>
                          <div className="pt-2 border-t border-[#E3D3B3] flex items-center justify-between text-xs font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)]">
                            <span>{isHindi ? "अध्ययन करें" : "Explore"}</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Section 6: संबंधित देव / प्रतीक */}
                <div id="content-6" className="space-y-3">
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-stone-900 border-b border-amber-100 pb-2 flex items-center justify-between">
                    <span>{isHindi ? "६. संबंधित देव एवं दार्शनिक प्रतीक" : "6. Related Deities & Symbols"}</span>
                    <span className="text-[13px] font-normal text-stone-400">Deities & Symbols</span>
                  </h2>
                  <div className="p-3.5 sm:p-4 rounded-xl bg-amber-50/40 border border-amber-100 text-xs sm:text-sm font-devanagari space-y-2 text-stone-800 leading-relaxed">
                    <p className="break-words">
                      <strong>{isHindi ? "प्रधान उपास्य देव:" : "Primary deity:"}</strong> {articleData.sourceMeta?.devata || (isHindi ? "परमेश्वर / वैदिक देव चेतना" : "Vedic divinity")}
                    </p>
                    <p className="break-words">
                      {articleData.deitiesSymbols || "वैदिक वांग्मय में प्रत्येक देवता चेतना के एक विशिष्ट गुण और ब्रह्मांडीय शक्ति का प्रतिनिधित्व करते हैं।"}
                    </p>
                  </div>
                </div>

                {/* Section 7: परंपरा एवं स्थान */}
                <div id="content-7" className="space-y-3">
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-stone-900 border-b border-amber-100 pb-2 flex items-center justify-between">
                    <span>{isHindi ? "७. परंपरा, शाखा एवं भौगोलिक संदर्भ" : "7. Tradition, Recension & Geography"}</span>
                    <span className="text-[13px] font-normal text-stone-400">Tradition & Geography</span>
                  </h2>
                  <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--veda-cream-150)] border border-stone-200 text-xs sm:text-sm font-devanagari space-y-2 text-stone-800 leading-relaxed">
                    <p className="break-words">
                      <strong>{isHindi ? "पाठ परंपरा:" : "Recitation tradition:"}</strong> {articleData.sourceMeta?.shakha || (isHindi ? "प्रामाणिक वैदिक शाखा परंपरा" : "Vedic recension tradition")}
                    </p>
                    <p className="break-words">
                      {articleData.traditionPlaces || "सप्तसिंधु, सरस्वती और दृषद्वती की पावन भूमि पर साक्षात्कृत यह ज्ञान अनादि काल से गुरु-शिष्य परंपरा द्वारा अक्षुण्ण रूप से संरक्षित रहा है।"}
                    </p>
                  </div>
                </div>

                {/* Section 8: विधि / प्रयोग */}
                <div id="content-8" className="space-y-4">
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-stone-900 border-b border-amber-100 pb-2 flex items-center justify-between">
                    <span>{isHindi ? "८. शास्त्रीय विधि, विनियोग एवं याज्ञिक प्रयोग" : "8. Ritual Application"}</span>
                    <span className="text-[13px] font-normal text-stone-400">Ritual Application</span>
                  </h2>
                  <div className="p-3.5 sm:p-4 rounded-xl bg-amber-50/40 border border-amber-100 text-xs sm:text-sm font-devanagari space-y-2 text-stone-800 leading-relaxed">
                    <p className="break-words whitespace-pre-wrap">
                      {articleData.vidhiUsage || "वैदिक संहिताओं के मंत्रों का उपयोग श्रौत यज्ञों तथा स्मार्त संस्कारों एवं नित्य स्वाध्याय में शास्त्रोक्त विधि से किया जाता है।"}
                    </p>
                  </div>

                  {/* Step-by-Step Vidhi Sequence */}
                  {articleData.vidhiSteps && articleData.vidhiSteps.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs sm:text-sm font-bold text-amber-950 font-devanagari flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-600" />
                        <span>{isHindi ? "शास्त्रीय अनुष्ठान क्रम एवं विधि सोपान" : "Ritual Sequence & Step-by-Step Procedure"}</span>
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {articleData.vidhiSteps.map((step, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-3 bg-[var(--veda-surface)] rounded-xl border border-amber-200/80 shadow-2xs text-xs font-devanagari space-y-1.5"
                          >
                            <div className="flex items-center gap-2 border-b border-amber-100 pb-1">
                              <span className="w-5 h-5 rounded-full bg-amber-800 text-white flex items-center justify-center font-bold text-[13px] shrink-0">
                                {step.step || sIdx + 1}
                              </span>
                              <strong className="text-amber-950 font-bold">{step.name}</strong>
                            </div>
                            <p className="text-stone-700 leading-relaxed text-[13px]">{step.desc}</p>
                            {step.mantra && (
                              <p className="text-[13px] text-amber-900 bg-amber-50/70 p-1.5 rounded italic break-words">
                                {step.mantra}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Rudrabhisheka Specific 12 Abhisheka Dravyas */}
                  {articleData.abhishekaDravyas && articleData.abhishekaDravyas.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs sm:text-sm font-bold text-amber-950 font-devanagari flex items-center gap-1.5">
                        <Flame className="w-4 h-4 text-amber-600" />
                        <span>{isHindi ? "द्वादश अभिषेक द्रव्य एवं फल-प्राप्ति (१२ पवित्र द्रव्य)" : "12 Abhisheka Offerings & Their Benefits"}</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                        {articleData.abhishekaDravyas.map((d, dIdx) => (
                          <div
                            key={dIdx}
                            className="p-3 bg-[var(--veda-surface)] rounded-xl border border-amber-200/80 shadow-2xs space-y-1 font-devanagari text-xs"
                          >
                            <p className="font-bold text-amber-950 border-b border-amber-100 pb-1">
                              {d.dravya}
                            </p>
                            <p className="text-stone-700">
                              <strong>{isHindi ? "फल प्राप्ति:" : "Benefit:"}</strong> {d.phala}
                            </p>
                            {d.mantra && (
                              <p className="text-[13px] text-amber-900 bg-amber-50/70 px-2 py-1 rounded italic break-words">
                                {d.mantra}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Rudrashtadhyayi 8 Adhyayas Breakdown */}
                  {articleData.rudradhyayiAdhyayas && articleData.rudradhyayiAdhyayas.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs sm:text-sm font-bold text-amber-950 font-devanagari flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-amber-600" />
                        <span>{isHindi ? "रुद्राष्टाध्यायी के ८ अध्याय एवं शास्त्रीय महत्व" : "The Eight Chapters of Rudrashtadhyayi"}</span>
                      </h3>
                      <div className="space-y-2">
                        {articleData.rudradhyayiAdhyayas.map((a, aIdx) => (
                          <div
                            key={aIdx}
                            className="p-2.5 bg-[var(--veda-cream-150)] rounded-xl border border-stone-200 text-xs font-devanagari flex items-start gap-2"
                          >
                            <span className="w-5 h-5 rounded-full bg-amber-800 text-white flex items-center justify-center font-bold text-[13px] shrink-0 mt-0.5">
                              {a.adhyaya}
                            </span>
                            <div>
                              <strong className="text-stone-900">{a.name}: </strong>
                              <span className="text-stone-700">{a.desc}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Prashna Upanishad 6 Questions Breakdown */}
                  {articleData.prashna6Summary && articleData.prashna6Summary.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs sm:text-sm font-bold text-amber-950 font-devanagari flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-amber-600" />
                        <span>{isHindi ? "महर्षि पिप्पलाद एवं षट् ऋषियों के ६ दार्शनिक प्रश्नोत्तर (षट् प्रश्न संवाद)" : "Maharshi Pippalada's Six Philosophical Questions"}</span>
                      </h3>
                      <div className="space-y-2">
                        {articleData.prashna6Summary.map((q, qIdx) => (
                          <div
                            key={qIdx}
                            className="p-3 bg-amber-50/50 rounded-xl border border-amber-200 text-xs font-devanagari space-y-1.5"
                          >
                            <div className="flex items-center justify-between border-b border-amber-200/60 pb-1">
                              <span className="font-bold text-amber-950 flex items-center gap-1.5">
                                <span className="w-5 h-5 rounded-full bg-amber-800 text-white flex items-center justify-center font-bold text-[13px]">
                                  {q.qNum}
                                </span>
                                <span>{isHindi ? "प्रश्न" : "Question"} {q.qNum} — {isHindi ? "ऋषि" : "Seer"} {q.rishi}</span>
                              </span>
                            </div>
                            <p className="text-stone-900 font-medium">
                              <strong className="text-amber-900">{isHindi ? "जिज्ञासा (प्रश्न): " : "Question: "}</strong>{q.question}
                            </p>
                            <p className="text-stone-700">
                              <strong className="text-emerald-900">{isHindi ? "पिप्पलाद समाधान (उत्तर): " : "Pippalada's answer: "}</strong>{q.answer}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Kaushitaki Brahmana 30 Adhyayas Master Expansive Interactive Explorer */}
                  {articleData.adhyayas30 && articleData.adhyayas30.length > 0 && (
                    <div className="space-y-4 pt-4 border-t border-amber-200/80">
                      {/* Section Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-1 border-b border-amber-100">
                        <div>
                          <h3 className="text-sm sm:text-base font-bold text-amber-950 font-devanagari flex items-center gap-2">
                            <Layers className="w-5 h-5 text-amber-700" />
                            <span>{isHindi ? "कौषीतकि ब्राह्मण के समस्त ३० अध्यायों का सांगोपांग विवरण" : "Kaushitaki Brahmana: Chapters 1–30"}</span>
                          </h3>
                          <p className="text-xs text-stone-500 font-devanagari mt-0.5">
                            काण्ड अनुसार फ़िल्टर करें या किसी भी अध्याय के कार्ड पर क्लिक करके शास्त्रीय विनियोग व याज्ञिक विधान पढ़ें।
                          </p>
                        </div>
                        <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                          <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3 py-1 rounded-full border border-amber-300 shadow-2xs font-devanagari">
                            प्रदर्शित: {filteredAdhyayas.length} / {articleData.adhyayas30.length} अध्याय
                          </span>
                        </div>
                      </div>

                      {/* Filter & Controls Bar */}
                      <div className="space-y-2.5 p-3 rounded-2xl bg-gradient-to-r from-amber-50/80 via-[#fffbf2] to-amber-50/80 border border-amber-200/80 shadow-2xs">
                        {/* Kaand Category Filter Chips */}
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                          {[
                            { id: "all", label: "सभी ३० अध्याय" },
                            { id: "हविर्यज्ञ", label: "१. हविर्यज्ञ काण्ड (१-६)" },
                            { id: "सोमयाग", label: "२. सोमयाग प्रारंभ (७-१०)" },
                            { id: "सोम सवन", label: "३. सवन काण्ड (११-१८)" },
                            { id: "महासत्र", label: "४. द्वादशाह व षडह (१९-२४)" },
                            { id: "संवत्सर", label: "५. गवामयन सत्र (२५-२७)" },
                            { id: "प्रायश्चित्त", label: "६. प्रायश्चित्त (२८-३०)" }
                          ].map((cat) => (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => setAdhyayaCategory(cat.id)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer font-devanagari ${
                                adhyayaCategory === cat.id
                                  ? "bg-amber-800 text-white shadow-xs scale-102"
                                  : "bg-[var(--veda-surface)] text-stone-700 border border-stone-200/90 hover:bg-amber-100 hover:text-amber-950"
                              }`}
                            >
                              {cat.label}
                            </button>
                          ))}
                        </div>

                        {/* Search & Layout Toggles */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 pt-1 border-t border-amber-200/40">
                          {/* Search Input */}
                          <div className="relative flex-1">
                            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              value={adhyayaSearch}
                              onChange={(e) => setAdhyayaSearch(e.target.value)}
                              placeholder="अध्याय में खोजें (उदा. रुद्र, अग्निहोत्र, सोम, प्रायश्चित्त, सुब्रह्मण्या)..."
                              className="w-full pl-8 pr-7 py-1.5 rounded-lg text-xs bg-[var(--veda-surface)] border border-stone-200 focus:border-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25 placeholder:text-stone-400 font-devanagari"
                            />
                            {adhyayaSearch && (
                              <button
                                type="button"
                                onClick={() => setAdhyayaSearch("")}
                                className="p-1 text-stone-400 hover:text-stone-700 absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>

                          {/* Layout Toggle & Expand/Collapse */}
                          <div className="flex items-center gap-1.5 justify-end shrink-0">
                            {/* Expand All / Collapse All Toggle */}
                            <button
                              type="button"
                              onClick={() => {
                                if (expandedAdhyayaNum === "all") {
                                  setExpandedAdhyayaNum(null);
                                } else {
                                  setExpandedAdhyayaNum("all");
                                }
                              }}
                              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--veda-surface)] hover:bg-amber-100 text-amber-900 border border-amber-200 transition-colors cursor-pointer"
                            >
                              {expandedAdhyayaNum === "all" ? "सभी समेटें" : "सभी विवरण खोलें"}
                            </button>

                            {/* View Style (Grid vs List) */}
                            <div className="flex items-center bg-[var(--veda-surface)] p-0.5 rounded-lg border border-stone-200">
                              <button
                                type="button"
                                onClick={() => setAdhyayaViewLayout("grid")}
                                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                                  adhyayaViewLayout === "grid"
                                    ? "bg-amber-800 text-white shadow-2xs"
                                    : "text-stone-600 hover:text-stone-900"
                                }`}
                                title="ग्रिड दृश्य (Grid View)"
                              >
                                <LayoutGrid className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setAdhyayaViewLayout("list")}
                                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                                  adhyayaViewLayout === "list"
                                    ? "bg-amber-800 text-white shadow-2xs"
                                    : "text-stone-600 hover:text-stone-900"
                                }`}
                                title="विस्तृत सूची दृश्य (List View)"
                              >
                                <List className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Filtered Adhyayas Expansive Display (NO restrictive nested max-h scroll!) */}
                      {filteredAdhyayas.length === 0 ? (
                        <div className="p-8 text-center bg-[var(--veda-surface)] rounded-2xl border border-stone-200 shadow-2xs space-y-2">
                          <p className="text-sm font-semibold text-stone-700 font-devanagari">
                            खोजे गए शब्द के अनुसार कोई अध्याय नहीं मिला।
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setAdhyayaSearch("");
                              setAdhyayaCategory("all");
                            }}
                            className="text-xs text-amber-700 hover:text-amber-900 underline font-bold cursor-pointer"
                          >
                            फ़िल्टर साफ़ करें (Reset All Filters)
                          </button>
                        </div>
                      ) : (
                        <div
                          className={
                            adhyayaViewLayout === "grid"
                              ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5"
                              : "space-y-3"
                          }
                        >
                          {filteredAdhyayas.map((adh) => {
                            const isExpanded =
                              expandedAdhyayaNum === "all" || expandedAdhyayaNum === adh.num;
                            return (
                              <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                                key={adh.num}
                                onClick={() =>
                                  setExpandedAdhyayaNum(
                                    expandedAdhyayaNum === adh.num ? null : adh.num
                                  )
                                }
                                className={`p-3.5 sm:p-4 rounded-2xl border transition-[color,background-color,border-color,box-shadow,transform] duration-200 cursor-pointer font-devanagari flex flex-col justify-between ${
                                  isExpanded
                                    ? "bg-gradient-to-br from-[var(--veda-cream-50)] to-[#fff8ea] border-amber-400 shadow-sm ring-1 ring-amber-300/60"
                                    : "bg-[var(--veda-surface)] border-stone-200/90 hover:border-amber-300 hover:bg-amber-50/30 hover:shadow-2xs"
                                }`}
                              >
                                <div className="space-y-2.5">
                                  {/* Top Header of Card */}
                                  <div className="flex items-center justify-between gap-2 border-b border-amber-100 pb-2">
                                    <div className="flex items-center gap-2">
                                      <span className="w-6 h-6 rounded-full bg-amber-800 text-white flex items-center justify-center font-bold text-[13px] shrink-0 shadow-2xs">
                                        {adh.num}
                                      </span>
                                      <span className="text-[13px] font-bold text-amber-950 bg-amber-100/80 px-2 py-0.5 rounded-md border border-amber-200/80">
                                        अध्याय {adh.num}
                                      </span>
                                    </div>
                                    <span className="text-[13px] font-semibold text-amber-900 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 shrink-0">
                                      {adh.category}
                                    </span>
                                    {/* Khanda Count Badge if present */}
                                    {adh.khandas && (
                                      <span className="text-[13px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 shrink-0">
                                        {adh.khandas}
                                      </span>
                                    )}
                                  </div>

                                  {/* Title */}
                                  <h4 className="font-serif font-bold text-stone-900 text-xs sm:text-sm leading-snug">
                                    {adh.name}
                                  </h4>

                                  {/* Description */}
                                  <p className="text-stone-700 text-xs leading-relaxed">
                                    {adh.desc}
                                  </p>
                                </div>

                                {/* Expanded Shastric Details Drawer */}
                                {isExpanded && (
                                  <div className="mt-3 pt-3 border-t border-amber-200/70 text-xs text-amber-950 bg-amber-50/60 p-3 rounded-xl space-y-2.5 shadow-2xs animate-in fade-in duration-150">
                                    {/* Hotri Viniyoga & Ritual Action */}
                                    <div className="space-y-1">
                                      <p className="font-bold text-amber-900 flex items-center gap-1.5 text-xs">
                                        <BookOpen className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                                        <span>{isHindi ? "शास्त्रीय प्रयोजन एवं होतृ विनियोग:" : "Ritual purpose & Hotṛ application:"}</span>
                                      </p>
                                      <p className="text-stone-800 leading-relaxed text-[13px] sm:text-xs pl-5 bg-white/80 p-2 rounded-lg border border-amber-100">
                                        {adh.hotriVidhi || "कौषीतकि (शांखायन) शाखा के होतृ ऋत्विक द्वारा इस अध्याय में वर्णित शस्त्र, अनुवाक्या एवं पुरोनुवाक्या ऋचाओं का शास्त्रोक्त उच्चारण एवं यज्ञानुष्ठान संपन्न किया जाता है।"}
                                      </p>
                                    </div>

                                    {/* Philosophy & Esoteric Meaning */}
                                    {adh.philosophy && (
                                      <div className="space-y-1 pt-1">
                                        <p className="font-bold text-amber-900 flex items-center gap-1.5 text-xs">
                                          <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                          <span>{isHindi ? "दार्शनिक एवं आध्यात्मिक रहस्य:" : "Philosophical & spiritual insight:"}</span>
                                        </p>
                                        <p className="text-stone-800 leading-relaxed text-[13px] sm:text-xs pl-5 bg-white/80 p-2 rounded-lg border border-amber-100">
                                          {adh.philosophy}
                                        </p>
                                      </div>
                                    )}

                                    {/* Grantha & Shakha Reference */}
                                    <div className="pt-2 border-t border-amber-200/80 flex items-center justify-between text-[13px] sm:text-[13px] text-stone-600 flex-wrap gap-1">
                                      <span><strong>{isHindi ? "शाखा:" : "Recension:"}</strong> {isHindi ? "ऋग्वेद कौषीतकि/शांखायन" : "Rigveda Kaushitaki/Shankhayana"}</span>
                                      <span className="font-semibold text-amber-900">
                                        अध्याय {adh.num} • {adh.category} {adh.khandas ? `(${adh.khandas})` : ""}
                                      </span>
                                    </div>
                                  </div>
                                )}

                                {/* Bottom Expand Prompt */}
                                <div className="pt-2.5 mt-2 border-t border-stone-100 flex items-center justify-between text-[13px] font-semibold text-amber-800">
                                  <span>{isHindi ? (isExpanded ? "संक्षिप्त करें" : "विस्तृत शास्त्रीय विधान पढ़ें") : (isExpanded ? "Show less" : "Read the full procedure")}</span>
                                  <ChevronDown
                                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                      isExpanded ? "rotate-180 text-amber-900" : "text-stone-400"
                                    }`}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Rudra's 8 Names (षष्ठ अध्याय का अष्ट रुद्र विवरण) */}
                  {articleData.rudra8Names && articleData.rudra8Names.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs sm:text-sm font-bold text-amber-950 font-devanagari flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-600" />
                        <span>{isHindi ? "षष्ठ अध्याय: भगवान रुद्र के ८ पावन वैदिक स्वरूप एवं तत्व" : "Chapter 6: The Eight Vedic Forms of Rudra"}</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {articleData.rudra8Names.map((r, rIdx) => (
                          <div
                            key={rIdx}
                            className="p-3 bg-[var(--veda-surface)] rounded-xl border border-amber-200/80 shadow-2xs font-devanagari text-xs space-y-1"
                          >
                            <div className="flex items-center justify-between border-b border-amber-100 pb-1">
                              <strong className="text-amber-950 font-bold">{r.name}</strong>
                              <span className="text-[13px] text-amber-800 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                                {r.element}
                              </span>
                            </div>
                            <p className="text-stone-700 text-[13px]">{r.meaning}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Gayatri 24 Syllables and Mudras */}
                  {articleData.gayatriDetails && (
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs sm:text-sm font-bold text-amber-950 font-devanagari flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-600" />
                        <span>{isHindi ? "गायत्री महामंत्र के २४ अक्षर, ऋषि, देवता एवं २४ मुद्राएँ" : "Gayatri Mantra: 24 Syllables, Seer, Deity & Mudras"}</span>
                      </h3>
                      <div className="max-h-64 overflow-y-auto border border-stone-200 rounded-xl">
                        <table className="w-full text-[13px] font-devanagari divide-y divide-stone-200">
                          <thead className="bg-amber-100/70 text-amber-950 font-bold sticky top-0">
                            <tr>
                              <th className="px-2 py-1.5 text-left">{isHindi ? "क्र." : "No."}</th>
                              <th className="px-2 py-1.5 text-left">{isHindi ? "अक्षर" : "Syllable"}</th>
                              <th className="px-2 py-1.5 text-left">{isHindi ? "ऋषि" : "Seer"}</th>
                              <th className="px-2 py-1.5 text-left">{isHindi ? "देवता" : "Deity"}</th>
                              <th className="px-2 py-1.5 text-left">{isHindi ? "शक्ति" : "Power"}</th>
                              <th className="px-2 py-1.5 text-left">{isHindi ? "मुद्रा" : "Mudra"}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-100 bg-[var(--veda-surface)]">
                            {articleData.gayatriDetails.syllables24.map((s) => (
                              <tr key={s.num} className="hover:bg-amber-50/50">
                                <td className="px-2 py-1 font-bold text-stone-500">{s.num}</td>
                                <td className="px-2 py-1 font-bold text-amber-900">{s.letter}</td>
                                <td className="px-2 py-1 text-stone-700">{s.rishi}</td>
                                <td className="px-2 py-1 text-stone-700">{s.devata}</td>
                                <td className="px-2 py-1 text-stone-700">{s.shakti}</td>
                                <td className="px-2 py-1 font-semibold text-emerald-800">{s.mudra}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Mahamrityunjaya 4-Fold Esoteric Planes */}
                  {articleData.esoteric4Fold && (
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs sm:text-sm font-bold text-amber-950 font-devanagari flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-600" />
                        <span>{isHindi ? "महामृत्युंजय मंत्र के चतुर्विध फल एवं संजीवनी रहस्य" : "Mahamrityunjaya Mantra: Fourfold Benefits"}</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {articleData.esoteric4Fold.map((p, pIdx) => (
                          <div
                            key={pIdx}
                            className="p-3 bg-[var(--veda-surface)] rounded-xl border border-amber-200/80 shadow-2xs font-devanagari text-xs space-y-1"
                          >
                            <p className="font-bold text-amber-950">{p.plane}</p>
                            <p className="text-stone-700">{p.meaning}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Section 9: Comparative perspectives */}
                <div id="content-9" className="space-y-3">
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-stone-900 border-b border-amber-100 pb-2 flex items-center justify-between">
                    <span>{isHindi ? "९. विभिन्न परंपराओं एवं शाखाओं में तुलनात्मक दृष्टिकोण" : "9. Comparative Perspectives"}</span>
                    <span className="text-[13px] font-normal text-stone-400">Comparative Analysis</span>
                  </h2>
                  <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--veda-cream-150)] border border-stone-200 text-xs sm:text-sm font-devanagari space-y-2 text-stone-800 leading-relaxed">
                    <p className="break-words whitespace-pre-wrap">
                      {articleData.traditionsDifferences || "ऋग्वेद की शाकल और बाष्कल शाखाओं में तथा शुक्ल व कृष्ण यजुर्वेद में सूक्ष्म पाठ भेद प्राप्त होते हैं।"}
                    </p>
                  </div>
                  {articleData.traditionsComparison && articleData.traditionsComparison.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
                      {articleData.traditionsComparison.map((tc, tcIdx) => (
                        <div key={tcIdx} className="p-3 bg-[var(--veda-surface)] rounded-xl border border-stone-200 shadow-2xs font-devanagari text-xs space-y-1">
                          <strong className="text-amber-900 font-bold block border-b border-stone-100 pb-1">{tc.tradition}</strong>
                          <p className="text-stone-700 text-[13px] leading-relaxed">{tc.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Section 10: History & research */}
                <div id="content-10" className="space-y-3">
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-stone-900 border-b border-amber-100 pb-2 flex items-center justify-between">
                    <span>{isHindi ? "१०. इतिहास, पांडुलिपि परंपरा एवं आधुनिक शोध" : "10. History, Manuscripts & Research"}</span>
                    <span className="text-[13px] font-normal text-stone-400">Manuscripts & Modern Study</span>
                  </h2>
                  <div className="p-3.5 sm:p-4 rounded-xl bg-amber-50/40 border border-amber-100 text-xs sm:text-sm font-devanagari space-y-2 text-stone-800 leading-relaxed">
                    <p className="break-words whitespace-pre-wrap">
                      {articleData.historyResearch || "यूनेस्को द्वारा ऋग्वेद की पांडुलिपियों को 'विश्व धरोहर' (Memory of the World) के रूप में मान्यता प्राप्त है। महर्षि यास्क के निरुक्त से लेकर सायणाचार्य के माधवीय भाष्य तक इसकी निरंतर प्रामाणिक व्याख्या की गई है।"}
                    </p>
                  </div>
                  {articleData.historyResearchDetails && articleData.historyResearchDetails.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {articleData.historyResearchDetails.map((hr, hrIdx) => (
                        <div key={hrIdx} className="p-3 bg-[var(--veda-surface)] rounded-xl border border-amber-200/80 shadow-2xs font-devanagari text-xs space-y-1">
                          <strong className="text-amber-950 font-bold block border-b border-amber-100 pb-1">{hr.title}</strong>
                          <p className="text-stone-700 text-[13px] leading-relaxed">{hr.desc}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Right Column: Related Articles & Topics (Hidden in Wide Reading Mode or Hymns Mode) */}
          {!isWideReadingMode && viewMode !== "hymns" && (
            <aside className="lg:col-span-4 xl:col-span-3 space-y-6">
              {/* Table of Contents Quick Summary Card in Right Rail */}
              <div className="bg-[var(--veda-surface)] p-4 rounded-2xl border border-stone-200/90 shadow-2xs space-y-3">
                <div className="flex items-center justify-between border-b border-amber-100 pb-2">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-amber-900 flex items-center gap-1.5">
                    <BookMarked className="w-3.5 h-3.5 text-amber-700" />
                    <span>{isHindi ? "अनुक्रमणिका" : "Contents"}</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsTocDrawerOpen(true)}
                    className="text-[13px] font-bold text-amber-800 hover:text-amber-950 underline cursor-pointer"
                  >
                    {isHindi ? "विस्तार से देखें" : "View all sections"}
                  </button>
                </div>
                <nav className="space-y-1 font-devanagari text-xs">
                  {contentsList.slice(0, 6).map((item) => (
                    <button
                      type="button" key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer flex items-center justify-between ${
                        activeTab === item.id
                          ? "bg-amber-100/90 text-amber-950 font-bold border-l-2 border-amber-700"
                          : "text-stone-600 hover:bg-amber-50 hover:text-stone-900"
                      }`}
                    >
                      <span className="truncate">{item.shortTitle || item.title}</span>
                      {item.badge && (
                        <span className="text-[13px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.2 rounded">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  ))}
                  {contentsList.length > 6 && (
                    <button
                      type="button" onClick={() => setIsTocDrawerOpen(true)}
                      className="w-full text-center py-1 text-[13px] font-semibold text-amber-800 hover:text-amber-950 cursor-pointer pt-1"
                    >
                      {isHindi ? `+ अन्य ${contentsList.length - 6} अनुभाग देखें →` : `+ View ${contentsList.length - 6} more sections →`}
                    </button>
                  )}
                </nav>
              </div>

              {/* Related Articles */}
              <div className="bg-[var(--veda-surface)] p-4 rounded-2xl border border-stone-200/90 shadow-2xs space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-widest text-amber-900 border-b border-amber-100 pb-2">
                  Related Articles
                </h3>
                <div className="space-y-2.5">
                  {articleData.relatedArticles?.map((art, idx) => (
                    <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                      key={idx}
                      onClick={() => {
                        if (art.slug) {
                          navigate(`/library/${category}/${subject}/${art.slug}`);
                        }
                      }}
                      className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-300 hover:bg-amber-50/40 transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer group flex items-center justify-between"
                    >
                      <div>
                        <h4 className="text-xs font-bold text-stone-800 group-hover:text-amber-900 transition-colors">
                          {isHindi ? art.title : art.enTitle || art.title}
                        </h4>
                        <span className="text-[13px] text-amber-700/80 font-medium">
                          {art.tag}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-amber-800 group-hover:translate-x-0.5 transition-[color,background-color,border-color,box-shadow,transform]" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Grantha Context */}
              {articleData.relatedGrantha && (
                <div className="bg-gradient-to-br from-amber-50 to-stone-50 p-4 rounded-2xl border border-amber-200 shadow-2xs space-y-2">
                  <span className="text-[13px] font-bold tracking-wider uppercase text-amber-800">
                    {isHindi ? "मूल ग्रंथ संदर्भ" : "Text archive"}
                  </span>
                  <h4 className="font-serif text-sm font-bold text-stone-900">
                    {isHindi
                      ? articleData.relatedGrantha.name
                      : articleData.relatedGrantha.enName || articleData.relatedGrantha.name}
                  </h4>
                  <p className="text-xs text-stone-600 font-devanagari line-clamp-3">
                    {isHindi
                      ? articleData.relatedGrantha.desc
                      : articleData.relatedGrantha.enDesc || articleData.relatedGrantha.desc}
                  </p>
                  <div className="pt-2 border-t border-amber-200/50">
                    <button
                      type="button" onClick={() => navigate(`/library/${category}/${subject}`)}
                      className="text-xs font-bold text-amber-900 hover:text-amber-950 flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isHindi ? "समग्र शाखा ग्रंथ देखें" : "Browse the full recension library"}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              )}

              {/* Related Topics / Tags */}
              {articleData.relatedTopics && (
                <div className="bg-[var(--veda-surface)] p-4 rounded-2xl border border-stone-200/90 shadow-2xs space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-amber-900 border-b border-amber-100 pb-2">
                    Related Topics
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {articleData.relatedTopics.map((topic, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-xs font-medium px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 hover:bg-amber-100 hover:text-amber-900 transition-colors cursor-pointer"
                      >
                        #{topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          )}
        </div>
      </div>

      {/* Floating Bottom Quick Bar on Mobile (lg:hidden) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-amber-200/90 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] z-40 lg:hidden px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] flex items-center justify-around gap-1">
        {hasAllMantras && (
          <button
            type="button" onClick={() => setViewMode("hymns")}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              viewMode === "hymns" ? "text-amber-900 bg-amber-100" : "text-stone-600 hover:text-amber-900"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span className="text-[13px]">{isHindi ? `ऋचाएँ (${articleData.allMantras.length})` : `Verses (${articleData.allMantras.length})`}</span>
          </button>
        )}

        <button
          type="button" onClick={() => {
            setViewMode("analysis");
            scrollToSection("content-1");
          }}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            viewMode === "analysis" ? "text-amber-900 bg-amber-100" : "text-stone-600 hover:text-amber-900"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span className="text-[13px]">{isHindi ? "१० अनुभाग" : "10 Sections"}</span>
        </button>

        <button
          type="button" onClick={() => setIsTocDrawerOpen(true)}
          className="min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl text-xs font-bold text-stone-600 hover:text-amber-900 transition-colors cursor-pointer"
        >
          <Menu className="w-4 h-4" />
          <span className="text-[13px]">{isHindi ? "अनुक्रमणिका" : "Contents"}</span>
        </button>

        {showScrollTop && (
          <button
            type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl text-xs font-bold text-amber-800 hover:text-amber-950 transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="text-[13px]">{isHindi ? "शीर्ष" : "Top"}</span>
          </button>
        )}
      </div>

      {/* Universal Table of Contents Slide-Out / Modal Drawer (Desktop & Mobile) */}
      {isTocDrawerOpen && (
        <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setIsTocDrawerOpen(false)}
        >
          <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
            className="bg-[var(--veda-surface)] w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-amber-200 shadow-2xl p-5 space-y-4 max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-amber-100 pb-3">
              <div className="flex items-center gap-2">
                <BookMarked className="w-5 h-5 text-amber-800" />
                <div>
                  <h3 className="font-serif font-bold text-stone-900 text-sm sm:text-base">
                    अनुक्रमणिका (Table of Contents)
                  </h3>
                  <p className="text-[13px] text-stone-500 font-devanagari">
                    १० शास्त्रीय अनुभाग • किसी भी अनुभाग पर क्लिक कर सीधे पहुँचें
                  </p>
                </div>
              </div>
              <button
                type="button" onClick={() => setIsTocDrawerOpen(false)}
                className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500 hover:text-stone-800 cursor-pointer"
                title="बंद करें"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="space-y-1.5 font-devanagari">
              {contentsList.map((item) => (
                <button
                  type="button" key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer flex items-center justify-between ${
                    activeTab === item.id
                      ? "bg-amber-100 text-amber-950 font-bold border-l-4 border-amber-700 shadow-2xs"
                      : "bg-[var(--veda-cream-150)] hover:bg-amber-50 text-stone-700 hover:text-stone-900"
                  }`}
                >
                  <span className="truncate">{item.title}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    {item.badge && (
                      <span className="text-[13px] font-bold text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                    <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
                  </div>
                </button>
              ))}
            </nav>

            {hasAllMantras && (
              <div className="pt-2 border-t border-amber-100">
                <button
                  type="button" onClick={() => {
                    setViewMode("hymns");
                    setIsTocDrawerOpen(false);
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-amber-800 hover:bg-amber-900 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{isHindi ? `समस्त ${articleData.allMantras.length} ऋचाओं का वाचन खोलें` : `Open all ${articleData.allMantras.length} verses`}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
