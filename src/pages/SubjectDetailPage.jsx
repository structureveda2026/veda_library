import { ReadingIntro, usePhone } from "../components/common/ResponsiveReading.jsx";
import templeBanner from "../assets/images/library/banners/banner-temple-hero.jpg";
import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate, useSearchParams, useLocation, Link } from "react-router-dom";
import SEO from "../components/common/SEO.jsx";
import GlobalLoading from "../components/common/GlobalLoading.jsx";
import Breadcrumb from "../components/library/Breadcrumb.jsx";
import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Sparkles,
  Home,
  CheckCircle2,
  Layers,
  FileText,
  User,
  Sun,
  Flame,
  Volume2,
  Search,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  Feather,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";
import ScriptureReaderView from "../components/common/ScriptureReaderView.jsx";
import VedicEntityImage from "../components/common/VedicEntityImage.jsx";
import { getMantraById, ALL_VEDIC_MANTRAS } from "../data/vedicMantrasData.js";
import { CATEGORIES_DATA } from "../data/templates/categoriesData.js";
import { SUBJECTS_DATA } from "../data/templates/subjectsData.js";
import { findNodeById } from "../data/vedaHierarchyTree.js";
import { ALL_CATEGORY_HIERARCHY_TREES } from "../data/granthaHierarchyTree.js";
import VedicLibraryService, {
  normalizeCategorySlugInput,
} from "../services/vedicLibraryService.js";
import {
  resolveLibraryImage,
  resolveSubjectBannerImage,
  handleImageError,
  DEFAULT_CARD_FALLBACK,
  DEFAULT_SANCTUM_FALLBACK,
} from "../lib/libraryMedia.js";
import {
  getScriptureReaderData,
  ALL_SCRIPTURE_READER_LIBRARY as SCRIPTURE_READER_LIBRARY,
} from "../data/scriptures/index.js";

// SCRIPTURE_READER_LIBRARY is imported from ../data/scriptures/index.js

function findHierarchyPath(nodes, targetId) {
  for (const node of nodes || []) {
    const nodeId = node.id || node.slug;
    if (node.id === targetId || node.slug === targetId) return [nodeId];
    const childPath = findHierarchyPath(node.children, targetId);
    if (childPath.length > 0) return [nodeId, ...childPath];
  }
  return [];
}

const KNOWN_SUBJECTS_METADATA = {
  // Puja & Rituals
  shaiva: {
    name: "शैव पूजन व रुद्राभिषेक",
    enName: "Shaiva Puja & Rudrabhisheka",
    eyebrow: "पूजा एवं अनुष्ठान • शुक्ल यजुर्वेद रुद्राष्टाध्यायी",
    intro:
      "शैव पूजन एवं रुद्राभिषेक भगवान् सदाशिव की आराधना का सर्वोच्च वैदिक अनुष्ठान है। इसमें शिवलिंग की प्रतिष्ठा, पंचामृत (दूध, दही, घी, शहद, खांड) से अभिषेक, यजुर्वेदीय रुद्राध्याय के ११ अनुवाकों का सस्वर पाठ, बिल्वपत्र समर्पण एवं कर्पूर नीराजन आरती का विधान है।",
    quickInfo: {
      type: "वैदिक अनुष्ठान (अभिषेक)",
      language: "वैदिक संस्कृत",
      chiefPriest: "याज्ञवल्क्य / काण्व परंपरा",
      mandalCount: "११ अनुवाक",
      suktaCount: "रुद्राष्टाध्यायी",
      chiefRishis: "महर्षि याज्ञवल्क्य",
    },
    overviewText:
      "शैव उपासना में शिवलिंग को निराकार परब्रह्म का साकार ज्योतिर्मय प्रतीक माना गया है। यजुर्वेद के १६वें अध्याय में वर्णित 'श्रीरुद्रम्' के मंत्रों से गंगाजल और पंचामृत की सतत धारा प्रवाहित करते हुए अभिषेक करने से समस्त दैहिक, दैविक और भौतिक तापों की शांति होती है।",
  },
  shodashopachara: {
    name: "षोडशोपचार पूजन विधान",
    enName: "Shodashopachara Puja Vidhi",
    eyebrow: "पूजा एवं अनुष्ठान • १६ पावन वैदिक उपचार",
    intro:
      "षोडशोपचार पूजन सनातन धर्म की सर्वाधिक प्रामाणिक देव-उपासना पद्धति है। इसमें परमात्मा को साक्षात् हृदय में विराजमान मानकर १. ध्यान-आवाहन, २. आसन, ३. पाद्य, ४. अर्घ्य, ५. आचमन, ६. स्नान, ७. वस्त्र, ८. यज्ञोपवीत, ९. गंध, १०. पुष्प, ११. धूप, १२. दीप, १३. नैवेद्य, १४. ताम्बूल, १५. आरती एवं १६. प्रदक्षिणा-पुष्पांजलि अर्पित की जाती है।",
    quickInfo: {
      type: "शास्त्रोक्त देव-पूजन पद्धति",
      language: "वैदिक संस्कृत",
      chiefPriest: "बौधायन / पारस्कर परंपरा",
      mandalCount: "१६ उपचार",
      suktaCount: "पुरुष सूक्त सम्मत",
      chiefRishis: "नारायण ऋषि, बौधायन",
    },
    overviewText:
      "षोडशोपचार पूजा ऋग्वेद के पुरुष सूक्त (१०.९०) और गृह्यसूत्रों के विधान पर आधारित है। यह केवल बाह्य कर्मकांड नहीं, अपितु जीवात्मा द्वारा परमात्मा के प्रति अपनी पांचों ज्ञानेंद्रियों, मन और बुद्धि को समर्पित करने की एक पूर्ण मनोवैज्ञानिक एवं आत्मिक साधना है।",
  },
  // 11 Upanishads
  "kena-upanishad": {
    name: "केनोपनिषद्",
    enName: "Kena Upanishad",
    eyebrow: "उपनिषद • सामवेद तलवकार / जैमिनीय शाखा",
    intro:
      "केनोपनिषद् सामवेद के तलवकार (जैमिनीय) ब्राह्मण का नवम प्रपाठक है। 'केनेषितं पतति प्रेषितं मनः' — किसके द्वारा प्रेरित होकर मन अपने विषयों की ओर दौड़ता है? इसमें यक्ष उपाख्यान और ब्रह्म की सर्वशक्तिमत्ता का प्रतिपादन है।",
    quickInfo: {
      type: "प्रधान उपनिषद (दशोपनिषद)",
      language: "वैदिक संस्कृत",
      chiefPriest: "उद्गातृ (Udgatri)",
      mandalCount: "४ खंड",
      suktaCount: "३४ मंत्र",
      chiefRishis: "तलवकार ऋषि, उमा हैमवती",
    },
    overviewText:
      "केनोपनिषद् में इंद्रियों और मन के प्रेरक परब्रह्म की जिज्ञासा से प्रारंभ होता है। 'श्रोत्रस्य श्रोत्रं मनसो मनो यद् वाचो ह वाचं स उ प्राणस्य प्राणः' — जो कानों का कान, मन का मन, वाणी की वाणी और प्राणों का प्राण है, वही ब्रह्म है। इसमें देवताओं के अहंकार को नष्ट करने वाला प्रसिद्ध यक्ष उपाख्यान भी वर्णित है।",
  },
  "prashna-upanishad": {
    name: "प्रश्नोपनिषद्",
    enName: "Prashna Upanishad",
    eyebrow: "उपनिषद • अथर्ववेद पिप्पलाद शाखा",
    intro:
      "प्रश्नोपनिषद् अथर्ववेद की पिप्पलाद शाखा का प्रमुख उपनिषद है। इसमें छह ऋषि-पुत्र महर्षि पिप्पलाद के पास जाकर सृष्टि, प्राण, मन, चेतना और ॐकार से संबंधित छह गहन प्रश्न पूछते हैं।",
    quickInfo: {
      type: "प्रधान उपनिषद (दशोपनिषद)",
      language: "वैदिक संस्कृत",
      chiefPriest: "ब्रह्मा (Brahma)",
      mandalCount: "६ प्रश्न",
      suktaCount: "६७ मंत्र",
      chiefRishis: "महर्षि पिप्पलाद",
    },
    overviewText:
      "प्रश्नोपनिषद् में छह जिज्ञासु — कबन्धी, भार्गव, कौसल्य, सौर्यायणि, सत्यकाम और सुकेशा — महर्षि पिप्पलाद से एक-एक प्रश्न पूछते हैं। इसमें प्राण और रयि द्वारा सृष्टि की उत्पत्ति, पंच प्राणों का शरीर में कार्य, स्वप्न व सुषुप्ति अवस्था, ॐकार उपासना का फल और षोडश कलाओं वाले पुरुष का निरूपण है।",
  },
  "taittiriya-upanishad": {
    name: "तैत्तिरीयोपनिषद्",
    enName: "Taittiriya Upanishad",
    eyebrow: "उपनिषद • कृष्ण यजुर्वेद तैत्तिरीय शाखा",
    intro:
      "तैत्तिरीयोपनिषद् कृष्ण यजुर्वेद की तैत्तिरीय शाखा का भाग है। इसमें शिक्षावल्ली (सत्यं वद धर्मं चर), ब्रह्मानन्दवल्ली (सत्यं ज्ञानमनन्तं ब्रह्म व पञ्चकोश विवेक) और भृगुवल्ली (अन्नं ब्रह्मेति व्यजानात्) सम्मिलित हैं।",
    quickInfo: {
      type: "प्रधान उपनिषद (दशोपनिषद)",
      language: "वैदिक संस्कृत",
      chiefPriest: "अध्वर्यु (Adhvaryu)",
      mandalCount: "३ वल्ली",
      suktaCount: "३१ अनुवाक",
      chiefRishis: "वरुण, भृगु, त्रिशंकु",
    },
    overviewText:
      "तैत्तिरीयोपनिषद् सनातन आचार-शास्त्र और ब्रह्मविद्या का अद्भुत संगम है। शिक्षावल्ली में प्राचीन दीक्षांत उपदेश (सत्य बोलो, धर्म का आचरण करो, स्वाध्याय में प्रमाद मत करो) है। ब्रह्मानन्दवल्ली में पञ्चकोश (अन्नमय, प्राणमय, मनोमय, विज्ञानमय, आनन्दमय) का विशद वर्णन है।",
  },
  "aitareya-upanishad": {
    name: "ऐतरेयोपनिषद्",
    enName: "Aitareya Upanishad",
    eyebrow: "उपनिषद • ऋग्वेद ऐतरेय आरण्यक",
    intro:
      "ऐतरेयोपनिषद् ऋग्वेद के ऐतरेय आरण्यक का भाग है। महर्षि महीदास ऐतरेय द्वारा साक्षात्कृत इस उपनिषद में सृष्टि रचना, आत्म-प्रवेश और ऋग्वेद का प्रसिद्ध महावाक्य 'प्रज्ञानं ब्रह्म' निहित है।",
    quickInfo: {
      type: "प्रधान उपनिषद (दशोपनिषद)",
      language: "वैदिक संस्कृत",
      chiefPriest: "होतृ (Hotri)",
      mandalCount: "३ अध्याय",
      suktaCount: "३३ मंत्र",
      chiefRishis: "महीदास ऐतरेय",
    },
    overviewText:
      "ऐतरेयोपनिषद् सृष्टि के प्रारंभ में केवल आत्मा के अस्तित्व से शुरू होता है: 'आत्मा वा इदमेक एवाग्र आसीन्नान्यत्किञ्चन मिषत्।' आत्मा ने लोकों, लोकपालों और मानव शरीर की रचना की और स्वयं उसमें ब्रह्मरंध्र से प्रवेश किया। तृतीय अध्याय में 'प्रज्ञानं ब्रह्म' महावाक्य की प्रतिष्ठा है।",
  },
  "shvetashvatara-upanishad": {
    name: "श्वेताश्वतरोपनिषद्",
    enName: "Shvetashvatara Upanishad",
    eyebrow: "उपनिषद • कृष्ण यजुर्वेद",
    intro:
      "श्वेताश्वतरोपनिषद् कृष्ण यजुर्वेद का अत्यंत महत्वपूर्ण उपनिषद है। इसमें ब्रह्म, जीव और माया (प्रकृति) के त्रिविध स्वरूप, ध्यान-योग की विधि और महेश्वर (रुद्र/शिव) के सगुण-निर्गुण रूप का अद्वितीय समन्वय है।",
    quickInfo: {
      type: "प्रधान उपनिषद (एकादश उपनिषद)",
      language: "वैदिक संस्कृत",
      chiefPriest: "अध्वर्यु (Adhvaryu)",
      mandalCount: "६ अध्याय",
      suktaCount: "११३ मंत्र",
      chiefRishis: "महर्षि श्वेताश्वतर",
    },
    overviewText:
      "श्वेताश्वतरोपनिषद् में ऋषि श्वेताश्वतर ब्रह्मवादियों की सभा में कारण-तत्व की मीमांसा करते हैं। इसमें अद्वैत वेदांत, सांख्य और योग का सुंदर समन्वय है। 'यस्य देवे परा भक्तिर्यथा देवे तथा गुरौ' — इस उपनिषद के अंतिम मंत्र में वैदिक साहित्य में सर्वप्रथम पराभक्ति का स्पष्ट उपदेश मिलता है।",
  },
  // Puranas
  "brahma-purana": {
    name: "ब्रह्म पुराण",
    enName: "Brahma Purana",
    eyebrow: "पुराण • आदि महापुराण",
    intro:
      "ब्रह्म पुराण को समस्त १८ महापुराणों में आदि पुराण माना जाता है। इसमें २४६ अध्याय और लगभग १०,००० श्लोक हैं। इसमें सृष्टि रचना, सूर्य उपासना और तीर्थों का विस्तार से वर्णन है।",
    quickInfo: {
      type: "आदि महापुराण (राजस)",
      language: "संस्कृत",
      chiefPriest: "व्यास परंपरा",
      mandalCount: "२४६ अध्याय",
      suktaCount: "१०,००० श्लोक",
      chiefRishis: "ब्रह्मा, व्यास, दक्ष",
    },
    overviewText:
      "ब्रह्म पुराण में पितामह ब्रह्मा द्वारा दक्ष प्रजापति को दिए गए उपदेशों का संकलन है। इसमें तीर्थ यात्रा, सदाचार, श्राद्ध कर्म और भगवान सूर्य तथा जगन्नाथ की महिमा का विशद आख्यान है।",
  },
  "padma-purana": {
    name: "पद्म पुराण",
    enName: "Padma Purana",
    eyebrow: "पुराण • द्वितीय विशालतम महापुराण",
    intro:
      "पद्म पुराण ५५,००० श्लोकों में संकलित अत्यंत विशाल एवं लोकप्रिय महापुराण है। यह पांच विशाल खंडों में विभक्त है। इसमें श्रीमद्भगवद्गीता महात्म्य और तीर्थ महिमा निहित है।",
    quickInfo: {
      type: "महापुराण (सात्विक)",
      language: "संस्कृत",
      chiefPriest: "व्यास परंपरा",
      mandalCount: "५ खंड",
      suktaCount: "५५,००० श्लोक",
      chiefRishis: "महर्षि वेदव्यास, सूत",
    },
    overviewText:
      "पद्म पुराण में कमल (पद्म) रूपी ब्रह्मांड का तात्विक विवेचन है। इसके उत्तर खंड में श्रीमद्भागवत महात्म्य, एकादशी व्रत कथाएँ और बदरिकाश्रम का वर्णन मिलता है।",
  },
  "brahmanda-purana": {
    name: "ब्रह्माण्ड पुराण",
    enName: "Brahmanda Purana",
    eyebrow: "पुराण • ब्रह्माण्ड सृष्टि विज्ञान",
    intro:
      "ब्रह्माण्ड पुराण में १२,००० श्लोक हैं। विश्वप्रसिद्ध श्री ललिता सहस्रनाम स्तोत्र और अध्यात्म रामायण इसी महापुराण के प्रसिद्ध अंश हैं।",
    quickInfo: {
      type: "महापुराण (राजस)",
      language: "संस्कृत",
      chiefPriest: "व्यास परंपरा",
      mandalCount: "३ भाग",
      suktaCount: "१२,००० श्लोक",
      chiefRishis: "अगस्त्य, हयग्रीव",
    },
    overviewText:
      "ब्रह्माण्ड पुराण में स्वर्ण अंड (हिरण्यगर्भ ब्रह्माण्ड) से सृष्टि रचना, भूगोल, खगोल और परशुराम चरित्र का अत्यंत प्रामाणिक और वैज्ञानिक विवरण मिलता है।",
  },
  "brahmavaivarta-purana": {
    name: "ब्रह्मवैवर्त पुराण",
    enName: "Brahmavaivarta Purana",
    eyebrow: "पुराण • राधा-कृष्ण लीलामृत",
    intro:
      "ब्रह्मवैवर्त पुराण में १८,००० श्लोक और चार खंड (ब्रह्म, प्रकृति, गणपति और श्रीकृष्ण जन्म खंड) हैं। इसमें श्री राधा-कृष्ण के गोलोक धाम का विशद वर्णन है।",
    quickInfo: {
      type: "महापुराण (राजस)",
      language: "संस्कृत",
      chiefPriest: "व्यास परंपरा",
      mandalCount: "४ खंड",
      suktaCount: "१८,००० श्लोक",
      chiefRishis: "नारायण, नारद",
    },
    overviewText:
      "ब्रह्मवैवर्त पुराण में ब्रह्म के विवर्त रूप में इस दृश्य जगत की व्याख्या है। गणपति खंड में गणेश जी के प्राकट्य और परशुराम-गणेश युद्ध की कथा प्रसिद्ध है।",
  },
  "agni-purana": {
    name: "अग्नि पुराण",
    enName: "Agni Purana",
    eyebrow: "पुराण • सनातन ज्ञान का विश्वकोश",
    intro:
      "अग्नि पुराण को पुराण साहित्य का एनसाइक्लोपीडिया माना जाता है। इसमें १५,४०० श्लोक और ३८३ अध्याय हैं। इसमें धनुर्वेद, आयुर्वेद, वास्तु, व्याकरण, ज्योतिष का अद्वितीय संकलन है।",
    quickInfo: {
      type: "महापुराण (राजस)",
      language: "संस्कृत",
      chiefPriest: "अग्नि देव",
      mandalCount: "३८३ अध्याय",
      suktaCount: "१५,४०० श्लोक",
      chiefRishis: "अग्नि, वसिष्ठ",
    },
    overviewText:
      "अग्नि देव द्वारा महर्षि वसिष्ठ को उपदिष्ट इस पुराण में धर्म, अर्थ, काम और मोक्ष के अतिरिक्त व्यावहारिक विज्ञानों का अमूल्य भंडार समाहित है।",
  },
  "bhavishya-purana": {
    name: "भविष्य पुराण",
    enName: "Bhavishya Purana",
    eyebrow: "पुराण • कालचक्र एवं भविष्य दर्शन",
    intro:
      "भविष्य पुराण में १४,५०० श्लोक और चार पर्व हैं। इसमें सूर्य उपासना, व्रत-त्योहार तथा प्रतिसर्ग पर्व में ऐतिहासिक व भावी घटनाओं का संकेत है।",
    quickInfo: {
      type: "महापुराण (राजस)",
      language: "संस्कृत",
      chiefPriest: "व्यास परंपरा",
      mandalCount: "४ पर्व",
      suktaCount: "१४,५०० श्लोक",
      chiefRishis: "सुमन्तु, शतानीक",
    },
    overviewText:
      "भविष्य पुराण में भगवान सूर्य के पूजन, मघा नक्षत्र और काल की गतियों का दार्शनिक निरूपण किया गया है।",
  },
  "varaha-purana": {
    name: "वराह पुराण",
    enName: "Varaha Purana",
    eyebrow: "पुराण • भगवान वराह उपदेश",
    intro:
      "वराह पुराण में १०,००० श्लोक और २१८ अध्याय हैं। भगवान श्रीहरि के वराह अवतार द्वारा पृथ्वी देवी के उद्धार और उन्हें दिए गए आध्यात्मिक उपदेशों का इसमें संकलन है।",
    quickInfo: {
      type: "महापुराण (सात्विक)",
      language: "संस्कृत",
      chiefPriest: "वराह भगवान",
      mandalCount: "२१८ अध्याय",
      suktaCount: "१०,००० श्लोक",
      chiefRishis: "वराह, धरणी",
    },
    overviewText:
      "वराह पुराण में मथुरा तीर्थ, गोवर्धन महिमा, श्राद्ध, दान और वैष्णव व्रतों का विस्तार से निरूपण किया गया है।",
  },
  "vamana-purana": {
    name: "वामन पुराण",
    enName: "Vamana Purana",
    eyebrow: "पुराण • वामन-बलि चरित्र",
    intro:
      "वामन पुराण में १०,००० श्लोक और ९५ अध्याय हैं। भगवान विष्णु के वामन अवतार, राजा बलि के यज्ञ और त्रिविक्रम स्वरूप का इसमें भव्य गान है।",
    quickInfo: {
      type: "महापुराण (राजस)",
      language: "संस्कृत",
      chiefPriest: "पुलस्त्य ऋषि",
      mandalCount: "९५ अध्याय",
      suktaCount: "१०,००० श्लोक",
      chiefRishis: "पुलस्त्य, नारद",
    },
    overviewText:
      "वामन पुराण में कुरुक्षेत्र, सरस्वती नदी और शिव-पार्वती विवाह प्रसंग का भी अत्यंत मनोहारी वर्णन प्राप्त होता है।",
  },
  "kurma-purana": {
    name: "कूर्म पुराण",
    enName: "Kurma Purana",
    eyebrow: "पुराण • ईश्वर गीता एवं ज्ञान",
    intro:
      "कूर्म पुराण में १७,००० श्लोक हैं। समुद्र मंथन के समय भगवान कच्छप (कूर्म) द्वारा दिए गए उपदेश तथा इसमें स्थित प्रसिद्ध 'ईश्वर गीता' अत्यंत महत्वपूर्ण है।",
    quickInfo: {
      type: "महापुराण (तामस / पाशुपत)",
      language: "संस्कृत",
      chiefPriest: "कूर्म अवतार",
      mandalCount: "२ भाग",
      suktaCount: "१७,००० श्लोक",
      chiefRishis: "इंद्रद्युम्न",
    },
    overviewText:
      "कूर्म पुराण में अद्वैत दर्शन, पाशुपत योग और ईश्वर गीता के माध्यम से भगवान शिव और विष्णु की तात्विक एकता का प्रतिपादन है।",
  },
  "matsya-purana": {
    name: "मत्स्य पुराण",
    enName: "Matsya Purana",
    eyebrow: "पुराण • प्रथम अवतार उपदेश",
    intro:
      "मत्स्य पुराण में १४,००० श्लोक और २९१ अध्याय हैं। प्रलय काल में भगवान मत्स्य द्वारा वैवस्वत मनु को दिए गए सृष्टि-विज्ञान, नौका यात्रा और राजधर्म का इसमें वर्णन है।",
    quickInfo: {
      type: "महापुराण (तामस)",
      language: "संस्कृत",
      chiefPriest: "मत्स्य भगवान",
      mandalCount: "२९१ अध्याय",
      suktaCount: "१४,००० श्लोक",
      chiefRishis: "मनु",
    },
    overviewText:
      "मत्स्य पुराण में वास्तु शास्त्र, मूर्ति कला, नगर निर्माण और नर्मदा परिक्रमा का प्राचीनतम प्रामाणिक विवरण उपलब्ध है।",
  },
  "linga-purana": {
    name: "लिंग पुराण",
    enName: "Linga Purana",
    eyebrow: "पुराण • ज्योतिर्लिंग व शैव दर्शन",
    intro:
      "लिंग पुराण में ११,००० श्लोक और १६३ अध्याय हैं। भगवान शिव के निराकार ज्योतिर्लिंग स्वरूप, लिंगोद्भव कथा, पंचाक्षर मंत्र और पाशुपत योग का इसमें वर्णन है।",
    quickInfo: {
      type: "महापुराण (तामस)",
      language: "संस्कृत",
      chiefPriest: "शैव परंपरा",
      mandalCount: "२ भाग",
      suktaCount: "११,००० श्लोक",
      chiefRishis: "सनत्कुमार, व्यास",
    },
    overviewText:
      "लिंग पुराण में भगवान ब्रह्मा और विष्णु के समक्ष ज्योतिर्मय स्तंभ के प्राकट्य और अष्टांग योग के गूढ़ रहस्यों का निरूपण है।",
  },
  "narada-purana": {
    name: "नारद पुराण",
    enName: "Narada Purana",
    eyebrow: "पुराण • वेदांग एवं व्रत महात्म्य",
    intro:
      "नारद पुराण में २५,००० श्लोक हैं। देवर्षि नारद और सनत्कुमारों के संवाद में समस्त छह वेदांगों और चारों वेदों का सार संक्षेप में निरूपित है।",
    quickInfo: {
      type: "महापुराण (सात्विक)",
      language: "संस्कृत",
      chiefPriest: "नारद मुनि",
      mandalCount: "२ भाग",
      suktaCount: "२५,००० श्लोक",
      chiefRishis: "नारद, सनत्कुमार",
    },
    overviewText:
      "नारद पुराण में अठारह महापुराणों की विषय-सूची और श्लोक संख्या का प्रामाणिक विवरण प्राप्त होता है।",
  },
};

