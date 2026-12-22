import { GRANTHA_SUBJECTS_DATA } from "../granthaCategoryData.js";
import { EXPANDED_SHASTRA_SUBJECTS_DATA } from "../shastraAndTaxonomyData.js";

export const SUBJECTS_DATA = {
  "veda/rigveda": {
    categorySlug: "veda",
    subjectSlug: "rigveda",
    name: "ऋग्वेद",
    enName: "Rigveda",
    eyebrow: "वेद → ऋग्वेद",
    enEyebrow: "VEDA → RIGVEDA",
    intro: "ऋग्वेद वैदिक ज्ञान परंपरा के प्रमुख ग्रंथ-संग्रहों में से एक है। Veda Library में ऋग्वेद से संबंधित उपलब्ध पाठ, सूक्त, मंत्र, ऋषि, देवता, छंद, विषय, ग्रंथ-संदर्भ और अध्ययन सामग्री को व्यवस्थित रूप से explore किया जा सकता है।",
    enIntro: "The Rigveda is the premier foundational scripture of the Vedic knowledge tradition. In Veda Library, explore available texts, suktas, mantras, seer-sages, deities, metres, topics and references.",
    quickInfo: {
      type: "Veda (श्रुति)",
      enType: "Veda (Shruti)",
      language: "वैदिक संस्कृत",
      enLanguage: "Vedic Sanskrit",
      content: "Sukta · Mantra · Rishi · Devata · Chandas",
      explore: "Texts · Articles · References",
      mandalCount: "१० मण्डल",
      enMandalCount: "10 Mandalas",
      suktaCount: "१,०२८ सूक्त",
      enSuktaCount: "1,028 Suktas",
      mantraCount: "१०,५५२ मंत्र",
      enMantraCount: "10,552 Verses",
      chiefPriest: "होतृ (Hotri)",
      enChiefPriest: "Hotri (Invoking Priest)",
      chiefRishis: "मधुच्छन्दा, विश्वामित्र, वसिष्ठ, अत्रि, भारद्वाज, गृत्समद, कण्व",
      enChiefRishis: "Madhuchhanda, Vishvamitra, Vasishtha, Atri, Bharadvaja, Gritsamada, Kanva"
    },
    navTabs: ["Overview", "Texts", "Structure", "Mantra & Sukta", "Rishi & Devata", "Articles", "Grantha", "References"],
    overviewText: "ऋग्वेद सनातन ज्ञान परंपरा का प्राचीनतम ग्रंथ है। इसमें १० मण्डलों में १०२८ सूक्त और १०,५५२ ऋचाएँ संकलित हैं। महर्षि विश्वामित्र, वसिष्ठ, भारद्वाज, अत्रि आदि ऋषियों द्वारा साक्षात्कृत ये मंत्र अग्नि, इंद्र, सूर्य, वरुण, उषा आदि देवों के स्वरूप और ब्रह्मांडीय सत्यों का उद्घाटन करते हैं।",
    enOverviewText: "The Rigveda is the oldest foundational scripture of Sanatana Dharma. Across 10 Mandalas, it preserves 1,028 Suktas and 10,552 sacred verses. Revealed through great seer-sages including Vishvamitra, Vasishtha, Bharadvaja, and Atri, these mantras illuminate the divine aspects of Agni, Indra, Surya, Varuna, and Usha.",
    structureCards: [
      { num: "10", title: "मण्डल", enTitle: "Mandalas", desc: "१० प्रमुख विभाजन (ऋषि कुल विभाजन)", enDesc: "10 primary divisions by sage lineage" },
      { num: "1,028", title: "सूक्त", enTitle: "Suktas", desc: "ऋचाओं के विशिष्ट स्तुति समूह", enDesc: "Thematic groups of liturgical praise" },
      { num: "10,552", title: "मंत्र / ऋचा", enTitle: "Mantras / Richas", desc: "स्वर-युक्त विशुद्ध वैदिक ऋचाएँ", enDesc: "Sacred verses with classical Vedic accents" }
    ],
    availableTexts: [
      { title: "मण्डल १", enTitle: "Mandala 1", desc: "विविध ऋषि कुल (मधुच्छन्दा, मेधातिथि, दीर्घतमा, अगस्त्य आदि) • १९१ सूक्त, २००६ मंत्र — अग्नि, इंद्र, मरुत, अश्विनी सूक्त", enDesc: "Diverse sage families (Madhuchhanda, Medhatithi, Dirghatamas, Agastya) • 191 Suktas, 2,006 Verses — Agni, Indra, Maruts, Ashvins", mantraId: "rv-1-1-1", slug: "mandala-1" },
      { title: "मण्डल २", enTitle: "Mandala 2", desc: "गृत्समद ऋषि कुल (भार्गव-शौनक) • ४३ सूक्त, ४२९ मंत्र — इंद्र, अग्नि, रुद्र सूक्त", enDesc: "Gritsamada family (Bhargava-Shaunaka) • 43 Suktas, 429 Verses — Indra, Agni, Rudra hymns", slug: "mandala-2" },
      { title: "मण्डल ३", enTitle: "Mandala 3", desc: "विश्वामित्र ऋषि कुल (गाथिन) • ६२ सूक्त, ६१७ मंत्र — गायत्री महामंत्र (३.६२.१०), अग्नि, इंद्र", enDesc: "Vishvamitra family (Gathina) • 62 Suktas, 617 Verses — Gayatri Mantra (3.62.10), Agni, Indra", mantraId: "rv-3-62-10", slug: "mandala-3" },
      { title: "मण्डल ४", enTitle: "Mandala 4", desc: "वामदेव गौतम ऋषि कुल • ५८ सूक्त, ५८९ मंत्र — अग्नि, इंद्र, ऋभु, उषा, घृत सूक्त", enDesc: "Vamadeva Gautama family • 58 Suktas, 589 Verses — Agni, Indra, Ribhus, Usha, Ghrita hymns", slug: "mandala-4" },
      { title: "मण्डल ५", enTitle: "Mandala 5", desc: "अत्रि भौम ऋषि कुल (अत्रि, पौरोहित) • ८७ सूक्त, ७२७ मंत्र — अग्नि, इंद्र, मरुत, विश्वेदेवा", enDesc: "Atri Bhauma family • 87 Suktas, 727 Verses — Agni, Indra, Maruts, Vishvedevas", slug: "mandala-5" },
      { title: "मण्डल ६", enTitle: "Mandala 6", desc: "भारद्वाज बार्हस्पत्य ऋषि कुल • ७५ सूक्त, ७६५ मंत्र — इंद्र, अग्नि, सरस्वती, पूषा", enDesc: "Bharadvaja Barhaspatya family • 75 Suktas, 765 Verses — Indra, Agni, Saraswati, Pushan", slug: "mandala-6" },
      { title: "मण्डल ७", enTitle: "Mandala 7", desc: "वसिष्ठ मैत्रावरुणि ऋषि कुल • १०४ सूक्त, ८४१ मंत्र — महामृत्युंजय मंत्र (७.५९.१२), वरुण, अग्नि, इंद्र", enDesc: "Vasishtha Maitravaruni family • 104 Suktas, 841 Verses — Mahamrityunjaya Mantra (7.59.12), Varuna, Agni, Indra", mantraId: "rv-7-59-12", slug: "mandala-7" },
      { title: "मण्डल ८", enTitle: "Mandala 8", desc: "काण्व एवं प्रगाथ ऋषि कुल • १०३ सूक्त, १७१६ मंत्र — इंद्र, अग्नि, बालखिल्य ११ सूक्त (८.४९-५९)", enDesc: "Kanva & Pragatha family • 103 Suktas, 1,716 Verses — Indra, Agni, 11 Valakhilya Suktas (8.49-59)", slug: "mandala-8" },
      { title: "मण्डल ९", enTitle: "Mandala 9", desc: "पवमान सोम मण्डल (विविध ऋषि) • ११४ सूक्त, ११०८ मंत्र — समस्त सूक्त केवल सोम देव को समर्पित", enDesc: "Pavamana Soma Mandala (Diverse sages) • 114 Suktas, 1,108 Verses — All hymns dedicated to Soma Pavamana", slug: "mandala-9" },
      { title: "मण्डल १०", enTitle: "Mandala 10", desc: "त्रित आप्त्य, नारायण, प्रजापति, श्रद्धा आदि • १९१ सूक्त, १७५४ मंत्र — पुरुष सूक्त (१०.९०), नासदीय सूक्त (१०.१२९), संगठन सूक्त (१०.१९१), विवाह सूक्त (१०.८५), नदी सूक्त (१०.७५)", enDesc: "Diverse Seers (Narayana, Prajapati, Shraddha) • 191 Suktas, 1,754 Verses — Purusha Sukta (10.90), Nasadiya Sukta (10.129), Samgathan Sukta (10.191)", mantraId: "rv-10-90-1", slug: "mandala-10" }
    ],
    rishis: [
      "मधुच्छन्दा वैश्वामित्र (मण्डल १)",
      "गृत्समद भार्गव (मण्डल २)",
      "विश्वामित्र गाथिन (मण्डल ३)",
      "वामदेव गौतम (मण्डल ४)",
      "अत्रि भौम (मण्डल ५)",
      "भारद्वाज बार्हस्पत्य (मण्डल ६)",
      "वसिष्ठ मैत्रावरुणि (मण्डल ७)",
      "कण्व व प्रगाथ (मण्डल ८)",
      "पवमान सोम द्रष्टा (मण्डल ९)",
      "नारायण, त्रित आप्त्य, अगस्त्य, दीर्घतमा (मण्डल १०)"
    ],
    enRishis: [
      "Madhuchhanda Vaishvamitra (Mandala 1)",
      "Gritsamada Bhargava (Mandala 2)",
      "Vishvamitra Gathina (Mandala 3)",
      "Vamadeva Gautama (Mandala 4)",
      "Atri Bhauma (Mandala 5)",
      "Bharadvaja Barhaspatya (Mandala 6)",
      "Vasishtha Maitravaruni (Mandala 7)",
      "Kanva & Pragatha (Mandala 8)",
      "Pavamana Soma Seers (Mandala 9)",
      "Narayana, Trita Aptya, Agastya, Dirghatamas (Mandala 10)"
    ],
    devatas: ["अग्नि", "इंद्र", "सूर्य", "सोम", "वरुण", "उषा", "रुद्र", "विष्णु", "मरुत"],
    enDevatas: ["Agni", "Indra", "Surya", "Soma", "Varuna", "Usha", "Rudra", "Vishnu", "Maruts"],
    articles: [
      {
        id: "agnisukta",
        title: "ऋग्वेद प्रथम सूक्त — अग्नि सूक्त",
        enTitle: "Rigveda First Hymn — Agni Sukta",
        desc: "अग्निमीळे पुरोहितं — प्रथम मण्डल के प्रथम सूक्त का विशद अर्थ व भाष्य।",
        enDesc: "Agnimile Purohitam — Comprehensive exposition and commentary on Mandala 1, Sukta 1.",
        slug: "agnisukta"
      },
      {
        id: "purusha-sukta",
        title: "पुरुष सूक्त (१०.९०) का तात्विक परिचय",
        enTitle: "Metaphysical Foundations of Purusha Sukta (10.90)",
        desc: "सहस्रशीर्षा पुरुषः — विराट पुरुष से ब्रह्मांडीय सृष्टि की उत्पत्ति का सिद्धांत।",
        enDesc: "Sahasrashirsha Purushah — Cosmic manifestation of the universe from the supreme Purusha.",
        slug: "purusha-sukta"
      },
      {
        id: "gayatri-mantra",
        title: "गायत्री महामंत्र (३.६२.१०) का विशुद्ध वैदिक स्वरूप",
        enTitle: "The Classical Vedic Form of Gayatri Mantra (3.62.10)",
        desc: "सवितृ देव की उपासना, ऋषि-विश्वामित्र एवं गायत्री छंद का समन्वय।",
        enDesc: "Invocation of Savitr, coordination of Seer Vishvamitra, and Gayatri metre.",
        slug: "gayatri-mantra"
      },
      {
        id: "mahamrityunjaya-mantra",
        title: "महामृत्युंजय मंत्र (७.५९.१२)",
        enTitle: "Mahamrityunjaya Mantra (7.59.12)",
        desc: "त्र्यम्बकं यजामहे — अकाल मृत्यु निवारक, अमृतत्व प्रदायक शिव मंत्र।",
        enDesc: "Tryambakam Yajamahe — The immortal Shiva mantra for liberation and overcoming untimely mortality.",
        slug: "mahamrityunjaya-mantra"
      },
      {
        id: "nasadiya-sukta",
        title: "नासदीय सूक्त (१०.१२९) — सृष्टि उत्पत्ति",
        enTitle: "Nasadiya Sukta (10.129) — Cosmic Genesis",
        desc: "नासदासीन्नो सदासीत्तदानीं — ब्रह्मांड की उत्पत्ति का परम दार्शनिक चिंतन।",
        enDesc: "Nasadasinno Sadasit — Profound ontological meditation on existence and non-existence before creation.",
        slug: "nasadiya-sukta"
      },
      {
        id: "samgathan-sukta",
        title: "संगठन सूक्त (१०.१९१) — 'सं गच्छध्वम्'",
        enTitle: "Samgathan Sukta (10.191) — 'Walk Together'",
        desc: "समानो मन्त्रः समितिः समानी — ऋग्वेद का अमर वैश्विक एकता संदेश।",
        enDesc: "Samano Mantrah Samitih Samani — Rigveda's immortal universal anthem for solidarity and common purpose.",
        slug: "samgathan-sukta"
      },
      {
        id: "vak-sukta",
        title: "वाक् सूक्त / देवी सूक्त (१०.१२५)",
        enTitle: "Vak Sukta / Devi Sukta (10.125)",
        desc: "अहं रुद्रेभिर्वसुभिश्चरामि — वागाम्भृणी द्वारा दृष्ट शाक्त परंपरा का मूल।",
        enDesc: "Aham Rudrebhir Vasubhishcharami — Primordial revelation of divine feminine speech by Vagambhrini.",
        slug: "vak-sukta"
      },
      {
        id: "hiranyagarbha-sukta",
        title: "हिरण्यगर्भ सूक्त (१०.१२१)",
        enTitle: "Hiranyagarbha Sukta (10.121)",
        desc: "कस्मै देवाय हविषा विधेम — ज्योतिर्मय प्रजापति की वैदिक स्तुति।",
        enDesc: "Kasmai Devaya Havisha Vidhema — Sacred hymn to the golden womb, Lord of all creation.",
        slug: "hiranyagarbha-sukta"
      }
    ],
    relatedGranthas: [
      { name: "शाकल संहिता", enName: "Shakala Samhita", type: "संहिता", enType: "Samhita", author: "महर्षि शाकल्य", enAuthor: "Maharshi Shakalya", slug: "shakala-samhita" },
      { name: "ऐतरेय ब्राह्मण", enName: "Aitareya Brahmana", type: "ब्राह्मण", enType: "Brahmana", author: "महीदास ऐतरेय", enAuthor: "Mahidasa Aitareya", slug: "aitareya-brahmana" },
      { name: "ऐतरेय आरण्यक", enName: "Aitareya Aranyaka", type: "आरण्यक", enType: "Aranyaka", author: "वैदिक परंपरा", enAuthor: "Vedic Tradition", slug: "aitareya-aranyaka" },
      { name: "ऐतरेयोपनिषद्", enName: "Aitareya Upanishad", type: "उपनिषद", enType: "Upanishad", author: "प्रस्थानत्रयी ('प्रज्ञानं ब्रह्म')", enAuthor: "Prasthanatrayi ('Prajnanam Brahma')", slug: "aitareya-upanishad" },
      { name: "सायण भाष्य (माधवीय धातुवृत्ति)", enName: "Sayana Bhashya", type: "भाष्य", enType: "Commentary", author: "सायणाचार्य", enAuthor: "Sayanacharya", slug: "sayana-bhashya" }
    ],
    relatedSubjects: [
      { name: "यजुर्वेद", enName: "Yajurveda", slug: "yajurveda", desc: "शुक्ल व कृष्ण शाखा, शतपथ ब्राह्मण", enDesc: "Shukla & Krishna recensions, Shatapatha Brahmana" },
      { name: "सामवेद", enName: "Samaveda", slug: "samaveda", desc: "सामगान, छान्दोग्य व केनोपनिषद्", enDesc: "Musical chants, Chandogya & Kena Upanishads" },
      { name: "अथर्ववेद", enName: "Atharvaveda", slug: "atharvaveda", desc: "शौनक, पैप्पलाद, मुण्डक व माण्डूक्य", enDesc: "Shaunaka, Paippalada, Mundaka & Mandukya" }
    ]
  },
  "veda/yajurveda": {
    categorySlug: "veda",
    subjectSlug: "yajurveda",
    name: "यजुर्वेद",
    enName: "Yajurveda",
    eyebrow: "वेद → यजुर्वेद",
    enEyebrow: "VEDA → YAJURVEDA",
    intro: "यजुर्वेद यज्ञ, कर्मकाण्ड, मंत्र एवं अनुष्ठान विधान का प्रमुख वेद है। इसके दो मुख्य विभाग हैं — शुक्ल यजुर्वेद (माध्यन्दिना, काण्व व सूत्र ग्रंथ) और कृष्ण यजुर्वेद (तैत्तिरीय, मैत्रायणी, कठ, कपिष्ठल)।",
    enIntro: "Yajurveda is the liturgical and procedural bedrock of Vedic rituals, mantras, and sacrificial formulations. It comprises two major traditions — Shukla Yajurveda (Madhyandina, Kanva and sutras) and Krishna Yajurveda (Taittiriya, Maitrayani, Katha, Kapishthala).",
    quickInfo: {
      type: "Veda (यज्ञ कर्म श्रुति)",
      enType: "Veda (Liturgical Shruti)",
      language: "वैदिक संस्कृत",
      enLanguage: "Vedic Sanskrit",
      content: "Shukla & Krishna · Samhita · Brahmana · Aranyaka · Upanishad · Sutras",
      explore: "Madhyandina · Kanva · Taittiriya · Maitrayani · Kathaka",
      mandalCount: "२ मुख्य धाराएँ",
      enMandalCount: "2 Main Traditions",
      suktaCount: "४० अध्याय (शुक्ल) • ७ काण्ड (तैत्तिरीय)",
      enSuktaCount: "40 Chapters (Shukla) • 7 Kandas (Taittiriya)",
      mantraCount: "१९७५+ मंत्र (शुक्ल) • २१९८ (कृष्ण)",
      enMantraCount: "1,975+ Verses (Shukla) • 2,198 (Krishna)",
      chiefPriest: "अध्वर्यु (Adhvaryu)",
      enChiefPriest: "Adhvaryu (Officiating Priest)",
      chiefRishis: "याज्ञवल्क्य, तित्तिरि, वैशम्पायन, कठ, कात्यायन, पारस्कर, बौधायन",
      enChiefRishis: "Yajnavalkya, Tittiri, Vaishampayana, Katha, Katyayana, Paraskara, Baudhayana"
    },
    navTabs: ["Overview", "Shukla Yajurveda", "Krishna Yajurveda", "Structure", "Texts", "Rishi & Devata", "Articles", "Grantha"],
    overviewText: "यजुर्वेद यज्ञीय क्रियाओं का मार्गदर्शक वेद है। शुक्ल यजुर्वेद में महर्षि याज्ञवल्क्य द्वारा सूर्यदेव से साक्षात्कृत शुद्ध मंत्र भाग संकलित है (माध्यन्दिना एवं काण्व शाखा), जिसके साथ विशाल शतपथ ब्राह्मण और ईश तथा बृहदारण्यक जैसे प्रधान उपनिषद आते हैं। कृष्ण यजुर्वेद में तैत्तिरीय, मैत्रायणी, कठ एवं कपिष्ठल शाखाएँ हैं जिनमें श्री रुद्राध्याय, तैत्तिरीय ब्राह्मण, तैत्तिरीय आरण्यक और कठोपनिषद सम्मिलित हैं।",
    enOverviewText: "The Yajurveda is the procedural guide for Vedic ceremonies. Shukla Yajurveda preserves the pristine verse portions revealed to Maharshi Yajnavalkya by the solar deity Surya (Madhyandina and Kanva recensions), accompanied by the monumental Shatapatha Brahmana and premier Upanishads including Isha and Brihadaranyaka. Krishna Yajurveda preserves Taittiriya, Maitrayani, Katha, and Kapishthala recensions, which integrate the revered Shri Rudradhyaya, Taittiriya Brahmana, Taittiriya Aranyaka, and Katha Upanishad.",
    structureCards: [
      { num: "शुक्ल यजुर्वेद", enNum: "Shukla Yajurveda", title: "माध्यन्दिना व काण्व", enTitle: "Madhyandina & Kanva", desc: "वाजसनेयि संहिता (४० अध्याय, १९७५ मंत्र), शतपथ ब्राह्मण (१४ काण्ड), ईश व बृहदारण्यक उपनिषद", enDesc: "Vajasaneyi Samhita (40 chapters, 1,975 verses), Shatapatha Brahmana (14 Kandas), Isha & Brihadaranyaka" },
      { num: "कृष्ण यजुर्वेद", enNum: "Krishna Yajurveda", title: "तैत्तिरीय, मैत्रायणी, कठ", enTitle: "Taittiriya, Maitrayani, Katha", desc: "तैत्तिरीय संहिता (श्री रुद्राध्याय), तैत्तिरीय ब्राह्मण, तैत्तिरीय आरण्यक, कठोपनिषद", enDesc: "Taittiriya Samhita (Shri Rudradhyaya), Taittiriya Brahmana, Taittiriya Aranyaka, Katha Upanishad" },
      { num: "कल्प व सूत्र", enNum: "Kalpa & Sutras", title: "पारस्कर, कात्यायन, बौधायन", enTitle: "Paraskara, Katyayana, Baudhayana", desc: "श्रौत, गृह्य, धर्म व शुल्ब सूत्र (वैदिक ज्यामिति व संस्कार)", enDesc: "Shrauta, Grihya, Dharma & Shulba Sutras (Vedic geometry and domestic rituals)" }
    ],
    availableTexts: [
      { title: "माध्यन्दिना संहिता (वाजसनेयि)", enTitle: "Madhyandina Samhita (Vajasaneyi)", desc: "४० अध्याय, ३०३ अनुवाक, १९७५ मंत्र (रुद्राध्याय, शिवसंकल्प, ईशावास्य)", enDesc: "40 Chapters, 303 Anuvakas, 1,975 Verses (Rudradhyaya, Shiva Sankalpa, Ishavasya)" },
      { title: "काण्व संहिता", enTitle: "Kanva Samhita", desc: "४० अध्याय, ३२८ अनुवाक, २०८६ मंत्र", enDesc: "40 Chapters, 328 Anuvakas, 2,086 Verses" },
      { title: "तैत्तिरीय संहिता", enTitle: "Taittiriya Samhita", desc: "७ काण्ड (अष्टक), ४४ प्रपाठक, ६५१ अनुवाक (श्री रुद्राध्याय नमकम्-चमकम्)", enDesc: "7 Kandas (Ashtakas), 44 Prapathakas, 651 Anuvakas (Shri Rudradhyaya Namakam-Chamakam)" },
      { title: "शतपथ ब्राह्मण (माध्यन्दिना पाठ)", enTitle: "Shatapatha Brahmana (Madhyandina)", desc: "१४ काण्ड, १०० प्रपाठक, ४३८ ब्राह्मण (विशालतम वैदिक ब्राह्मण)", enDesc: "14 Kandas, 100 Prapathakas, 438 Brahmanas (Largest Vedic Brahmana text)" },
      { title: "शतपथ ब्राह्मण (काण्व पाठ)", enTitle: "Shatapatha Brahmana (Kanva)", desc: "१७ काण्ड, १०४ प्रपाठक", enDesc: "17 Kandas, 104 Prapathakas" },
      { title: "काठक संहिता व मैत्रायणी संहिता", enTitle: "Kathaka Samhita & Maitrayani Samhita", desc: "कठोपनिषद एवं मानव श्रौतसूत्र परंपरा", enDesc: "Katha Upanishad and Manava Shrautasutra tradition" }
    ],
    rishis: ["याज्ञवल्क्य", "तित्तिरि", "वैशम्पायन", "कठ", "मैत्रेय", "कात्यायन", "पारस्कर", "बौधायन", "आपस्तम्ब"],
    enRishis: ["Yajnavalkya", "Tittiri", "Vaishampayana", "Katha", "Maitreya", "Katyayana", "Paraskara", "Baudhayana", "Apastamba"],
    devatas: ["रुद्र (शिव)", "अग्नि", "सविता", "प्रजापति", "वायु", "सोम", "इंद्र", "वरुण"],
    enDevatas: ["Rudra (Shiva)", "Agni", "Savita", "Prajapati", "Vayu", "Soma", "Indra", "Varuna"],
    articles: [
      {
        id: "rudrabhisheka",
        title: "श्री रुद्राध्याय एवं रुद्राभिषेक विधान",
        enTitle: "Shri Rudradhyaya & Rudrabhisheka Procedures",
        desc: "यजुर्वेद तैत्तिरीय संहिता (४.५) एवं वाजसनेयि संहिता (अध्याय १६) का संपूर्ण शास्त्रीय विधान।",
        enDesc: "Complete liturgical manual of Taittiriya Samhita (4.5) and Vajasaneyi Samhita (Chapter 16).",
        slug: "rudrabhisheka"
      },
      {
        id: "isha-upanishad",
        title: "ईशावास्योपनिषद् — यजुर्वेद ४०वाँ अध्याय",
        enTitle: "Isha Upanishad — Yajurveda Chapter 40",
        desc: "ईशावास्यमिदं सर्वं — त्यागपूर्वक भोग, निष्काम कर्म और आत्मतत्व का साक्षात्कार।",
        enDesc: "Ishavasyamidam Sarvam — Renunciation, detached action, and realization of the supreme Self.",
        slug: "isha-upanishad"
      },
      {
        id: "shatapatha-brahmana",
        title: "शतपथ ब्राह्मण की महत्ता एवं संरचना",
        enTitle: "Structure and Significance of Shatapatha Brahmana",
        desc: "१४ काण्डों में विस्तृत यज्ञ, आख्यान (मत्स्य अवतार, पुरूरवा-उर्वशी) एवं बृहदारण्यक का उद्गम।",
        enDesc: "Sacrificial rituals, cosmic legends (Matsya, Pururavas-Urvashi) across 14 Kandas and origins of Brihadaranyaka.",
        slug: "shatapatha-brahmana"
      }
    ],
    relatedGranthas: [
      { name: "वाजसनेयि माध्यन्दिना संहिता", enName: "Vajasaneyi Madhyandina Samhita", type: "संहिता", enType: "Samhita", author: "महर्षि याज्ञवल्क्य", enAuthor: "Maharshi Yajnavalkya", slug: "shukla-yajurveda" },
      { name: "शतपथ ब्राह्मण", enName: "Shatapatha Brahmana", type: "ब्राह्मण", enType: "Brahmana", author: "याज्ञवल्क्य परंपरा", enAuthor: "Yajnavalkya Tradition", slug: "shatapatha-brahmana" },
      { name: "तैत्तिरीय संहिता", enName: "Taittiriya Samhita", type: "संहिता", enType: "Samhita", author: "ऋषि तित्तिरि", enAuthor: "Rishi Tittiri", slug: "taittiriya-samhita" },
      { name: "तैत्तिरीय ब्राह्मण", enName: "Taittiriya Brahmana", type: "ब्राह्मण", enType: "Brahmana", author: "तित्तिरि परंपरा", enAuthor: "Tittiri Tradition", slug: "taittiriya-brahmana" },
      { name: "तैत्तिरीय आरण्यक", enName: "Taittiriya Aranyaka", type: "आरण्यक", enType: "Aranyaka", author: "तित्तिरि परंपरा", enAuthor: "Tittiri Tradition", slug: "taittiriya-aranyaka" },
      { name: "ईशावास्योपनिषद्", enName: "Isha Upanishad", type: "उपनिषद", enType: "Upanishad", author: "प्रस्थानत्रयी", enAuthor: "Prasthanatrayi", slug: "isha-upanishad" },
      { name: "बृहदारण्यकोपनिषद्", enName: "Brihadaranyaka Upanishad", type: "उपनिषद", enType: "Upanishad", author: "प्रस्थानत्रयी", enAuthor: "Prasthanatrayi", slug: "brihadaranyaka-upanishad" },
      { name: "कठोपनिषद्", enName: "Katha Upanishad", type: "उपनिषद", enType: "Upanishad", author: "यम-नचिकेता संवाद", enAuthor: "Yama-Nachiketa Dialogue", slug: "katha-upanishad" },
      { name: "तैत्तिरीयोपनिषद्", enName: "Taittiriya Upanishad", type: "उपनिषद", enType: "Upanishad", author: "प्रस्थानत्रयी", enAuthor: "Prasthanatrayi", slug: "taittiriya-upanishad" },
      { name: "श्वेताश्वतरोपनिषद्", enName: "Shvetashvatara Upanishad", type: "उपनिषद", enType: "Upanishad", author: "महर्षि श्वेताश्वतर", enAuthor: "Maharshi Shvetashvatara", slug: "shvetashvatara-upanishad" },
      { name: "बौधायन शुल्बसूत्र", enName: "Baudhayana Shulbasutra", type: "शुल्बसूत्र", enType: "Shulbasutra", author: "महर्षि बौधायन", enAuthor: "Maharshi Baudhayana", slug: "baudhayana-sulbasutra" }
    ],
    relatedSubjects: [
      { name: "ऋग्वेद", enName: "Rigveda", slug: "rigveda", desc: "शाकल शाखा, १० मण्डल, १०२८ सूक्त", enDesc: "Shakala recension, 10 Mandalas, 1,028 Suktas" },
      { name: "सामवेद", enName: "Samaveda", slug: "samaveda", desc: "कौथुम, राणायनीय, जैमिनीय शाखा", enDesc: "Kauthuma, Ranayaniya, Jaiminiya recensions" },
      { name: "अथर्ववेद", enName: "Atharvaveda", slug: "atharvaveda", desc: "शौनक, पैप्पलाद शाखा", enDesc: "Shaunaka, Paippalada recensions" }
    ]
  },
  "veda/samaveda": {
    categorySlug: "veda",
    subjectSlug: "samaveda",
    name: "सामवेद",
    enName: "Samaveda",
    eyebrow: "वेद → सामवेद",
    enEyebrow: "VEDA → SAMAVEDA",
    intro: "सामवेद वैदिक गान, संगीत एवं आध्यात्मिक माधुर्य का दिव्य स्रोत है। भगवान श्रीकृष्ण ने गीता में स्वयं कहा है — 'वेदानां सामवेदोऽस्मि' (वेदों में मैं सामवेद हूँ)। इसमें कौथुम, राणायनीय और जैमिनीय तीन मुख्य शाखाएँ हैं।",
    enIntro: "Samaveda is the divine matrix of Vedic melody, sacred music, and mystical chanting. In the Bhagavad Gita, Lord Krishna declared: 'Vedanam Samavedo Asmi' (Among the Vedas, I am the Samaveda). Its three living recensions are Kauthuma, Ranayaniya, and Jaiminiya.",
    quickInfo: {
      type: "Veda (सामगान श्रुति)",
      enType: "Veda (Melodic Chanting Shruti)",
      language: "वैदिक संस्कृत एवं सामगान स्वर",
      enLanguage: "Vedic Sanskrit & Musical Notation",
      content: "Samhita · 8-9 Brahmanas · Aranyaka · Chandogya & Kena · Sutras",
      explore: "Kauthuma · Ranayaniya · Jaiminiya (Talavakara)",
      mandalCount: "२ आर्चिक (पूर्वार्चिक व उत्तरार्चिक)",
      enMandalCount: "2 Archikas (Purvarchika & Uttararchika)",
      suktaCount: "१८७५ साम / छंद",
      enSuktaCount: "1,875 Samas / Metres",
      mantraCount: "१५०४ ऋक्-आधारित • ९९ मौलिक",
      enMantraCount: "1,504 Rik-derived • 99 Independent",
      chiefPriest: "उद्गातृ (Udgatri)",
      enChiefPriest: "Udgatri (Chanting Priest)",
      chiefRishis: "जैमिनि, सुकर्मा, कौथुम, राणायन, उद्दालक आरुणि, सत्यकाम जाबाल",
      enChiefRishis: "Jaimini, Sukarma, Kauthuma, Ranayana, Uddalaka Aruni, Satyakama Jabala"
    },
    navTabs: ["Overview", "3 Shakhas", "Unified Literature", "Brahmanas", "Upanishads", "Music & Svaras", "Articles"],
    overviewText: "सामवेद ऋचाओं का संगीतमय गायन (उद्गीथ) है। इसके प्रमुख तीन शाखा विभाग हैं: कौथुम शाखा (उत्तर-पश्चिम-पूर्व भारत), राणायनीय शाखा (महाराष्ट्र-कर्नाटक), और जैमिनीय/तवलकार शाखा (केरल-तमिलनाडु)। सामवेद के ८-९ ब्राह्मण हैं (ताण्ड्य, षड्विंश, सामविधान, आर्षेय, देवताध्याय, छांदोग्य, संहितोपनिषद, वंश, जैमिनीय), और इसके अंतर्गत छान्दोग्योपनिषद् ('तत्त्वमसि') एवं केनोपनिषद् ('केनेषितं पतति...') जैसे अत्यंत महत्वपूर्ण उपनिषद आते हैं।",
    enOverviewText: "Samaveda embodies the musical rendition (Udgitha) of Vedic hymns. Its three principal recensions are Kauthuma Shakha (North, West and East India), Ranayaniya Shakha (Maharashtra and Karnataka), and Jaiminiya/Talavakara Shakha (Kerala and Tamil Nadu). It is accompanied by 8-9 Brahmanas (Tandya, Shadvimsha, Samavidhana, Arsheya, Devatadhyaya, Chandogya, Samhitopanishad, Vamsha, Jaiminiya) and supreme Upanishads including Chandogya ('Tat Tvam Asi') and Kena Upanishad.",
    structureCards: [
      { num: "३ मुख्य शाखाएँ", enNum: "3 Main Shakhas", title: "कौथुम, राणायनीय, जैमिनीय", enTitle: "Kauthuma, Ranayaniya, Jaiminiya", desc: "उत्तर, पश्चिम, दक्षिण व पूर्व भारत की जीवंत सामगान परंपराएँ", enDesc: "Living chanting traditions across North, West, South, and East India" },
      { num: "१८७५ साम", enNum: "1,875 Samas", title: "पूर्वार्चिक व उत्तरार्चिक", enTitle: "Purvarchika & Uttararchika", desc: "पूर्वार्चिक (५८५ साम) एवं उत्तरार्चिक (१२२५ साम) — ग्रामगेय व अरण्यगेय गान", enDesc: "Purvarchika (585 Samas) and Uttararchika (1,225 Samas) — Gramageya and Aranyageya chants" },
      { num: "८-९ ब्राह्मण व २ उपनिषद", enNum: "8-9 Brahmanas & 2 Upanishads", title: "ताण्ड्य, छांदोग्य व केन", enTitle: "Tandya, Chandogya & Kena", desc: "ताण्ड्य महाब्राह्मण, षड्विंश, छान्दोग्य उपनिषद ('तत्त्वमसि') और केनोपनिषद्", enDesc: "Tandya Mahabrahmana, Shadvimsha, Chandogya Upanishad ('Tat Tvam Asi') and Kena Upanishad" }
    ],
    availableTexts: [
      { title: "सामवेद संहिता (पूर्वार्चिक)", enTitle: "Samaveda Samhita (Purvarchika)", desc: "६ प्रपाठक (आग्नेय, ऐन्द्र, पवमान, आरण्य पर्व - ५८५ छंद)", enDesc: "6 Prapathakas (Agneya, Aindra, Pavamana, Aranya Parva - 585 metres)" },
      { title: "सामवेद संहिता (उत्तरार्चिक)", enTitle: "Samaveda Samhita (Uttararchika)", desc: "९ प्रपाठक, २१ अध्याय (१२२५ मंत्र)", enDesc: "9 Prapathakas, 21 chapters (1,225 verses)" },
      { title: "ताण्ड्य महाब्राह्मण (पञ्चविंश)", enTitle: "Tandya Mahabrahmana (Panchavimsha)", desc: "२५ अध्याय (व्रात्यस्तोम एवं सोमयाग विधान)", enDesc: "25 chapters (Vratyastoma rites and Soma sacrifices)", slug: "tandya-mahabrahmana" },
      { title: "छान्दोग्य उपनिषद", enTitle: "Chandogya Upanishad", desc: "८ प्रपाठक — ॐकार उद्गीथ, शाण्डिल्य विद्या, तत्त्वमसि, सनत्कुमार-नारद संवाद", enDesc: "8 Prapathakas — Omkara Udgitha, Shandilya Vidya, Tat Tvam Asi, Sanatkumara-Narada dialogue", slug: "chandogya-upanishad" },
      { title: "केन उपनिषद (तवलकार उपनिषद)", enTitle: "Kena Upanishad (Talavakara)", desc: "४ खण्ड — यक्ष उपाख्यान एवं ब्रह्मचेतना", enDesc: "4 sections — The Yaksha episode and supreme Brahman consciousness", slug: "kena-upanishad" }
    ],
    rishis: ["जैमिनि", "सुकर्मा", "कौथुम", "राणायन", "उद्दालक आरुणि", "श्वेतकेतु", "सत्यकाम जाबाल", "सनत्कुमार"],
    enRishis: ["Jaimini", "Sukarma", "Kauthuma", "Ranayana", "Uddalaka Aruni", "Shvetaketu", "Satyakama Jabala", "Sanatkumara"],
    devatas: ["सोम", "अग्नि", "इंद्र", "सविता", "वायु", "प्रजापति"],
    enDevatas: ["Soma", "Agni", "Indra", "Savita", "Vayu", "Prajapati"],
    articles: [
      {
        id: "chandogya-upanishad",
        title: "छान्दोग्य उपनिषद का तात्विक रहस्य",
        enTitle: "Philosophical Secrets of Chandogya Upanishad",
        desc: "ॐकार उद्गीथ, तत्त्वमसि महावाक्य और शाण्डिल्य विद्या ('सर्वं खल्विदं ब्रह्म')।",
        enDesc: "Omkara Udgitha, Tat Tvam Asi Mahavakya, and Shandilya Vidya ('All this is Brahman').",
        slug: "chandogya-upanishad"
      },
      {
        id: "kena-upanishad",
        title: "केनोपनिषद् — 'केनेषितं पतति प्रेषितं मनः'",
        enTitle: "Kena Upanishad — In Search of the Ultimate Impeller",
        desc: "तवलकार आरण्यक का चतुर्थ अध्याय — यक्ष उपाख्यान और उमा हैमवती संवाद।",
        enDesc: "Chapter 4 of Talavakara Aranyaka — The Yaksha parable and divine discourse of Uma Haimavati.",
        slug: "kena-upanishad"
      },
      {
        id: "tandya-mahabrahmana",
        title: "ताण्ड्य महाब्राह्मण (पञ्चविंश ब्राह्मण)",
        enTitle: "Tandya Mahabrahmana (Panchavimsha Brahmana)",
        desc: "२५ प्रपाठकों में विस्तृत व्रात्यस्तोम एवं सोमयाग साम-गान विधान।",
        enDesc: "Elaborate rituals of Vratyastoma and Soma chants across 25 Prapathakas.",
        slug: "tandya-mahabrahmana"
      }
    ],
    relatedGranthas: [
      { name: "ताण्ड्य महाब्राह्मण", enName: "Tandya Mahabrahmana", type: "ब्राह्मण", enType: "Brahmana", author: "वैदिक परंपरा", enAuthor: "Vedic Tradition", slug: "tandya-mahabrahmana" },
      { name: "छान्दोग्य उपनिषद", enName: "Chandogya Upanishad", type: "उपनिषद", enType: "Upanishad", author: "प्रस्थानत्रयी ('तत्त्वमसि')", enAuthor: "Prasthanatrayi ('Tat Tvam Asi')", slug: "chandogya-upanishad" },
      { name: "केनोपनिषद्", enName: "Kena Upanishad", type: "उपनिषद", enType: "Upanishad", author: "प्रस्थानत्रयी", enAuthor: "Prasthanatrayi", slug: "kena-upanishad" }
    ],
    relatedSubjects: [
      { name: "ऋग्वेद", enName: "Rigveda", slug: "rigveda", desc: "मूल मंत्र एवं सूक्त संग्रह", enDesc: "Foundational verses and Suktas collection" },
      { name: "यजुर्वेद", enName: "Yajurveda", slug: "yajurveda", desc: "यज्ञ एवं कर्मकाण्ड परंपरा", enDesc: "Liturgical rituals and sacrificial formulas" },
      { name: "अथर्ववेद", enName: "Atharvaveda", slug: "atharvaveda", desc: "जीवन विद्या व राष्ट्र सूक्त", enDesc: "Life sciences and national welfare hymns" }
    ]
  },
  "veda/atharvaveda": {
    categorySlug: "veda",
    subjectSlug: "atharvaveda",
    name: "अथर्ववेद",
    enName: "Atharvaveda",
    eyebrow: "वेद → अथर्ववेद",
    enEyebrow: "VEDA → ATHARVAVEDA",
    intro: "अथर्ववेद जीवन, समाज, राष्ट्र, भैषज्य (आयुर्वेद), विज्ञान एवं ब्रह्मविद्या का महावेद है। महर्षि अथर्वा और अंगिरा द्वारा साक्षात्कृत इस वेद के दो मुख्य उपलब्ध विभाग हैं — शौनक शाखा एवं पैप्पलाद शाखा।",
    enIntro: "Atharvaveda is the comprehensive Vedic canon of life, society, wellness, medicine (Ayurveda), statecraft, and Supreme Brahman wisdom. Revealed through Maharshi Atharva and Angiras, its two extant recensions are Shaunaka and Paippalada Shakhas.",
    quickInfo: {
      type: "Veda (ब्रह्मवेद / भैषज्य श्रुति)",
      enType: "Veda (Brahmaveda & Healing Shruti)",
      language: "वैदिक संस्कृत",
      enLanguage: "Vedic Sanskrit",
      content: "Shaunaka & Paippalada · Gopatha · Mundaka · Mandukya · Prashna · Sutras",
      explore: "Shaunaka Shakha · Paippalada Shakha",
      mandalCount: "२० काण्ड",
      enMandalCount: "20 Kandas",
      suktaCount: "७३० सूक्त",
      enSuktaCount: "730 Suktas",
      mantraCount: "५,९७७ मंत्र",
      enMantraCount: "5,977 Verses",
      chiefPriest: "ब्रह्मा (Brahma - सर्वयज्ञ निरीक्षक)",
      enChiefPriest: "Brahma (Supreme Overseer Priest)",
      chiefRishis: "अथर्वा, अंगिरा, भृगु, पिप्पलाद, शौनक, कौशिक",
      enChiefRishis: "Atharva, Angiras, Bhrigu, Pippalada, Shaunaka, Kaushika"
    },
    navTabs: ["Overview", "Shaunaka Shakha", "Paippalada Shakha", "Prithvi Sukta", "Brahmanas", "Upanishads", "Articles"],
    overviewText: "अथर्ववेद को 'ब्रह्मवेद' भी कहा जाता है क्योंकि इसका मुख्य ऋत्विक 'ब्रह्मा' होता है, जो संपूर्ण यज्ञ की देखरेख करता है। शौनक शाखा में २० काण्ड, ७३० सूक्त और ५९७७ मंत्र हैं। इसमें प्रसिद्ध पृथ्वी सूक्त (भूमि सूक्त १२.१ - 'माता भूमिः पुत्रोऽहं पृथिव्याः'), गोपथ ब्राह्मण, तथा मुण्डक उपनिषद ('सत्यमेव जयते'), माण्डूक्य उपनिषद ('अयमात्मा ब्रह्म'), और प्रश्न उपनिषद जैसे विश्वप्रसिद्ध दार्शनिक ग्रंथ समाहित हैं।",
    enOverviewText: "Atharvaveda is celebrated as 'Brahmaveda' because its chief officiating priest is Brahma, the supreme supervisor of the entire sacrificial arena. The Shaunaka recension comprises 20 Kandas, 730 Suktas, and 5,977 verses. It preserves the monumental Prithvi Sukta (Bhumi Sukta 12.1 — 'The Earth is my mother, and I am her child'), Gopatha Brahmana, and world-renowned Upanishads including Mundaka ('Satyameva Jayate'), Mandukya ('Ayam Atma Brahma'), and Prashna Upanishad.",
    structureCards: [
      { num: "शौनक शाखा", enNum: "Shaunaka Shakha", title: "२० काण्ड • ७३० सूक्त", enTitle: "20 Kandas • 730 Suktas", desc: "५,९७७ मंत्र — पृथ्वी सूक्त, भैषज्य सूक्त, ब्रह्मचर्य सूक्त, काल सूक्त", enDesc: "5,977 Verses — Prithvi Sukta, Healing Hymns, Brahmacharya Sukta, Kala Sukta" },
      { num: "गोपथ ब्राह्मण", enNum: "Gopatha Brahmana", title: "पूर्व व उत्तर गोपथ", enTitle: "Purva & Uttara Gopatha", desc: "अथर्ववेद का एकमात्र उपलब्ध ब्राह्मण ग्रंथ — ब्रह्मा ऋत्विक के कर्तव्य व यज्ञ विधान", enDesc: "The sole extant Brahmana of Atharvaveda — Duties of the Brahma priest and ritual exposition" },
      { num: "३ प्रमुख उपनिषद", enNum: "3 Principal Upanishads", title: "मुण्डक, माण्डूक्य, प्रश्न", enTitle: "Mundaka, Mandukya, Prashna", desc: "'सत्यमेव जयते' (मुण्डक), 'अयमात्मा ब्रह्म' (माण्डूक्य), पिप्पलाद संवाद (प्रश्न)", enDesc: "'Satyameva Jayate' (Mundaka), 'Ayam Atma Brahma' (Mandukya), Pippalada dialogue (Prashna)" }
    ],
    availableTexts: [
      { title: "शौनक संहिता (काण्ड १ - २०)", enTitle: "Shaunaka Samhita (Kandas 1 - 20)", desc: "२० काण्ड, ३४ प्रपाठक, १११ अनुवाक, ७३० सूक्त, ५,९७७ मंत्र", enDesc: "20 Kandas, 34 Prapathakas, 111 Anuvakas, 730 Suktas, 5,977 Verses" },
      { title: "पृथ्वी सूक्त (भूमि सूक्त १२.१)", enTitle: "Prithvi Sukta (Bhumi Sukta 12.1)", desc: "६३ ऋचाएँ — पर्यावरण, मातृभूमि व राष्ट्रभक्ति का अमर सूक्त", enDesc: "63 Verses — The immortal Vedic anthem of environmental sanctity and mother earth", slug: "prithvi-sukta" },
      { title: "गोपथ ब्राह्मण (पूर्व व उत्तर)", enTitle: "Gopatha Brahmana (Purva & Uttara)", desc: "११ प्रपाठक (५ पूर्व + ६ उत्तर) — यज्ञ व ॐकार माहात्म्य", enDesc: "11 Prapathakas (5 Purva + 6 Uttara) — Sacrificial rites and Omkara glory", slug: "gopatha-brahmana" },
      { title: "मुण्डक उपनिषद", enTitle: "Mundaka Upanishad", desc: "३ मुण्डक, ६ खण्ड — 'सत्यमेव जयते नानृतम्', परा-अपरा विद्या, द्वौ सुपर्णा", enDesc: "3 Mundakas, 6 Khandas — 'Satyameva Jayate', higher & lower knowledge, two birds parable", slug: "mundaka-upanishad" },
      { title: "माण्डूक्य उपनिषद", enTitle: "Mandukya Upanishad", desc: "१२ मंत्र — ॐकार, जाग्रत-स्वप्न-सुषुप्ति-तुरीय, 'अयमात्मा ब्रह्म'", enDesc: "12 Mantras — Omkara, waking-dreaming-deep sleep-Turiya states, 'Ayam Atma Brahma'", slug: "mandukya-upanishad" },
      { title: "प्रश्न उपनिषद", enTitle: "Prashna Upanishad", desc: "६ प्रश्न — महर्षि पिप्पलाद और ६ ऋषियों का आध्यात्मिक संवाद", enDesc: "6 Questions — Metaphysical dialogue between Maharshi Pippalada and six inquiring sages", slug: "prashna-upanishad" },
      { title: "कौशिक गृह्यसूत्र", enTitle: "Kaushika Grihyasutra", desc: "शांतिक-पौष्टिक, भैषज्य एवं गृह्य संस्कार विधान", enDesc: "Peace rituals, wellness medicine, and domestic sacraments", slug: "kaushika-sutra" },
      { title: "वैतान श्रौतसूत्र", enTitle: "Vaitana Shrautasutra", desc: "अथर्ववेदीय श्रौत याग व ब्रह्मा ऋत्विक विधान", enDesc: "Atharvavedic solemn sacrifices and officiating procedures of the Brahma priest", slug: "vaitana-shrautasutra" }
    ],
    rishis: ["अथर्वा", "अंगिरा", "भृगु", "पिप्पलाद", "शौनक", "कौशिक"],
    enRishis: ["Atharva", "Angiras", "Bhrigu", "Pippalada", "Shaunaka", "Kaushika"],
    devatas: ["ब्रह्म", "वरुण", "अग्नि", "इंद्र", "काल", "स्कम्भ", "पृथ्वी माता", "रोहित"],
    enDevatas: ["Brahman", "Varuna", "Agni", "Indra", "Kala", "Skambha", "Mother Prithvi", "Rohita"],
    articles: [
      {
        id: "prithvi-sukta",
        title: "पृथ्वी सूक्त (१२.१) — सनातन पर्यावरण व राष्ट्र दर्शन",
        enTitle: "Prithvi Sukta (12.1) — Vedic Ecology & Mother Earth",
        desc: "'माता भूमिः पुत्रोऽहं पृथिव्याः' — अथर्ववेद के भूमि सूक्त का तात्विक एवं आधुनिक महत्व।",
        enDesc: "'Mata Bhumih Putro'ham Prithivyah' — The metaphysical and contemporary significance of the Earth Hymn.",
        slug: "prithvi-sukta"
      },
      {
        id: "mundaka-upanishad",
        title: "मुण्डक उपनिषद — 'सत्यमेव जयते नानृतम्'",
        enTitle: "Mundaka Upanishad — 'Truth Alone Triumphs'",
        desc: "परा एवं अपरा विद्या, जीवात्मा-परमात्मा का सुपर्ण रूपक और मोक्ष मार्ग।",
        enDesc: "Higher and lower wisdom, the allegorical two birds of consciousness, and the path to liberation.",
        slug: "mundaka-upanishad"
      },
      {
        id: "mandukya-upanishad",
        title: "माण्डूक्योपनिषद् एवं ॐकार चेतना",
        enTitle: "Mandukya Upanishad & Omkara Consciousness",
        desc: "जाग्रत, स्वप्न, सुषुप्ति और तुरीय अवस्था का ॐकार के अक्षरों द्वारा विश्लेषण।",
        enDesc: "Analysis of waking, dreaming, deep sleep, and transcendental Turiya through the syllables of Om.",
        slug: "mandukya-upanishad"
      },
      {
        id: "prashna-upanishad",
        title: "प्रश्नोपनिषद् — महर्षि पिप्पलाद संवाद",
        enTitle: "Prashna Upanishad — Inquiries to Sage Pippalada",
        desc: "६ ऋषियों के सृष्टि, प्राण, रयि और षोडशकल पुरुष विषयक ६ दार्शनिक प्रश्न।",
        enDesc: "Six profound spiritual inquiries on creation, Prana, Rayi, and the sixteen-part Cosmic Being.",
        slug: "prashna-upanishad"
      }
    ],
    relatedGranthas: [
      { name: "गोपथ ब्राह्मण", enName: "Gopatha Brahmana", type: "ब्राह्मण", enType: "Brahmana", author: "ऋषि गोपथ", enAuthor: "Rishi Gopatha", slug: "gopatha-brahmana" },
      { name: "मुण्डक उपनिषद", enName: "Mundaka Upanishad", type: "उपनिषद", enType: "Upanishad", author: "प्रस्थानत्रयी ('सत्यमेव जयते')", enAuthor: "Prasthanatrayi ('Satyameva Jayate')", slug: "mundaka-upanishad" },
      { name: "माण्डूक्य उपनिषद", enName: "Mandukya Upanishad", type: "उपनिषद", enType: "Upanishad", author: "प्रस्थानत्रयी ('अयमात्मा ब्रह्म')", enAuthor: "Prasthanatrayi ('Ayam Atma Brahma')", slug: "mandukya-upanishad" },
      { name: "प्रश्न उपनिषद", enName: "Prashna Upanishad", type: "उपनिषद", enType: "Upanishad", author: "प्रस्थानत्रयी", enAuthor: "Prasthanatrayi", slug: "prashna-upanishad" },
      { name: "कौशिक सूत्र", enName: "Kaushika Sutra", type: "गृह्यसूत्र", enType: "Grihyasutra", author: "महर्षि कौशिक", enAuthor: "Maharshi Kaushika", slug: "kaushika-sutra" },
      { name: "वैतान श्रौतसूत्र", enName: "Vaitana Shrautasutra", type: "श्रौतसूत्र", enType: "Shrautasutra", author: "शौनक परंपरा", enAuthor: "Shaunaka Tradition", slug: "vaitana-shrautasutra" }
    ],
    relatedSubjects: [
      { name: "ऋग्वेद", enName: "Rigveda", slug: "rigveda", desc: "१० मण्डल, १०२८ सूक्त", enDesc: "10 Mandalas, 1,028 Suktas" },
      { name: "यजुर्वेद", enName: "Yajurveda", slug: "yajurveda", desc: "शुक्ल व कृष्ण शाखा", enDesc: "Shukla and Krishna recensions" },
      { name: "सामवेद", enName: "Samaveda", slug: "samaveda", desc: "सामगान व छान्दोग्य उपनिषद", enDesc: "Musical chants and Chandogya Upanishad" }
    ]
  },
  "veda/shukla-yajurveda": {
    categorySlug: "veda",
    subjectSlug: "shukla-yajurveda",
    name: "शुक्ल यजुर्वेद (वाजसनेयि)",
    enName: "Shukla Yajurveda",
    eyebrow: "यजुर्वेद → शुक्ल यजुर्वेद",
    enEyebrow: "VEDA → YAJURVEDA → SHUKLA",
    intro: "शुक्ल यजुर्वेद वाजसनेयि परंपरा का विशुद्ध पद्य-मंत्र संग्रह है। इसमें माध्यन्दिना और काण्व दो शाखाएँ हैं, जिनके साथ शतपथ ब्राह्मण, ईशावास्योपनिषद्, बृहदारण्यकोपनिषद्, और पारस्कर गृह्यसूत्र आते हैं।",
    enIntro: "Shukla Yajurveda is the pristine verse canon of the Vajasaneyi tradition. Preserved across Madhyandina and Kanva recensions, it is anchored by the Shatapatha Brahmana, Isha & Brihadaranyaka Upanishads, and Paraskara Grihyasutra.",
    quickInfo: {
      type: "Veda Branch (शुक्ल श्रुति)",
      enType: "Veda Branch (Shukla Shruti)",
      language: "वैदिक संस्कृत",
      enLanguage: "Vedic Sanskrit",
      content: "Madhyandina · Kanva · Shatapatha · Isha & Brihadaranyaka · Paraskara",
      explore: "Madhyandina Samhita · Kanva Samhita · Shatapatha Brahmana",
      mandalCount: "४० अध्याय",
      enMandalCount: "40 Chapters",
      suktaCount: "३०३ अनुवाक",
      enSuktaCount: "303 Anuvakas",
      mantraCount: "१९७५ मंत्र (माध्यन्दिन) • २०८६ (काण्व)",
      enMantraCount: "1,975 Verses (Madhyandina) • 2,086 (Kanva)",
      chiefPriest: "अध्वर्यु (याज्ञवल्क्य परंपरा)",
      enChiefPriest: "Adhvaryu (Yajnavalkya Tradition)"
    },
    navTabs: ["Overview", "Madhyandina", "Kanva", "Shatapatha", "Upanishads", "Sutras"],
    overviewText: "शुक्ल यजुर्वेद की उत्पत्ति महर्षि याज्ञवल्क्य द्वारा सूर्यदेव की आराधना से हुई। इसमें कर्मकांडीय गद्य भाग पृथक कर शतपथ ब्राह्मण के रूप में रखा गया है और संहिता में केवल शुद्ध मंत्र हैं।",
    enOverviewText: "Shukla Yajurveda was revealed to Maharshi Yajnavalkya through adoration of the Sun God. The ritualistic prose portions were compiled separately as the Shatapatha Brahmana, leaving the Samhita exclusively as pure poetic mantras.",
    structureCards: [
      { num: "माध्यन्दिना शाखा", enNum: "Madhyandina Shakha", title: "४० अध्याय • १९७५ मंत्र", enTitle: "40 Chapters • 1,975 Verses", desc: "उत्तर भारत में सर्वाधिक पठित वाजसनेयि संहिता", enDesc: "The most widely chanted Vajasaneyi Samhita in North and Central India" },
      { num: "काण्व शाखा", enNum: "Kanva Shakha", title: "४० अध्याय • २०८६ मंत्र", enTitle: "40 Chapters • 2,086 Verses", desc: "दक्षिण व पूर्व भारत में प्रचलित परंपरा", enDesc: "Prevalent recension across South and East India" },
      { num: "शतपथ ब्राह्मण", enNum: "Shatapatha Brahmana", title: "१४ काण्ड (माध्यन्दिन) / १७ काण्ड (काण्व)", enTitle: "14 Kandas (Madhyandina) / 17 Kandas (Kanva)", desc: "विशालतम ब्राह्मण एवं बृहदारण्यक का उद्गम", enDesc: "The largest Brahmana corpus and fountainhead of Brihadaranyaka Upanishad" }
    ],
    availableTexts: [
      { title: "माध्यन्दिना वाजसनेयि संहिता", enTitle: "Madhyandina Vajasaneyi Samhita", desc: "४० अध्याय — दर्शपूर्णमास, रुद्राध्याय, शिवसंकल्प, ईशावास्य", enDesc: "40 Chapters — Darshapurnamasa, Rudradhyaya, Shiva Sankalpa, Ishavasya" },
      { title: "काण्व वाजसनेयि संहिता", enTitle: "Kanva Vajasaneyi Samhita", desc: "४० अध्याय — काण्व पाठ परंपरा", enDesc: "40 Chapters — Kanva recension tradition" },
      { title: "शतपथ ब्राह्मण (१४ काण्ड)", enTitle: "Shatapatha Brahmana (14 Kandas)", desc: "यज्ञों का विशद निरूपण, आख्यान एवं अध्यात्म", enDesc: "Exposition of sacrificial rituals, philosophical narratives, and spirituality" },
      { title: "ईशावास्योपनिषद्", enTitle: "Isha Upanishad", desc: "४०वाँ अध्याय — १८ मंत्र", enDesc: "Chapter 40 — 18 Verses" },
      { title: "बृहदारण्यकोपनिषद्", enTitle: "Brihadaranyaka Upanishad", desc: "शतपथ का १४वाँ काण्ड — 'अहं ब्रह्मास्मि'", enDesc: "Kanda 14 of Shatapatha — 'Aham Brahmasmi'" },
      { title: "पारस्कर गृह्यसूत्र व कात्यायन श्रौतसूत्र", enTitle: "Paraskara Grihyasutra & Katyayana Shrautasutra", desc: "गृह्य संस्कार एवं वेदी निर्माण विधान", enDesc: "Domestic sacraments and altar construction procedures" }
    ],
    rishis: ["याज्ञवल्क्य", "कात्यायन", "पारस्कर", "कण्व"],
    enRishis: ["Yajnavalkya", "Katyayana", "Paraskara", "Kanva"],
    devatas: ["सूर्य", "रुद्र", "अग्नि", "प्रजापति"],
    enDevatas: ["Surya", "Rudra", "Agni", "Prajapati"],
    articles: [
      { id: "isha-upanishad", title: "ईशावास्योपनिषद्", enTitle: "Isha Upanishad", desc: "यजुर्वेद का ४०वाँ अध्याय", enDesc: "Chapter 40 of Yajurveda", slug: "isha-upanishad" },
      { id: "shatapatha-brahmana", title: "शतपथ ब्राह्मण", enTitle: "Shatapatha Brahmana", desc: "१४ काण्डों का महाग्रंथ", enDesc: "Monumental treatise in 14 Kandas", slug: "shatapatha-brahmana" }
    ],
    relatedGranthas: [
      { name: "वाजसनेयि संहिता", enName: "Vajasaneyi Samhita", type: "संहिता", enType: "Samhita", author: "याज्ञवल्क्य", enAuthor: "Yajnavalkya", slug: "shakala-samhita" },
      { name: "शतपथ ब्राह्मण", enName: "Shatapatha Brahmana", type: "ब्राह्मण", enType: "Brahmana", author: "याज्ञवल्क्य", enAuthor: "Yajnavalkya", slug: "shatapatha-brahmana" },
      { name: "ईशावास्योपनिषद्", enName: "Isha Upanishad", type: "उपनिषद", enType: "Upanishad", author: "प्रस्थानत्रयी", enAuthor: "Prasthanatrayi", slug: "isha-upanishad" },
      { name: "बृहदारण्यकोपनिषद्", enName: "Brihadaranyaka Upanishad", type: "उपनिषद", enType: "Upanishad", author: "प्रस्थानत्रयी", enAuthor: "Prasthanatrayi", slug: "brihadaranyaka-upanishad" }
    ],
    relatedSubjects: [
      { name: "कृष्ण यजुर्वेद", enName: "Krishna Yajurveda", slug: "krishna-yajurveda", desc: "तैत्तिरीय, मैत्रायणी, कठ शाखा", enDesc: "Taittiriya, Maitrayani, Katha recensions" }
    ]
  },
  "veda/krishna-yajurveda": {
    categorySlug: "veda",
    subjectSlug: "krishna-yajurveda",
    name: "कृष्ण यजुर्वेद",
    enName: "Krishna Yajurveda",
    eyebrow: "यजुर्वेद → कृष्ण यजुर्वेद",
    enEyebrow: "VEDA → YAJURVEDA → KRISHNA",
    intro: "कृष्ण यजुर्वेद में मंत्रों के साथ-साथ उनके विनियोग और व्याख्यात्मक गद्य (ब्राह्मण अंश) मिश्रित रूप से सन्निहित हैं। इसकी प्रमुख शाखाएँ तैत्तिरीय, मैत्रायणी, कठ और कपिष्ठल हैं।",
    enIntro: "In Krishna Yajurveda, mantras and explanatory prose (Brahmana commentary) are intertwined. Its primary extant recensions are Taittiriya, Maitrayani, Katha, and Kapishthala.",
    quickInfo: {
      type: "Veda Branch (कृष्ण श्रुति)",
      enType: "Veda Branch (Krishna Shruti)",
      language: "वैदिक संस्कृत",
      enLanguage: "Vedic Sanskrit",
      content: "Taittiriya · Maitrayani · Kathaka · Kapishthala · Baudhayana · Apastamba",
      explore: "Taittiriya Samhita · Kathopanishad · Taittiriya Aranyaka",
      mandalCount: "७ काण्ड (तैत्तिरीय)",
      enMandalCount: "7 Kandas (Taittiriya)",
      suktaCount: "४४ प्रपाठक",
      enSuktaCount: "44 Prapathakas",
      mantraCount: "२,१९८ मंत्र",
      enMantraCount: "2,198 Verses",
      chiefPriest: "अध्वर्यु (तित्तिरि परंपरा)",
      enChiefPriest: "Adhvaryu (Tittiri Tradition)"
    },
    navTabs: ["Overview", "Taittiriya", "Maitrayani", "Kathaka", "Upanishads", "Sutras"],
    overviewText: "कृष्ण यजुर्वेद दक्षिण भारत में अत्यंत व्यापक रूप से प्रचलित है। इसकी तैत्तिरीय शाखा में श्री रुद्राध्याय (४.५), चमकम्, तैत्तिरीय ब्राह्मण, तैत्तिरीय आरण्यक और तैत्तिरीय उपनिषद सम्मिलित हैं। काठक शाखा से प्रसिद्ध कठोपनिषद (यम-नचिकेता संवाद) प्राप्त होता है।",
    enOverviewText: "Krishna Yajurveda is extensively preserved across South India. Its Taittiriya recension features Shri Rudradhyaya (4.5), Chamakam, Taittiriya Brahmana, Taittiriya Aranyaka, and Taittiriya Upanishad. The Kathaka recension preserves the renowned Katha Upanishad (Yama-Nachiketa dialogue).",
    structureCards: [
      { num: "तैत्तिरीय शाखा", enNum: "Taittiriya Shakha", title: "संहिता, ब्राह्मण, आरण्यक", enTitle: "Samhita, Brahmana, Aranyaka", desc: "श्री रुद्राध्याय, महानारायण उपनिषद, तैत्तिरीय उपनिषद", enDesc: "Shri Rudradhyaya, Mahanarayana Upanishad, Taittiriya Upanishad" },
      { num: "मैत्रायणी शाखा", enNum: "Maitrayani Shakha", title: "४ काण्ड • मानव सूत्र", enTitle: "4 Kandas • Manava Sutras", desc: "मैत्रायणी संहिता व मानव श्रौत-गृह्यसूत्र", enDesc: "Maitrayani Samhita and Manava Shrauta-Grihya sutras" },
      { num: "कठ शाखा", enNum: "Katha Shakha", title: "काठक संहिता • कठोपनिषद", enTitle: "Kathaka Samhita • Katha Upanishad", desc: "यम-नचिकेता संवाद एवं आत्मतत्व मीमांसा", enDesc: "Yama-Nachiketa dialogue and Self-realization inquiry" }
    ],
    availableTexts: [
      { title: "तैत्तिरीय संहिता (७ काण्ड)", enTitle: "Taittiriya Samhita (7 Kandas)", desc: "श्री रुद्राध्याय, चमकम्, अश्वमेध, राजसूय", enDesc: "Shri Rudradhyaya, Chamakam, Ashvamedha, Rajasūya" },
      { title: "तैत्तिरीय ब्राह्मण (३ अष्टक)", enTitle: "Taittiriya Brahmana (3 Ashtakas)", desc: "नचिकेता उपाख्यान, नक्षत्र विद्या", enDesc: "Nachiketa legend, stellar astronomy (Nakshatra Vidya)" },
      { title: "तैत्तिरीय आरण्यक (१० प्रपाठक)", enTitle: "Taittiriya Aranyaka (10 Prapathakas)", desc: "अरुण प्रपाठक, पञ्चमहायज्ञ, महानारायण उपनिषद", enDesc: "Aruna Prapathaka, Pancha Mahayajna, Mahanarayana Upanishad" },
      { title: "तैत्तिरीय उपनिषद", enTitle: "Taittiriya Upanishad", desc: "शिक्षावल्ली, ब्रह्मानन्दवल्ली, भृगुवल्ली — 'सत्यं वद धर्मं चर'", enDesc: "Shikshavalli, Brahmanandavalli, Bhriguvalli — 'Satyam Vada Dharmam Chara'" },
      { title: "कठोपनिषद", enTitle: "Katha Upanishad", desc: "यम-नचिकेता संवाद — 'उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत'", enDesc: "Yama-Nachiketa dialogue — 'Arise, awake, and learn from the wise'" },
      { title: "बौधायन व आपस्तम्ब कल्पसूत्र", enTitle: "Baudhayana & Apastamba Kalpasutra", desc: "श्रौत, गृह्य, धर्म व शुल्ब सूत्र", enDesc: "Shrauta, Grihya, Dharma, and Shulba sutras" }
    ],
    rishis: ["तित्तिरि", "कठ", "मैत्रेय", "बौधायन", "आपस्तम्ब", "सत्याषाढ़"],
    enRishis: ["Tittiri", "Katha", "Maitreya", "Baudhayana", "Apastamba", "Satyashadha"],
    devatas: ["रुद्र", "अग्नि", "नारायण", "प्रजापति"],
    enDevatas: ["Rudra", "Agni", "Narayana", "Prajapati"],
    articles: [
      { id: "rudrabhisheka", title: "रुद्राभिषेक विधान", enTitle: "Rudrabhisheka Procedures", desc: "तैत्तिरीय संहिता रुद्राध्याय", enDesc: "Taittiriya Samhita Rudradhyaya manual", slug: "rudrabhisheka" }
    ],
    relatedGranthas: [
      { name: "तैत्तिरीय संहिता", enName: "Taittiriya Samhita", type: "संहिता", enType: "Samhita", author: "तित्तिरि", enAuthor: "Tittiri", slug: "taittiriya-samhita" },
      { name: "तैत्तिरीय उपनिषद", enName: "Taittiriya Upanishad", type: "उपनिषद", enType: "Upanishad", author: "प्रस्थानत्रयी", enAuthor: "Prasthanatrayi", slug: "isha-upanishad" },
      { name: "कठोपनिषद", enName: "Katha Upanishad", type: "उपनिषद", enType: "Upanishad", author: "यम-नचिकेता", enAuthor: "Yama-Nachiketa", slug: "isha-upanishad" }
    ],
    relatedSubjects: [
      { name: "शुक्ल यजुर्वेद", enName: "Shukla Yajurveda", slug: "shukla-yajurveda", desc: "माध्यन्दिना व काण्व शाखा", enDesc: "Madhyandina & Kanva recensions" }
    ]
  },
  "puja/shaiva": {
    categorySlug: "puja",
    subjectSlug: "shaiva",
    name: "शैव पूजन एवं रुद्राभिषेक",
    enName: "Shaiva Puja & Rudrabhisheka",
    eyebrow: "PUJA → SHAIVA TRADITION",
    intro: "शैव परंपरा में भगवान शिव के लिंग स्वरूप की उपासना, पञ्चामृत स्नान, रुद्राध्याय पाठ एवं एकादश द्रव्य अभिषेक का विशेष महात्म्य है।",
    quickInfo: {
      type: "Puja & Anushthana",
      language: "Sanskrit & Vedic",
      content: "Abhisheka · Mantras · Bilva Patra · Upachara",
      explore: "Vidhi · Articles · Sources",
      mandalCount: "११ अनुवाक",
      suktaCount: "रुद्राध्याय",
      mantraCount: "१६०+ मंत्र",
      chiefPriest: "शैव आचार्य / वैदिक विप्र"
    },
    articles: [
      {
        id: "rudrabhisheka",
        title: "रुद्राभिषेक संपूर्ण विधान",
        desc: "यजुर्वेद तैत्तिरीय संहिता अनुसार रुद्राभिषेक की शास्त्रोक्त विधि, अर्थ व स्रोत।",
        slug: "rudrabhisheka"
      }
    ],
    relatedGranthas: [
      { name: "कृष्ण यजुर्वेद तैत्तिरीय संहिता", type: "श्रुति", author: "वैदिक परंपरा", slug: "taittiriya-samhita" },
      { name: "शिव पुराण (विद्येश्वर संहिता)", type: "पुराण", author: "महर्षि वेदव्यास", slug: "rudrabhisheka" }
    ]
  },
  "puja/shodashopachara": {
    categorySlug: "puja",
    subjectSlug: "shodashopachara",
    name: "षोडशोपचार पूजन विधान",
    enName: "Shodashopachara Puja Vidhi (16 Sacred Offerings)",
    eyebrow: "PUJA → SHODASHOPACHARA CANON",
    enEyebrow: "PUJA → 16-STEP SACRED LITURGY",
    intro: "षोडशोपचार पूजन सनातन वैदिक एवं स्मार्त धर्म की सर्वाधिक मान्य एवं परिपूर्ण देव-उपासना पद्धति है। इसमें परमात्मा को साक्षात् हृदय-सिंहासन पर विराजमान मानकर आह्वान से लेकर पुष्पांजलि व क्षमा-प्रार्थना तक १६ पावन उपचार समर्पित किए जाते हैं।",
    enIntro: "Shodashopachara is the sovereign 16-step liturgical offering across Vedic and Smarta traditions, honoring the Supreme Divine with holistic physical, mental, and spiritual offerings from invocation (Avahana) to complete surrender.",
    quickInfo: {
      type: "Vedic & Smarta Liturgy",
      enType: "Vedic & Smarta Liturgy",
      language: "वैदिक संस्कृत",
      enLanguage: "Vedic Sanskrit",
      content: "16 Upacharas · Purusha Sukta · Vedic Mantras · Vidhi",
      explore: "Vidhi · Mantras · Significance",
      mandalCount: "१६ उपचार",
      suktaCount: "पुरुष सूक्त मन्त्र",
      mantraCount: "१६ प्रमुख मन्त्र",
      chiefPriest: "वैदिक आचार्य / यजमान"
    },
    articles: [
      {
        id: "shodashopachara-vidhi",
        title: "षोडशोपचार पूजन की शास्त्रीय विधि व मन्त्र",
        desc: "आह्वान, आसन, पाद्य, अर्घ्य, आचमन, स्नान, वस्त्र, यज्ञोपवीत, गंध, पुष्प, धूप, दीप, नैवेद्य, ताम्बूल, आरती व पुष्पांजलि।",
        slug: "shodashopachara-vidhi"
      }
    ],
    relatedGranthas: [
      { name: "बौधायन गृह्यसूत्र", type: "गृह्यसूत्र", author: "महर्षि बौधायन", slug: "baudhayana-grihyasutra" },
      { name: "पारस्कर गृह्यसूत्र", type: "गृह्यसूत्र", author: "महर्षि पारस्कर", slug: "paraskara-grihyasutra" },
      { name: "ऋग्वेद पुरुष सूक्त (१०.९०)", type: "श्रुति", author: "नारायण ऋषि", slug: "purusha-sukta" }
    ]
  },
  "veda/rudrabhisheka": {
    categorySlug: "veda",
    subjectSlug: "rudrabhisheka",
    name: "रुद्राभिषेक (श्री रुद्राध्याय)",
    enName: "Rudrabhisheka (Rudradhyaya)",
    eyebrow: "यजुर्वेद • श्री रुद्राध्याय एवं चमकम्",
    enEyebrow: "YAJURVEDA • SHRI RUDRADHYAYA & CHAMAKAM",
    intro: "रुद्राभिषेक यजुर्वेद के अंतर्गत भगवान शिव (रुद्र) की उपासना का सर्वाधिक पावन एवं फलदायी वैदिक अनुष्ठान है। कृष्ण यजुर्वेद तैत्तिरीय संहिता (४.५) एवं शुक्ल यजुर्वेद (अध्याय १६) में श्री रुद्राध्याय का वर्णन है।",
    enIntro: "Rudrabhisheka is the sublime Vedic liturgy for propitiating Lord Shiva (Rudra) revealed in Krishna Yajurveda Taittiriya Samhita (4.5) and Shukla Yajurveda (Chapter 16).",
    quickInfo: {
      type: "वैदिक सूक्त एवं अनुष्ठान",
      enType: "Vedic Hymns & Liturgical Worship",
      language: "वैदिक संस्कृत",
      enLanguage: "Vedic Sanskrit",
      chiefPriest: "अध्वर्यु (Adhvaryu)",
      enChiefPriest: "Adhvaryu (Officiating Priest)",
      mandalCount: "११ अनुवाक (नमकम्)",
      enMandalCount: "11 Anuvakas (Namakam)",
      suktaCount: "११ अनुवाक (चमकम्)",
      enSuktaCount: "11 Anuvakas (Chamakam)"
    },
    overviewText: "रुद्राभिषेक में पंचामृत, गंगाजल, भस्म, बिल्वपत्र एवं सुगंधित द्रव्यों से शिवलिंग का अभिषेक करते हुए 'नमकम्' और 'चमकम्' के मंत्रों का पाठ किया जाता है। 'नमकम्' में रुद्र देव के सर्वव्यापी एवं कल्याणकारी स्वरूप को नमन किया गया है, जबकि 'चमकम्' में सर्वविध समृद्धि एवं आत्मिक कल्याण की प्रार्थना की गई है।",
    enOverviewText: "In Rudrabhisheka, sacred oblations of Panchamrita, Ganga water, sacred ash, and bilva leaves are offered to the Shivalinga while chanting the Namakam and Chamakam hymns. Namakam reveres the all-pervading, auspicious essence of Rudra, while Chamakam prays for spiritual and universal abundance.",
    structureCards: [
      {
        num: "११",
        enNum: "11",
        title: "नमकम् अनुवाक",
        enTitle: "Namakam Anuvakas",
        desc: "तैत्तिरीय संहिता ४.५ — रुद्र के सौम्य व उग्र रूपों की स्तुति व नमन।",
        enDesc: "Taittiriya Samhita 4.5 — Homage to peaceful and cosmic fierce forms of Rudra."
      },
      {
        num: "११",
        enNum: "11",
        title: "चमकम् अनुवाक",
        enTitle: "Chamakam Anuvakas",
        desc: "तैत्तिरीय संहिता ४.७ — 'च मे' द्वारा ऐहिक व पारलौकिक प्रार्थना।",
        enDesc: "Taittiriya Samhita 4.7 — Invocations for material and transcendental prosperity through 'Cha Me'."
      },
      {
        num: "५",
        enNum: "5",
        title: "महाभिषेक द्रव्य",
        enTitle: "Sacred Libations",
        desc: "दुग्ध, दधि, घृत, मधु, शर्करा (पंचामृत) एवं गंगाजल।",
        enDesc: "Milk, curd, ghee, honey, sugar (Panchamrita) and holy Ganga water."
      }
    ],
    availableTexts: [
      {
        id: "rudradhyaya",
        title: "श्री रुद्राध्याय (नमकम्)",
        desc: "यजुर्वेद तैत्तिरीय संहिता ४.५ — ११ अनुवाक, 'नमस्ते रुद्र मन्यव'।"
      },
      {
        id: "chamakam",
        title: "श्री चमकम् पाठ",
        desc: "यजुर्वेद तैत्तिरीय संहिता ४.७ — ११ अनुवाक, 'अग्नाविष्णू सजोषसेमा'।"
      },
      {
        id: "mahamrityunjaya",
        title: "महामृत्युंजय मंत्र पाठ",
        desc: "ऋग्वेद ७.५९.१२ व यजुर्वेद ३.६० — 'त्र्यम्बकं यजामहे'।"
      }
    ],
    rishis: ["अत्रि", "भारद्वाज", "अगस्त्य", "वशिष्ठ"],
    devatas: ["रुद्र", "सदाशिव", "मृत्युंजय", "नीलकंठ"],
    articles: [
      {
        id: "rudrabhisheka-vidhi",
        title: "रुद्राभिषेक की शास्त्रीय विधि व नियम",
        desc: "षोडशोपचार, संकल्प, न्यास, अभिषेक एवं आरती का प्रामाणिक विधान।",
        slug: "rudrabhisheka"
      },
      {
        id: "rudra-sukta-arth",
        title: "श्री रुद्राध्याय का आध्यात्मिक भावार्थ",
        desc: "नमस्ते रुद्र मन्यव से लेकर महामृत्युंजय तक का तात्विक रहस्य।",
        slug: "rudra-sukta"
      }
    ],
    relatedGranthas: [
      { name: "यजुर्वेद तैत्तिरीय संहिता", type: "संहिता", author: "महर्षि याज्ञवल्क्य / वैशम्पायन परंपरा", slug: "taittiriya-samhita" },
      { name: "शुक्ल यजुर्वेद वाजसनेयि संहिता (अध्याय १६)", type: "संहिता", author: "महर्षि याज्ञवल्क्य", slug: "shakala-samhita" },
      { name: "शिव पुराण (विद्येश्वर संहिता)", type: "पुराण", author: "महर्षि वेदव्यास", slug: "rudrabhisheka" }
    ]
  },
  ...GRANTHA_SUBJECTS_DATA,
  ...EXPANDED_SHASTRA_SUBJECTS_DATA
};
