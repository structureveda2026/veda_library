import {
  PURANA_CATEGORY_DATA,
  ITIHASA_CATEGORY_DATA,
  UPANISHAD_EXPANDED_CATEGORY_DATA,
  DARSHANA_EXPANDED_CATEGORY_DATA,
} from "../granthaCategoryData.js";
import { EXPANDED_SHASTRA_CATEGORIES_DATA } from "../shastraAndTaxonomyData.js";

export const CATEGORIES_DATA = {
  ...EXPANDED_SHASTRA_CATEGORIES_DATA,
  veda: {
    id: "veda",
    slug: "veda",
    name: "वेद",
    enName: "The Vedas",
    eyebrow: "VEDA LIBRARY",
    description: "ऋग्वेद, यजुर्वेद, सामवेद और अथर्ववेद—वैदिक ज्ञान परंपरा के चार प्रमुख वेदों को एक व्यवस्थित डिजिटल संग्रह के रूप में explore करें।",
    enDescription: "Explore Rigveda, Yajurveda, Samaveda, and Atharvaveda — the four Vedas, with their original texts, in one place.",
    detailedDescription: "यहाँ प्रत्येक वेद की संरचना, संबंधित शाखाएँ, संहिता, मंत्र, सूक्त, ऋषि, देवता, छंद और उपलब्ध संदर्भों को विषय एवं ग्रंथ के अनुसार समझने और पढ़ने की सुविधा होगी।",
    enDetailedDescription: "Explore the internal architecture of each Veda: Shakhas, Samhitas, Mantras, Suktas, Rishis, Devatas, and Metres organized the traditional way.",
    quickStats: "४ प्रमुख वेद • ११३१+ शाखाएँ (प्राचीन) • २०,०००+ मंत्र",
    enQuickStats: "4 Vedas • 1,131+ Ancient Shakhas • 20,000+ Verses",
    exploreBy: "Veda · Shakha · Samhita · Sukta · Mantra · Rishi · Deity · Chandas",
    primaryCta: "चारों वेदों का अन्वेषण करें →",
    enPrimaryCta: "Explore the Four Vedas →",
    secondaryCta: "वैदिक आलेख देखें →",
    enSecondaryCta: "Browse Vedic Articles →",
    introHeading: "वेदों को समझने की शुरुआत",
    enIntroHeading: "Introduction to the Four Sacred Vedas",
    introText: "वेद भारतीय वैदिक ज्ञान परंपरा के प्रमुख ग्रंथ-संग्रह हैं। Veda Library में वेदों से संबंधित सामग्री को केवल लेखों के रूप में नहीं, बल्कि ग्रंथ, संरचना, मंत्र, सूक्त, ऋषि, देवता और विषय के आपसी संबंधों के साथ व्यवस्थित किया जाएगा। पाठक किसी वेद से सीधे शुरुआत कर सकता है या किसी विशेष मंत्र, सूक्त, ऋषि, देवता अथवा विषय के माध्यम से संबंधित सामग्री तक पहुँच सकता है।",
    enIntroText: "The Vedas are the oldest texts of the Indian tradition. Here each Veda is laid out the way it is traditionally studied: its Shakhas, Samhitas, suktas and mantras, along with the Rishi, Devata and Chhanda of each hymn. Start from any Veda, or browse by hymn or topic.",
    structureHierarchy: [
      { level: "वेद", en: "Veda", desc: "मूल श्रुति ज्ञान (ऋक्, यजुष्, साम, अथर्व)", enDesc: "Primary Shruti revelation (Rik, Yajus, Sama, Atharva)" },
      { level: "शाखा", en: "Shakha", desc: "पाठ-परंपरा (शाकल, तैत्तिरीय, कौथुम आदि)", enDesc: "Recension tradition (Shakala, Taittiriya, Kauthuma, etc.)" },
      { level: "संहिता", en: "Samhita", desc: "मंत्र संकलन संग्रह", enDesc: "Core collection of sacred hymns & verses" },
      { level: "मंडल / काण्ड / अर्चिक", en: "Mandal / Kanda", desc: "मुख्य विभाजन", enDesc: "Primary structural division" },
      { level: "अनुवाक / अध्याय", en: "Anuvaka / Chapter", desc: "उप-विभाजन", enDesc: "Sub-division / Chapter section" },
      { level: "सूक्त", en: "Sukta", desc: "ऋचाओं का विशिष्ट स्तुति समूह", enDesc: "Specific thematic group of verses" },
      { level: "मंत्र / ऋचा", en: "Mantra", desc: "मूल वैदिक श्लोक / स्वर युक्त पद", enDesc: "Original Vedic verse with tonal accents (Svara)" },
      { level: "ऋषि · देवता · छंद", en: "Rishi · Deity · Metre", desc: "द्रष्टा, उपास्य एवं छंद विधान", enDesc: "Seer-sage, presiding deity & metrical formulation" }
    ],
    subCategories: [
      {
        id: "rigveda",
        slug: "rigveda",
        name: "ऋग्वेद",
        enName: "Rigveda",
        desc: "ऋचाओं और सूक्तों का प्रमुख वैदिक संग्रह। संबंधित मंत्रों, ऋषियों, देवताओं और छंदों को explore करें।",
        enDesc: "The oldest collection of Vedic hymns, with its mantras, sages and deities.",
        stats: "१० मण्डल • १०२८ सूक्त • १०,५५२ मंत्र",
        enStats: "10 Mandalas • 1,028 Suktas • 10,552 Verses",
        priest: "होतृ (Hotri)",
        enPriest: "Hotri (Invoking Priest)",
        imageKey: "card-rigveda.jpg"
      },
      {
        id: "yajurveda",
        slug: "yajurveda",
        name: "यजुर्वेद",
        enName: "Yajurveda",
        desc: "यज्ञ एवं वैदिक कर्म से संबंधित मंत्रों और पाठ-परंपराओं का संग्रह। शुक्ल और कृष्ण शाखा परंपरा।",
        enDesc: "The liturgical and ritual corpus of sacred mantras and procedural formulas across Shukla and Krishna recensions.",
        stats: "४० अध्याय • १९७५ मंत्र",
        enStats: "40 Chapters • 1,975 Verses",
        priest: "अध्वर्यु (Adhvaryu)",
        enPriest: "Adhvaryu (Officiating Priest)",
        imageKey: "card-yajurveda.jpg"
      },
      {
        id: "samaveda",
        slug: "samaveda",
        name: "सामवेद",
        enName: "Samaveda",
        desc: "सामगान और वैदिक गायन से संबंधित मंत्र एवं पाठ-परंपरा। आध्यात्मिक माधुर्य का मूल स्रोत।",
        enDesc: "The celestial matrix of Vedic liturgical melody and musical chanting. The sublime fountainhead of sacred music.",
        stats: "१८७५ छंद/साम",
        enStats: "1,875 Chants / Samas",
        priest: "उद्गातृ (Udgatri)",
        enPriest: "Udgatri (Chanting Priest)",
        imageKey: "card-samaveda.jpg"
      },
      {
        id: "atharvaveda",
        slug: "atharvaveda",
        name: "अथर्ववेद",
        enName: "Atharvaveda",
        desc: "विविध वैदिक मंत्रों और जीवन से संबंधित विषयों की सामग्री का संग्रह। राष्ट्र सूक्त व भैषज्य विद्या।",
        enDesc: "The monumental Veda of societal wellness, statecraft, medicine, and supreme Brahman, preserving the immortal motto 'Satyameva Jayate'.",
        stats: "२० काण्ड • ७३० सूक्त • ५,९७७ मंत्र",
        enStats: "20 Kandas • 730 Suktas • 5,977 Verses",
        priest: "ब्रह्मा (Brahma)",
        enPriest: "Brahma (Supreme Overseer)",
        imageKey: "card-atharvaveda.jpg"
      }
    ],
    topics: [
      "अग्नि", "सूर्य", "इंद्र", "सोम", "उषा", "रुद्र", "विष्णु", "प्रार्थना", "शांति", "यज्ञ", "प्रकृति", "जीवन", "ज्ञान", "प्रार्थना एवं उपासना"
    ],
    enTopics: [
      "Agni", "Surya", "Indra", "Soma", "Usha", "Rudra", "Vishnu", "Prayer", "Peace", "Yagya", "Nature", "Life", "Wisdom", "Worship & Devotion"
    ],
    featuredKnowledge: [
      {
        id: "purusha-sukta",
        title: "पुरुष सूक्त",
        enTitle: "Purusha Sukta",
        type: "सूक्त • ऋग्वेद",
        enType: "Sukta • Rigveda",
        desc: "ऋग्वेद १०.९० — विराट पुरुष के स्वरूप, सृष्टि उत्पत्ति और वैश्विक एकता का दार्शनिक सूक्त।",
        enDesc: "Rigveda 10.90 — Foundational cosmic hymn on the divine omnipresent Purusha, cosmic creation, and universal oneness.",
        subjectSlug: "rigveda",
        articleSlug: "purusha-sukta"
      },
      {
        id: "agni-sukta",
        title: "अग्नि सूक्त",
        enTitle: "Agni Sukta",
        type: "सूक्त • ऋग्वेद",
        enType: "Sukta • Rigveda",
        desc: "ऋग्वेद १.१ — 'अग्निमीळे पुरोहितं' प्रथम वैदिक सूक्त, पुरोहित व यज्ञ के प्रकाशक स्वरूप।",
        enDesc: "Rigveda 1.1 — 'Agnimile Purohitam', the inaugural Vedic hymn venerating Agni as divine priest, illuminator, and conveyer of offerings.",
        subjectSlug: "rigveda",
        articleSlug: "agnisukta"
      },
      {
        id: "gayatri-mantra",
        title: "गायत्री महामंत्र",
        enTitle: "Gayatri Mantra",
        type: "महामंत्र • ऋग्वेद",
        enType: "Mantra • Rigveda",
        desc: "ऋग्वेद ३.६२.१० — सवितृ देव की परम चेतना और प्रज्ञा जागरण का सर्वश्रेष्ठ मंत्र।",
        enDesc: "Rigveda 3.62.10 — Supreme mantra invoking the luminous consciousness of Savitr for inspiring higher intellect and enlightenment.",
        subjectSlug: "rigveda",
        articleSlug: "gayatri-mantra"
      }
    ],
    faqs: [
      {
        q: "वेद कितने हैं?",
        enQ: "How many Vedas are there?",
        a: "Veda Library में चार प्रमुख वेद—ऋग्वेद, यजुर्वेद, सामवेद और अथर्ववेद—के लिए विस्तृत संरचना, शाखाएँ और अध्ययन सामग्री उपलब्ध हैं।",
        enA: "There are four Vedas — Rigveda, Yajurveda, Samaveda, and Atharvaveda — each meticulously organized with internal recensions, branches, and verses."
      },
      {
        q: "क्या मैं किसी मंत्र को सीधे खोज सकता हूँ?",
        enQ: "Can I directly search for a specific mantra?",
        a: "हाँ। Library Global Search (⌘K) के माध्यम से मंत्र, सूक्त, विषय, ऋषि, देवता अथवा ग्रंथ के आधार पर सीधे खोज की जा सकती है।",
        enA: "Yes. Through the Library Global Search (⌘K), you can search directly by mantra text, Sukta, topic, seer-sage (Rishi), deity, or scripture."
      },
      {
        q: "क्या मूल संस्कृत पाठ उपलब्ध होगा?",
        enQ: "Is original Sanskrit text provided?",
        a: "जहाँ सामग्री और स्रोत उपलब्ध हैं, वहाँ शुद्ध देवनागरी पाठ के साथ स्वर, पदच्छेद, शब्दार्थ, हिंदी अनुवाद एवं व्याख्या दी जाती है।",
        enA: "Yes. Wherever source material is available, pure classical Sanskrit is presented in Devanagari with accent marks, word division (padachheda), meanings, and scholarly commentary."
      },
      {
        q: "क्या Veda Library में audio उपलब्ध होगा?",
        enQ: "Will audio recitations be available in Veda Library?",
        a: "प्रारंभिक चरण में Library का focus structured text और source-based content पर है। आगामी चरणों में वैदिक स्वर पाठ व chanting resources जोड़े जाएंगे।",
        enA: "In the initial phase, our primary focus is authentic structured text and philological analysis. Vedic chanting audio recitations will be integrated in subsequent phases."
      }
    ]
  },
  "mantra-stotra": {
    id: "mantra-stotra",
    slug: "mantra-stotra",
    name: "मंत्र, सूक्त एवं स्तोत्र",
    enName: "Mantra, Sukta & Stotra",
    eyebrow: "VEDA LIBRARY",
    enEyebrow: "VEDA LIBRARY",
    description: "वैदिक मंत्रों, देवता मंत्रों, शांति मंत्रों, सूक्तों, स्तोत्रों और प्रार्थनाओं का प्रामाणिक डिजिटल संग्रह।",
    enDescription: "Authentic digital archive of Vedic mantras, deity chants, peace prayers, Suktas, and sacred Stotras.",
    detailedDescription: "शुद्ध स्वर, पदच्छेद, ऋषि, देवता, छंद एवं शास्त्रीय संदर्भों के साथ कल्याणकारी मंत्रों का अध्ययन करें।",
    enDetailedDescription: "Study auspicious mantras and hymns with pure Devanagari text, Seer-Sage (Rishi), presiding Deity, Metre and source references.",
    quickStats: "१०+ श्रेणियाँ • ५००+ मंत्र व सूक्त • प्रामाणिक संदर्भ",
    enQuickStats: "10+ Branches • 500+ Mantras & Stotras • Source References",
    exploreBy: "Mantra · Sukta · Stotra · Kavacha · Sahasranama · Rishi · Devata · Chandas",
    enExploreBy: "Mantra · Sukta · Stotra · Kavacha · Sahasranama · Rishi · Devata · Chandas",
    primaryCta: "मंत्र एवं स्तोत्र शाखाएँ देखें →",
    enPrimaryCta: "Explore Mantra & Stotra Branches →",
    secondaryCta: "प्रमुख मंत्र व स्तोत्र देखें →",
    enSecondaryCta: "Browse Featured Chants →",
    introHeading: "मंत्र एवं स्तोत्र परंपरा की शुरुआत",
    enIntroHeading: "Introduction to the Mantra & Stotra Tradition",
    introText: "मंत्र केवल शब्द नहीं, अपितु चेतना को रूपांतरित करने वाली आध्यात्मिक ध्वनियाँ हैं। Veda Library में मंत्रों को उनके ऋषि, देवता, छंद, बीज और शास्त्रीय पाठ परंपरा के साथ व्यवस्थित किया गया है।",
    enIntroText: "Mantras and Stotras are not mere words, but sacred sonic vibrations that refine and elevate consciousness. Veda Library organizes these hymns with their Rishi, Devata, Chhandas, Sadhana Vidhi, and scriptural lineage.",
    subCategories: [
      {
        id: "shiva",
        slug: "shiva",
        categorySlug: "mantra",
        name: "शिव मंत्र एवं स्तोत्र",
        enName: "Shiva Mantras & Stotras",
        desc: "महामृत्युंजय, शिव तांडव, रुद्राष्टकम एवं पञ्चाक्षर मंत्र।",
        enDesc: "Mahamrityunjaya Mantra, Shiva Tandava Stotram, Rudrashtakam, and Panchakshara chants.",
        stats: "२५+ स्तोत्र व मंत्र",
        enStats: "25+ Stotras & Mantras",
        badge: "मंत्र व स्तोत्र",
        imageKey: "deity-shiva.jpg"
      },
      {
        id: "vishnu",
        slug: "vishnu",
        categorySlug: "stotra",
        name: "विष्णु मंत्र एवं स्तोत्र",
        enName: "Vishnu Mantras & Stotras",
        desc: "विष्णु सहस्रनाम, नारायण कवच, द्वादशाक्षर मंत्र एवं पुरुष सूक्त।",
        enDesc: "Vishnu Sahasranama, Narayana Kavacha, Dvadashakshara Mantra, and Purusha Sukta.",
        stats: "२०+ स्तोत्र व मंत्र",
        enStats: "20+ Stotras & Mantras",
        badge: "मंत्र व स्तोत्र",
        imageKey: "deity-vishnu.jpg"
      },
      {
        id: "devi",
        slug: "devi",
        categorySlug: "stotra",
        name: "देवी मंत्र एवं सूक्त",
        enName: "Devi Mantras & Suktas",
        desc: "श्री सूक्त, दुर्गा सप्तशती, कनकधारा स्तोत्र, ललिता सहस्रनाम।",
        enDesc: "Shri Sukta, Durga Saptashati, Kanakadhara Stotram, and Lalita Sahasranama.",
        stats: "३०+ स्तोत्र व मंत्र",
        enStats: "30+ Stotras & Mantras",
        badge: "मंत्र व स्तोत्र",
        imageKey: "deity-durga.jpg"
      },
      {
        id: "gayatri",
        slug: "gayatri",
        categorySlug: "mantra",
        name: "वैदिक शांति व गायत्री मंत्र",
        enName: "Vaidika Shanti & Gayatri",
        desc: "महाशांति पाठ, गायत्री महामंत्र, पवमान व हिरण्यगर्भ सूक्त।",
        enDesc: "Maha Shanti Patha, Gayatri Mahamantra, Pavamana, and Hiranyagarbha Suktas.",
        stats: "१५+ वैदिक सूक्त",
        enStats: "15+ Vedic Suktas",
        badge: "मंत्र",
        imageKey: "deity-saraswati.jpg"
      },
      {
        id: "ganesh",
        slug: "ganesh",
        categorySlug: "stotra",
        name: "श्री गणेश मंत्र व स्तुति",
        enName: "Ganesh Mantras & Stutis",
        desc: "संकटनाशन गणेश स्तोत्र, अथर्वशीर्ष, वक्रतुण्ड महामंत्र।",
        enDesc: "Sankatanashana Ganesha Stotram, Ganapati Atharvashirsha, and Vakratunda Mahamantra.",
        stats: "१०+ स्तोत्र व मंत्र",
        enStats: "10+ Stotras & Mantras",
        badge: "मंत्र व स्तोत्र",
        imageKey: "deity-ganesh.jpg"
      },
      {
        id: "surya",
        slug: "surya",
        categorySlug: "stotra",
        name: "सूर्य एवं नवग्रह मंत्र",
        enName: "Surya & Navagraha Mantras",
        desc: "आदित्य हृदय स्तोत्र, नवग्रह स्तोत्र एवं शांति विधान।",
        enDesc: "Aditya Hridaya Stotram, Navagraha Stotram, and planetary peace chants.",
        stats: "१२+ स्तोत्र व मंत्र",
        enStats: "12+ Stotras & Mantras",
        badge: "मंत्र व स्तोत्र",
        imageKey: "deity-navagraha.jpg"
      },
      {
        id: "hanuman",
        slug: "hanuman",
        categorySlug: "stotra",
        name: "हनुमान चालीसा एवं स्तोत्र",
        enName: "Hanuman Chalisa & Stotras",
        desc: "हनुमान चालीसा, बजरंग बाण, संकटमोचन हनुमानाष्टक।",
        enDesc: "Hanuman Chalisa, Bajrang Baan, and Sankatmochan Hanumanashtak.",
        stats: "८+ स्तोत्र व पाठ",
        enStats: "8+ Stotras & Hymns",
        badge: "स्तोत्र",
        imageKey: "card-puja.jpg"
      }
    ],
    topics: ["गायत्री", "महामृत्युंजय", "शांति", "आरती", "कवच", "सहस्रनाम", "सूक्त", "बीज मंत्र", "स्तोत्र"],
    enTopics: ["Gayatri", "Mahamrityunjaya", "Shanti", "Aarti", "Kavach", "Sahasranama", "Sukta", "Beej Mantra", "Stotra"],
    featuredKnowledge: [
      {
        id: "mahamrityunjaya",
        title: "महामृत्युंजय मंत्र",
        enTitle: "Mahamrityunjaya Mantra",
        type: "Mantra • Rigveda 7.59.12",
        desc: "त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् — अकाल मृत्यु निवारण व अमृतत्व प्रदायक शिव मंत्र।",
        enDesc: "Tryambakam Yajamahe — The life-restoring Vedic mantra of Lord Shiva for longevity and fearlessness.",
        subjectSlug: "shiva",
        articleSlug: "maha-mrityunjaya-mantra"
      },
      {
        id: "shiva-tandava",
        title: "शिव ताण्डव स्तोत्र",
        enTitle: "Shiva Tandava Stotram",
        type: "Stotra • Shaiva Tradition",
        desc: "जटाटवीगलज्जलप्रवाहपावितस्थले — रावण कृत परम कल्याणकारी नटराज स्तुति।",
        enDesc: "Jatatavigalajjala — The energetic Panchachamara hymn praising cosmic Lord Nataraja.",
        subjectSlug: "shiva",
        articleSlug: "shiva-tandava-stotram"
      },
      {
        id: "vishnu-sahasranama",
        title: "विष्णु सहस्रनाम स्तोत्र",
        enTitle: "Vishnu Sahasranama",
        type: "Stotra • Mahabharata Anushasana Parva",
        desc: "पितामह भीष्म द्वारा युधिष्ठिर को उपदिष्ट भगवान विष्णु के १,००० दिव्य नाम।",
        enDesc: "The sacred 1,000 names of Lord Vishnu revealed by Bhishma Pitamaha in the Mahabharata.",
        subjectSlug: "vishnu",
        articleSlug: "vishnu-sahasranama"
      },
      {
        id: "gayatri-mantra",
        title: "गायत्री महामंत्र",
        enTitle: "Gayatri Maha Mantra",
        type: "Mantra • Rigveda 3.62.10",
        desc: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि — आत्म-जागरण व सद्बुद्धि प्रदायक।",
        enDesc: "Om Bhur Bhuvah Svah — The supreme Vedic prayer for illuminating higher intellect.",
        subjectSlug: "gayatri",
        articleSlug: "gayatri-maha-mantra"
      }
    ],
    faqs: [
      {
        q: "क्या मंत्र का शुद्ध उच्चारण आवश्यक है?",
        enQ: "Is accurate pronunciation necessary when chanting mantras?",
        a: "हाँ, वैदिक मंत्रों में स्वर (उदात्त, अनुदात्त, स्वरित) का विशेष महत्व है। यहाँ उपलब्ध पाठ में शुद्ध स्वर संकेत दिए गए हैं।",
        enA: "Yes. In Vedic mantras, tonal accents (Udatta, Anudatta, Svarita) and clear articulation carry deep vibrational significance."
      }
    ]
  },
  mantra: {
    id: "mantra",
    slug: "mantra",
    name: "वैदिक मंत्र एवं सूक्त",
    enName: "Vedic Mantras & Suktas",
    eyebrow: "VEDA LIBRARY • MANTRA BRANCHES",
    enEyebrow: "VEDA LIBRARY • MANTRA BRANCHES",
    description: "वैदिक ऋचाएँ, बीज मंत्र, शांति पाठ, गायत्री और विभिन्न देवताओं के प्रामाणिक मंत्र एवं सूक्त।",
    enDescription: "Sacred Vedic chants, Beej mantras, Shanti Pathas, Gayatri, and deity-specific Suktas with 6-fold Shadanga Vidhi.",
    detailedDescription: "प्रत्येक मंत्र के ऋषि, छन्द, देवता, बीज, शक्ति, कीलक, जप विधि व फलश्रुति के साथ व्यवस्थित देव-शाखाएँ।",
    enDetailedDescription: "Explore deity-wise Mantra branches complete with Rishi, Chhandas, Devata, Beejam, Japa Vidhi, and Falashruti.",
    quickStats: "प्रमुख देव-शाखाएँ • वैदिक मंत्र व सूक्त • षडङ्ग विधान",
    enQuickStats: "Sacred Deity Branches • Vedic Mantras & Suktas • 6-Fold Canon",
    exploreBy: "Shiva · Gayatri · Agni · Vishnu · Surya · Ganesh · Shanti",
    enExploreBy: "Shiva · Gayatri · Agni · Vishnu · Surya · Ganesh · Shanti",
    primaryCta: "मंत्र शाखाएँ देखें →",
    enPrimaryCta: "Explore Mantra Branches →",
    secondaryCta: "सम्पूर्ण मंत्र संग्रह →",
    enSecondaryCta: "Browse All Mantras →",
    introHeading: "वैदिक मंत्र एवं सूक्त परंपरा",
    enIntroHeading: "The Vedic Mantra & Sukta Tradition",
    introText: "मननात् त्रायते इति मन्त्रः — जिस पवित्र ध्वनि के मनन से चेतना की रक्षा और उत्थान होता है, वह मंत्र है। यहाँ देव-शाखाओं के अनुसार मंत्र और सूक्त संकलित हैं।",
    enIntroText: "Mananat trayate iti mantrah — that sacred sound-form which protects and elevates consciousness through contemplation is Mantra. Explore deity branches dedicated to authentic Mantras and Suktas.",
    subCategories: [
      {
        id: "shiva",
        slug: "shiva",
        categorySlug: "mantra",
        name: "शिव मंत्र शाखा",
        enName: "Shiva Mantras",
        desc: "महामृत्युंजय मंत्र, पञ्चाक्षर मंत्र एवं रुद्राध्याय सूक्त।",
        enDesc: "Mahamrityunjaya Mantra, Panchakshara Mantra, and Rudra Suktas.",
        stats: "१५+ मंत्र",
        enStats: "15+ Mantras",
        badge: "मंत्र",
        imageKey: "deity-shiva.jpg"
      },
      {
        id: "gayatri",
        slug: "gayatri",
        categorySlug: "mantra",
        name: "गायत्री एवं शांति मंत्र",
        enName: "Gayatri & Shanti Mantras",
        desc: "गायत्री महामंत्र, वेदमाता उपासना एवं वैदिक शांति पाठ।",
        enDesc: "Gayatri Mahamantra, Savitri meditation, and Vedic Shanti Pathas.",
        stats: "१२+ मंत्र",
        enStats: "12+ Mantras",
        badge: "मंत्र",
        imageKey: "deity-saraswati.jpg"
      },
      {
        id: "vishnu",
        slug: "vishnu",
        categorySlug: "mantra",
        name: "विष्णु मंत्र एवं पुरुष सूक्त",
        enName: "Vishnu Mantras & Suktas",
        desc: "द्वादशाक्षर मंत्र, नारायण मंत्र एवं ऋग्वेद पुरुष सूक्त।",
        enDesc: "Dvadashakshara Mantra, Narayana Gayatri, and Purusha Suktam.",
        stats: "१०+ मंत्र",
        enStats: "10+ Mantras",
        badge: "मंत्र",
        imageKey: "deity-vishnu.jpg"
      },
      {
        id: "agni",
        slug: "agni",
        categorySlug: "mantra",
        name: "अग्नि मंत्र एवं सूक्त",
        enName: "Agni Mantras & Suktas",
        desc: "अग्नि सूक्त (ऋग्वेद १.१), अग्नि गायत्री एवं यज्ञीय आहुति मंत्र।",
        enDesc: "Agni Sukta (Rigveda 1.1), Shri Agni Gayatri Mantra, and sacred fire chants.",
        stats: "८+ मंत्र",
        enStats: "8+ Mantras",
        badge: "मंत्र",
        imageKey: "card-yagya-fire.jpg"
      },
      {
        id: "ganesh",
        slug: "ganesh",
        categorySlug: "mantra",
        name: "श्री गणेश मंत्र",
        enName: "Ganesh Mantras",
        desc: "वक्रतुण्ड महाकाय, एकदन्त गायत्री एवं गणपति बीज मंत्र।",
        enDesc: "Vakratunda Mahakaya, Ekadanta Gayatri, and Ganapati Beej Mantras.",
        stats: "८+ मंत्र",
        enStats: "8+ Mantras",
        badge: "मंत्र",
        imageKey: "deity-ganesh.jpg"
      },
      {
        id: "surya",
        slug: "surya",
        categorySlug: "mantra",
        name: "सूर्य एवं नवग्रह मंत्र",
        enName: "Surya & Navagraha Mantras",
        desc: "सूर्य अर्घ्य मंत्र, आदित्य गायत्री एवं नवग्रह शांति मंत्र।",
        enDesc: "Surya Arghya Mantra, Aditya Gayatri, and Navagraha peace chants.",
        stats: "१०+ मंत्र",
        enStats: "10+ Mantras",
        badge: "मंत्र",
        imageKey: "deity-navagraha.jpg"
      }
    ],
    topics: ["गायत्री", "महामृत्युंजय", "अग्नि सूक्त", "पुरुष सूक्त", "बीज मंत्र", "शांति पाठ"],
    enTopics: ["Gayatri", "Mahamrityunjaya", "Agni Sukta", "Purusha Sukta", "Beej Mantra", "Shanti Patha"],
    featuredKnowledge: [
      {
        id: "mahamrityunjaya",
        title: "महामृत्युंजय मंत्र",
        enTitle: "Mahamrityunjaya Mantra",
        type: "Mantra • Rigveda 7.59.12",
        desc: "त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् — अकाल मृत्यु निवारण व अमृतत्व प्रदायक शिव मंत्र।",
        enDesc: "Tryambakam Yajamahe — The supreme Shiva healing mantra from Rigveda 7.59.12.",
        subjectSlug: "shiva",
        articleSlug: "maha-mrityunjaya-mantra"
      },
      {
        id: "gayatri-mantra",
        title: "गायत्री महामंत्र",
        enTitle: "Gayatri Maha Mantra",
        type: "Mantra • Rigveda 3.62.10",
        desc: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि — आत्म-जागरण व सद्बुद्धि प्रदायक।",
        enDesc: "Om Bhur Bhuvah Svah — The universal Vedic prayer for radiant wisdom.",
        subjectSlug: "gayatri",
        articleSlug: "gayatri-maha-mantra"
      }
    ],
    faqs: [
      {
        q: "मंत्र और स्तोत्र में क्या अंतर है?",
        enQ: "What is the difference between a Mantra and a Stotra?",
        a: "मंत्र संक्षिप्त, ध्वनि-प्रधान और षडङ्ग विनियोग से युक्त वैदिक या तांत्रिक सूत्र होते हैं, जबकि स्तोत्र देवताओं की काव्यात्मक स्तुति और गुणगान होते हैं।",
        enA: "Mantras are concise, phonetically potent sacred formulas governed by Rishi-Chhandas-Devata canon, whereas Stotras are poetic hymns of praise and devotion."
      }
    ]
  },
  stotra: {
    id: "stotra",
    slug: "stotra",
    name: "स्तोत्र, चालीसा एवं कवच",
    enName: "Stotras, Chalisa & Kavach",
    eyebrow: "VEDA LIBRARY • STOTRA BRANCHES",
    enEyebrow: "VEDA LIBRARY • STOTRA BRANCHES",
    description: "शिव ताण्डव, कनकधारा, आदित्य हृदय, विष्णु सहस्रनाम, दुर्गा सप्तशती और पावन रक्षा कवचों का संग्रह।",
    enDescription: "Devotional hymns, Ashtakams, Sahasranamas, Chalisas, and sacred Kavachams organized by presiding deity.",
    detailedDescription: "सम्पूर्ण श्लोकों, सरल हिन्दी व अंग्रेजी भावार्थ, साधना विधि एवं फलश्रुति के साथ देव-शाखाएँ।",
    enDetailedDescription: "Explore complete multi-verse Stotras with pure Devanagari Sanskrit text, Hindi/English/Hinglish meanings, Puja Vidhi, and Falashruti.",
    quickStats: "प्रमुख देव-शाखाएँ • सम्पूर्ण श्लोक पाठ • विधि व फलश्रुति",
    enQuickStats: "Deity Branches • Full Multi-Verse Hymns • Vidhi & Falashruti",
    exploreBy: "Shiva · Vishnu · Devi · Surya · Ganesh · Hanuman",
    enExploreBy: "Shiva · Vishnu · Devi · Surya · Ganesh · Hanuman",
    primaryCta: "स्तोत्र शाखाएँ देखें →",
    enPrimaryCta: "Explore Stotra Branches →",
    secondaryCta: "सम्पूर्ण स्तोत्र संग्रह →",
    enSecondaryCta: "Browse All Stotras →",
    introHeading: "भक्तिमय स्तोत्र एवं स्तुति परंपरा",
    enIntroHeading: "The Sacred Stotra & Hymn Tradition",
    introText: "स्तूयते अनेन इति स्तोत्रम् — जिसके द्वारा परमात्मा और देवी-देवताओं के दिव्य गुणों का गान किया जाए, वह स्तोत्र है।",
    enIntroText: "Stuyate anena iti stotram — a Stotra is a lyrical sacred hymn celebrating the grace, beauty, and majesty of the Divine.",
    subCategories: [
      {
        id: "shiva",
        slug: "shiva",
        categorySlug: "stotra",
        name: "शिव स्तोत्र शाखा",
        enName: "Shiva Stotras",
        desc: "शिव ताण्डव स्तोत्रम्, रुद्राष्टकम, लिंगाष्टकम एवं पञ्चाक्षर स्तोत्र।",
        enDesc: "Shiva Tandava Stotram, Rudrashtakam, Lingashtakam, and Bilvashtakam.",
        stats: "१२+ स्तोत्र",
        enStats: "12+ Stotras",
        badge: "स्तोत्र",
        imageKey: "deity-shiva.jpg"
      },
      {
        id: "devi",
        slug: "devi",
        categorySlug: "stotra",
        name: "देवी स्तोत्र एवं कवच",
        enName: "Devi Stotras & Kavach",
        desc: "कनकधारा स्तोत्रम्, महिषासुरमर्दिनी स्तोत्र एवं दुर्गा कवच।",
        enDesc: "Kanakadhara Stotram, Mahishasura Mardini Stotram, and Devi Kavach.",
        stats: "१५+ स्तोत्र",
        enStats: "15+ Stotras",
        badge: "स्तोत्र",
        imageKey: "deity-durga.jpg"
      },
      {
        id: "vishnu",
        slug: "vishnu",
        categorySlug: "stotra",
        name: "विष्णु एवं नारायण स्तोत्र",
        enName: "Vishnu & Narayana Stotras",
        desc: "विष्णु सहस्रनाम, मधुराष्टकम एवं नारायण कवच।",
        enDesc: "Vishnu Sahasranama, Madhurashtakam, and Narayana Kavach.",
        stats: "१०+ स्तोत्र",
        enStats: "10+ Stotras",
        badge: "स्तोत्र",
        imageKey: "deity-vishnu.jpg"
      },
      {
        id: "surya",
        slug: "surya",
        categorySlug: "stotra",
        name: "सूर्य स्तोत्र शाखा",
        enName: "Surya Stotras",
        desc: "आदित्य हृदय स्तोत्रम्, सूर्याष्टकम एवं नवग्रह स्तोत्र।",
        enDesc: "Aditya Hridaya Stotram, Suryashtakam, and Navagraha Stotram.",
        stats: "८+ स्तोत्र",
        enStats: "8+ Stotras",
        badge: "स्तोत्र",
        imageKey: "deity-navagraha.jpg"
      },
      {
        id: "ganesh",
        slug: "ganesh",
        categorySlug: "stotra",
        name: "गणेश स्तोत्र शाखा",
        enName: "Ganesh Stotras",
        desc: "संकटनाशन गणेश स्तोत्र एवं श्री गणपति अथर्वशीर्ष।",
        enDesc: "Sankatanashana Ganesha Stotram and Shri Ganapati Atharvashirsha.",
        stats: "६+ स्तोत्र",
        enStats: "6+ Stotras",
        badge: "स्तोत्र",
        imageKey: "deity-ganesh.jpg"
      },
      {
        id: "hanuman",
        slug: "hanuman",
        categorySlug: "stotra",
        name: "हनुमान स्तोत्र व चालीसा",
        enName: "Hanuman Stotras & Chalisa",
        desc: "श्री हनुमान चालीसा, संकटमोचन हनुमानाष्टक एवं बजरंग बाण।",
        enDesc: "Hanuman Chalisa, Sankatmochan Hanumanashtak, and Bajrang Baan.",
        stats: "८+ स्तोत्र",
        enStats: "8+ Stotras",
        badge: "स्तोत्र",
        imageKey: "card-puja.jpg"
      }
    ],
    topics: ["शिव ताण्डव", "कनकधारा", "आदित्य हृदय", "सहस्रनाम", "कवच", "चालीसा"],
    enTopics: ["Shiva Tandava", "Kanakadhara", "Aditya Hridaya", "Sahasranama", "Kavach", "Chalisa"],
    featuredKnowledge: [
      {
        id: "shiva-tandava",
        title: "शिव ताण्डव स्तोत्र",
        enTitle: "Shiva Tandava Stotram",
        type: "Stotra • Shaiva Tradition",
        desc: "जटाटवीगलज्जलप्रवाहपावितस्थले — रावण कृत परम कल्याणकारी नटराज स्तुति।",
        enDesc: "Jatatavigalajjala — The energetic Panchachamara hymn praising cosmic Lord Nataraja.",
        subjectSlug: "shiva",
        articleSlug: "shiva-tandava-stotram"
      },
      {
        id: "aditya-hridaya",
        title: "आदित्य हृदय स्तोत्र",
        enTitle: "Aditya Hridaya Stotram",
        type: "Stotra • Valmiki Ramayana",
        desc: "महर्षि अगस्त्य द्वारा श्रीराम को उपदिष्ट विजय प्रदाता सूर्य स्तोत्र।",
        enDesc: "The sacred solar hymn imparted by Sage Agastya to Lord Rama for victory.",
        subjectSlug: "surya",
        articleSlug: "aditya-hridaya-stotram"
      }
    ],
    faqs: [
      {
        q: "स्तोत्र पाठ का श्रेष्ठ समय कौन सा है?",
        enQ: "What is the best time to recite a Stotra?",
        a: "प्रातः स्नान के पश्चात अथवा सायंकाल संध्या समय शांत मन से स्तोत्र पाठ करना अत्यंत फलदायी होता है।",
        enA: "Early morning after bath or evening twilight (Sandhya) with focused devotion is traditionally ideal for Stotra recitation."
      }
    ]
  },
  puja: {
    id: "puja",
    slug: "puja",
    name: "पूजा एवं अनुष्ठान",
    enName: "Puja & Rituals",
    eyebrow: "VEDA LIBRARY",
    description: "शास्त्रोक्त पूजन विधि, षोडशोपचार आराधना, कलश स्थापन, पंचामृत एवं विशेष अनुष्ठान संग्रह।",
    detailedDescription: "विभिन्न शास्त्रीय परंपराओं (शैव, वैष्णव, शाक्त, स्मार्त) के अनुसार वैदिक पूजन विधियों का प्रामाणिक विवरण।",
    quickStats: "१६ उपचार • ५ प्रमुख परंपराएँ • प्रामाणिक मंत्र विधान",
    exploreBy: "Puja · Upachara · Abhisheka · Kalasha · Mantra · Tradition",
    primaryCta: "Explore Puja Vidhi →",
    secondaryCta: "Browse Rituals →",
    introHeading: "वैदिक व स्मार्त पूजा पद्धति",
    introText: "पूजा केवल बाह्य क्रिया नहीं, बल्कि आत्मसमर्पण और देव चेतना से एकाकार होने का माध्यम है। षोडशोपचार पूजन में आवाहन से लेकर विसर्जन तक प्रत्येक अंग का आध्यात्मिक एवं वैज्ञानिक रहस्य है।",
    subCategories: [
      {
        id: "shaiva",
        slug: "shaiva",
        name: "शैव पूजन व रुद्राभिषेक",
        enName: "Shaiva Puja & Abhisheka",
        desc: "शिवलिंग पूजन, पंचामृत अभिषेक, बिल्व पत्र समर्पण एवं रुद्राध्याय।",
        stats: "११ अनुवाक",
        imageKey: "deity-shiva.jpg"
      },
      {
        id: "shodashopachara",
        slug: "shodashopachara",
        name: "षोडशोपचार पूजन",
        enName: "Shodashopachara Vidhi",
        desc: "आवाहन, आसन, पाद्य, अर्घ्य, आचमन, स्नान, वस्त्र, यज्ञोपवीत, गंध, पुष्प, धूप, दीप, नैवेद्य, ताम्बूल, प्रदक्षिणा, नमस्कार।",
        stats: "१६ उपचार",
        imageKey: "card-puja.jpg"
      },
      {
        id: "panchayatana",
        slug: "panchayatana",
        name: "स्मार्त पंचायतन पूजन",
        enName: "Smarta Panchayatana",
        desc: "पंचदेव प्रतिष्ठा, अद्वैत समन्वय एवं बाणलिंग-शालिग्राम विग्रह।",
        stats: "५ देव विग्रह",
        imageKey: "deity-vishnu.jpg"
      },
      {
        id: "navagraha",
        slug: "navagraha",
        name: "नवग्रह शांति व समिधा होम",
        enName: "Navagraha Shanti & Homa",
        desc: "९ ग्रह, ९ समिधाएँ, वैदिक ऋचाएँ एवं मंडल पूजन।",
        stats: "९ अधिदेवता",
        imageKey: "card-graha.jpg"
      },
      {
        id: "agnihotra",
        slug: "agnihotra",
        name: "दैनिक अग्निहोत्र विधि",
        enName: "Daily Agnihotra Homa",
        desc: "सूर्योदय व सूर्यास्त ताम्र पिरामिड जैव-अग्निहोत्र।",
        stats: "दैनिक संधिकाल",
        imageKey: "card-yagya.jpg"
      }
    ],
    topics: ["रुद्राभिषेक", "कलश", "पंचामृत", "बिल्व पत्र", "आरती", "षोडशोपचार"],
    featuredKnowledge: [
      {
        id: "rudrabhisheka",
        title: "रुद्राभिषेक विधान",
        enTitle: "Rudrabhisheka Vidhi",
        type: "Puja • Shaiva Tradition",
        desc: "यजुर्वेद तैत्तिरीय संहिता अनुसार एकादश रुद्र महाभिषेक का शास्त्रीय स्वरूप।",
        subjectSlug: "shaiva",
        articleSlug: "rudrabhisheka"
      }
    ],
    faqs: [
      {
        q: "रुद्राभिषेक का शास्त्रीय आधार क्या है?",
        a: "रुद्राभिषेक का मूल आधार कृष्ण यजुर्वेद की तैत्तिरीय संहिता के चतुर्थ काण्ड का पञ्चम प्रपाठक (श्री रुद्राध्याय) है।"
      }
    ]
  },
  "yagya-sanskar": {
    id: "yagya-sanskar",
    slug: "yagya-sanskar",
    name: "यज्ञ, संस्कार एवं कर्मकाण्ड",
    enName: "Yagya, Sanskar & Karmakanda",
    eyebrow: "VEDA LIBRARY",
    description: "दैनिक पंच महायज्ञ, अग्निहोत्र, षोडश (१६) वैदिक संस्कार एवं कर्मकाण्ड परंपरा।",
    detailedDescription: "गर्भाधान से विवाह एवं अन्त्येष्टि तक १६ संस्कारों का विधि-विधान एवं वैज्ञानिक महत्व।",
    quickStats: "१६ संस्कार • ५ महायज्ञ • कुंड वेदी विज्ञान",
    exploreBy: "Yagya · Sanskar · Agnihotra · Havan · Kunda · Shrauta · Grihya",
    primaryCta: "Explore 16 Sanskars →",
    secondaryCta: "Browse Yagya Vidhi →",
    introHeading: "यज्ञ एवं संस्कार परंपरा",
    introText: "यज्ञो वै श्रेष्ठतमं कर्म — यज्ञ सृष्टि चक्र को संतुलित रखने वाला श्रेष्ठतम कर्म है। सोलह संस्कार मानव जीवन को परिष्कृत एवं सुसंस्कृत बनाने की वैदिक वैज्ञानिक व्यवस्था हैं।",
    subCategories: [
      {
        id: "agnihotra",
        slug: "agnihotra",
        name: "अग्निहोत्र एवं दैनिक यज्ञ",
        enName: "Agnihotra & Daily Yagya",
        desc: "सूर्य-अग्नि उपासना, प्रातः-सायं आहुति एवं पर्यावरण शुद्धि।",
        stats: "दैनिक विधान",
        imageKey: "card-yagya-fire.jpg"
      },
      {
        id: "samskaras",
        slug: "samskaras",
        name: "षोडश संस्कार",
        enName: "16 Vedic Samskaras",
        desc: "गर्भाधान, पुंसवन, जातकर्म, नामकरण, उपनयन, विवाह, अन्त्येष्टि।",
        stats: "१६ संस्कार",
        imageKey: "card-samskara.jpg"
      }
    ],
    topics: ["अग्निहोत्र", "उपनयन", "विवाह", "हवन कुण्ड", "समिधा", "पंचामृत", "आहुति"],
    featuredKnowledge: [
      {
        id: "agnihotra-vidhi",
        title: "दैनिक अग्निहोत्र",
        enTitle: "Agnihotra Practice",
        type: "Yagya • Vedic Practice",
        desc: "सूर्योदय एवं सूर्यास्त कालीन तांबे के पात्र में गोघृत व अक्षत से आहुति विधान।",
        subjectSlug: "agnihotra",
        articleSlug: "agnihotra"
      }
    ],
    faqs: [
      {
        q: "अग्निहोत्र का मुख्य समय क्या है?",
        a: "अग्निहोत्र सटीक सूर्योदय एवं सूर्यास्त के समय किया जाता है, जब सौर ऊर्जा का विशेष प्रभाव होता है।"
      }
    ]
  },
  jyotisha: {
    id: "jyotisha",
    slug: "jyotisha",
    name: "ज्योतिष शास्त्र",
    enName: "Vaidika Jyotisha",
    eyebrow: "VEDA LIBRARY",
    description: "वेदाङ्ग ज्योतिष, ९ ग्रह, १२ राशियाँ, २७ नक्षत्र, भाव, विंशोत्तरी दशा एवं काल गणना।",
    detailedDescription: "बृहत्पाराशर होरा शास्त्र, सूर्य सिद्धांत एवं वराहमिहिर परंपरा का वैज्ञानिक अध्ययन।",
    quickStats: "९ ग्रह • १२ राशि • २७ नक्षत्र • सिद्धांत-संहिता-होरा",
    exploreBy: "Graha · Rashi · Nakshatra · Bhava · Dasha · Gochara · Muhurta",
    primaryCta: "Explore Jyotisha →",
    secondaryCta: "Browse Hora Shastra →",
    introHeading: "वेदाङ्ग ज्योतिष — काल ज्ञान",
    introText: "ज्योतिषामयनं चक्षुः — ज्योतिष को वेदों का नेत्र कहा गया है। यह काल विधान और ब्रह्मांडीय ऊर्जाओं के मानवीय जीवन पर प्रभाव को समझने का प्राचीन खगोल-विज्ञान है।",
    subCategories: [
      {
        id: "graha",
        slug: "graha",
        name: "नवग्रह विचार",
        enName: "Navagraha Sciences",
        desc: "सूर्य, चंद्र, मंगल, बुध, गुरु, शुक्र, शनि, राहु, केतु का स्वरूप व फल।",
        stats: "९ ग्रह",
        imageKey: "deity-navagraha.jpg"
      }
    ],
    topics: ["सूर्य", "चंद्र", "नक्षत्र", "लग्न", "राशि", "महादशा", "मुहूर्त"],
    featuredKnowledge: [
      {
        id: "surya-graha",
        title: "सूर्य ग्रह विज्ञान",
        enTitle: "Surya Graha Tattva",
        type: "Jyotisha • Graha",
        desc: "आत्मा कारक सूर्य, सिंह राशि स्वामी, तेज व आरोग्य प्रदाता भास्कर।",
        subjectSlug: "graha",
        articleSlug: "surya"
      }
    ],
    faqs: [
      {
        q: "वेदाङ्ग ज्योतिष का मुख्य प्रयोजन क्या है?",
        a: "वेदाङ्ग ज्योतिष का मूल उद्देश्य यज्ञ, पर्व एवं संस्कारों के लिए सटीक काल व मुहूर्त का निर्धारण करना है।"
      }
    ]
  },
  vedanga: {
    id: "vedanga",
    slug: "vedanga",
    name: "वेदाङ्ग",
    enName: "The Vedangas",
    eyebrow: "VEDA LIBRARY",
    description: "शिक्षा, कल्प, व्याकरण, निरुक्त, छंद और ज्योतिष—वेदों के छह सहायक अंगों का व्यवस्थित अध्ययन।",
    detailedDescription: "वेदों के शुद्ध उच्चारण, व्याकरण, अर्थ-बोध, छंद विधान और काल-गणना के लिए ६ प्रमुख वेदाङ्ग।",
    quickStats: "६ प्रमुख अंग • पाणिनीय व्याकरण • पिङ्गल छंद",
    exploreBy: "Shiksha · Kalpa · Vyakarana · Nirukta · Chandas · Jyotisha",
    primaryCta: "Explore 6 Vedangas →",
    secondaryCta: "Browse Sutras →",
    introHeading: "वेदाङ्ग — वेदों के षडङ्ग",
    introText: "वेदाङ्ग वेदों के अर्थ को समझने तथा यज्ञ आदि कर्मों के यथार्थ अनुष्ठान के लिए अनिवार्य छह विद्याएँ हैं।",
    subCategories: [
      { id: "shiksha", slug: "shiksha", name: "शिक्षा (Phonetics)", enName: "Shiksha", desc: "वर्णोच्चारण एवं स्वर विज्ञान", stats: "पाणिनीय शिक्षा", imageKey: "card-shiksha.jpg" },
      { id: "vyakarana", slug: "vyakarana", name: "व्याकरण (Grammar)", enName: "Vyakarana", desc: "पाणिनीय अष्टाध्यायी एवं पद रचना", stats: "८ अध्याय", imageKey: "card-vyakarana.jpg" },
      { id: "kalpa", slug: "kalpa", name: "कल्प (Ritual Codes)", enName: "Kalpa", desc: "श्रौत, गृह्य, धर्म व शुल्ब सूत्र", stats: "४ सूत्र भेद", imageKey: "card-kalpa.jpg" },
      { id: "chandas", slug: "chandas", name: "छंद (Metrics)", enName: "Chandas", desc: "गायत्री, त्रिष्टुप, जगती आदि वैदिक छंद", stats: "पिङ्गल सूत्र", imageKey: "card-chhanda.jpg" }
    ],
    topics: ["पाणिनि", "अष्टाध्यायी", "स्वरित", "उदात्त", "श्रौतसूत्र", "शुल्बसूत्र", "गायत्री छंद"],
    featuredKnowledge: [
      { id: "panini-ashtadhyayi", title: "पाणिनीय अष्टाध्यायी", enTitle: "Panini Ashtadhyayi", type: "Vedanga • Vyakarana", desc: "संस्कृत व्याकरण का आधारभूत ग्रंथ", subjectSlug: "vyakarana", articleSlug: "ashtadhyayi" }
    ],
    faqs: [{ q: "वेदाङ्ग कितने हैं?", a: "वेदाङ्ग छह हैं: शिक्षा, कल्प, व्याकरण, निरुक्त, छंद और ज्योतिष।" }]
  },
  purana: PURANA_CATEGORY_DATA,
  itihasa: ITIHASA_CATEGORY_DATA,
  upanishad: UPANISHAD_EXPANDED_CATEGORY_DATA,
  darshana: DARSHANA_EXPANDED_CATEGORY_DATA,
  dharma: {
    id: "dharma",
    slug: "dharma",
    name: "धर्म एवं नीति शास्त्र",
    enName: "Dharma & Ethics",
    eyebrow: "VEDA LIBRARY",
    description: "मनुस्मृति, याज्ञवल्क्य, चाणक्य नीति, विदुर नीति एवं पुरुषार्थ चतुष्टय का अध्ययन।",
    detailedDescription: "व्यक्ति, समाज और राष्ट्र के नैतिक एवं शास्त्रोक्त आचरण की सनातन संहिताएँ।",
    quickStats: "१२+ स्मृतियाँ • ४ पुरुषार्थ • सदाचार विधान",
    exploreBy: "Smriti · Niti · Purushartha · Sadachara · Kartavya",
    primaryCta: "Explore Dharmashastras →",
    secondaryCta: "Browse Niti Shastra →",
    introHeading: "धर्मो रक्षति रक्षितः",
    introText: "धारणाद् धर्म इत्याहुः धर्मो धारयते प्रजाः — जो संपूर्ण सृष्टि एवं समाज को धारण करता है, वह धर्म है।",
    subCategories: [
      { id: "dharmashastra", slug: "dharmashastra", name: "धर्मशास्त्र एवं स्मृतियाँ", enName: "Dharmashastras", desc: "मनु, याज्ञवल्क्य व पराशर स्मृति", stats: "सदाचार व न्याय", imageKey: "card-dharmasutra.jpg" },
      { id: "purushartha", slug: "purushartha", name: "चतुर्विध पुरुषार्थ", enName: "Four Purusharthas", desc: "धर्म, अर्थ, काम, मोक्ष — जीवन का संतुलित चतुर्वर्ग", stats: "४ परम लक्ष्य", imageKey: "card-dharma.jpg" },
      { id: "smriti", slug: "smriti", name: "स्मृति परंपरा", enName: "Smriti Literature", desc: "सनातन जीवन आचार संहिताएँ", stats: "सदाचार", imageKey: "card-dharmasutra.jpg" }
    ],
    topics: ["सत्य", "अहिंसा", "सदाचार", "पुरुषार्थ", "कर्तव्य"],
    featuredKnowledge: [
      { id: "chanakya-niti", title: "चाणक्य नीति", enTitle: "Chanakya Niti", type: "Niti • Ethics", desc: "जीवन, प्रबंधन एवं लोक-व्यवहार के सूत्र", subjectSlug: "smriti", articleSlug: "chanakya-niti" }
    ],
    faqs: [{ q: "चार पुरुषार्थ कौन से हैं?", a: "धर्म, अर्थ, काम और मोक्ष।" }]
  },
  samskara: {
    id: "samskara",
    slug: "samskara",
    name: "षोडश संस्कार",
    enName: "16 Vedic Samskaras",
    eyebrow: "VEDA LIBRARY",
    description: "गर्भाधान से विवाह एवं अन्त्येष्टि तक मानव जीवन को पवित्र करने वाले १६ वैदिक संस्कार।",
    detailedDescription: "प्रत्येक संस्कार के विधि-विधान, मंत्र, संकल्प एवं वैज्ञानिक आधार का विशद संकलन।",
    quickStats: "१६ वैदिक संस्कार • गृह्यसूत्र परंपरा • संस्कार विधि",
    exploreBy: "Samskara · Grihyasutra · Mantra · Vidhi",
    primaryCta: "Explore 16 Sanskars →",
    secondaryCta: "Browse Samskara Vidhi →",
    introHeading: "संस्कार परंपरा",
    introText: "संस्कार मानव जीवन को परिष्कृत एवं सुसंस्कृत बनाने की वैदिक व्यवस्था है।",
    subCategories: [
      { id: "upanayana", slug: "upanayana", name: "उपनयन संस्कार", enName: "Upanayana", desc: "गायत्री दीक्षा एवं ब्रह्मचर्य व्रत", stats: "द्विजत्व", imageKey: "card-samskara.jpg" }
    ],
    topics: ["गर्भाधान", "पुंसवन", "नामकरण", "उपनयन", "विवाह", "अन्त्येष्टि"],
    featuredKnowledge: [
      { id: "vivaha-samskara", title: "वैदिक विवाह संस्कार", enTitle: "Vedic Vivaha Sanskar", type: "Sanskar • Grihyasutra", desc: "सप्तपदी, पाणिग्रहण एवं लाजा होम", subjectSlug: "upanayana", articleSlug: "vivaha" }
    ],
    faqs: [{ q: "सोलह संस्कार कौन से हैं?", a: "गर्भाधान, पुंसवन, सीमन्तोन्नयन, जातकर्म, नामकरण, निष्क्रमण, अन्नप्राशन, चूड़ाकर्म, कर्णवेध, विद्यारंभ, उपनयन, वेदारंभ, केशांत, समावर्तन, विवाह एवं अन्त्येष्टि।" }]
  },
  devata: {
    id: "devata",
    slug: "devata",
    name: "देवता एवं उपासना",
    enName: "Devatas & Iconography",
    eyebrow: "VEDA LIBRARY",
    description: "स्मार्त पंचायतन, ३३ कोटि वैदिक देवता, स्वरूप, ध्यान श्लोक, आयुध एवं तात्विक रहस्य।",
    detailedDescription: "शिव, विष्णु, दुर्गा, गणेश, सूर्य आदि देवताओं के वैदिक व पौराणिक स्वरूप का प्रामाणिक संग्रह।",
    quickStats: "३३ वैदिक देव • पंचायतन • ध्यान मंत्र",
    exploreBy: "Devata · Dhyana · Mantra · Rupa · Tattva",
    primaryCta: "Explore Deities →",
    secondaryCta: "Browse Dhyana Shlokas →",
    introHeading: "वैदिक एवं स्मार्त देव परंपरा",
    introText: "एकं सद्विप्रा बहुधा वदन्ति — एक ही परमसत्य को ऋषियों ने विविध नामों और स्वरूपों में वर्णित किया है।",
    subCategories: [
      { id: "panchayatana", slug: "panchayatana", name: "स्मार्त पंचायतन", enName: "Panchayatana", desc: "सूर्य, गणेश, देवी, रुद्र व विष्णु", stats: "५ देव स्वरूप", imageKey: "deity-panchayatana.jpg" }
    ],
    topics: ["शिव", "विष्णु", "दुर्गा", "गणेश", "सूर्य", "अग्नि", "इंद्र"],
    featuredKnowledge: [
      { id: "panchayatana-mandala", title: "स्मार्त पंचायतन उपासना", enTitle: "Panchayatana Worship", type: "Devata • Puja", desc: "पाँच प्रमुख देवताओं का समन्वित मंडल", subjectSlug: "panchayatana", articleSlug: "panchayatana" }
    ],
    faqs: [{ q: "पंचायतन में कौन से ५ देवता होते हैं?", a: "शिव, विष्णु, दुर्गा (देवी), गणेश और सूर्य।" }]
  },
  vastu: {
    id: "vastu",
    slug: "vastu",
    name: "वास्तु शास्त्र",
    enName: "Vastu Shastra (Vedic Architecture)",
    eyebrow: "VEDA LIBRARY",
    description: "दिशानिर्धारण, वास्तु पुरुष मंडल, पंचमहाभूत संतुलन, गृह, प्रासाद एवं मंदिर निर्माण विज्ञान।",
    detailedDescription: "मानसार, मयमत, विश्वकर्मा प्रकाश एवं बृहत्संहिता पर आधारित वैदिक स्थापत्य और ऊर्जा संतुलन का विशद संग्रह।",
    quickStats: "१६ दिशाएँ • वास्तु पुरुष मंडल • पंचमहाभूत संतुलन",
    exploreBy: "Vastu Purusha · Dik-Nirupana · Mandir Vastu · Griha Vastu",
    primaryCta: "Explore Vastu Shastra →",
    secondaryCta: "Browse Vastu Texts →",
    introHeading: "वैदिक स्थापत्य एवं ऊर्जा विज्ञान",
    introText: "वास्तुशास्त्रं प्रवक्ष्यामि लोकानां हितकाम्यया — समस्त मानव जाति के कल्याण और प्रकृति के पंचमहाभूतों के साथ सामंजस्य स्थापित करने हेतु ऋषियों ने वास्तु शास्त्र की रचना की।",
    subCategories: [
      {
        id: "vastu-purusha",
        slug: "vastu-purusha",
        name: "वास्तु पुरुष मंडल",
        enName: "Vastu Purusha Mandala",
        desc: "८१ व ६४ पदों का ब्रह्मांडीय ग्रिड, मर्मस्थान एवं ४५ अधिष्ठाता देवता।",
        stats: "४५ देवता ग्रिड",
        imageKey: "card-vastu.jpg"
      },
      {
        id: "griha-vastu",
        slug: "griha-vastu",
        name: "गृह वास्तु एवं दिशा विज्ञान",
        enName: "Domestic Vastu Principles",
        desc: "ईशान (जल), आग्नेय (अग्नि), नैऋत्य (पृथ्वी) व वायव्य (वायु) का संतुलन।",
        stats: "१६ दिशाएं",
        imageKey: "card-vastu.jpg"
      },
      {
        id: "mandir-vastu",
        slug: "mandir-vastu",
        name: "मंदिर स्थापत्य व प्रासाद लक्षण",
        enName: "Temple Architecture",
        desc: "गर्भगृह, शिखर, मंडप, गोपुरम, नागर, द्रविड़ व वेसर शैली का विज्ञान।",
        stats: "प्रासाद विज्ञान",
        imageKey: "banner-temple-ghat.jpg"
      }
    ],
    topics: ["वास्तु पुरुष", "ईशान कोण", "ब्रह्मस्थान", "नागर शैली", "गर्भगृह", "दिशा शूल", "पंचभूत"],
    featuredKnowledge: [
      {
        id: "vastu-purusha-tattva",
        title: "वास्तु पुरुष मंडल का तात्विक रहस्य",
        enTitle: "Secret of Vastu Purusha",
        type: "Vastu • Mandala",
        desc: "ब्रह्मांडीय ऊर्जाओं और पृथ्वी के चुंबकीय क्षेत्रों का आध्यात्मिक मानचित्र।",
        subjectSlug: "vastu-purusha",
        articleSlug: "vastu-purusha-mandala"
      }
    ],
    faqs: [
      { q: "वास्तु पुरुष मंडल में ब्रह्मस्थान का क्या महत्व है?", a: "ब्रह्मस्थान भवन के केंद्र का आकाश तत्त्व है, जिसे सदा खुला, स्वच्छ और भार-मुक्त रखना चाहिए ताकि सकारात्मक ऊर्जा का परिसंचरण हो सके।" }
    ]
  },
  tirtha: {
    id: "tirtha",
    slug: "tirtha",
    name: "तीर्थ एवं पावन धाम",
    enName: "Sacred Tirthas & Geography",
    eyebrow: "VEDA LIBRARY",
    description: "चार धाम, द्वादश ज्योतिर्लिंग, ५१ शक्तिपीठ, सप्तपुरियाँ एवं पावन तीर्थ परंपरा।",
    detailedDescription: "पद्म पुराण, स्कंद पुराण और महाभारत के तीर्थयात्रा पर्व पर आधारित भारतीय पावन भूगोल एवं आत्म-मुक्ति स्थल।",
    quickStats: "४ महाधाम • १२ ज्योतिर्लिंग • ५१ शक्तिपीठ • ७ पुरियाँ",
    exploreBy: "Char Dham · Jyotirlinga · Shaktipeetha · Saptapuri · Sangam",
    primaryCta: "Explore Sacred Tirthas →",
    secondaryCta: "Browse Tirtha Mahatmya →",
    introHeading: "तीर्थ — आत्म-शुद्धि के पावन तट",
    introText: "तरन्ति पापादिकं येन तत् तीर्थम् — जिसके द्वारा मनुष्य पाप, अज्ञान और भवसागर को पार कर जाता है, वही तीर्थ है। भारत की प्रत्येक पावन नदी, पर्वत और देवालय चेतना के जाग्रत केंद्र हैं।",
    subCategories: [
      {
        id: "char-dham",
        slug: "char-dham",
        name: "चार महाधाम",
        enName: "The Four Great Dhams",
        desc: "बद्रीनाथ (उत्तर), द्वारका (पश्चिम), जगन्नाथ पुरी (पूर्व) एवं रामेश्वरम (दक्षिण)।",
        stats: "४ चतुर्धाम",
        imageKey: "banner-temple-ghat.jpg"
      },
      {
        id: "jyotirlinga",
        slug: "jyotirlinga",
        name: "द्वादश ज्योतिर्लिंग",
        enName: "12 Sacred Jyotirlingas",
        desc: "सौराष्ट्र में सोमनाथ से लेकर काशी में विश्वनाथ तक भगवान् शिव के १२ ज्योतिर्मय स्वरूप।",
        stats: "१२ ज्योतिर्लिंग",
        imageKey: "deity-shiva.jpg"
      },
      {
        id: "saptapuri",
        slug: "saptapuri",
        name: "मोक्षदायिनी सप्तपुरियाँ",
        enName: "The 7 Moksha-Giving Cities",
        desc: "अयोध्या, मथुरा, माया (हरिद्वार), काशी, कांची, अवंतिका (उज्जैन) एवं द्वारिका।",
        stats: "७ मोक्ष पुरियाँ",
        imageKey: "banner-kashi-ghat.png"
      }
    ],
    topics: ["काशी", "प्रयागराज", "केदारनाथ", "बद्रीनाथ", "सोमनाथ", "महाकालेश्वर", "गंगा"],
    featuredKnowledge: [
      {
        id: "kashi-mahatmya",
        title: "काशी विश्वनाथ महात्म्य",
        enTitle: "Glory of Kashi Vishwanath",
        type: "Tirtha • Skanda Purana",
        desc: "अविमुक्त क्षेत्र, मणिकर्णिका घाट और भगवान शिव के त्रिशूल पर स्थित पावन नगरी।",
        subjectSlug: "jyotirlinga",
        articleSlug: "kashi-vishwanath"
      }
    ],
    faqs: [
      { q: "सप्त मोक्षदायिनी पुरियाँ कौन सी हैं?", a: "अयोध्या, मथुरा, माया (हरिद्वार), काशी, कांचीपुरम, अवंतिका (उज्जैन) और द्वारिकापुरी।" }
    ]
  },
  shastra: {
    id: "shastra",
    slug: "shastra",
    name: "शास्त्रीय ज्ञान वितान",
    enName: "Classical Shastras & Sciences",
    eyebrow: "VEDA LIBRARY",
    description: "धर्मशास्त्र, नीतिशास्त्र, अर्थशास्त्र, नाट्यशास्त्र, धनुर्वेद एवं कामशास्त्र का विशाल संग्रह।",
    detailedDescription: "कौटिलीय अर्थशास्त्र, मनुस्मृति, याज्ञवल्क्यस्मृति, विदुरनीति, चाणक्यनीति एवं भरतमुनि के नाट्यशास्त्र का दार्शनिक अध्ययन।",
    quickStats: "धर्मशास्त्र • नीतिशास्त्र • अर्थशास्त्र • नाट्यशास्त्र",
    exploreBy: "Niti · Artha · Dharma · Natya · Dhanurveda · Kama",
    primaryCta: "Explore Shastra Texts →",
    secondaryCta: "Browse Classical Treatises →",
    introHeading: "शास्त्र — ज्ञान और आचरण की संहिता",
    introText: "शास्ति च त्रायते इति शास्त्रम् — जो अनुशासन की शिक्षा दे और अज्ञान से रक्षा करे, वही शास्त्र है। सनातन वाङ्मय में लौकिक और पारलौकिक जीवन के समस्त आयामों का व्यवस्थित प्रतिपादन है।",
    subCategories: [
      {
        id: "niti-shastra",
        slug: "niti-shastra",
        name: "नीति एवं राजधर्म",
        enName: "Niti & Governance",
        desc: "चाणक्य नीति, विदुर नीति, भर्तृहरि नीतिशतक एवं पंचतंत्र के व्यावहारिक सिद्धांत।",
        stats: "नीति संग्रह",
        imageKey: "card-dharmasutra.jpg"
      },
      {
        id: "artha-shastra",
        slug: "artha-shastra",
        name: "कौटिलीय अर्थशास्त्र",
        enName: "Kautilya Artha Shastra",
        desc: "प्राचीन भारतीय राज्य व्यवस्था, लोक प्रशासन, कर प्रणाली, कूटनीति एवं अर्थशास्त्र।",
        stats: "१५ अधिकरण",
        imageKey: "card-dharmasutra.jpg"
      },
      {
        id: "natya-shastra",
        slug: "natya-shastra",
        name: "भरतमुनि नाट्यशास्त्र",
        enName: "Bharata Muni Natya Shastra",
        desc: "रस सिद्धांत, अष्ट रस, अभिनय, संगीत, नृत्य एवं पंचम वेद नाट्य की मीमांसा।",
        stats: "३६ अध्याय",
        imageKey: "banner-articles-hero.jpg"
      }
    ],
    topics: ["चाणक्य नीति", "राजधर्म", "अर्थशास्त्र", "रस सिद्धांत", "सदाचार", "पंचतंत्र", "विदुर नीति"],
    featuredKnowledge: [
      {
        id: "chanakya-niti-sangrah",
        title: "चाणक्य नीति सूत्र",
        enTitle: "Chanakya Niti Sutras",
        type: "Shastra • Niti",
        desc: "व्यक्तिगत आचरण, मित्रता, समय प्रबंधन एवं जीवन प्रबंधन के अमर सूत्र।",
        subjectSlug: "niti-shastra",
        articleSlug: "chanakya-niti"
      }
    ],
    faqs: [
      { q: "नाट्यशास्त्र के अनुसार आठ मुख्य रस कौन से हैं?", a: "शृंगार, हास्य, करुण, रौद्र, वीर, भयानक, बीभत्स और अद्भुत (कालांतर में शांत रस को नवम रस माना गया)।" }
    ]
  },
  sanskrit: {
    id: "sanskrit",
    slug: "sanskrit",
    name: "संस्कृत एवं भाषा शास्त्र",
    enName: "Sanskrit & Linguistics",
    eyebrow: "VEDA LIBRARY",
    description: "माहेश्वर सूत्र, पाणिनीय व्याकरण, धातुपाठ, संधि, समास, कारक एवं छंद शास्त्र।",
    detailedDescription: "महर्षि पाणिनि की अष्टाध्यायी, कात्यायन के वार्तिक, पतंजलि के महाभाष्य और भर्तृहरि के वाक्यपदीय का वैज्ञानिक अध्ययन।",
    quickStats: "१४ माहेश्वर सूत्र • ३९९६ पाणिनीय सूत्र • धातुपाठ",
    exploreBy: "Maheshvara Sutras · Ashtadhyayi · Dhatupatha · Sandhi · Samasa",
    primaryCta: "Explore Sanskrit Grammar →",
    secondaryCta: "Browse Ashtadhyayi Sutras →",
    introHeading: "संस्कृत — देववाणी एवं भाषा विज्ञान",
    introText: "संस्कृतं नाम दैवी वागन्वाख्याता महर्षिभिः — महर्षियों द्वारा संस्कृत को देववाणी कहा गया है। इसका व्याकरण विश्व की सबसे सुव्यवस्थित, एल्गोरिद्मिक और परिपूर्ण कम्प्यूटेशनल भाषा संरचना है।",
    subCategories: [
      {
        id: "ashtadhyayi",
        slug: "ashtadhyayi",
        name: "पाणिनीय अष्टाध्यायी",
        enName: "Panini's Ashtadhyayi",
        desc: "१४ माहेश्वर सूत्र, प्रत्याहार निर्माण, सूत्र शैली एवं शब्द सिद्धि विज्ञान।",
        stats: "८ अध्याय • ३९९६ सूत्र",
        imageKey: "card-pratishakhya.jpg"
      },
      {
        id: "dhatupatha",
        slug: "dhatupatha",
        name: "धातुपाठ एवं क्रिया रूप",
        enName: "Dhatupatha & Verb Roots",
        desc: "१० गण, लगभग २००० धातुएँ, भ्वादि, अदादि, जुहोत्यादि गण परंपरा।",
        stats: "१० गण • २००० धातुएँ",
        imageKey: "card-pratishakhya.jpg"
      },
      {
        id: "chandas",
        slug: "chandas",
        name: "पिङ्गल छंदःशास्त्र",
        enName: "Pingala Chandas Shastra",
        desc: "गायत्री, अनुष्टुप्, त्रिष्टुप्, जगती छंद, लघु-गुरु मात्राएं एवं बाइनरी गणित।",
        stats: "वैदिक व लौकिक छंद",
        imageKey: "card-pratishakhya.jpg"
      }
    ],
    topics: ["माहेश्वर सूत्र", "अष्टाध्यायी", "संधि", "समास", "कारक", "अनुष्टुप छंद", "धातुपाठ"],
    featuredKnowledge: [
      {
        id: "maheshvara-sutras",
        title: "१४ माहेश्वर सूत्र — संस्कृत की वर्णमाला",
        enTitle: "14 Shiva/Maheshvara Sutras",
        type: "Sanskrit • Vyakarana",
        desc: "भगवान् नटराज के डमरू से उद्भूत १४ पावन ध्वनियाँ और प्रत्याहार विज्ञान।",
        subjectSlug: "ashtadhyayi",
        articleSlug: "maheshvara-sutrani"
      }
    ],
    faqs: [
      { q: "१४ माहेश्वर सूत्र क्या हैं?", a: "१. अइउण्, २. ऋऌक्, ३. एओङ्, ४. ऐऔच्, ५. हयवरट्, ६. लँण्, ७. ञमङणनम्, ८. झभञ्, ९. घढधष्, १०. जबगडदश्, ११. खफछठथचटतव्, १२. कपय्, १३. शषसर्, १४. हल्।" }
    ]
  },
  "traditional-knowledge": {
    id: "traditional-knowledge",
    slug: "traditional-knowledge",
    name: "पारंपरिक ज्ञान व विज्ञान",
    enName: "Indic Knowledge Systems (IKS)",
    eyebrow: "VEDA LIBRARY",
    description: "आयुर्वेद, वृक्षायुर्वेद, शुल्ब ज्यामिति, प्राचीन धातु विज्ञान एवं खगोल विद्या।",
    detailedDescription: "ऋग्वेद से लेकर चरक-सुश्रुत तक भारत के समृद्ध वैज्ञानिक चिंतन, गणित, पर्यावरण संरक्षण एवं स्वास्थ्य परंपरा का प्रामाणिक संकलन।",
    quickStats: "आयुर्वेद • शुल्ब सूत्र • वृक्षायुर्वेद • खगोल विज्ञान",
    exploreBy: "Ayurveda · Shulba Sutras · Vrikshayurveda · Surya Siddhanta · Rasa Shastra",
    primaryCta: "Explore Indic Sciences →",
    secondaryCta: "Browse IKS Heritage →",
    introHeading: "भारतीय ज्ञान परंपरा — समग्र विज्ञान",
    introText: "ज्ञानं विज्ञानसहितं यज्ज्ञात्वा मोक्ष्यसेऽशुभात् — ज्ञान वह है जो प्रत्यक्ष विज्ञान और अनुभव से पुष्ट हो। प्राचीन भारत ने चिकित्सा, गणित, खगोल और पर्यावरण के क्षेत्र में शाश्वत योगदान दिया है।",
    subCategories: [
      {
        id: "ayurveda-shastra",
        slug: "ayurveda-shastra",
        name: "आयुर्वेद — जीवन का वेद",
        enName: "Ayurveda — Science of Life",
        desc: "वात-पित्त-कफ त्रिदोष, रस-रक्त सप्तधातु, दिनचर्या, ऋतुचर्या एवं प्राकृतिक चिकित्सा।",
        stats: "अष्टाङ्ग आयुर्वेद",
        imageKey: "cat-ayurveda-health.jpg"
      },
      {
        id: "shulba-geometry",
        slug: "shulba-geometry",
        name: "शुल्ब सूत्र — यज्ञवेदी ज्यामिति",
        enName: "Shulba Sutra Geometry",
        desc: "बौधायन, आपस्तम्ब एवं कात्यायन शुल्ब सूत्र, पाइथागोरस पूर्व ज्यामिति व कुंड रचना।",
        stats: "ज्यामिति सिद्धांत",
        imageKey: "card-shrautasutra.jpg"
      },
      {
        id: "vrikshayurveda",
        slug: "vrikshayurveda",
        name: "वृक्षायुर्वेद — पादप विज्ञान",
        enName: "Vrikshayurveda (Botany)",
        desc: "सुरपाल प्रणीत वृक्षायुर्वेद, औषधीय वनस्पतियों का रोपण, संवर्धन एवं पर्यावरण संतुलन।",
        stats: "पादप चिकित्सा",
        imageKey: "cat-ayurveda-health.jpg"
      }
    ],
    topics: ["आयुर्वेद", "त्रिदोष", "बौधायन प्रमेय", "वृक्षायुर्वेद", "सूर्य सिद्धांत", "सप्तधातु", "रस शास्त्र"],
    featuredKnowledge: [
      {
        id: "tridosha-vigyan",
        title: "आयुर्वेद का त्रिदोष सिद्धांत",
        enTitle: "Tridosha Philosophy",
        type: "IKS • Ayurveda",
        desc: "वात, पित्त और कफ का जैविक संतुलन और मानव स्वास्थ्य का आधार।",
        subjectSlug: "ayurveda-shastra",
        articleSlug: "tridosha-theory"
      }
    ],
    faqs: [
      { q: "आयुर्वेद के आठ अंग (अष्टाङ्ग) कौन से हैं?", a: "कायचिकित्सा, बालचिकित्सा (कौमारभृत्य), ग्रहचिकित्सा (भूतविद्या), ऊर्ध्वाङ्गचिकित्सा (शालाक्य), शल्यचिकित्सा, दंष्ट्राचिकित्सा (अगदतन्त्र), जराजिकित्सा (रसायन) और वृष्यचिकित्सा (वाजीकरण)।" }
    ]
  }
};