function formatSlugToTitle(slug = "") {
  return slug
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase())
    .join(" ");
}

function generateDynamicSubjectData(category, subject) {
  // 1. Check if category has explicit subCategories in CATEGORIES_DATA
  const cat = CATEGORIES_DATA[category];
  const subCat = cat?.subCategories?.find(
    (sc) => (sc.slug || sc.id) === subject || (sc.slug || sc.id) === subject.toLowerCase(),
  );

  if (subCat) {
    return {
      categorySlug: category,
      subjectSlug: subject,
      name: subCat.name,
      enName: subCat.enName,
      eyebrow: `${cat.name || "वेद वांग्मय"} • ${subCat.enName}`,
      intro: subCat.desc || `${subCat.name} का प्रामाणिक एवं पावन संग्रह।`,
      overviewText: subCat.desc || `${subCat.name} (${subCat.enName}) सनातन वैदिक ज्ञान परंपरा का एक अत्यंत कल्याणकारी अंग है।`,
      quickInfo: {
        type: subCat.stats || "वैदिक मंत्र एवं स्तोत्र",
        language: "संस्कृत / हिन्दी",
        chiefPriest: subCat.priest || "प्रामाणिक वैदिक परंपरा",
        mandalCount: subCat.stats || "अध्याय / सूक्त",
        suktaCount: "संपूर्ण पाठ उपलब्ध",
        chiefRishis: "वैदिक ऋषि परंपरा",
      },
      structureCards: [
        { num: "१", title: "मूल पाठ", desc: `${subCat.name} का प्रामाणिक संस्करण` },
        { num: "२", title: "स्तोत्र व मंत्र", desc: "सस्वर उच्चारण एवं षडङ्ग विधान" },
        { num: "३", title: "साधना व फलश्रुति", desc: "जप विधि, मुहूर्त एवं कल्याणकारी प्रभाव" },
      ],
      availableTexts: [
        {
          title: `${subCat.name} — प्रामाणिक पाठ संग्रह`,
          desc: "सस्वर पाठ, जप विधि एवं अर्थ",
          slug: "mula-patha",
        },
      ],
      relatedGranthas: [],
    };
  }

  const known = KNOWN_SUBJECTS_METADATA[subject];
  if (known) {
    return {
      categorySlug: category,
      subjectSlug: subject,
      name: known.name,
      enName: known.enName,
      eyebrow: known.eyebrow,
      intro: known.intro,
      overviewText: known.overviewText,
      quickInfo: known.quickInfo,
      structureCards: [
        { num: "१", title: "मूल पाठ", desc: `${known.name} का प्रामाणिक पाठ` },
        { num: "२", title: "अध्याय / खंड", desc: "क्रमबद्ध विषयवार विभाजन" },
        {
          num: "३",
          title: "भाष्य व संदर्भ",
          desc: "शास्त्रीय व्याख्यान एवं अर्थ",
        },
      ],
      availableTexts: [
        {
          title: `${known.name} — प्रामाणिक पाठ`,
          desc: "शुद्ध देवनागरी पाठ एवं व्याख्या",
          slug: "mula-patha",
        },
      ],
      relatedGranthas: [],
    };
  }

  const enTitle = formatSlugToTitle(subject);
  let devTitle = enTitle;
  if (subject.endsWith("-upanishad")) {
    const base = formatSlugToTitle(subject.replace("-upanishad", ""));
    devTitle = `${base} उपनिषद`;
  } else if (subject.endsWith("-purana")) {
    const base = formatSlugToTitle(subject.replace("-purana", ""));
    devTitle = `${base} पुराण`;
  }

  const categoryMeta = {
    upanishad: {
      eyebrow: "उपनिषद • वेदांत ज्ञानकांड",
      type: "प्रधान उपनिषद (ज्ञानकांड)",
      desc: `${enTitle} सनातन ज्ञान परंपरा का सर्वोच्च उपनिषद ग्रंथ है। आत्मा, ब्रह्म और मोक्ष का साक्षात्कार कराने वाला प्रामाणिक ज्ञान।`,
    },
    purana: {
      eyebrow: "पुराण • सनातन विश्वकोश",
      type: "महापुराण",
      desc: `${enTitle} सनातन धर्म के इतिहास, दर्शन, भक्ति और संस्कृति का अमर विश्वकोश है।`,
    },
    itihasa: {
      eyebrow: "इतिहास • धर्म एवं संस्कृति",
      type: "इतिहास ग्रंथ",
      desc: `${enTitle} भारतीय संस्कृति का अमर इतिहास एवं धर्मग्रंथ है।`,
    },
    darshana: {
      eyebrow: "दर्शन • षड्दर्शन परंपरा",
      type: "दर्शन शास्त्र",
      desc: `${enTitle} भारतीय षड्दर्शन परंपरा का आधारभूत दार्शनिक ग्रंथ है।`,
    },
    veda: {
      eyebrow: "वेद • मूल श्रुति ज्ञान",
      type: "Veda (श्रुति)",
      desc: `${enTitle} वैदिक ज्ञान परंपरा का प्रमुख ग्रंथ-संग्रह है।`,
    },
  };

  const meta = categoryMeta[category] || {
    eyebrow: "वैदिक वांग्मय",
    type: "शास्त्र ग्रंथ",
    desc: `${enTitle} सनातन ज्ञान परंपरा का प्रामाणिक ग्रंथ है।`,
  };

  return {
    categorySlug: category,
    subjectSlug: subject,
    name: devTitle,
    enName: enTitle,
    eyebrow: meta.eyebrow,
    intro: meta.desc,
    overviewText: `${enTitle} सनातन ज्ञान परंपरा का अत्यंत महत्वपूर्ण अंग है। Veda Library में इसके उपलब्ध पाठ, अध्याय, श्लोक, विषय और अध्ययन सामग्री को व्यवस्थित रूप से explore किया जा सकता है।`,
    quickInfo: {
      type: meta.type,
      language: "संस्कृत (Sanskrit)",
      chiefPriest: "प्रामाणिक परंपरा",
      mandalCount: "अध्याय / खंड",
      suktaCount: "श्लोक / मंत्र",
      chiefRishis: "प्रामाणिक ऋषि परंपरा",
    },
    structureCards: [
      { num: "१", title: "मूल पाठ", desc: `${enTitle} का प्रामाणिक संस्करण` },
      { num: "२", title: "अध्याय / खंड", desc: "क्रमबद्ध विषयवार विभाजन" },
      {
        num: "३",
        title: "भाष्य व संदर्भ",
        desc: "शास्त्रीय व्याख्यान एवं अर्थ",
      },
    ],
    availableTexts: [
      {
        title: `${enTitle} — प्रथम खंड / अध्याय`,
        desc: "प्रामाणिक संस्कृत पाठ एवं भावार्थ",
        slug: "adhyaya-1",
      },
    ],
    relatedGranthas: [],
  };
}

const SUBJECT_KEY_MANTRAS_MAP = {
  rigveda: [
    "rv-1-1-1",
    "rv-3-62-10",
    "rv-7-59-12",
    "rv-10-90-1",
    "rv-10-129-1",
    "rv-10-191-2",
  ],
  yajurveda: ["vs-1-1", "vs-16-1", "vs-34-1", "vs-36-17", "vs-40-1"],
  "shukla-yajurveda": ["vs-1-1", "vs-16-1", "vs-34-1", "vs-36-17", "vs-40-1"],
  "krishna-yajurveda": ["ts-1-1-1", "yj-kr-1-1"],
  samaveda: ["sv-1-1-1", "sv-1-1-2", "sv-1-2-1", "sv-ch-1-1"],
  atharvaveda: [
    "av-1-1-1",
    "av-12-1-1",
    "av-12-1-12",
    "av-19-9-1",
    "av-19-9-14",
  ],
  "kena-upanishad": ["up-kena-1"],
  "katha-upanishad": ["up-katha-1-3-14"],
  "mandukya-upanishad": ["up-mandukya-1"],
  "chandogya-upanishad": ["up-chandogya-6-8-7", "sv-ch-1-1"],
  "brihadaranyaka-upanishad": ["up-brihad-1-4-10"],
  "isha-upanishad": ["vs-40-1"],
  "taittiriya-upanishad": ["up-tait-1-11", "yj-kr-1-1"],
  "aitareya-upanishad": ["up-ait-3-1-3"],
  "bhagavad-gita": ["bg-2-47", "bg-4-7", "bg-18-66"],
  mahabharata: ["bg-2-47", "bg-4-7", "bg-18-66"],
  "valmiki-ramayana": ["vr-aditya-hridaya"],
  yoga: ["ys-1-1", "ys-1-2"],
  vedanta: ["bs-1-1-1", "up-brihad-1-4-10", "up-chandogya-6-8-7"],
  // Mantra-Stotra & Deity Subjects (verified IDs from vedicMantrasData.js & MANTRAS_STOTRAS_LIST)
  shiva: ["m-01", "m-03", "stotra-rudrashtakam", "stotra-karpura-gauram", "rv-7-59-12", "vs-16-1"],
  shaiva: ["m-01", "m-03", "stotra-rudrashtakam", "vs-16-1", "rv-7-59-12"],
  rudrabhisheka: ["m-01", "stotra-rudrashtakam", "vs-16-1", "rv-7-59-12"],
  vishnu: ["m-05", "stotra-vishnu-dhyana", "stotra-achyutashtakam", "stotra-madhurashtakam", "rv-10-90-1"],
  devi: ["m-04", "rv-khila-shri-sukta", "stotra-mahishasura-1", "rv-10-125-1"],
  durga: ["stotra-mahishasura-1", "rv-10-125-1"],
  lakshmi: ["m-04", "rv-khila-shri-sukta"],
  gayatri: ["m-02", "rv-3-62-10", "stotra-saraswati-vandana"],
  saraswati: ["stotra-saraswati-vandana", "rv-10-125-1", "m-02"],
  ganesh: ["ganapati-mula-mantra"],
  surya: ["m-06", "vr-aditya-hridaya", "rv-3-62-10"],
  hanuman: [],
};