// Canonical & Document Slug Aliases for Category Resolution (Document Section 2 & 4)
CATEGORIES_DATA.jyotish = CATEGORIES_DATA.jyotisha;
CATEGORIES_DATA.stotram = CATEGORIES_DATA.stotra;
CATEGORIES_DATA.stotras = CATEGORIES_DATA.stotra;
CATEGORIES_DATA.mantras = CATEGORIES_DATA.mantra;
CATEGORIES_DATA["mantra-stotras"] = CATEGORIES_DATA["mantra-stotra"];
CATEGORIES_DATA.puranas = CATEGORIES_DATA.purana;
CATEGORIES_DATA.upanishads = CATEGORIES_DATA.upanishad;
CATEGORIES_DATA.darshan = CATEGORIES_DATA.darshana;
CATEGORIES_DATA.vedangas = CATEGORIES_DATA.vedanga;
CATEGORIES_DATA.yagya = CATEGORIES_DATA["yagya-sanskar"];
CATEGORIES_DATA.samskaras = CATEGORIES_DATA.samskara;
CATEGORIES_DATA["16-samskaras"] = CATEGORIES_DATA.samskara;
CATEGORIES_DATA["vastu-shastra"] = CATEGORIES_DATA.vastu;
CATEGORIES_DATA.tirthas = CATEGORIES_DATA.tirtha;
CATEGORIES_DATA.shastras = CATEGORIES_DATA.shastra;
CATEGORIES_DATA["indic-knowledge"] = CATEGORIES_DATA["traditional-knowledge"];
CATEGORIES_DATA["iks"] = CATEGORIES_DATA["traditional-knowledge"];
CATEGORIES_DATA["vedic-knowledge"] = CATEGORIES_DATA.veda;