function collectMantraIdsFromNode(node, idSet) {
  if (!node) return;
  if (node.mantraId) idSet.add(node.mantraId);
  if (node.children && Array.isArray(node.children)) {
    node.children.forEach((c) => collectMantraIdsFromNode(c, idSet));
  }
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
  "परम दार्शनिक सूक्त": { hi: "परम दार्शनिक सूक्त", en: "Supreme Philosophical Suktas" },
  "विश्व एकता सूक्त": { hi: "विश्व एकता सूक्त", en: "Universal Unity Suktas" },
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

/**
 * Canonical 5-Pillar Metadata Resolver
 * Extracts or synthesizes the 5 foundational Vedic pillars:
 * 1. Veda (वेद / श्रुति परंपरा)
 * 2. Shakha (शाखा / Recension)
 * 3. Rishi (ऋषि / Seer-Sage)
 * 4. Chhandas (छन्द / Sacred Metre)
 * 5. Devata (देवता / Presiding Deity)
 */
function resolve5Pillars(subject = "", category = "", subjectData = {}, isHindi = true) {
  const s = (subject || "").toLowerCase();
  const q = subjectData?.quickInfo || {};

  let veda = isHindi ? (q.type || q.veda || "वैदिक श्रुति परंपरा") : (q.enType || q.enVeda || "Vedic Shruti Tradition");
  let shakha = isHindi ? (q.shakha || "प्रामाणिक शाखा") : (q.enShakha || "Traditional recension");
  let rishi = isHindi ? (q.chiefRishis || "परंपरागत वैदिक महर्षि") : (q.enChiefRishis || "Traditional Vedic Seers");
  let chhandas = isHindi ? (q.chhandas || "गायत्री, त्रिष्टुप्, अनुष्टुप्") : (q.enChhandas || "Gayatri, Trishtup, Anushtup");
  let devata = isHindi ? (q.devata || "अग्नि, इन्द्र, सविता") : (q.enDevata || "Agni, Indra, Savita");

  if (s.includes("rigveda")) {
    veda = isHindi ? "ऋग्वेद संहिता (प्रधान श्रुति)" : "Rigveda Samhita (Primary Shruti)";
    shakha = isHindi ? "शाकल शाखा (२१ शाखाओं में मुख्य पाठ)" : "Shakala Shakha (Primary recension of 21 shakhas)";
    rishi = isHindi ? "मधुच्छन्दा, विश्वामित्र, वसिष्ठ, अत्रि, भारद्वाज" : "Madhuchhanda, Vishvamitra, Vasishtha, Atri, Bharadvaja";
    chhandas = isHindi ? "गायत्री, त्रिष्टुप्, जगती, अनुष्टुप्" : "Gayatri, Trishtup, Jagati, Anushtup";
    devata = isHindi ? "अग्नि (प्रथम सूक्त), इन्द्र, सोम, वरुण, सविता" : "Agni (1st Sukta), Indra, Soma, Varuna, Savita";
  } else if (s.includes("yajurveda")) {
    veda = isHindi ? "यजुर्वेद संहिता (यज्ञीय कर्मकाण्ड)" : "Yajurveda Samhita (Liturgical Corpus)";
    shakha = isHindi ? "माध्यन्दिन वाजसनेयी (शुक्ल) व तैत्तिरीय (कृष्ण)" : "Madhyandina Vajasaneyi (Shukla) & Taittiriya (Krishna)";
    rishi = isHindi ? "महर्षि याज्ञवल्क्य, वैशम्पायन, तित्तिरि" : "Maharshi Yajnavalkya, Vaishampayana, Tittiri";
    chhandas = isHindi ? "त्रिष्टुप्, बृहती, गायत्री, पंक्ति" : "Trishtup, Brihati, Gayatri, Pankti";
    devata = isHindi ? "प्रजापति, अग्नि, वायु, सूर्य, रुद्र" : "Prajapati, Agni, Vayu, Surya, Rudra";
  } else if (s.includes("samaveda")) {
    veda = isHindi ? "सामवेद संहिता (गान व उपासना परंपरा)" : "Samaveda Samhita (Liturgical Chanting)";
    shakha = isHindi ? "कौथुम, राणायनीय, जैमिनीय (तलवकार)" : "Kauthuma, Ranayaniya, Jaiminiya (Talavakara)";
    rishi = isHindi ? "महर्षि जैमिनि, सुधन्वा, सुकर्मा" : "Maharshi Jaimini, Sudhanva, Sukarma";
    chhandas = isHindi ? "गायत्री, बृहती, जगती (सामगान छंद)" : "Gayatri, Brihati, Jagati (Samachhandas)";
    devata = isHindi ? "इन्द्र, सविता, अग्नि, सोम देव" : "Indra, Savita, Agni, Soma";
  } else if (s.includes("atharvaveda")) {
    veda = isHindi ? "अथर्ववेद संहिता (ब्रह्मवेद व जीवन विज्ञान)" : "Atharvaveda Samhita (Brahmaveda & Wisdom)";
    shakha = isHindi ? "शौनक शाखा एवं पैप्पलाद शाखा" : "Shaunaka & Paippalada Shakhas";
    rishi = isHindi ? "महर्षि अथर्वा, अङ्गिरा, भृगु" : "Maharshi Atharva, Angiras, Bhrigu";
    chhandas = isHindi ? "अनुष्टुप्, त्रिष्टुप्, जगती, विराट्" : "Anushtup, Trishtup, Jagati, Virat";
    devata = isHindi ? "परब्रह्म, काल, पृथिवी, रुद्र, व्रात्य" : "Supreme Brahman, Kala, Prithvi, Rudra, Vratya";
  } else if (s.includes("gita") || s.includes("bhagavad")) {
    veda = isHindi ? "महाभारत भीष्मपर्व (स्मृति-प्रस्थान)" : "Mahabharata Bhishma Parva (Smriti-Prasthana)";
    shakha = isHindi ? "श्रीमद्भगवद्गीता (१८ अध्याय, ७०० श्लोक)" : "Shrimad Bhagavad Gita (18 Chapters, 700 Verses)";
    rishi = isHindi ? "महर्षि कृष्ण द्वैपायन वेदव्यास" : "Maharshi Krishna Dvaipayana Vedavyasa";
    chhandas = isHindi ? "अनुष्टुप् (प्रधान) एवं त्रिष्टुप्" : "Anushtup (Primary) & Trishtup";
    devata = isHindi ? "श्रीकृष्ण (पुरुषोत्तम परब्रह्म)" : "Lord Krishna (Purushottama Parabrahman)";
  } else if (s.includes("bhagavata")) {
    veda = isHindi ? "श्रीमद्भागवत महापुराण (पुराण-संहिता)" : "Shrimad Bhagavata Mahapurana (Purana Samhita)";
    shakha = isHindi ? "द्वादश स्कन्ध (३३५ अध्याय, १८,००० श्लोक)" : "12 Skandhas (335 Chapters, 18,000 Verses)";
    rishi = isHindi ? "महर्षि वेदव्यास (वक्ता: शुकदेव जी)" : "Maharshi Vedavyasa (Speaker: Shukadeva)";
    chhandas = isHindi ? "अनुष्टुप्, त्रिष्टुप्, वसन्ततिलका" : "Anushtup, Trishtup, Vasantatilaka";
    devata = isHindi ? "भगवान् श्रीकृष्ण / श्रीहरि नारायण" : "Lord Krishna / Shri Hari Narayana";
  } else if (s.includes("ramayana")) {
    veda = isHindi ? "वाल्मीकीय रामायण (आदिकाव्य)" : "Valmiki Ramayana (Adikavya)";
    shakha = isHindi ? "सप्तकाण्ड (२४,००० श्लोक)" : "7 Kandas (24,000 Verses)";
    rishi = isHindi ? "आदिकवि महर्षि वाल्मीकि" : "Adikavi Maharshi Valmiki";
    chhandas = isHindi ? "अनुष्टुप् (मा निषाद प्रतिष्ठां...)" : "Anushtup (Ma Nishada Pratishtham...)";
    devata = isHindi ? "मर्यादा पुरुषोत्तम प्रभु श्रीराम" : "Maryada Purushottama Lord Shri Rama";
  } else if (s.includes("upanishad") || category === "upanishad") {
    veda = isHindi ? (q.veda || "वेदान्त श्रुति (ज्ञानकाण्ड)") : (q.enVeda || "Vedanta Shruti (Jnanakanda)");
    shakha = isHindi ? (q.shakha || "संहिता-ब्राह्मण शाखा") : (q.enShakha || "Samhita-Brahmana Shakha");
    rishi = isHindi ? (q.chiefRishis || "याज्ञवल्क्य, पिप्पलाद, उद्दालक आरुणि") : (q.enChiefRishis || "Yajnavalkya, Pippalada, Uddalaka Aruni");
    chhandas = isHindi ? "अनुष्टुप्, त्रिष्टुप् एवं गद्यात्मक मन्त्र" : "Anushtup, Trishtup & Prose Mantras";
    devata = isHindi ? "निर्गुण-सगुण परब्रह्म परमात्मा" : "Nirguna-Saguna Supreme Brahman";
  } else if (subjectData?.rishis && Array.isArray(subjectData.rishis)) {
    const rList = (!isHindi && subjectData.enRishis && subjectData.enRishis.length === subjectData.rishis.length)
      ? subjectData.enRishis
      : subjectData.rishis;
    rishi = rList
      .slice(0, 3)
      .map((r) => (typeof r === "string" ? r : (isHindi ? r.name : (r.enName || r.name))))
      .join(", ");
  }

  return { veda, shakha, rishi, chhandas, devata };
}

export default function SubjectDetailPage({
  onOpenSearch,
  overrideCategory,
  overrideSubject,
} = {}) {
  const params = useParams();
  const location = useLocation();
  const slug =
    overrideSubject ??
    params.slug ??
    params.subject ??
    params.subcategorySlug ??
    "rigveda";
  const pathLower = location.pathname.toLowerCase();
  const inferredCategory = pathLower.startsWith("/library/purana")
    ? "purana"
    : pathLower.startsWith("/library/itihasa")
      ? "itihasa"
      : pathLower.startsWith("/library/darshana")
        ? "darshana"
        : pathLower.startsWith("/library/upanishad")
          ? "upanishad"
          : pathLower.startsWith("/library/samhita")
            ? "samhita"
            : "veda";
  const rawCategory =
    overrideCategory ?? params.category ?? params.categorySlug ?? inferredCategory;
  const normalizedCategory = normalizeCategorySlugInput(rawCategory);
  const category = normalizedCategory;
  const isVedaHierarchyCategory = ["veda", "samhita"].includes(category);
  const isMantraStotraBranchCategory = ["mantra", "stotra", "mantra-stotra"].includes(
    normalizedCategory,
  );
  let subject = slug;
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { isHindi, isEnglish } = useLanguage();
  const phone = usePhone();
  const usePanels = phone && subject === "shiva-purana";
  const [anchor, setAnchor] = useState(() => window.location.hash.slice(1));

  useEffect(() => {
    const update = () => setAnchor(window.location.hash.slice(1));
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const [drillPath, setDrillPath] = useState([]);
  const [filterType, setFilterType] = useState("all");
  const [localSearch, setLocalSearch] = useState("");
  const [granthaFilterType, setGranthaFilterType] = useState("all");
  const [granthaSearch, setGranthaSearch] = useState("");
  const [textSearch, setTextSearch] = useState("");
  const [liveData, setLiveData] = useState(null);
  const [vedaLoading, setVedaLoading] = useState(false);
  const [liveBranchData, setLiveBranchData] = useState(null);
  const [branchLoading, setBranchLoading] = useState(false);

  useEffect(() => {
    setDrillPath([]);
    setFilterType("all");
    setLocalSearch("");
    setGranthaFilterType("all");
    setGranthaSearch("");
    setTextSearch("");
    setLiveData(null);
    setLiveBranchData(null);
    setVedaLoading(isVedaHierarchyCategory);

    let isMounted = true;
    if (isMantraStotraBranchCategory) {
      setBranchLoading(true);
      VedicLibraryService.getBranchWithItems(normalizedCategory, subject)
        .then((res) => {
          if (isMounted) {
            setLiveBranchData(res || { branch: null, items: [], isLive: false });
            setBranchLoading(false);
          }
        })
        .catch(() => {
          if (isMounted) {
            setLiveBranchData({ branch: null, items: [], isLive: false });
            setBranchLoading(false);
          }
        });
    } else {
      setBranchLoading(false);
      // Call getVedaBySlug for scripture categories (veda, purana, itihasa, upanishad, darshana)
      VedicLibraryService.getVedaBySlug(subject)
        .then((res) => {
          if (isMounted) {
            setVedaLoading(false);
          }
          if (isMounted && res?.isLive) {
            if (
              res.isLive ||
              res.subjectData?.subjectSlug === subject ||
              res.treeNode?.id === subject ||
              res.treeNode?.slug === subject
            ) {
              setLiveData(res);
            } else {
              setLiveData(null);
            }
          }
        })
        .catch(() => {
          if (isMounted) {
            setLiveData(null);
            setVedaLoading(false);
          }
        });
    }

    return () => {
      isMounted = false;
    };
  }, [normalizedCategory, isMantraStotraBranchCategory, subject]);

  const key = `${category}/${subject}`;
  const isLiveDataValid =
    liveData?.subjectData &&
    (liveData.isLive ||
      liveData.subjectData.subjectSlug === subject ||
      liveData.subjectData.id === subject);

  let subjectData = null;
  if (isMantraStotraBranchCategory) {
    const branch = liveBranchData?.branch;
    const branchItems = liveBranchData?.items || [];
    const branchTitleEn =
      branch?.enName || branch?.name || formatSlugToTitle(subject);
    const branchTitleHi = branch?.name || branchTitleEn;
    const branchDescHi =
      branch?.desc ||
      `${branchTitleHi} से जुड़े प्रामाणिक मंत्र, स्तोत्र, षडङ्ग विधान एवं साधना विधि संग्रह।`;
    const branchDescEn =
      branch?.enDesc ||
      branch?.desc ||
      `Authentic ${branchTitleEn} mantras, stotras, Vedic canons, and Sadhana guides.`;
    const uniqueRishisHi = Array.from(
      new Set(
        branchItems
          .map((it) => it.canonAnga?.rishi?.hi || it.canonAnga?.rishi?.en)
          .filter(Boolean),
      ),
    );
    const uniqueRishisEn = Array.from(
      new Set(
        branchItems
          .map((it) => it.canonAnga?.rishi?.en || it.canonAnga?.rishi?.hi)
          .filter(Boolean),
      ),
    );
    const uniqueChhandasHi = Array.from(
      new Set(
        branchItems
          .map((it) => it.canonAnga?.chhandas?.hi || it.canonAnga?.chhandas?.en)
          .filter(Boolean),
      ),
    );
    const uniqueChhandasEn = Array.from(
      new Set(
        branchItems
          .map((it) => it.canonAnga?.chhandas?.en || it.canonAnga?.chhandas?.hi)
          .filter(Boolean),
      ),
    );
    const uniqueDeitiesHi = Array.from(
      new Set(
        [
          branch?.deity,
          ...branchItems.map((it) => it.deity?.hi || it.deity?.en),
        ].filter(Boolean),
      ),
    );
    const uniqueDeitiesEn = Array.from(
      new Set(
        [
          branch?.deity,
          ...branchItems.map((it) => it.deity?.en || it.deity?.hi),
        ].filter(Boolean),
      ),
    );

    const catEyebrowHi =
      normalizedCategory === "stotra"
        ? "स्तोत्र शाखा • पावन स्तुति संग्रह"
        : normalizedCategory === "mantra"
          ? "मंत्र शाखा • वैदिक जप संग्रह"
          : "मंत्र एवं स्तोत्र शाखा";
    const catEyebrowEn =
      normalizedCategory === "stotra"
        ? "STOTRA BRANCH • SACRED HYMNS"
        : normalizedCategory === "mantra"
          ? "MANTRA BRANCH • VEDIC CHANTS"
          : "MANTRA & STOTRA BRANCH";

    subjectData = {
      categorySlug: normalizedCategory,
      subjectSlug: subject,
      name: branchTitleHi,
      enName: branchTitleEn,
      eyebrow: catEyebrowHi,
      enEyebrow: catEyebrowEn,
      intro: branchDescHi,
      enIntro: branchDescEn,
      overviewText: branchDescHi,
      enOverviewText: branchDescEn,
      imageKey: branch?.imageKey || "",
      resolvedImageUrl: branch?.resolvedImageUrl || "",
      featuredImage: branch?.featuredImage || "",
      quickInfo: {
        type:
          normalizedCategory === "stotra"
            ? "स्तोत्र एवं स्तुति संग्रह"
            : normalizedCategory === "mantra"
              ? "वैदिक एवं पौराणिक मंत्र"
              : "मंत्र एवं स्तोत्र संग्रह",
        enType:
          normalizedCategory === "stotra"
            ? "Stotra & Hymn Corpus"
            : normalizedCategory === "mantra"
              ? "Vedic & Sacred Mantras"
              : "Mantra & Stotra Corpus",
        shakha:
          branch?.stats ||
          (branchItems.length > 0
            ? `${branchItems.length} पावन पाठ उपलब्ध`
            : "देवता उपासना शाखा"),
        enShakha:
          branch?.enStats ||
          (branchItems.length > 0
            ? `${branchItems.length} Sacred Texts`
            : `${branchTitleEn} Branch`),
        chiefRishis: uniqueRishisHi.slice(0, 3).join(", ") || "वैदिक महर्षि एवं आचार्य",
        enChiefRishis: uniqueRishisEn.slice(0, 3).join(", ") || "Vedic Rishis & Acharyas",
        chhandas: uniqueChhandasHi.slice(0, 3).join(", ") || "गायत्री, अनुष्टुप्, पञ्चचामर",
        enChhandas: uniqueChhandasEn.slice(0, 3).join(", ") || "Gayatri, Anushtup & Classical Metres",
        devata: uniqueDeitiesHi.slice(0, 3).join(", ") || branch?.deity || branchTitleHi,
        enDevata: uniqueDeitiesEn.slice(0, 3).join(", ") || branch?.deity || branchTitleEn,
      },
      rishis: uniqueRishisHi.length > 0 ? uniqueRishisHi : undefined,
      enRishis: uniqueRishisEn.length > 0 ? uniqueRishisEn : undefined,
      devatas: uniqueDeitiesHi.length > 0 ? uniqueDeitiesHi : undefined,
      enDevatas: uniqueDeitiesEn.length > 0 ? uniqueDeitiesEn : undefined,
      availableTexts: [],
      relatedGranthas: [],
    };
  } else if (isLiveDataValid) {
    subjectData = liveData.subjectData;
  } else if (isVedaHierarchyCategory) {
    subjectData = {
      categorySlug: category,
      subjectSlug: subject,
      name: "",
      enName: "",
      rishis: [],
      devatas: [],
      availableTexts: [],
      relatedGranthas: [],
    };
  } else if (SUBJECTS_DATA[key]) {
    subjectData = SUBJECTS_DATA[key];
  } else if (SUBJECTS_DATA[subject]) {
    subjectData = SUBJECTS_DATA[subject];
  } else if (isVedaHierarchyCategory && subject === "rigveda") {
    subjectData = SUBJECTS_DATA["veda/rigveda"];
  } else {
    subjectData = generateDynamicSubjectData(category, subject);
  }

  const pillars = useMemo(
    () => resolve5Pillars(subject, category, subjectData, isHindi),
    [subject, category, subjectData, isHindi],
  );

  const catData =
    CATEGORIES_DATA[normalizedCategory] ||
    CATEGORIES_DATA[rawCategory.toLowerCase()] ||
    CATEGORIES_DATA[category] ||
    CATEGORIES_DATA["veda"];

  // Find root node in corresponding hierarchy tree
  const categoryTree =
    isVedaHierarchyCategory
      ? { children: liveData?.treeNode ? [liveData.treeNode] : [] }
      : ALL_CATEGORY_HIERARCHY_TREES[category] || null;

  const fallbackNode = categoryTree
    ? categoryTree.children?.find(
        (v) => v.id === subject || v.slug === subject,
      ) || {
        id: subject,
        slug: subject,
        name: subjectData.name,
        enName: subjectData.enName,
        children: [],
      }
    : {
        id: subject,
        slug: subject,
        name: subjectData.name,
        enName: subjectData.enName,
        children: [],
      };

  const currentVedaNode = isVedaHierarchyCategory
    ? liveData?.isLive ? liveData.treeNode : null
    : fallbackNode;

  const requestedSub = searchParams.get("sub");
  useEffect(() => {
    if (!isVedaHierarchyCategory) return;
    setDrillPath(
      requestedSub
        ? findHierarchyPath(currentVedaNode?.children, requestedSub)
        : [],
    );
  }, [requestedSub, isVedaHierarchyCategory, subject, liveData?.treeNode]);

  const updateDrillPath = (nextPathOrUpdater, { replace = false } = {}) => {
    const nextPath =
      typeof nextPathOrUpdater === "function"
        ? nextPathOrUpdater(drillPath)
        : nextPathOrUpdater;
    setDrillPath(nextPath);
    if (!isVedaHierarchyCategory) return;

    const nextParams = new URLSearchParams(searchParams);
    if (nextPath.length > 0) {
      nextParams.set("sub", nextPath[nextPath.length - 1]);
    } else {
      nextParams.delete("sub");
    }
    setSearchParams(nextParams, { replace });
  };

  // Resolve active drill down node within the subject
  let activeNode = currentVedaNode;
  const drillNodesPath = [];

  if (currentVedaNode && drillPath.length > 0) {
    for (const pathId of drillPath) {
      if (activeNode && activeNode.children) {
        const found = activeNode.children.find(
          (c) => c.id === pathId || c.slug === pathId,
        );
        if (found) {
          drillNodesPath.push(found);
          activeNode = found;
        }
      }
    }
  }

  const allCurrentCards = activeNode?.children || [];

  // Extract available filter categories from active node children
  const availableTypes = Array.from(
    new Set(
      allCurrentCards
        .map((c) => {
          if (c.badge) return c.badge;
          if (c.name.includes("संहिता")) return "संहिता";
          if (c.name.includes("ब्राह्मण")) return "ब्राह्मण";
          if (c.name.includes("आरण्यक")) return "आरण्यक";
          if (c.name.includes("उपनिषद")) return "उपनिषद";
          if (c.name.includes("सूत्र") || c.name.includes("प्रातिशाख्य"))
            return "सूत्र ग्रंथ";
          if (c.name.includes("सूक्त")) return "सूक्त";
          if (c.mantraId || c.name.includes("मंत्र")) return "वेदमंत्र";
          return null;
        })
        .filter(Boolean),
    ),
  );

  const displayBranchCards = allCurrentCards.filter((branch) => {
    if (filterType !== "all") {
      const bType = branch.badge || "";
      const matchesType =
        bType.includes(filterType) ||
        branch.name.includes(filterType) ||
        (branch.desc && branch.desc.includes(filterType));
      if (!matchesType) return false;
    }
    if (localSearch.trim()) {
      const q = localSearch.toLowerCase().trim();
      const matchesQuery =
        branch.name.toLowerCase().includes(q) ||
        (branch.enName && branch.enName.toLowerCase().includes(q)) ||
        (branch.desc && branch.desc.toLowerCase().includes(q)) ||
        (branch.stats && branch.stats.toLowerCase().includes(q));
      if (!matchesQuery) return false;
    }
    return true;
  });

  const allRelatedGranthas = subjectData.relatedGranthas || [];
  const availableGranthaTypes = Array.from(
    new Set(allRelatedGranthas.map((g) => g.type).filter(Boolean)),
  );

  // Once a Veda division is selected, its hierarchy is the content source.
  // Do not mix in the subject-wide sample reader or key mantras at that level.
  const canShowVedaBranchContent = !isVedaHierarchyCategory;
  const scriptureReader = canShowVedaBranchContent && !isVedaHierarchyCategory
    ? subjectData?.scripture ||
      getScriptureReaderData(subject) ||
      SCRIPTURE_READER_LIBRARY[subject]
    : null;

  const displayRelatedGranthas = (canShowVedaBranchContent ? allRelatedGranthas : []).filter((g) => {
    if (granthaFilterType !== "all" && g.type !== granthaFilterType) {
      return false;
    }
    if (granthaSearch.trim()) {
      const q = granthaSearch.toLowerCase().trim();
      const matches =
        (g.name && g.name.toLowerCase().includes(q)) ||
        (g.enName && g.enName.toLowerCase().includes(q)) ||
        (g.type && g.type.toLowerCase().includes(q)) ||
        (g.enType && g.enType.toLowerCase().includes(q)) ||
        (g.author && g.author.toLowerCase().includes(q)) ||
        (g.enAuthor && g.enAuthor.toLowerCase().includes(q)) ||
        (g.desc && g.desc.toLowerCase().includes(q)) ||
        (g.enDesc && g.enDesc.toLowerCase().includes(q));
      if (!matches) return false;
    }
    return true;
  });

  const allAvailableTexts = canShowVedaBranchContent
    ? subjectData.availableTexts || []
    : [];
  const displayAvailableTexts = allAvailableTexts.filter((t) => {
    if (textSearch.trim()) {
      const q = textSearch.toLowerCase().trim();
      return (
        (t.title && t.title.toLowerCase().includes(q)) ||
        (t.enTitle && t.enTitle.toLowerCase().includes(q)) ||
        (t.desc && t.desc.toLowerCase().includes(q)) ||
        (t.enDesc && t.enDesc.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const liveBranchItems = useMemo(
    () => (isMantraStotraBranchCategory ? liveBranchData?.items || [] : []),
    [isMantraStotraBranchCategory, liveBranchData],
  );

  // Collect and resolve key mantras associated with this subject
  const associatedMantras = useMemo(() => {
    if (!canShowVedaBranchContent) return [];

    const idSet = new Set();
    const mapped = SUBJECT_KEY_MANTRAS_MAP[subject] || [];
    mapped.forEach((id) => idSet.add(id));

    collectMantraIdsFromNode(currentVedaNode, idSet);

    (subjectData?.availableTexts || []).forEach((t) => {
      if (t.mantraId) idSet.add(t.mantraId);
    });

    (subjectData?.relatedGranthas || []).forEach((g) => {
      if (g.mantraId) idSet.add(g.mantraId);
    });

    if (["rigveda", "yajurveda", "samaveda", "atharvaveda"].includes(subject)) {
      ALL_VEDIC_MANTRAS.filter((m) => m.vedaId === subject)
        .slice(0, 8)
        .forEach((m) => idSet.add(m.id));
    }

    const liveSlugSet = new Set(
      liveBranchItems.map((it) => String(it.slug || "").toLowerCase()).filter(Boolean),
    );

    return Array.from(idSet)
      .map((id) => getMantraById(id))
      .filter(Boolean)
      .filter(
        (m) => !m.slug || !liveSlugSet.has(String(m.slug).toLowerCase()),
      );
  }, [
    canShowVedaBranchContent,
    subject,
    currentVedaNode,
    subjectData,
    liveBranchItems,
  ]);

  const totalMantraSectionCount = liveBranchItems.length + associatedMantras.length;

  const handleBranchCardClick = (branch) => {
    if (branch.nodeType === "INFO") return;
    const hasMantraChildren = (branch.children || []).some(
      (child) => child.mantraId || ["MANTRA", "VERSE"].includes(String(child.nodeType || "").toUpperCase()),
    );
    const isSukta =
      String(branch.nodeType || "").toUpperCase() === "SUKTA" ||
      Boolean(branch.mantraId) ||
      hasMantraChildren;
    if (isSukta) {
      navigate(`/library/${category}/${subject}/${branch.slug || branch.id}`);
    } else if (branch.children && branch.children.length > 0) {
      updateDrillPath((prev) => [...prev, branch.id]);
      const el = document.getElementById("structure");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (branch.mantraId && !isVedaHierarchyCategory) {
      navigate(`/library/mantra/${branch.mantraId}`);
    } else {
      const targetSlug = branch.slug || branch.id;
      navigate(`/library/${category}/${subject}/${targetSlug}`);
    }
  };

  // Dynamic SEO metadata calculation (Document Section 11 & Section 4)
  const seoTitle = isHindi
    ? drillNodesPath.length > 0
      ? `${drillNodesPath.map((n) => n.name).join(" — ")} | ${subjectData.name} (${subjectData.enName}) — ${catData.name} | Veda Library`
      : `${subjectData.name} (${subjectData.enName}) — ${catData.name} विवरण एवं संहिता शाखा | Veda Library`
    : drillNodesPath.length > 0
      ? `${drillNodesPath.map((n) => n.enName || n.name).join(" — ")} | ${subjectData.enName || subjectData.name} — ${catData.enName || catData.name} | Veda Library`
      : `${subjectData.enName || subjectData.name} — ${catData.enName || catData.name} | Veda Library`;

  const seoDescription = (
    isHindi
      ? `${subjectData.name} (${subjectData.enName}) — ${catData.name} के अंतर्गत शाखाएँ, संहिता, ब्राह्मण, आरण्यक, उपनिषद एवं सूक्त संग्रह। ${subjectData.description || subjectData.introText || ""}`
      : `${subjectData.enName || subjectData.name} — ${catData.enName || catData.name} branches, texts and Vedic literature. ${subjectData.enDesc || subjectData.enIntro || ""}`
  )
    .trim()
    .slice(0, 160);

  const canonicalPath =
    drillNodesPath.length > 0
      ? `/library/${category}/${subject}?sub=${drillNodesPath[drillNodesPath.length - 1].id || drillNodesPath[drillNodesPath.length - 1].slug}`
      : `/library/${category}/${subject}`;

  const breadcrumbElements = [
    {
      "@type": "ListItem",
      position: 1,
      name: isHindi ? "होम" : "Home",
      item: "https://library.vedastructure.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: isHindi ? "वेद लाइब्रेरी" : "Veda Library",
      item: "https://library.vedastructure.com/library",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: isHindi ? catData.name : (catData.enName || catData.name),
      item: `https://library.vedastructure.com/library/${category}`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: isHindi ? subjectData.name : (subjectData.enName || subjectData.name),
      item: `https://library.vedastructure.com/library/${category}/${subject}`,
    },
  ];

  if (drillNodesPath.length > 0) {
    drillNodesPath.forEach((node, index) => {
      breadcrumbElements.push({
        "@type": "ListItem",
        position: 5 + index,
        name: isHindi ? node.name : (node.enName || node.name),
        item: `https://library.vedastructure.com/library/${category}/${subject}?sub=${node.id || node.slug}`,
      });
    });
  }

  const jsonLdSchema = [
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbElements,
    },
    {
      "@type": "ItemPage",
      name: seoTitle,
      headline: `${subjectData.name} (${subjectData.enName})`,
      description: seoDescription,
      url: `https://library.vedastructure.com${canonicalPath}`,
      inLanguage: ["hi", "en", "sa"],
      isPartOf: {
        "@type": "WebSite",
        name: "Veda Library",
        url: "https://library.vedastructure.com/",
      },
      mainEntity: {
        "@type": "CreativeWork",
        name: subjectData.name,
        alternateName: subjectData.enName,
        description: subjectData.description || subjectData.introText,
        genre: catData.name,
        inLanguage: ["hi", "en", "sa"],
        publisher: {
          "@type": "Organization",
          name: "Veda Library",
          url: "https://library.vedastructure.com/",
        },
      },
    },
  ];

  if (isVedaHierarchyCategory && vedaLoading && !liveData?.isLive) {
    return <GlobalLoading label={isHindi ? "वेद सामग्री लोड हो रही है…" : "Loading Veda content…"} />;
  }

  if (isVedaHierarchyCategory && !liveData?.isLive) {
    return (
      <div className="grid min-h-[60vh] place-items-center bg-[var(--veda-cream-100)] px-4 py-12 text-[var(--veda-ink-900)]">
        <section className="max-w-lg rounded-2xl border border-[#E3D3B3] bg-[var(--veda-surface)] p-8 text-center shadow-xs" role={vedaLoading ? "status" : "alert"}>
          <h1 className="font-serif text-2xl font-bold text-[var(--veda-red-800)]">
            {vedaLoading
              ? (isHindi ? "वेद डेटा लोड हो रहा है…" : "Loading Veda content…")
              : (isHindi ? "यह पाठ उपलब्ध नहीं है" : "This text is unavailable")}
          </h1>
          {!vedaLoading && (
            <p className="mt-2 text-sm leading-6 text-[#6B5A4A]">
              {isHindi
                ? "वेदों की सूची से कोई दूसरा पाठ चुनें।"
                : "Choose another text from the Veda catalogue."}
            </p>
          )}
          <Link to="/library/veda" className="mt-5 min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[var(--veda-red-800)] text-white px-5 py-2.5 text-sm font-bold hover:bg-[var(--veda-red-900)] transition-colors">
            {isHindi ? "सभी वेद देखें" : "Back to Vedas"}
          </Link>
        </section>
      </div>
    );
  }

  const isEmptyPuranaOrItihasa =
    (category === "purana" || category === "itihasa") &&
    !isLiveDataValid &&
    !SUBJECTS_DATA[key] &&
    !SUBJECTS_DATA[subject];

  if (isEmptyPuranaOrItihasa) {
    return (
      <div className="grid min-h-[65vh] place-items-center bg-[var(--veda-cream-100)] px-4 py-12 text-[var(--veda-ink-900)]">
        <section className="max-w-lg rounded-2xl border border-[#E3D3B3] bg-[var(--veda-surface)] p-8 text-center shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-full bg-[var(--veda-cream-100)] border border-[#E3D3B3] text-[var(--veda-red-800)] flex items-center justify-center mx-auto">
            <BookOpen className="w-6 h-6" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--veda-red-800)]">
            {isHindi ? "यह पाठ उपलब्ध नहीं है" : "This text is unavailable"}
          </h1>
          <p className="text-sm leading-relaxed text-[#6B5A4A]">
            {isHindi
              ? "पुराण और इतिहास की सूची से कोई दूसरा ग्रंथ चुनें।"
              : "Choose another scripture from the Purana and Itihasa catalogue."}
          </p>
          <div className="pt-2">
            <Link
              to="/puranas"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white px-5 py-2.5 text-sm font-bold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{isHindi ? "पुराण एवं इतिहास पर लौटें" : "Back to Puranas & Epics"}</span>
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const tabs = [
    { id: "overview", en: "Overview", hi: "अवलोकन" },
    ...(!isMantraStotraBranchCategory && (!usePanels || subjectData.structureCards)
      ? [{ id: "structure", en: "Structure", hi: "संरचना" }]
      : []),
    ...((totalMantraSectionCount > 0 || isMantraStotraBranchCategory)
      ? [
          {
            id: "key-mantras",
            en: isMantraStotraBranchCategory ? "Branch Items" : "Key Mantras",
            hi: isMantraStotraBranchCategory ? "शाखा के पाठ" : "प्रमुख मंत्र",
          },
        ]
      : []),
    ...(usePanels && scriptureReader ? [{ id: "scripture-reader", en: "Read", hi: "पाठ" }] : []),
    ...(allAvailableTexts.length > 0
      ? [{ id: "browse-texts", en: "Browse Texts", hi: "ग्रंथ देखें" }]
      : []),
    ...((subjectData.rishis || subjectData.devatas || subjectData.deities)
      ? [{ id: "rishi-&-devata", en: "Rishi & Devata", hi: "ऋषि एवं देवता" }]
      : []),
    ...(subjectData.articles
      ? [{ id: "articles", en: "Articles", hi: "आलेख" }]
      : []),
    ...(allRelatedGranthas.length > 0
      ? [{ id: "related-grantha", en: "Related Grantha", hi: "संबंधित ग्रंथ" }]
      : []),
  ];
  const activeTab = tabs.find((item) => item.id === anchor)?.id || "overview";
  const showPanel = (id) => !usePanels || activeTab === id;
  const panelProps = (id) => usePanels
    ? { role: "tabpanel", "aria-labelledby": "subject-tab-" + id, tabIndex: 0 }
    : {};

  return (
    <div className="bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)]">
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonical={canonicalPath}
        schema={jsonLdSchema}
        keywords={[
          subjectData.name,
          subjectData.enName,
          catData.name,
          catData.enName,
          "संहिता",
          "शाखा",
          "ब्राह्मण",
          "आरण्यक",
          "उपनिषद",
          "Veda Library",
        ]}
      />
      {/* Breadcrumb + Image 2 Style Parchment Hero */}
      <section className="reading-hero relative overflow-hidden bg-[var(--veda-cream-100)] border-b border-[#E3D3B3]">
        <div className="absolute inset-0 z-0 pointer-events-none md:left-[45%]">
          <img
            src={subject === "shiva-purana" ? templeBanner : resolveSubjectBannerImage(subject, normalizedCategory, subjectData)}
            onError={handleImageError(DEFAULT_SANCTUM_FALLBACK)}
            alt={`${subjectData.name} (${subjectData.enName}) — ${catData.name} | Veda Library`}
            className="w-full h-full object-cover object-right"
          />
          <div
            className="hidden md:block absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #FEF7E7 0%, rgba(254,247,231,0.92) 28%, rgba(254,247,231,0) 50%)",
            }}
          />
          {/* Mobile: light dark scrim matching Home hero */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/52 via-black/42 to-black/58 md:hidden" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 py-4 md:py-8 min-h-[195px] md:min-h-0 flex flex-col justify-center">
          <Breadcrumb
            items={[
              { label: isHindi ? "होम" : "Home", path: "/" },
              { label: isHindi ? "वेद लाइब्रेरी" : "Library", path: "/library" },
              { label: isHindi ? catData.name : catData.enName, path: `/library/${category}` },
              ...(drillPath.length === 0
                ? [{ label: isHindi ? subjectData.name : (subjectData.enName || subjectData.name) }]
                : [
                    {
                      label: isHindi ? subjectData.name : (subjectData.enName || subjectData.name),
                      onClick: () => updateDrillPath([], { replace: true }),
                    },
                    ...drillNodesPath.map((node, index) => ({
                      label: isHindi ? node.name : (node.enName || node.name),
                      onClick:
                        index === drillNodesPath.length - 1
                          ? undefined
                          : () => updateDrillPath(drillPath.slice(0, index + 1), { replace: true }),
                    })),
                  ]),
            ]}
          />

          <div className="max-w-2xl md:w-[53%]">
            <h1 className="font-serif text-[26px] sm:text-[42px] font-bold text-[var(--veda-cream-50)] md:text-[var(--veda-red-800)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] md:drop-shadow-none leading-[1.2] md:leading-[1.15]">
              {isHindi ? subjectData.name : (subjectData.enName || subjectData.name)}
            </h1>
            {isHindi && subjectData.enName && (
              <p className="font-serif text-[16px] sm:text-[22px] font-bold text-[#FCE8B8] md:text-[var(--veda-ink-900)] drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)] md:drop-shadow-none mt-1">
                {subjectData.enName}
              </p>
            )}
            {(isHindi
              ? subjectData.intro || subjectData.overviewText
              : subjectData.enIntro || subjectData.enOverviewText) && (
              <ReadingIntro className="text-[13.5px] sm:text-[15px] text-white/95 md:text-[var(--veda-ink-700)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] md:drop-shadow-none mt-1.5 md:mt-2 leading-snug md:leading-relaxed max-w-xl">
                {isHindi
                  ? subjectData.intro || subjectData.overviewText
                  : subjectData.enIntro || subjectData.enOverviewText}
              </ReadingIntro>
            )}

            {/* Real Stats Strip */}
            <div className="mt-4 grid grid-cols-2 sm:inline-flex sm:flex-wrap items-stretch rounded-[12px] border border-[#E3D3B3] bg-[var(--veda-surface)]/95 shadow-[0_1px_2px_rgba(60,30,10,0.06)] sm:divide-x divide-[#E3D3B3]">
              <div className="flex items-center gap-2.5 px-4 py-2.5">
                <BookOpen className="w-4 h-4 text-[#B8893A] shrink-0" />
                <div>
                  <span className="block text-[14px] font-bold text-[var(--veda-ink-900)] leading-tight">
                    {displayBranchCards.length || allCurrentCards.length || "—"}
                  </span>
                  <span className="block text-[12px] text-[#6B5A4A]">
                    {isHindi ? "विभाग / प्रकार" : "Divisions"}
                  </span>
                </div>
              </div>
              <div className="border-l border-[#E3D3B3] sm:border-l-0 flex items-center gap-2.5 px-4 py-2.5">
                <Layers className="w-4 h-4 text-[#B8893A] shrink-0" />
                <div>
                  <span className="block text-[14px] font-bold text-[var(--veda-ink-900)] leading-tight">
                    {totalMantraSectionCount || displayAvailableTexts.length || "—"}
                  </span>
                  <span className="block text-[12px] text-[#6B5A4A]">
                    {isHindi ? "मंत्र / ग्रंथ" : "Mantras & Texts"}
                  </span>
                </div>
              </div>
              <div className="col-span-2 border-t border-[#E3D3B3] sm:border-t-0 flex items-center gap-2.5 px-4 py-2.5">
                <User className="w-4 h-4 text-[#B8893A] shrink-0" />
                <div>
                  <span className="block text-[14px] font-bold text-[var(--veda-ink-900)] leading-tight truncate max-w-[240px] sm:max-w-[140px]">
                    {pillars.rishi || "—"}
                  </span>
                  <span className="block text-[12px] text-[#6B5A4A]">
                    {isHindi ? "ऋषि परंपरा" : "Rishi Lineage"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subject 5-Pillar Canonical Metadata Strip (Veda, Shakha, Rishi, Chhandas, Devata) */}
      <div className="bg-[var(--veda-cream-100)] border-b border-[#E3D3B3] py-4 px-4 sm:px-6 lg:px-8 shadow-xs">
        <h2 className="md:hidden font-serif text-lg font-bold mb-2">{isHindi ? "मुख्य तथ्य" : "Quick facts"}</h2>
        <div className="quick-facts max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 text-xs">
          {/* Pillar 1: Veda */}
          <div className="p-3.5 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-2xs transition-[color,background-color,border-color,box-shadow,transform] duration-200 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[13px] font-bold uppercase tracking-wider text-[#6B5A4A]">
                  {isHindi ? "१. वेद • Veda" : "1. Veda • Shruti"}
                </span>
                <BookOpen className="w-3.5 h-3.5 text-[var(--veda-gold-500)] group-hover:scale-110 transition-transform" />
              </div>
              <span className="font-bold text-[var(--veda-ink-900)] text-xs sm:text-sm block leading-snug">
                {pillars.veda}
              </span>
            </div>
            <span className="text-[13px] text-[#6B5A4A] mt-1 font-devanagari">
              {isHindi ? "मूल श्रुति वांग्मय" : "Primary Shruti Corpus"}
            </span>
          </div>

          {/* Pillar 2: Shakha */}
          <div className="p-3.5 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-2xs transition-[color,background-color,border-color,box-shadow,transform] duration-200 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[13px] font-bold uppercase tracking-wider text-[#6B5A4A]">
                  {isHindi ? "२. शाखा • Shakha" : "2. Shakha • Recension"}
                </span>
                <Layers className="w-3.5 h-3.5 text-[var(--veda-gold-500)] group-hover:scale-110 transition-transform" />
              </div>
              <span className="font-bold text-[var(--veda-ink-900)] text-xs sm:text-sm block leading-snug truncate" title={pillars.shakha}>
                {pillars.shakha}
              </span>
            </div>
            <span className="text-[13px] text-[#6B5A4A] mt-1 font-devanagari">
              {isHindi ? "प्रामाणिक परम्परा पाठ" : "Traditional text"}
            </span>
          </div>

          {/* Pillar 3: Rishi */}
          <div className="p-3.5 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-2xs transition-[color,background-color,border-color,box-shadow,transform] duration-200 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[13px] font-bold uppercase tracking-wider text-[#6B5A4A]">
                  {isHindi ? "३. ऋषि • Rishi" : "3. Rishi • Seer-Sage"}
                </span>
                <User className="w-3.5 h-3.5 text-[var(--veda-gold-500)] group-hover:scale-110 transition-transform" />
              </div>
              <span className="font-bold text-[var(--veda-ink-900)] text-xs sm:text-sm block leading-snug truncate" title={pillars.rishi}>
                {pillars.rishi}
              </span>
            </div>
            <span className="text-[13px] text-[#6B5A4A] mt-1 font-devanagari">
              {isHindi ? "मन्त्रदृष्टा आचार्य" : "Seer-Sage & Masters"}
            </span>
          </div>

          {/* Pillar 4: Chhandas */}
          <div className="p-3.5 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-2xs transition-[color,background-color,border-color,box-shadow,transform] duration-200 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[13px] font-bold uppercase tracking-wider text-[#6B5A4A]">
                  {isHindi ? "४. छन्द • Chhandas" : "4. Chhandas • Metre"}
                </span>
                <Feather className="w-3.5 h-3.5 text-[var(--veda-gold-500)] group-hover:scale-110 transition-transform" />
              </div>
              <span className="font-bold text-[var(--veda-ink-900)] text-xs sm:text-sm block leading-snug truncate" title={pillars.chhandas}>
                {pillars.chhandas}
              </span>
            </div>
            <span className="text-[13px] text-[#6B5A4A] mt-1 font-devanagari">
              {isHindi ? "स्वर-मात्रा छन्दोबद्ध" : "Metrical & Tonal Form"}
            </span>
          </div>

          {/* Pillar 5: Devata */}
          <div className="p-3.5 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-2xs transition-[color,background-color,border-color,box-shadow,transform] duration-200 flex flex-col justify-between group col-span-2 sm:col-span-1">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[13px] font-bold uppercase tracking-wider text-[#6B5A4A]">
                  {isHindi ? "५. देवता • Devata" : "5. Devata • Presiding Deity"}
                </span>
                <Sun className="w-3.5 h-3.5 text-[var(--veda-gold-500)] group-hover:scale-110 transition-transform" />
              </div>
              <span className="font-bold text-[var(--veda-ink-900)] text-xs sm:text-sm block leading-snug truncate" title={pillars.devata}>
                {pillars.devata}
              </span>
            </div>
            <span className="text-[13px] text-[#6B5A4A] mt-1 font-devanagari">
              {isHindi ? "उपास्य देव सत्ता" : "Presiding Divinity"}
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Sub-Navigation */}
      <div className="sticky top-[56px] z-30 bg-[var(--veda-surface)]/95 backdrop-blur-md border-b border-[#E3D3B3] px-4 sm:px-6 py-2 overflow-x-auto scrollbar-none touch-pan-x">
        <div aria-label={isHindi ? "विषय" : "Sections"} role={usePanels ? "tablist" : "navigation"} className="max-w-[1200px] mx-auto flex items-center gap-2 text-xs font-semibold">
          {tabs.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              id={`subject-tab-${tab.id}`}
              role={usePanels ? "tab" : undefined}
              aria-controls={usePanels && activeTab === tab.id ? tab.id : undefined}
              aria-selected={usePanels ? activeTab === tab.id : undefined}
              tabIndex={usePanels && activeTab !== tab.id ? -1 : 0}
              onClick={() => { if (usePanels) setAnchor(tab.id); }}
              onKeyDown={(event) => {
                if (!usePanels) return;
                const index = tabs.indexOf(tab);
                const offsets = { ArrowLeft: -1, ArrowRight: 1, Home: -index, End: tabs.length - index - 1 };
                if (!Object.hasOwn(offsets, event.key)) return;
                event.preventDefault();
                const next = tabs[(index + offsets[event.key] + tabs.length) % tabs.length];
                const link = document.getElementById("subject-tab-" + next.id);
                link.focus();
                link.click();
              }}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg whitespace-nowrap transition-colors flex items-center justify-center ${
                (usePanels ? activeTab === tab.id : tab.id === "key-mantras")
                  ? "text-white bg-[var(--veda-red-800)] font-bold border border-[var(--veda-red-800)] inline-flex items-center gap-1.5"
                  : "text-[#6B5A4A] hover:text-[var(--veda-red-800)] hover:bg-[var(--veda-cream-100)]"
              }`}
            >
              {tab.id === "key-mantras" ? (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-[var(--veda-gold-500)] inline" />
                  <span>
                    {isHindi
                      ? `${tab.hi} (${totalMantraSectionCount})`
                      : `${tab.en} (${totalMantraSectionCount})`}
                  </span>
                </>
              ) : (
                isHindi ? tab.hi : tab.en
              )}
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-6 sm:space-y-10">
        {/* 6. Overview (Section 6) */}
        {showPanel("overview") && (
        <section {...panelProps("overview")}
          id="overview"
          className="bg-[var(--veda-surface)] px-3.5 sm:px-8 py-5 sm:py-8 rounded-xl sm:rounded-2xl border border-[#E3D3B3] shadow-xs"
        >
          <h2 className="font-serif text-2xl font-bold text-[var(--veda-ink-900)] mb-3">
            {isHindi ? `${subjectData.name} के बारे में` : `About ${subjectData.enName || subjectData.name}`}
          </h2>
          <ReadingIntro lines={4} className="text-sm text-[#6B5A4A] font-devanagari leading-relaxed">
            {isHindi ? subjectData.overviewText : (subjectData.enOverviewText || subjectData.overviewText)}
          </ReadingIntro>
        </section>
        )}

        {/* 7. Explore Structure & Shakhas (Section 7) */}
        {isVedaHierarchyCategory && currentVedaNode ? (
          <section id="structure" className="scroll-mt-24">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[var(--veda-ink-900)]">
                  {drillPath.length === 0
                    ? (isHindi
                        ? `${subjectData.name} के प्रमुख प्रकार, शाखाएँ एवं वांग्मय`
                        : `Key Types, Branches & Literature of ${subjectData.enName || subjectData.name}`)
                    : (isHindi ? activeNode.name : (activeNode.enName || activeNode.name))}
                </h2>
                <p className="text-xs sm:text-sm text-[#6B5A4A] font-devanagari mt-1">
                  {drillPath.length === 0
                    ? (isHindi
                        ? `क्लाइंट द्वारा निर्धारित प्रामाणिक विभाजन के अनुसार किसी भी शाखा या प्रकार पर क्लिक करें (${displayBranchCards.length} प्रकार उपलब्ध)`
                        : `Browse branches and divisions (${displayBranchCards.length} available)`)
                    : (isHindi
                        ? `${activeNode.name} — नीचे दिए गए उप-प्रकार व ग्रंथ (${displayBranchCards.length} उपलब्ध)`
                        : `${activeNode.enName || activeNode.name} — Sub-divisions and texts (${displayBranchCards.length} available)`)}
                </p>
              </div>

              {drillPath.length > 0 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateDrillPath([], { replace: true })}
                    className="text-xs font-bold text-[var(--veda-ink-900)] hover:text-[var(--veda-red-800)] underline cursor-pointer"
                  >
                    {isHindi ? "मूल प्रकारों पर लौटें" : "Reset to main branches"}
                  </button>
                </div>
              )}
            </div>

            {/* Breadcrumb / Back Bar when drilled down */}
            {drillPath.length > 0 && (
              <div className="mb-6 p-4 rounded-2xl bg-[var(--veda-cream-150)] border border-[#E3D3B3] flex flex-wrap items-center justify-between gap-3 shadow-xs">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      updateDrillPath((prev) => prev.slice(0, -1), {
                        replace: true,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--veda-surface)] hover:bg-stone-100 text-[var(--veda-ink-900)] font-bold text-xs border border-[#E3D3B3] shadow-xs transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                    <span>{isHindi ? "पीछे जाएं" : "Back"}</span>
                  </button>

                  <span className="text-stone-300">|</span>

                  <button
                    type="button"
                    onClick={() => updateDrillPath([], { replace: true })}
                    className="font-bold text-[var(--veda-ink-900)] hover:text-[var(--veda-red-800)] hover:underline cursor-pointer"
                  >
                    {isHindi ? `${currentVedaNode.name} (मुख्य प्रकार)` : `${currentVedaNode.enName || currentVedaNode.name} (Main Types)`}
                  </button>

                  {drillNodesPath.map((node, index) => {
                    const isLast = index === drillNodesPath.length - 1;
                    return (
                      <React.Fragment key={node.id || index}>
                        <span className="text-[var(--veda-gold-500)]">›</span>
                        {isLast ? (
                          <span className="font-bold text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white px-2.5 py-0.5 rounded-md border border-[var(--veda-red-800)]">
                            {isHindi ? node.name : (node.enName || node.name)}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              updateDrillPath(drillPath.slice(0, index + 1), {
                                replace: true,
                              })
                            }
                            className="text-[#6B5A4A] hover:text-[var(--veda-ink-900)] hover:underline cursor-pointer"
                          >
                            {isHindi ? node.name : (node.enName || node.name)}
                          </button>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-semibold text-[#6B5A4A]">
                    {isHindi
                      ? `स्तर ${drillPath.length + 1} • ${displayBranchCards.length} उपलब्ध`
                      : `Level ${drillPath.length + 1} • ${displayBranchCards.length} available`}
                  </span>
                </div>
              </div>
            )}

            {/* Dynamic Filter & Search Toolbar */}
            {allCurrentCards.length > 1 && (
              <div className="mb-6 p-3 sm:p-4 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                {/* Type Filter Chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none text-xs">
                  <span className="text-[#6B5A4A] mr-1 flex items-center gap-1 text-[13px] font-semibold">
                    <Filter className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                    <span>{isHindi ? "फ़िल्टर:" : "Filter:"}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setFilterType("all")}
                    className={`px-3 py-1.5 rounded-full text-xs transition-colors cursor-pointer whitespace-nowrap ${
                      filterType === "all"
                        ? "bg-[var(--veda-red-800)] text-white font-bold shadow-xs border border-[var(--veda-red-800)]"
                        : "bg-[var(--veda-cream-150)] text-[#6B5A4A] hover:bg-stone-100 border border-[#E3D3B3]"
                    }`}
                  >
                    {isHindi ? `सभी (${allCurrentCards.length})` : `All (${allCurrentCards.length})`}
                  </button>
                  {availableTypes.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setFilterType(t)}
                      className={`px-3 py-1.5 rounded-full text-xs transition-colors cursor-pointer whitespace-nowrap ${
                        filterType === t
                          ? "bg-[var(--veda-red-800)] text-white font-bold shadow-xs border border-[var(--veda-red-800)]"
                          : "bg-[var(--veda-cream-150)] text-[#6B5A4A] hover:bg-stone-100 border border-[#E3D3B3]"
                      }`}
                    >
                      {TYPE_TRANSLATIONS[t]
                        ? (isHindi ? TYPE_TRANSLATIONS[t].hi : TYPE_TRANSLATIONS[t].en)
                        : (!isHindi && BADGE_MAP[t] ? BADGE_MAP[t] : t)}
                    </button>
                  ))}
                </div>

                {/* Local Quick Search */}
                <div className="relative min-w-[200px] sm:min-w-[240px]">
                  <Search className="w-3.5 h-3.5 text-[var(--veda-gold-500)] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    placeholder={isHindi ? "इस स्तर में खोजें..." : "Search in this level..."}
                    className="w-full pl-8 pr-7 py-1.5 rounded-xl text-xs bg-[var(--veda-surface)] border border-[#E3D3B3] focus:border-[var(--veda-gold-500)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25 placeholder:text-[#6B5A4A]/60 font-devanagari text-[var(--veda-ink-900)]"
                  />
                  {localSearch && (
                    <button
                      type="button"
                      onClick={() => setLocalSearch("")}
                      className="p-1 text-[#6B5A4A] hover:text-[var(--veda-ink-900)] absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* If zero results matched the filter */}
            {displayBranchCards.length === 0 ? (
              <div className="p-6 sm:p-8 text-center bg-[var(--veda-surface)] rounded-[12px] border border-[#E3D3B3] shadow-xs space-y-3">
                <p className="font-serif text-lg font-bold text-[var(--veda-ink-900)]">
                  {isHindi
                    ? "चयनित फ़िल्टर के अनुसार कोई ग्रंथ या मंत्र नहीं मिला।"
                    : "No scripture or text found matching the selected filter."}
                </p>
                <p className="text-xs text-[#6B5A4A] font-devanagari">
                  {isHindi
                    ? "कृपया फ़िल्टर रीसेट करें या भिन्न कीवर्ड द्वारा खोजें।"
                    : "Please reset filter or try a different keyword."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilterType("all");
                    setLocalSearch("");
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--veda-red-800)] text-white text-xs font-bold shadow-xs hover:bg-[var(--veda-red-900)] transition-colors cursor-pointer"
                >
                  {isHindi ? "फ़िल्टर रीसेट करें" : "Reset Filter"}
                </button>
              </div>
            ) : (
              /* Hierarchical Branch Cards Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {displayBranchCards.map((branch, idx) => {
                  const localFallback = isVedaHierarchyCategory
                    ? null
                    : findNodeById(branch.id || branch.slug)?.node;
                  const imgSrc = resolveLibraryImage(
                    [branch.resolvedImageUrl, branch.imageKey, branch.featuredImage],
                    branch.enName || branch.name,
                    branch.badge,
                    DEFAULT_CARD_FALLBACK,
                  );
                  const hasChildren =
                    branch.children && branch.children.length > 0;
                  const isInfoCard = branch.nodeType === "INFO";
                  const displayPriest = isHindi
                    ? branch.priest
                    : (branch.enPriest || localFallback?.enPriest || branch.priest);
                  const displayBadge = isHindi
                    ? branch.badge
                    : (BADGE_MAP[branch.badge] || (localFallback?.badge && BADGE_MAP[localFallback.badge]) || branch.badge);
                  const displayName = isHindi
                    ? branch.name
                    : (branch.enName || localFallback?.enName || branch.name);
                  const displayDesc = isHindi
                    ? branch.desc
                    : (branch.enDesc || localFallback?.enDesc || branch.desc);
                  const displayStats = isHindi
                    ? branch.stats
                    : (branch.enStats || localFallback?.enStats || branch.stats);

                  return (
                    <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                      key={branch.id || idx}
                      onClick={isInfoCard ? undefined : () => handleBranchCardClick(branch)}
                      aria-disabled={isInfoCard || undefined}
                      className={`group flex flex-col bg-[var(--veda-surface)] rounded-[12px] border border-[#E3D3B3] shadow-xs transition-[color,background-color,border-color,box-shadow,transform] duration-300 overflow-hidden ${
                        isInfoCard
                          ? "cursor-default"
                          : "hover:shadow-sm hover:border-[var(--veda-gold-500)] cursor-pointer"
                      }`}
                    >
                      <div className="relative aspect-16/9 overflow-hidden bg-stone-900">
                        <img
                          src={imgSrc}
                          onError={handleImageError(DEFAULT_CARD_FALLBACK)}
                          alt={`${branch.name} (${branch.enName || ""}) — ${subjectData.name} | Veda Library`}
                          className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                        {displayPriest && (
                          <span className="absolute bottom-2 left-2.5 text-[13px] font-bold text-white bg-black/50 px-2 py-0.5 rounded backdrop-blur-xs">
                            {displayPriest}
                          </span>
                        )}
                        {branch.badge ? (
                          <span className="absolute top-2.5 right-2.5 text-[13px] font-bold bg-[var(--veda-red-800)] text-white border border-[var(--veda-red-800)] px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                            <span>{displayBadge}</span>
                            {hasChildren && (
                              <span>({branch.children.length})</span>
                            )}
                          </span>
                        ) : hasChildren ? (
                          <span className="absolute top-2.5 right-2.5 text-[13px] font-bold bg-[var(--veda-red-800)] text-white border border-[var(--veda-red-800)] px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                            <Layers className="w-3 h-3 text-[var(--veda-ink-900)]" />
                            <span>
                              {isHindi
                                ? `${branch.children.length} उप-प्रकार / शाखाएँ`
                                : `${branch.children.length} Sub-branches`}
                            </span>
                          </span>
                        ) : null}
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif text-base sm:text-lg font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] transition-colors leading-snug">
                              {displayName}
                            </h3>
                            {branch.enName && isHindi && !branch.name.toLowerCase().includes(branch.enName.toLowerCase()) && (
                              <span className="text-[13px] font-semibold px-2 py-0.5 rounded bg-[var(--veda-cream-150)] text-[#6B5A4A] border border-[#E3D3B3] shrink-0 max-w-[130px] truncate text-right">
                                {branch.enName}
                              </span>
                            )}
                          </div>
                          {displayDesc && (
                            <p className="text-xs text-[#6B5A4A] font-devanagari mt-2 line-clamp-2 leading-relaxed">
                              {displayDesc}
                            </p>
                          )}
                          {displayStats && (
                            <p className="text-[13px] text-[#8A5A00] mt-2 font-medium">
                              {displayStats}
                            </p>
                          )}
                        </div>

                        <div className={`mt-4 pt-2.5 border-t border-[#E3D3B3] flex items-center justify-between text-xs font-bold text-[var(--veda-ink-900)] ${isInfoCard ? "" : "group-hover:text-[var(--veda-red-800)]"}`}>
                          <span>
                            {isInfoCard
                              ? (isHindi ? "केवल जानकारी" : "Information only")
                              : branch.mantraId
                              ? (isHindi ? "मंत्र पढ़ें" : "Read Mantra")
                              : hasChildren
                                ? (isHindi
                                    ? `इसके उप-प्रकार व अध्याय देखें (${branch.children.length})`
                                    : `Explore Sub-types (${branch.children.length})`)
                                : (isHindi
                                    ? (branch.name ? `${branch.name} का विवरण देखें` : "ग्रंथ का विवरण देखें")
                                    : `Explore ${branch.enName || localFallback?.enName || branch.name || "Text"}`)}
                          </span>
                          {!isInfoCard && (
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 text-[var(--veda-gold-500)]" />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          showPanel("structure") && subjectData.structureCards && (
            <section {...panelProps("structure")} id="structure">
              <h2 className="font-serif text-2xl font-bold text-[var(--veda-ink-900)] mb-4">
                {isHindi ? `${subjectData.name} की संरचना एवं मुख्य विभाजन` : `Structure and main divisions of ${subjectData.enName || subjectData.name}`}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {subjectData.structureCards.map((st, idx) =>
                  subject === "shrimad-bhagavata" ? (
                    <a
                      key={idx}
                      href={idx === 2 ? "#scripture-reader" : "#browse-texts"}
                      aria-label={`${isHindi ? st.title : (st.enTitle || st.title)}: ${isHindi ? st.desc : (st.enDesc || st.desc)}`}
                      className="group rounded-2xl border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 text-center shadow-xs transition-[color,background-color,border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-[var(--veda-gold-500)] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-gold-500)] focus-visible:ring-offset-2"
                    >
                      <span className="mb-1 block font-serif text-3xl font-bold text-[#8A5A00]">
                        {isHindi ? st.num : (st.enNum || st.num)}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)]">
                        {isHindi ? st.title : (st.enTitle || st.title)}
                      </h3>
                      <p className="mt-1 font-devanagari text-xs text-[#6B5A4A]">
                        {isHindi ? st.desc : (st.enDesc || st.desc)}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)]">
                        {isHindi ? "विवरण देखें" : "View Details"}{" "}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 text-[var(--veda-gold-500)]" />
                      </span>
                    </a>
                  ) : (
                    <div
                      key={idx}
                      className="rounded-2xl border border-[#E3D3B3] bg-[var(--veda-surface)] p-5 text-center shadow-xs"
                    >
                      <span className="mb-1 block font-serif text-3xl font-bold text-[#8A5A00]">
                        {isHindi ? st.num : (st.enNum || st.num)}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[var(--veda-ink-900)]">
                        {isHindi ? st.title : (st.enTitle || st.title)}
                      </h3>
                      <p className="mt-1 font-devanagari text-xs text-[#6B5A4A]">
                        {isHindi ? st.desc : (st.enDesc || st.desc)}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </section>
          )
        )}

        {showPanel("scripture-reader") && scriptureReader && (
          <section {...panelProps("scripture-reader")} id="scripture-reader" className="scroll-mt-24">
            {(() => {
              const totalVerses = scriptureReader.chapters.reduce(
                (sum, ch) => sum + ch.items.length,
                0,
              );
              const isMultiPage = totalVerses > 10;
              return (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-flex items-center gap-1 text-[13px] font-bold uppercase tracking-wider text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white border border-[var(--veda-red-800)] px-2.5 py-0.5 rounded-full shadow-xs">
                        <BookOpen className="w-3 h-3 text-[var(--veda-ink-900)]" />
                        <span>Scripture Reader</span>
                      </span>
                      <span className="text-xs font-semibold text-[#6B5A4A]">
                        {isHindi
                          ? scriptureReader.label
                          : scriptureReader.enLabel || subjectData.enName || scriptureReader.label}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--veda-ink-900)]">
                      {isHindi
                        ? isMultiPage
                          ? "ग्रंथ पाठ-पठन • क्रमबद्ध पृष्ठीय वाचन"
                          : "मूल ग्रंथ पाठ • प्रामाणिक पाठांश वाचन"
                        : isMultiPage
                          ? "Scripture Reader • Paginated Text"
                          : "Original text • Selected excerpts"}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6B5A4A] font-devanagari mt-1 max-w-2xl leading-relaxed">
                      {isHindi ? "पारंपरिक परिमाण: " : "Traditional corpus: "}
                      <span className="font-semibold text-[var(--veda-ink-900)]">
                        {isHindi
                          ? scriptureReader.sourceTotal
                          : scriptureReader.enSourceTotal || scriptureReader.sourceTotal}
                      </span>{" "}
                      • {isHindi ? "लाइब्रेरी में उपलब्ध: " : "Available in the library: "}
                      <span className="font-bold text-[#8A5A00]">
                        {totalVerses} {isHindi ? "प्रामाणिक श्लोक" : "verses"}
                      </span>{" "}
                      {isMultiPage
                        ? isHindi
                          ? "(10 या 20 प्रति पृष्ठ क्रमबद्ध वाचन)"
                          : "(10 or 20 verses per page)"
                        : isHindi
                          ? "(अध्याय पाठांश संकलन — शेष अध्यायों का डिजिटाइजेशन प्रगति पर)"
                          : "(chapter excerpts; digitization of remaining chapters is in progress)"}
                    </p>
                  </div>
                </div>
              );
            })()}

            <ScriptureReaderView scripture={scriptureReader} />
          </section>
        )}

        {/* 7. Key Mantras, Stotras & Branch Items (प्रमुख मंत्र व स्तोत्र) */}
        {showPanel("key-mantras") && (totalMantraSectionCount > 0 || isMantraStotraBranchCategory) && (
          <section {...panelProps("key-mantras")} id="key-mantras" className="scroll-mt-24 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 text-[13px] font-bold uppercase tracking-wider text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white border border-[var(--veda-red-800)] px-2.5 py-0.5 rounded-full shadow-xs">
                    <Flame className="w-3 h-3 text-[var(--veda-ink-900)]" />
                    <span>
                      {isMantraStotraBranchCategory
                        ? (isHindi ? "शाखा के मंत्र एवं स्तोत्र" : "Branch Mantras & Stotras")
                        : (isHindi ? "पावन वैदिक वांग्मय" : "Sacred Vedic Corpus")}
                    </span>
                  </span>
                  <span className="text-xs font-semibold text-[#6B5A4A]">
                    {isHindi
                      ? `${totalMantraSectionCount} प्रामाणिक पाठ उपलब्ध`
                      : `${totalMantraSectionCount} Sacred Texts Available`}
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--veda-ink-900)]">
                  {isMantraStotraBranchCategory
                    ? (isHindi ? `${subjectData.name} — मंत्र एवं स्तोत्र संग्रह` : `${subjectData.enName || subjectData.name} — Mantras & Stotras`)
                    : (isHindi ? "प्रमुख मंत्र व श्लोक" : "Key Mantras & Verses")}
                </h2>
                <p className="text-xs sm:text-sm text-[#6B5A4A] font-devanagari mt-1 max-w-2xl leading-relaxed">
                  {isHindi
                    ? `${subjectData.name} के सर्वाधिक पवित्र, प्रामाणिक एवं नित्य पठनीय पाठ। किसी भी मंत्र या स्तोत्र पर क्लिक करके उसका शुद्ध देवनागरी पाठ, विधि व फलश्रुति पढ़ें।`
                    : `Well-known mantras and stotras of ${subjectData.enName || subjectData.name}. Click any item to read pure Devanagari Sanskrit text, Vidhi, and meaning.`}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[var(--veda-ink-900)] bg-[var(--veda-cream-150)] border border-[#E3D3B3] px-3 py-1.5 rounded-xl shadow-xs inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                  <span>{isHindi ? "शुद्ध देवनागरी पाठ" : "Pure Devanagari Text"}</span>
                </span>
              </div>
            </div>

            {branchLoading && liveBranchItems.length === 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[1, 2, 3].map((sk) => (
                  <div
                    key={sk}
                    className="p-5 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] animate-pulse space-y-3"
                  >
                    <div className="h-36 rounded-xl bg-stone-100" />
                    <div className="h-4 w-2/3 rounded bg-stone-100" />
                    <div className="h-16 rounded-xl bg-[var(--veda-cream-150)]" />
                  </div>
                ))}
              </div>
            )}

            {/* Live LibraryMantraStotra Items Grid (links to MantraStotraDetailPage) */}
            {liveBranchItems.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {liveBranchItems.map((item, idx) => {
                  const itemImg = resolveLibraryImage(
                    [
                      item.resolvedFeaturedImage,
                      item.featuredImage,
                      item.branch?.resolvedImageUrl,
                      item.branch?.imageKey,
                    ],
                    `${item.deity?.en || ""} ${item.title?.en || ""}`,
                    item.categoryLabel?.en || item.type,
                    DEFAULT_CARD_FALLBACK,
                  );
                  const displayTitle = isHindi
                    ? item.title?.hi || item.title?.en
                    : item.title?.en || item.title?.hi;
                  const secondaryTitle = isHindi ? item.title?.en : item.title?.hi;
                  const showSecondary =
                    secondaryTitle &&
                    secondaryTitle.trim().toLowerCase() !==
                      String(displayTitle || "").trim().toLowerCase();
                  const previewMeaning = isHindi
                    ? item.keyVerse?.meaningHi || item.hindiTranslation
                    : item.keyVerse?.meaningEn ||
                      item.englishTranslation ||
                      item.keyVerse?.meaningHi;

                  return (
                    <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                      key={item.id || item.slug || idx}
                      onClick={() => navigate(`/library/mantra-stotra/item/${item.slug}`)}
                      className="rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-xs hover:shadow-sm transition-[color,background-color,border-color,box-shadow,transform] duration-300 flex flex-col justify-between group cursor-pointer overflow-hidden"
                    >
                      <div>
                        <div className="relative aspect-16/9 overflow-hidden bg-stone-900">
                          <img
                            src={itemImg}
                            onError={handleImageError(DEFAULT_CARD_FALLBACK)}
                            alt={displayTitle || "Vedic Mantra & Stotra"}
                            loading="lazy"
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                          <span className="absolute top-2.5 left-2.5 text-[13px] font-bold text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white border border-[var(--veda-red-800)] px-2.5 py-0.5 rounded-full">
                            {isHindi
                              ? item.categoryLabel?.hi || (item.type === "stotra" ? "स्तोत्र संग्रह" : "वैदिक महामंत्र")
                              : item.categoryLabel?.en || (item.type === "stotra" ? "Stotra" : "Mantra")}
                          </span>
                          {item.verses?.length > 1 && (
                            <span className="absolute top-2.5 right-2.5 text-[13px] font-bold text-white bg-black/70 border border-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
                              {item.verses.length} {isHindi ? "श्लोक" : "Verses"}
                            </span>
                          )}
                          {(item.deity?.hi || item.deity?.en) && (
                            <span className="absolute bottom-2 left-2.5 text-[13px] font-semibold text-[var(--veda-gold-500)] bg-black/70 px-2 py-0.5 rounded backdrop-blur-xs truncate max-w-[85%]">
                              {isHindi ? item.deity?.hi || item.deity?.en : item.deity?.en || item.deity?.hi}
                            </span>
                          )}
                        </div>

                        <div className="p-5 pb-0">
                          <h3 className="font-serif text-base sm:text-lg font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] transition-colors leading-snug">
                            {displayTitle}
                          </h3>
                          {showSecondary && (
                            <p className="text-[13px] text-[#6B5A4A] font-medium mt-0.5 truncate">
                              {secondaryTitle}
                            </p>
                          )}
                          {!isVedaHierarchyCategory && item.sourceRef && (
                            <p className="text-[13px] text-[#8A5A00] font-semibold mt-1 truncate">
                              {item.sourceRef}
                            </p>
                          )}

                          {/* Pure Devanagari Sanskrit verse preview */}
                          <div className="my-3 p-3.5 rounded-xl bg-[var(--veda-cream-150)] border border-[#E3D3B3] group-hover:border-[var(--veda-gold-500)] transition-colors">
                            <p className="font-devanagari font-bold text-[var(--veda-ink-900)] text-sm sm:text-base leading-relaxed line-clamp-3 select-text">
                              {item.keyVerse?.sanskrit || item.sanskrit}
                            </p>
                          </div>

                          {previewMeaning && (
                            <p className="font-devanagari text-xs text-[#6B5A4A] line-clamp-2 leading-relaxed">
                              <span className="font-bold text-[#8A5A00]">
                                {isHindi ? "भावार्थ: " : "Meaning: "}
                              </span>
                              {previewMeaning}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="p-5 pt-4 mt-3 border-t border-[#E3D3B3] flex items-center justify-between">
                        <Link
                          to={`/library/mantra-stotra/item/${item.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white shadow-xs transition-colors cursor-pointer border border-[var(--veda-red-800)]"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{isHindi ? "पूर्ण पाठ पढ़ें" : "Read Full Text"}</span>
                        </Link>
                        <span className="text-xs font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] flex items-center gap-1">
                          <span>{isHindi ? "विस्तार" : "Details"}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[var(--veda-gold-500)]" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Associated Vedic Mantras Cards Grid (links to MantraReaderPage) */}
            {associatedMantras.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {associatedMantras.map((m, mIdx) => (
                  <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                    key={m.id || mIdx}
                    onClick={() => navigate(`/library/mantra/${m.id}`)}
                    className="p-5 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-xs hover:shadow-sm transition-[color,background-color,border-color,box-shadow,transform] duration-300 flex flex-col justify-between group cursor-pointer"
                  >
                    <div>
                      {/* Top reference tags */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[13px] font-bold text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white border border-[var(--veda-red-800)] px-2.5 py-0.5 rounded-full">
                          {m.textName ? m.textName.split(" ")[0] : (isHindi ? "वेदमंत्र" : "Veda Mantra")} •{" "}
                          {m.mantraNumber || m.sectionRef}
                        </span>
                        {m.devata && (
                          <span className="text-[13px] font-semibold text-[#6B5A4A] bg-stone-100 px-2 py-0.5 rounded-full truncate max-w-[120px]">
                            {m.devata}
                          </span>
                        )}
                      </div>

                      {/* Sacred Devanagari verse box */}
                      <div className="my-2 p-3.5 rounded-xl bg-[var(--veda-cream-150)] border border-[#E3D3B3] group-hover:border-[var(--veda-gold-500)] transition-colors">
                        <p className="font-devanagari font-bold text-[var(--veda-ink-900)] text-sm sm:text-base leading-relaxed line-clamp-3 select-text">
                          {m.sanskrit}
                        </p>
                      </div>

                      {/* Translation preview (Hindi / English) */}
                      {(isHindi ? m.hindiTranslation : (m.englishTranslation || m.hindiTranslation)) && (
                        <p className="font-devanagari text-xs text-[#6B5A4A] line-clamp-2 mt-2 leading-relaxed">
                          <span className="font-bold text-[#8A5A00]">
                            {isHindi ? "भावार्थ: " : "Meaning: "}
                          </span>
                          {isHindi ? m.hindiTranslation : (m.englishTranslation || m.hindiTranslation)}
                        </p>
                      )}
                    </div>

                    {/* Footer actions */}
                    <div className="mt-4 pt-3 border-t border-[#E3D3B3] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/library/mantra/${m.id}`);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white shadow-xs transition-colors cursor-pointer border border-[var(--veda-red-800)]"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{isHindi ? "मंत्र पढ़ें" : "Read Mantra"}</span>
                      </button>

                      <span className="text-xs font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] flex items-center gap-1">
                        <span>{isHindi ? "विस्तार" : "Details"}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[var(--veda-gold-500)]" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Graceful empty state for Mantra/Stotra branches with 0 items */}
            {isMantraStotraBranchCategory &&
              !branchLoading &&
              liveBranchItems.length === 0 &&
              associatedMantras.length === 0 && (
                <div className="p-8 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] text-center space-y-3 shadow-xs">
                  <BookOpen className="w-10 h-10 text-[var(--veda-gold-500)] mx-auto opacity-75" />
                  <h3 className="font-serif text-lg font-bold text-[var(--veda-ink-900)]">
                    {isHindi
                      ? "इस शाखा में अभी पाठ संकलित किए जा रहे हैं"
                      : "Texts for this branch are being added"}
                  </h3>
                  <p className="text-xs text-[#6B5A4A] max-w-md mx-auto">
                    {isHindi
                      ? "आप सम्पूर्ण मंत्र एवं स्तोत्र संग्रह देख सकते हैं अथवा इस श्रेणी की अन्य शाखाओं का अन्वेषण कर सकते हैं।"
                      : "You can browse the full Mantra & Stotra collection or explore other branches in this category."}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <Link
                      to="/library/mantra-stotra"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-xs font-bold border border-[var(--veda-red-800)] shadow-xs"
                    >
                      <span>{isHindi ? "सम्पूर्ण मंत्र व स्तोत्र संग्रह" : "Browse All Mantras & Stotras"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to={`/library/${category}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--veda-surface)] hover:bg-[var(--veda-cream-150)] text-[var(--veda-ink-900)] text-xs font-bold border border-[#E3D3B3]"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                      <span>{isHindi ? "शाखा सूची पर लौटें" : "Back to Branches"}</span>
                    </Link>
                  </div>
                </div>
              )}
          </section>
        )}

        {/* 8. Browse Texts (Section 8) */}
        {showPanel("browse-texts") && allAvailableTexts.length > 0 && (
          <section {...panelProps("browse-texts")} id="browse-texts">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[var(--veda-ink-900)]">
                  {isHindi ? `${subjectData.name} के प्रमुख ग्रंथ व सूक्त` : `Browse ${subjectData.enName || subjectData.name} Texts`}
                </h2>
                <p className="text-xs text-[#6B5A4A] font-devanagari mt-0.5">
                  {isHindi ? "प्रमुख सूक्त, ऋचाएँ एवं प्रामाणिक संदर्भ" : "Key suktas, verses and references"}
                </p>
              </div>

              {allAvailableTexts.length > 3 && (
                <div className="relative min-w-[200px] sm:min-w-[240px]">
                  <Search className="w-3.5 h-3.5 text-[var(--veda-gold-500)] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={textSearch}
                    onChange={(e) => setTextSearch(e.target.value)}
                    placeholder={isHindi ? "सूक्त या पाठ खोजें..." : "Search suktas or texts..."}
                    className="w-full pl-8 pr-7 py-1.5 rounded-xl text-xs bg-[var(--veda-surface)] border border-[#E3D3B3] focus:border-[var(--veda-gold-500)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25 placeholder:text-[#6B5A4A]/60 font-devanagari shadow-xs text-[var(--veda-ink-900)]"
                  />
                  {textSearch && (
                    <button
                      type="button"
                      onClick={() => setTextSearch("")}
                      className="p-1 text-[#6B5A4A] hover:text-[var(--veda-ink-900)] absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {displayAvailableTexts.length === 0 ? (
              <div className="p-8 text-center bg-[var(--veda-surface)] rounded-[12px] border border-[#E3D3B3] shadow-xs space-y-2">
                <p className="text-sm font-semibold text-[#6B5A4A]">
                  {isHindi ? "कोई सूक्त नहीं मिला।" : "No text found."}
                </p>
                <button
                  type="button"
                  onClick={() => setTextSearch("")}
                  className="text-xs text-[var(--veda-ink-900)] hover:text-[var(--veda-red-800)] underline font-bold cursor-pointer"
                >
                  {isHindi ? "खोज साफ़ करें" : "Clear Search"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayAvailableTexts.map((text, idx) => (
                  <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                    key={idx}
                    onClick={() => {
                      if (text.mantraId) {
                        navigate(`/library/mantra/${text.mantraId}`);
                      } else if (text.slug) {
                        navigate(
                          `/library/${category}/${subject}/${text.slug}`,
                        );
                      } else {
                        navigate(`/library/${category}/${subject}/agnisukta`);
                      }
                    }}
                    className="p-4 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-xs hover:shadow-sm transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <h4 className="font-serif text-base font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] transition-colors">
                        {isHindi ? text.title : (text.enTitle || text.title)}
                      </h4>
                      <p className="text-xs text-[#6B5A4A] font-devanagari mt-0.5 leading-relaxed">
                        {isHindi ? text.desc : (text.enDesc || text.desc)}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--veda-gold-500)] flex-shrink-0 ml-2 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 10. Rishi & Devata (Section 10) */}
        {showPanel("rishi-&-devata") && (subjectData.rishis || subjectData.devatas || subjectData.deities) && (
          <section {...panelProps("rishi-&-devata")}
            id="rishi-&-devata"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {subjectData.rishis && subjectData.rishis.length > 0 && (
              <div className="bg-[var(--veda-surface)] px-3.5 sm:px-6 py-5 sm:py-6 rounded-2xl border border-[#E3D3B3] shadow-xs">
                <h3 className="font-serif text-xl font-bold text-[var(--veda-ink-900)] mb-3 flex items-center gap-2">
                  <User className="w-5 h-5 text-emerald-700" />
                  <span>{isHindi ? "प्रमुख ऋषि" : "Vedic Rishis"}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {((!isHindi && subjectData.enRishis && subjectData.enRishis.length === subjectData.rishis.length)
                    ? subjectData.enRishis
                    : subjectData.rishis
                  ).map((r, idx) => {
                    const isObj = typeof r === "object" && r !== null;
                    const name = isObj ? (isHindi ? r.name : (r.enName || r.name)) : r;
                    const role = isObj ? (isHindi ? r.role : (r.enRole || r.role)) : null;
                    return (
                       <div
                         key={isObj ? `${r.name || idx}-${idx}` : `${r}-${idx}`}
                         className="min-w-0 rounded-xl bg-[var(--veda-cream-150)] border border-[#E3D3B3] p-2.5 text-[var(--veda-ink-900)] flex items-center gap-2.5"
                       >
                         <VedicEntityImage name={name} type="rishi" className="w-12 h-12" />
                         <div className="min-w-0">
                           <p className="text-xs font-bold leading-5">{name}</p>
                           {role && (
                             <p className="mt-0.5 text-[13px] leading-4 text-[#6B5A4A]">
                               {role}
                             </p>
                           )}
                         </div>
                       </div>
                    );
                  })}
                </div>
              </div>
            )}

            {(subjectData.devatas || subjectData.deities) && (
              <div className="bg-[var(--veda-surface)] p-6 rounded-2xl border border-[#E3D3B3] shadow-xs">
                <h3 className="font-serif text-xl font-bold text-[var(--veda-ink-900)] mb-3 flex items-center gap-2">
                  <Sun className="w-5 h-5 text-[var(--veda-gold-500)]" />
                  <span>{isHindi ? "उपास्य देवता" : "Vedic Devatas"}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {((!isHindi && subjectData.enDevatas && subjectData.enDevatas.length === (subjectData.devatas || subjectData.deities || []).length)
                    ? subjectData.enDevatas
                    : (subjectData.devatas || subjectData.deities || [])
                   ).map((d, idx) => {
                     const isObj = typeof d === "object" && d !== null;
                     const name = isObj ? (isHindi ? (d.name || d.title) : (d.enName || d.enTitle || d.name || d.title)) : d;
                     const title = isObj && d.name && d.title ? (isHindi ? d.title : (d.enTitle || d.title)) : null;
                     return (
                       <div
                         key={isObj ? `${name || idx}-${idx}` : `${d}-${idx}`}
                         className="min-w-0 rounded-xl bg-[var(--veda-cream-150)] border border-[#E3D3B3] p-2.5 text-[var(--veda-ink-900)] flex items-center gap-2.5"
                       >
                         <VedicEntityImage name={name} type="devata" className="w-12 h-12" />
                         <div className="min-w-0">
                           <p className="text-xs font-bold leading-5">{name}</p>
                           {title && (
                             <p className="mt-0.5 text-[13px] leading-4 text-[#6B5A4A]">
                               {title}
                             </p>
                           )}
                         </div>
                       </div>
                     );
                   })}
                </div>
              </div>
            )}
          </section>
        )}

        {/* 13. Articles (Section 13) */}
        {showPanel("articles") && subjectData.articles && (
          <section {...panelProps("articles")} id="articles">
            <h2 className="font-serif text-2xl font-bold text-[var(--veda-ink-900)] mb-4">
              {isHindi ? `${subjectData.name} के विषय में आलेख` : `Learn More About ${subjectData.enName || subjectData.name}`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {subjectData.articles.map((art) => (
                <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                  key={art.id}
                  onClick={() =>
                    navigate(`/library/${category}/${subject}/${art.slug}`)
                  }
                  className="p-5 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] shadow-xs hover:shadow-sm hover:border-[var(--veda-gold-500)] transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)]">
                      {isHindi ? art.title : (art.enTitle || art.title)}
                    </h3>
                    <p className="text-xs text-[#6B5A4A] font-devanagari mt-2 leading-relaxed">
                      {isHindi ? art.desc : (art.enDesc || art.desc)}
                    </p>
                  </div>
                  <div className="mt-4 pt-2.5 border-t border-[#E3D3B3] text-xs font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] flex items-center justify-between">
                    <span>{isHindi ? "आलेख पढ़ें" : "Read Article"}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--veda-gold-500)]" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 14. Related Grantha (Section 14) */}
        {showPanel("related-grantha") && allRelatedGranthas.length > 0 && (
          <section {...panelProps("related-grantha")}
            id="related-grantha"
            className="bg-[var(--veda-surface)] px-3 sm:px-8 py-5 sm:py-8 rounded-xl sm:rounded-2xl border border-[#E3D3B3] shadow-xs"
          >
            <div className="flex items-center justify-between flex-wrap gap-2 mb-4 px-3 sm:px-0">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[var(--veda-ink-900)]">
                  {isHindi ? "सम्बद्ध ग्रंथ एवं भाष्य" : "Related Grantha & Commentaries"}
                </h2>
                <p className="text-xs text-[#6B5A4A] font-devanagari mt-0.5">
                  {isHindi
                    ? `${subjectData.name} से संबंधित प्रामाणिक संहिताएँ, ब्राह्मण, आरण्यक, उपनिषद एवं सायण भाष्य`
                    : `Samhitas, Brahmanas, Aranyakas, Upanishads & commentaries related to ${subjectData.enName || subjectData.name}`}
                </p>
              </div>
              <span className="text-xs font-semibold text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white border border-[var(--veda-red-800)] px-3 py-1 rounded-full">
                {isHindi
                  ? `${displayRelatedGranthas.length} / ${allRelatedGranthas.length} उपलब्ध ग्रंथ`
                  : `${displayRelatedGranthas.length} / ${allRelatedGranthas.length} available texts`}
              </span>
            </div>

            {/* Grantha Filter & Search Toolbar */}
            {allRelatedGranthas.length > 2 && (
              <div className="mb-5 p-3 rounded-xl bg-[var(--veda-cream-150)] border border-[#E3D3B3] shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {/* Grantha Type Filter Chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-xs">
                  <button
                    type="button"
                    onClick={() => setGranthaFilterType("all")}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      granthaFilterType === "all"
                        ? "bg-[var(--veda-red-800)] text-white font-bold shadow-xs border border-[var(--veda-red-800)]"
                        : "bg-[var(--veda-surface)] text-[#6B5A4A] hover:text-[var(--veda-ink-900)] border border-[#E3D3B3]"
                    }`}
                  >
                    {isHindi ? `सभी (${allRelatedGranthas.length})` : `All (${allRelatedGranthas.length})`}
                  </button>
                  {availableGranthaTypes.map((gt) => (
                    <button
                      key={gt}
                      type="button"
                      onClick={() => setGranthaFilterType(gt)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        granthaFilterType === gt
                          ? "bg-[var(--veda-red-800)] text-white font-bold shadow-xs border border-[var(--veda-red-800)]"
                          : "bg-[var(--veda-surface)] text-[#6B5A4A] hover:text-[var(--veda-ink-900)] border border-[#E3D3B3]"
                      }`}
                    >
                      {TYPE_TRANSLATIONS[gt]
                        ? (isHindi ? TYPE_TRANSLATIONS[gt].hi : TYPE_TRANSLATIONS[gt].en)
                        : (!isHindi && BADGE_MAP[gt] ? BADGE_MAP[gt] : gt)}
                    </button>
                  ))}
                </div>

                {/* Grantha Search Input */}
                <div className="relative min-w-[180px] sm:min-w-[220px]">
                  <Search className="w-3.5 h-3.5 text-[var(--veda-gold-500)] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={granthaSearch}
                    onChange={(e) => setGranthaSearch(e.target.value)}
                    placeholder={isHindi ? "ग्रंथ या भाष्य खोजें..." : "Search text or commentary..."}
                    className="w-full pl-8 pr-7 py-1 rounded-lg text-xs bg-[var(--veda-surface)] border border-[#E3D3B3] focus:border-[var(--veda-gold-500)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-red-800)]/25 placeholder:text-[#6B5A4A]/60 font-devanagari text-[var(--veda-ink-900)]"
                  />
                  {granthaSearch && (
                    <button
                      type="button"
                      onClick={() => setGranthaSearch("")}
                      className="p-1 text-[#6B5A4A] hover:text-[var(--veda-ink-900)] absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {displayRelatedGranthas.length === 0 ? (
              <div className="p-8 text-center bg-[var(--veda-surface)] rounded-[12px] border border-[#E3D3B3] shadow-xs space-y-2">
                <p className="text-sm font-semibold text-[#6B5A4A]">
                  {isHindi ? "चयनित फ़िल्टर के अनुसार कोई ग्रंथ नहीं मिला।" : "No text found matching the selected filter."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setGranthaFilterType("all");
                    setGranthaSearch("");
                  }}
                  className="text-xs text-[var(--veda-ink-900)] hover:text-[var(--veda-red-800)] underline font-bold cursor-pointer"
                >
                  {isHindi ? "फ़िल्टर रीसेट करें" : "Reset Filter"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayRelatedGranthas.map((g, idx) => (
                  <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                    key={idx}
                    onClick={() => {
                      if (g.mantraId) {
                        navigate(`/library/mantra/${g.mantraId}`);
                      } else if (g.slug) {
                        navigate(`/library/${category}/${subject}/${g.slug}`);
                      } else {
                        navigate(
                          `/library/${category}/${subject}/shakala-samhita`,
                        );
                      }
                    }}
                    className="p-4 rounded-2xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-xs hover:shadow-sm transition-[color,background-color,border-color,box-shadow,transform] duration-300 cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-bold text-[var(--veda-ink-900)] uppercase px-2.5 py-0.5 rounded-full bg-[var(--veda-red-800)] text-white border border-[var(--veda-red-800)]">
                          {isHindi ? g.type : (BADGE_MAP[g.type] || g.enType || g.type)}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--veda-gold-500)] group-hover:translate-x-0.5 transition-[color,background-color,border-color,box-shadow,transform]" />
                      </div>
                      <h4 className="font-serif text-base font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)] transition-colors mt-2 leading-snug">
                        {isHindi ? g.name : (g.enName || g.name)}
                      </h4>
                      <p className="text-xs text-[#6B5A4A] font-devanagari mt-1">
                        {g.author
                          ? `${isHindi ? "रचयिता / परंपरा: " : "Author / Tradition: "}${isHindi ? g.author : (g.enAuthor || g.author)}`
                          : (isHindi ? (g.desc || "वैदिक परंपरा") : (g.enDesc || g.desc || "Vedic tradition"))}
                      </p>
                    </div>
                    <div className="mt-3.5 pt-2 border-t border-[#E3D3B3] flex items-center justify-between text-xs font-bold text-[var(--veda-ink-900)] group-hover:text-[var(--veda-red-800)]">
                      <span>{isHindi ? "ग्रंथ का अध्ययन करें" : "Explore Text"}</span>
                      <span>→</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
