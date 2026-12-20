// Structured Data for Veda Library Home Landing Page
// Directly aligned with Google Doc Specification & Client Reference Image

export const HERO_CONTENT = {
  eyebrow: "VEDA STRUCTURE PRESENTS",
  title: "Veda Library",
  enTitle: "Vedic & Traditional Knowledge Archive",
  tagline: "प्राचीन ज्ञान को खोजें • समझें • स्रोत सहित पढ़ें",
  subheading: "वेद, वेदाङ्ग, उपनिषद, पुराण, दर्शन, मंत्र, ज्योतिष, वास्तु और भारतीय शास्त्रीय ज्ञान परंपरा का एक व्यवस्थित डिजिटल संग्रह।",
  supportingText: "प्राचीन ग्रंथों, मंत्रों, श्लोकों, परंपराओं और विषय-आधारित ज्ञान को एक संरचित और संदर्भ-आधारित Library में खोजें, पढ़ें और समझें।",
  searchPlaceholder: "Search mantra, puja, yajna, Upanishad, Sanskrit...",
  popularSuggestions: [
    "Rigveda",
    "Upanishad",
    "Bhagavad Gita",
    "Rudra",
    "Jyotisha",
    "Vastu",
    "Mantra",
    "Kashi"
  ],
  primaryCta: "Explore Knowledge",
  secondaryCta: "Browse Collections"
};

export const TRUST_STRIP_ITEMS = [
  {
    icon: "BookOpen",
    title: "Text-First Archive",
    hindiTitle: "मूल पाठ संग्रह",
    subtitle: "मूल पाठ एवं प्रामाणिक व्याख्या",
    enSubtitle: "Canonical text & authentic commentary",
    accent: "#FFD21F"
  },
  {
    icon: "Layers",
    title: "Structured Knowledge",
    hindiTitle: "संरचित ज्ञान",
    subtitle: "विषय व शाखा अनुसार व्यवस्थित",
    enSubtitle: "Organized by discipline & tradition",
    accent: "#D9A441"
  },
  {
    icon: "FileCheck",
    title: "Source References",
    hindiTitle: "प्रामाणिक संदर्भ",
    subtitle: "ग्रंथ, अध्याय व श्लोक आधारित",
    enSubtitle: "Verified by chapter, verse & source",
    accent: "#FFD21F"
  },
  {
    icon: "Flame",
    title: "Living Tradition",
    hindiTitle: "जीवंत परंपरा",
    subtitle: "भारतीय ज्ञान परंपरा का जीवंत संग्रह",
    enSubtitle: "Living heritage of classical wisdom",
    accent: "#D9A441"
  }
];

// Explore Knowledge 12 category cards (Matching Client Reference Image exact cards and pastel circular badges)
export const EXPLORE_KNOWLEDGE_CARDS = [
  {
    id: "veda",
    title: "Veda",
    subtitle: "(4 Samhitas)",
    hindiTitle: "वेद",
    hindiSubtitle: "(४ संहिताएँ)",
    hindiDesc: "ऋग्वेद, यजुर्वेद, सामवेद और अथर्ववेद",
    icon: "BookOpen",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "vedanga",
    title: "Vedanga",
    subtitle: "(6 Angas)",
    hindiTitle: "वेदाङ्ग",
    hindiSubtitle: "(६ वेदाङ्ग)",
    hindiDesc: "शिक्षा, कल्प, व्याकरण, निरुक्त, छंद और वेदाङ्ग ज्योतिष",
    icon: "Compass",
    iconColor: "text-[#D9A441]",
    bgColor: "bg-[#D9A441]/10",
    borderColor: "border-[#FFD21F]/30",
    badgeBg: "bg-[#D9A441]/20"
  },
  {
    id: "upanishad",
    title: "Upanishad & Darshan",
    subtitle: "(Philosophy)",
    hindiTitle: "उपनिषद एवं दर्शन",
    hindiSubtitle: "(दार्शनिक चिंतन)",
    hindiDesc: "आत्मा, ब्रह्म, ज्ञान, योग, वेदांत और भारतीय दर्शन",
    icon: "Sparkles",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "purana-itihasa",
    title: "Purana & Itihasa",
    subtitle: "(Epics & Puranas)",
    hindiTitle: "पुराण एवं इतिहास",
    hindiSubtitle: "(महाकाव्य व पुराण)",
    hindiDesc: "पुराण, रामायण, महाभारत और प्रमुख आख्यान",
    icon: "BookOpen",
    iconColor: "text-[#D9A441]",
    bgColor: "bg-[#D9A441]/10",
    borderColor: "border-[#FFD21F]/30",
    badgeBg: "bg-[#D9A441]/20"
  },
  {
    id: "mantra-stotra",
    title: "Mantra, Sukta & Stotra",
    subtitle: "(Chants & Hymns)",
    hindiTitle: "मंत्र, सूक्त एवं स्तोत्र",
    hindiSubtitle: "(स्तोत्र व प्रार्थनाएँ)",
    hindiDesc: "मंत्र, सूक्त, स्तोत्र, कवच, सहस्रनाम और प्रार्थनाएँ",
    icon: "Volume2",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "jyotisha",
    title: "Jyotisha",
    subtitle: "(Astrology)",
    hindiTitle: "ज्योतिष",
    hindiSubtitle: "(वैदिक ज्योतिष)",
    hindiDesc: "ग्रह, राशि, नक्षत्र, कुंडली, दशा, गोचर और मुहूर्त",
    icon: "Sun",
    iconColor: "text-[#D9A441]",
    bgColor: "bg-[#D9A441]/10",
    borderColor: "border-[#FFD21F]/30",
    badgeBg: "bg-[#D9A441]/20"
  },
  {
    id: "vastu",
    title: "Vastu",
    subtitle: "(Vedic Architecture)",
    hindiTitle: "वास्तु",
    hindiSubtitle: "(वास्तु परंपरा)",
    hindiDesc: "वास्तु पुरुष, दिशा, गृह, मंदिर और वास्तु परंपरा",
    icon: "Compass",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "shastra",
    title: "Shastra",
    subtitle: "(Classical Texts)",
    hindiTitle: "शास्त्र",
    hindiSubtitle: "(शास्त्रीय ग्रंथ)",
    hindiDesc: "धर्मशास्त्र, योग, आयुर्वेद, नीति, अर्थशास्त्र, आगम आदि",
    icon: "Layers",
    iconColor: "text-[#D9A441]",
    bgColor: "bg-[#D9A441]/10",
    borderColor: "border-[#FFD21F]/30",
    badgeBg: "bg-[#D9A441]/20"
  }
];

// All 18 Canonical Master Taxonomy Categories (Audited against Authentic Portals: IGNCA, WisdomLib, Gita Press, DSAL)
export const ALL_MASTER_TAXONOMY_CARDS = [
  {
    id: "veda",
    route: "/library/veda",
    title: "Veda",
    subtitle: "(4 Samhitas)",
    hindiTitle: "वेद",
    hindiSubtitle: "(४ संहिताएँ)",
    hindiDesc: "ऋग्वेद, यजुर्वेद, सामवेद और अथर्ववेद की मूल संहिताएँ एवं प्रामाणिक शाखाएँ।",
    icon: "BookOpen",
    iconKey: "veda",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "upanishad",
    route: "/library/upanishad",
    title: "Upanishad",
    subtitle: "(108 Upanishads)",
    hindiTitle: "उपनिषद्",
    hindiSubtitle: "(१०८ उपनिषद्)",
    hindiDesc: "ईश, केन, कठ, मुण्डक, माण्डूक्य आदि प्रधान उपनिषद एवं ब्रह्मविद्या।",
    icon: "Sparkles",
    iconKey: "upanishad",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "purana",
    route: "/library/purana",
    title: "Purana",
    subtitle: "(18 Mahapuranas)",
    hindiTitle: "पुराण",
    hindiSubtitle: "(१८ महापुराण)",
    hindiDesc: "श्रीमद्भागवत, विष्णु, शिव, मार्कण्डेय, स्कन्द आदि १८ महापुराण एवं उपपुराण।",
    icon: "BookOpen",
    iconKey: "purana",
    iconColor: "text-[#D9A441]",
    bgColor: "bg-[#D9A441]/10",
    borderColor: "border-[#FFD21F]/30",
    badgeBg: "bg-[#D9A441]/20"
  },
  {
    id: "itihasa",
    route: "/library/itihasa",
    title: "Itihasa",
    subtitle: "(Ramayana & Mahabharata)",
    hindiTitle: "इतिहास",
    hindiSubtitle: "(रामायण व महाभारत)",
    hindiDesc: "वाल्मीकि रामायण, महाभारत, श्रीमद्भगवद्गीता एवं सनातन आख्यान।",
    icon: "BookOpen",
    iconKey: "itihasa",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "darshana",
    route: "/library/darshana",
    title: "Darshana",
    subtitle: "(6 Astika Systems)",
    hindiTitle: "षड्दर्शन",
    hindiSubtitle: "(६ आस्तिक दर्शन)",
    hindiDesc: "न्याय, वैशेषिक, सांख्य, योग, मीमांसा एवं वेदांत दर्शन के सूत्र व भाष्य।",
    icon: "Sparkles",
    iconKey: "darshana",
    iconColor: "text-[#D9A441]",
    bgColor: "bg-[#D9A441]/10",
    borderColor: "border-[#FFD21F]/30",
    badgeBg: "bg-[#D9A441]/20"
  },
  {
    id: "brahmana",
    route: "/library/brahmana",
    title: "Brahmana",
    subtitle: "(Ritual Treatises)",
    hindiTitle: "ब्राह्मण ग्रंथ",
    hindiSubtitle: "(शतपथ, ऐतरेय आदि)",
    hindiDesc: "शतपथ, ऐतरेय, तैत्तिरीय, ताण्ड्य व गोपथ ब्राह्मण की यज्ञीय व्याख्याएँ।",
    icon: "BookOpen",
    iconKey: "brahmana",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "aranyaka",
    route: "/library/aranyaka",
    title: "Aranyaka",
    subtitle: "(Forest Treatises)",
    hindiTitle: "आरण्यक ग्रंथ",
    hindiSubtitle: "(ऐतरेय, तैत्तिरीय आदि)",
    hindiDesc: "ऐतरेय, तैत्तिरीय, बृहदारण्यक एवं शांखायन आरण्यक का गूढ़ चिंतन।",
    icon: "Compass",
    iconKey: "aranyaka",
    iconColor: "text-[#D9A441]",
    bgColor: "bg-[#D9A441]/10",
    borderColor: "border-[#FFD21F]/30",
    badgeBg: "bg-[#D9A441]/20"
  },
  {
    id: "vedanga",
    route: "/library/vedanga",
    title: "Vedanga",
    subtitle: "(6 Limbs of Vedas)",
    hindiTitle: "वेदाङ्ग",
    hindiSubtitle: "(६ वेदाङ्ग)",
    hindiDesc: "शिक्षा, कल्प, व्याकरण, निरुक्त, छंद और वेदाङ्ग ज्योतिष का समग्र कोष।",
    icon: "Compass",
    iconKey: "vedanga",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "upaveda",
    route: "/library/upaveda",
    title: "Upaveda",
    subtitle: "(Applied Sciences)",
    hindiTitle: "उपवेद",
    hindiSubtitle: "(४ उपवेद)",
    hindiDesc: "आयुर्वेद (ऋक), धनुर्वेद (यजुः), गांधर्ववेद (साम) व स्थापत्यवेद (अथर्व)।",
    icon: "Leaf",
    iconKey: "upaveda",
    iconColor: "text-[#D9A441]",
    bgColor: "bg-[#D9A441]/10",
    borderColor: "border-[#FFD21F]/30",
    badgeBg: "bg-[#D9A441]/20"
  },
  {
    id: "agama-tantra",
    route: "/library/agama-tantra",
    title: "Agama & Tantra",
    subtitle: "(Shaiva, Vaishnava, Shakta)",
    hindiTitle: "आगम एवं तंत्र",
    hindiSubtitle: "(शैव, वैष्णव, शाक्त)",
    hindiDesc: "२८ शैवागम, पांचरात्र, वैखानस एवं ६४ शाक्त तंत्रों की उपासना परंपरा।",
    icon: "Flower",
    iconKey: "agama-tantra",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "puja",
    route: "/library/puja",
    title: "Puja",
    subtitle: "(Worship & Rituals)",
    hindiTitle: "पूजा एवं अनुष्ठान",
    hindiSubtitle: "(षोडशोपचार व अभिषेक)",
    hindiDesc: "शास्त्रोक्त षोडशोपचार विधि, रुद्राभिषेक, संध्या वंदन एवं देव आराधना।",
    icon: "Flower",
    iconKey: "puja",
    iconColor: "text-[#D9A441]",
    bgColor: "bg-[#D9A441]/10",
    borderColor: "border-[#FFD21F]/30",
    badgeBg: "bg-[#D9A441]/20"
  },
  {
    id: "yagya-sanskar",
    route: "/library/yagya-sanskar",
    title: "Yagya & Sanskar",
    subtitle: "(Fire Rituals)",
    hindiTitle: "यज्ञ एवं संस्कार",
    hindiSubtitle: "(हवन व वैदिक यज्ञ)",
    hindiDesc: "वैदिक पंच महायज्ञ, अग्निहोत्र, हवन विधि एवं गृह्य कर्मकाण्ड।",
    icon: "Flame",
    iconKey: "yagya-sanskar",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "samskaras",
    route: "/library/samskaras",
    title: "16 Samskaras",
    subtitle: "(Sacred Rites of Life)",
    hindiTitle: "षोडश संस्कार",
    hindiSubtitle: "(१६ पावन संस्कार)",
    hindiDesc: "गर्भाधान, पुंसवन, उपनयन, विवाह से अंत्येष्टि तक १६ जीवन संस्कार।",
    icon: "Flower2",
    iconKey: "samskaras",
    iconColor: "text-[#D9A441]",
    bgColor: "bg-[#D9A441]/10",
    borderColor: "border-[#FFD21F]/30",
    badgeBg: "bg-[#D9A441]/20"
  },
  {
    id: "subhashita",
    route: "/library/subhashita",
    title: "Subhashita & Niti",
    subtitle: "(Epigrams & Maxims)",
    hindiTitle: "सुभाषित एवं नीति",
    hindiSubtitle: "(नीतिशतक, चाणक्य नीति)",
    hindiDesc: "भर्तृहरि नीतिशतक, चाणक्य नीति, विदुर नीति एवं सुभाषित रत्न भाण्डागार।",
    icon: "BookOpen",
    iconKey: "subhashita",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "vastu",
    route: "/library/vastu",
    title: "Vastu Shastra",
    subtitle: "(Vedic Architecture)",
    hindiTitle: "वास्तु शास्त्र",
    hindiSubtitle: "(मानसार, मयमत)",
    hindiDesc: "मानसार, मयमत, विश्वकर्मा प्रकाश, वास्तु पुरुष मंडल व मंदिर स्थापत्य।",
    icon: "Compass",
    iconKey: "vastu",
    iconColor: "text-[#D9A441]",
    bgColor: "bg-[#D9A441]/10",
    borderColor: "border-[#FFD21F]/30",
    badgeBg: "bg-[#D9A441]/20"
  },
  {
    id: "tirtha",
    route: "/library/tirtha",
    title: "Sacred Tirthas",
    subtitle: "(Dham, Jyotirlinga, Peethas)",
    hindiTitle: "तीर्थ एवं पावन धाम",
    hindiSubtitle: "(चार धाम, १२ ज्योतिर्लिंग)",
    hindiDesc: "चार धाम, १२ ज्योतिर्लिंग, ५२ शक्तिपीठ एवं मोक्षदायिनी सप्तपुरियाँ।",
    icon: "MapPin",
    iconKey: "tirtha",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "shastra",
    route: "/library/shastra",
    title: "Classical Shastra",
    subtitle: "(Niti, Artha, Natya)",
    hindiTitle: "शास्त्रीय ज्ञान",
    hindiSubtitle: "(अर्थशास्त्र, नाट्यशास्त्र)",
    hindiDesc: "कौटिलीय अर्थशास्त्र, भरतमुनि नाट्यशास्त्र, नीति व धर्मशास्त्र ग्रंथ।",
    icon: "Layers",
    iconKey: "shastra",
    iconColor: "text-[#D9A441]",
    bgColor: "bg-[#D9A441]/10",
    borderColor: "border-[#FFD21F]/30",
    badgeBg: "bg-[#D9A441]/20"
  },
  {
    id: "sanskrit",
    route: "/library/sanskrit",
    title: "Sanskrit & Bhasha",
    subtitle: "(Panini Ashtadhyayi)",
    hindiTitle: "संस्कृत भाषा",
    hindiSubtitle: "(अष्टाध्यायी, धातुपाठ)",
    hindiDesc: "१४ माहेश्वर सूत्र, पाणिनीय अष्टाध्यायी, धातुपाठ एवं छंद शास्त्र।",
    icon: "BookOpen",
    iconKey: "sanskrit",
    iconColor: "text-[#FFD21F]",
    bgColor: "bg-[#FFD21F]/10",
    borderColor: "border-[#D9A441]/30",
    badgeBg: "bg-[#FFD21F]/20"
  },
  {
    id: "traditional-knowledge",
    route: "/library/traditional-knowledge",
    title: "Traditional Knowledge",
    subtitle: "(Ayurveda, Shulba, IKS)",
    hindiTitle: "पारंपरिक विज्ञान",
    hindiSubtitle: "(आयुर्वेद, शुल्ब सूत्र)",
    hindiDesc: "चरक, सुश्रुत, अष्टांग हृदय, गांधर्ववेद, धनुर्वेद व शुल्ब सूत्र ज्यामिति।",
    icon: "Leaf",
    iconKey: "traditional-knowledge",
    iconColor: "text-[#D9A441]",
    bgColor: "bg-[#D9A441]/10",
    borderColor: "border-[#FFD21F]/30",
    badgeBg: "bg-[#D9A441]/20"
  }
];


// Featured Collections (4 Cards from Client Reference Image)
export const FEATURED_COLLECTIONS = [
  {
    id: "vedic-collection",
    title: "Vedic Collection",
    hindiTitle: "वैदिक संग्रह",
    articlesCount: "Shruti & Samhita",
    hindiArticlesCount: "श्रुति व संहिता",
    imageKey: "banner-sanctum.png",
    description: "ऋचाओं, संहिताओं, आरण्यकों और ऋषियों के प्रामाणिक संदर्भों का महासंग्रह।",
    enDescription: "Grand archive of verses, Samhitas, Aranyakas and canonical seer references."
  },
  {
    id: "mantra-collection",
    title: "Mantra Collection",
    hindiTitle: "मंत्र संग्रह",
    articlesCount: "Swara & Chhanda",
    hindiArticlesCount: "स्वर व छंद",
    imageKey: "banner-sacred-details.png",
    description: "शुद्ध स्वर, पदच्छेद, छंद, ऋषि एवं देवता युक्त कल्याणकारी वैदिक मंत्र।",
    enDescription: "Vedic hymns with precise swaras, padapatha, chhandas, rishi, and presiding deities."
  },
  {
    id: "puja-collection",
    title: "Puja Collection",
    hindiTitle: "पूजा व अनुष्ठान संग्रह",
    articlesCount: "Vidhi & Archana",
    hindiArticlesCount: "विधि व अर्चना",
    imageKey: "banner-fire-ritual.png",
    description: "शास्त्रोक्त पूजन विधि, कलश स्थापन, आवाहन व षोडशोपचार आराधना।",
    enDescription: "Scriptural worship procedures, kalash sthapana, and Shodashopachara rituals."
  },
  {
    id: "samskara-collection",
    title: "Samskara Collection",
    hindiTitle: "संस्कार परंपरा",
    articlesCount: "16 Vedic Rites",
    hindiArticlesCount: "१६ वैदिक संस्कार",
    imageKey: "banner-kashi-ghat.png",
    description: "गर्भाधान से विवाह एवं अन्त्येष्टि तक १६ पवित्र वैदिक संस्कारों का विवरण।",
    enDescription: "Comprehensive guide to the 16 sacred Vedic Samskaras from birth to sacred rites."
  }
];

// The Four Vedas Section (Section 7 of doc)
export const FOUR_VEDAS = [
  {
    id: "rigveda",
    name: "ऋग्वेद",
    enName: "Rigveda",
    desc: "ऋचाओं और सूक्तों का प्रमुख वैदिक संग्रह। शाकल शाखा, ऐतरेय व कौषीतकि ब्राह्मण, आरण्यक, उपनिषद एवं आश्वलायन सूत्र।",
    stats: "१० मण्डल • १०२८ सूक्त • १०,५५२ मंत्र",
    priest: "होतृ (Hotri)",
    shakha: "शाकल शाखा",
    shakhaList: ["शाकल संहिता (मंत्र)", "ऐतरेय व कौषीतकि ब्राह्मण", "ऐतरेय उपनिषद", "आश्वलायन सूत्र"],
    imageKey: "card-rigveda.jpg"
  },
  {
    id: "yajurveda",
    name: "यजुर्वेद",
    enName: "Yajurveda",
    desc: "यज्ञ एवं वैदिक कर्म परंपरा। शुक्ल यजुर्वेद (माध्यन्दिना, काण्व, शतपथ ब्राह्मण, ईश-बृहदारण्यक) एवं कृष्ण यजुर्वेद (तैत्तिरीय, मैत्रायणी, कठ, कपिष्ठल)।",
    stats: "शुक्ल व कृष्ण • शतपथ ब्राह्मण • रुद्राध्याय",
    priest: "अध्वर्यु (Adhvaryu)",
    shakha: "माध्यन्दिना, काण्व, तैत्तिरीय, मैत्रायणी, कठ",
    shakhaList: ["शुक्ल: माध्यन्दिना व काण्व (शतपथ)", "कृष्ण: तैत्तिरीय (रुद्राध्याय)", "मैत्रायणी व काठक (कठोपनिषद)", "पारस्कर, कात्यायन, बौधायन सूत्र"],
    imageKey: "card-yajurveda.jpg"
  },
  {
    id: "samaveda",
    name: "सामवेद",
    enName: "Samaveda",
    desc: "सामगान और वैदिक गायन परंपरा। कौथुम, राणायनीय, जैमिनीय शाखाएँ, ताण्ड्य महाब्राह्मण, छान्दोग्य उपनिषद एवं केनोपनिषद्।",
    stats: "१८७५ छंद/साम • ८-९ ब्राह्मण • छान्दोग्य व केन",
    priest: "उद्गातृ (Udgatri)",
    shakha: "कौथुम, राणायनीय, जैमिनीय (तवलकार)",
    shakhaList: ["कौथुम शाखा (पूर्वार्चिक, उत्तरार्चिक)", "राणायनीय व जैमिनीय शाखा", "ताण्ड्य महाब्राह्मण व ८ ब्राह्मण", "छान्दोग्य ('तत्त्वमसि') व केनोपनिषद्"],
    imageKey: "card-samaveda.jpg"
  },
  {
    id: "atharvaveda",
    name: "अथर्ववेद",
    enName: "Atharvaveda",
    desc: "राष्ट्र, समाज, भैषज्य (आयुर्वेद) एवं ब्रह्मविद्या का महावेद। शौनक व पैप्पलाद शाखा, गोपथ ब्राह्मण, मुण्डक, माण्डूक्य व प्रश्न उपनिषद।",
    stats: "२० काण्ड • ७३० सूक्त • ५,९७७ मंत्र",
    priest: "ब्रह्मा (Brahma - सर्वयज्ञ निरीक्षक)",
    shakha: "शौनक शाखा • पैप्पलाद शाखा",
    shakhaList: ["शौनक संहिता (पृथ्वी सूक्त १२.१)", "गोपथ ब्राह्मण (पूर्व व उत्तर)", "मुण्डक ('सत्यमेव जयते') व माण्डूक्य", "कौशिक गृह्यसूत्र व वैतान श्रौतसूत्र"],
    imageKey: "card-atharvaveda.jpg"
  }
];

// Recently Added (Matching Client Reference Image exact cards)
export const RECENTLY_ADDED = [
  {
    id: "agnihotra",
    title: "दैनिक अग्निहोत्र विधि",
    enTitle: "Agnihotra — Daily Vedic Fire Ritual",
    category: "यज्ञ • वैदिक अनुष्ठान",
    enCategory: "Yagya • Vedic Practice",
    statusBadge: "प्रमाणित स्रोत",
    enStatusBadge: "Source Verified",
    statusType: "verified",
    timeAgo: "२ दिन पूर्व",
    enTimeAgo: "2 days ago",
    author: "आचार्य पं. सत्यव्रत",
    enAuthor: "Acharya Pt. Satyavrata",
    publishedDate: "28 Oct 2026",
    imageKey: "card-yagya-fire.jpg",
    desc: "दैनिक अग्निहोत्र विधि, पंचभूत शुद्धि और सूर्य-अग्नि उपासना का शास्त्रीय विधान।",
    enDesc: "Classical liturgy of daily Agnihotra, purification of five elements, and solar-fire oblations."
  },
  {
    id: "rudrabhisheka",
    title: "श्रीरुद्राभिषेक विधान",
    enTitle: "Sri Rudrabhisheka Liturgy",
    category: "पूजा • शैव परंपरा",
    enCategory: "Puja • Shaiva Tradition",
    statusBadge: "समीक्षाधीन",
    enStatusBadge: "Under Review",
    statusType: "review",
    timeAgo: "३ दिन पूर्व",
    enTimeAgo: "3 days ago",
    author: "डॉ. आचार्य विद्याधर",
    enAuthor: "Dr. Acharya Vidyadhar",
    publishedDate: "27 Oct 2026",
    imageKey: "card-puja.jpg",
    desc: "यजुर्वेदीय रुद्राध्याय अनुसार भगवान शिव के एकादश रुद्र महाभिषेक का विधि-विधान।",
    enDesc: "Liturgy for the Ekadasha Rudra Mahabhisheka of Lord Shiva per Yajurveda Rudradhyaya."
  },
  {
    id: "gayatri-mantra",
    title: "गायत्री महामंत्र रहस्य",
    enTitle: "Gayatri Mahamantra Essence",
    category: "मंत्र • वैदिक",
    enCategory: "Mantra • Vedic",
    statusBadge: "स्वीकृत",
    enStatusBadge: "Approved",
    statusType: "approved",
    timeAgo: "५ दिन पूर्व",
    enTimeAgo: "5 days ago",
    author: "महर्षि वेद संस्थान",
    enAuthor: "Maharishi Veda Research Institute",
    publishedDate: "25 Oct 2026",
    imageKey: "card-rigveda.jpg",
    desc: "ऋग्वेद ३.६२.१० सवितृ महामंत्र का विशुद्ध पाठ, पदच्छेद, ऋषि-विश्वामित्र व गायत्री छंद।",
    enDesc: "Pure recension of Rigveda 3.62.10 Savitur Mahamantra, Pada-patha, Sage Vishvamitra, and Gayatri Metre."
  }
];

// Browse by Source 10 pills (Matching Client Reference Image)
export const BROWSE_BY_SOURCE = [
  { id: "rigveda", label: "Rigveda", hiLabel: "ऋग्वेद" },
  { id: "yajurveda", label: "Yajurveda", hiLabel: "यजुर्वेद" },
  { id: "samaveda", label: "Samaveda", hiLabel: "सामवेद" },
  { id: "atharvaveda", label: "Atharvaveda", hiLabel: "अथर्ववेद" },
  { id: "upanishad", label: "Upanishad", hiLabel: "उपनिषद" },
  { id: "brahmana", label: "Brahmana", hiLabel: "ब्राह्मण" },
  { id: "aranyaka", label: "Aranyaka", hiLabel: "आरण्यक" },
  { id: "sutra", label: "Sutra", hiLabel: "सूत्र" },
  { id: "smriti", label: "Smriti", hiLabel: "स्मृति" },
  { id: "purana", label: "Purana", hiLabel: "पुराण" }
];

// Grantha Archive (Section 8 of doc)
export const GRANTHA_ARCHIVE = [
  {
    name: "श्रीमद्भगवद्गीता",
    enName: "Bhagavad Gita",
    author: "महर्षि वेदव्यास",
    enAuthor: "Maharishi Vedavyasa",
    summary: "१८ अध्याय, ७०० श्लोक — निष्काम कर्म, ज्ञान एवं भक्ति योग का अमर उपदेश।",
    enSummary: "18 Chapters, 700 Verses — Eternal teachings on Nishkama Karma, Jnana, and Bhakti Yoga.",
    category: "प्रस्थानत्रयी / महाभारत",
    enCategory: "Prasthanatrayi / Epic",
    imageKey: "card-gita.jpg",
    route: "/read/bhagavad-gita"
  },
  {
    name: "वाल्मीकि रामायण",
    enName: "Valmiki Ramayana",
    author: "आदिकवि वाल्मीकि",
    enAuthor: "Adikavi Valmiki",
    summary: "७ काण्ड, २४,००० श्लोक — मर्यादा पुरुषोत्तम भगवान श्री राम का पावन जीवन चरित्र।",
    enSummary: "7 Kandas, 24,000 Verses — The sacred life and ideals of Maryada Purushottama Sri Rama.",
    category: "आदिकाव्य",
    enCategory: "Primeval Epic",
    imageKey: "card-ramayana.jpg",
    route: "/read/valmiki-ramayana"
  },
  {
    name: "महाभारत",
    enName: "Mahabharata",
    author: "महर्षि वेदव्यास",
    enAuthor: "Maharishi Vedavyasa",
    summary: "१८ पर्व, १,००,००० श्लोक — धर्म, अर्थ, काम और मोक्ष का विश्वकोशीय आख्यान।",
    enSummary: "18 Parvas, 100,000 Verses — The encyclopedic narrative of Dharma, Artha, Kama, and Moksha.",
    category: "इतिहास",
    enCategory: "Itihasa (Epic)",
    imageKey: "card-mahabharata.jpg",
    route: "/read/mahabharata"
  },
  {
    name: "प्रमुख उपनिषद",
    enName: "Principal Upanishads",
    author: "वैदिक महर्षि परंपरा",
    enAuthor: "Vedic Rishi Lineage",
    summary: "ईश, केन, कठ, मुण्डक, माण्डूक्य — आत्मज्ञान व परम ब्रह्म की प्रत्यक्ष अनुभूति।",
    enSummary: "Isha, Kena, Katha, Mundaka, Mandukya — Direct experiential realization of Brahman and Atman.",
    category: "वेदांत / श्रुति",
    enCategory: "Vedanta / Shruti",
    imageKey: "card-upanishad.jpg",
    route: "/upanishads"
  },
  {
    name: "१८ महापुराण",
    enName: "18 Mahapuranas",
    author: "महर्षि वेदव्यास",
    enAuthor: "Maharishi Vedavyasa",
    summary: "विष्णु, भागवत, शिव, स्कन्द — सृष्टि, वंश, मन्वन्तर और तीर्थ महात्म्य।",
    enSummary: "Vishnu, Bhagavata, Shiva, Skanda — Cosmography, royal lineages, Manvantaras, and Tirtha glories.",
    category: "पुराण",
    enCategory: "Purana Canon",
    imageKey: "card-purana.jpg",
    route: "/puranas"
  },
  {
    name: "बृहत् पाराशर होरा शास्त्र",
    enName: "B.P. Hora Shastra",
    author: "महर्षि पाराशर",
    enAuthor: "Maharishi Parashara",
    summary: "ग्रह, राशि, नक्षत्र, योग, दशा व भावों का मूलभूत वैज्ञानिक ज्योतिष शास्त्र।",
    enSummary: "The foundational classical treatise on planets, zodiac signs, nakshatras, yogas, and dashas.",
    category: "फलित ज्योतिष",
    enCategory: "Vedic Astrology",
    imageKey: "card-astrology.jpg",
    route: "/category/jyotisha"
  },
  {
    name: "पतंजलि योगसूत्र",
    enName: "Patanjali Yogasutra",
    author: "महर्षि पतंजलि",
    enAuthor: "Maharishi Patanjali",
    summary: "४ पाद, १९६ सूत्र — योगश्चित्तवृत्तिनिरोधः, अष्टांग योग व समाधि मार्ग।",
    enSummary: "4 Padas, 196 Sutras — Classical Ashtanga Yoga, cessation of mental fluctuations, and Samadhi.",
    category: "योग दर्शन",
    enCategory: "Yoga Darshana",
    imageKey: "card-samskara.jpg",
    route: "/read/yoga"
  },
  {
    name: "चरक संहिता",
    enName: "Charaka Samhita",
    author: "महर्षि चरक",
    enAuthor: "Maharishi Charaka",
    summary: "८ स्थान, १२० अध्याय — त्रिदोष सिद्धांत, स्वास्थ्य संरक्षण एवं प्राकृतिक कायचिकित्सा।",
    enSummary: "8 Sthanas, 120 Chapters — The Tridosha science, holistic health preservation, and internal medicine.",
    category: "आयुर्वेद",
    enCategory: "Ayurveda",
    imageKey: "card-vastu.jpg",
    route: "/articles/ayurvedic-dinacharya-daily-rituals-vitality-ojas"
  }
];

// Mantra & Stotra (Section 9 of doc)
export const MANTRA_CATEGORIES = [
  "वैदिक मंत्र",
  "देवता मंत्र",
  "शांति मंत्र",
  "सूक्त",
  "स्तोत्र",
  "कवच",
  "सहस्रनाम",
  "आरती",
  "प्रार्थना"
];

export const FEATURED_MANTRAS = [
  {
    title: "गायत्री महामंत्र",
    source: "ऋग्वेद ३.६२.१०",
    rishi: "विश्वामित्र",
    devata: "सवितृ",
    chandas: "गायत्री",
    sanskrit: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्॥",
    translation: "उस प्राणस्वरूप, दुःखनाशक, सुखस्वरूप, श्रेष्ठ, तेजस्वी, पापनाशक, देवस्वरूप परमात्मा का हम ध्यान करें, जो हमारी बुद्धि को सन्मार्ग पर प्रेरित करे।"
  },
  {
    title: "महामृत्युंजय मंत्र",
    source: "ऋग्वेद ७.५९.१२",
    rishi: "वसिष्ठ / मार्कण्डेय",
    devata: "रुद्र",
    chandas: "अनुष्टुप",
    sanskrit: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्। उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात्॥",
    translation: "हम त्रिनेत्रधारी सुगंधित व पुष्टिवर्धक भगवान शिव की आराधना करते हैं। जिस प्रकार पका हुआ खरबूजा बेल से मुक्त हो जाता है, उसी प्रकार हम मृत्यु के भय से मुक्त होकर अमृतत्त्व को प्राप्त हों।"
  },
  {
    title: "वैदिक शांति पाठ",
    source: "यजुर्वेद ३६.१७",
    rishi: "वैदिक परंपरा",
    devata: "विश्वेदेवाः",
    chandas: "अनुष्टुप",
    sanskrit: "ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः। वनस्पतयः शान्तिर्विश्वेदेवाः शान्तिर्ब्रह्म शान्तिः सर्वं शान्तिः शान्तिरेव शान्तिः सा मा शान्तिरेधि॥",
    translation: "द्युलोक शांत हो, अंतरिक्ष शांत हो, पृथ्वी शांत हो, जल शांत हो, औषधियाँ व वनस्पतियाँ शांत हों, समस्त देवगण व परब्रह्म शांत हों, सर्वत्र परम शांति का वास हो।"
  },
  {
    title: "पुरुष सूक्त (प्रथम ऋचा)",
    source: "ऋग्वेद १०.९०.१",
    rishi: "नारायण",
    devata: "विराट् पुरुष",
    chandas: "अनुष्टुप",
    sanskrit: "ॐ सहस्रशीर्षा पुरुषः सहस्राक्षः सहस्रपात्।\nस भूमिं विश्वतो वृत्वात्यतिष्ठद्दशाङ्गुलम्॥",
    translation: "परम विराट् पुरुष के सहस्रों मस्तक, सहस्रों नेत्र और सहस्रों चरण हैं। वे संपूर्ण ब्रह्मांड को सब ओर से व्याप्त करके भी दस अंगुल ऊपर स्थित हैं।"
  },
  {
    title: "श्री शिव ताण्डव स्तोत्र",
    source: "शैव स्तुति परंपरा",
    rishi: "रावण",
    devata: "भगवान नटराज",
    chandas: "पञ्चचामर",
    sanskrit: "जटाटवीगलज्जलप्रवाहपावितस्थले गलेऽवलम्ब्य लम्बितां भुजङ्गतुङ्गमालिकाम्।\nडमड्डमड्डमड्डमन्निनादवड्डमर्वयं चकार चण्डताण्डवं तनोतु नः शिवः शिवम्॥",
    translation: "जिनके जटा रूपी वन से बहने वाली गंगा की धाराओं से पवित्र हुए कंठ में सर्पमाला शोभित है, जो डमरू की डम-डम ध्वनि के साथ प्रचंड तांडव करते हैं, वे भगवान शिव हमारा कल्याण करें।"
  },
  {
    title: "श्री सूक्त (प्रथम ऋचा)",
    source: "ऋग्वेद परिशिष्ट",
    rishi: "आनंद / कर्दम",
    devata: "महालक्ष्मी",
    chandas: "अनुष्टुप",
    sanskrit: "ॐ हिरण्यवर्णां हरिणीं सुवर्णरजतस्रजाम्।\nचन्द्रां हिरण्मयीं लक्ष्मीं जातवेदो म आवह॥",
    translation: "हे अग्निदेव! सुवर्ण के समान कान्ति वाली, हरिणी के सदृश चंचल, सोने और चांदी के आभूषणों से युक्त, चन्द्रमा के समान शीतल एवं प्रकाशमान महालक्ष्मी का मेरे लिए आह्वान करें।"
  }
];

// Explore by Topic - 18 chips (Section 10 of doc)
export const TOPIC_CHIPS = [
  { name: "धर्म", enName: "Dharma", count: 142, route: "/library/dharma" },
  { name: "कर्म", enName: "Karma", count: 98, route: "/library/knowledge" },
  { name: "आत्मा", enName: "Atman", count: 76, route: "/library/upanishad-darshana" },
  { name: "मोक्ष", enName: "Moksha", count: 64, route: "/library/upanishad-darshana" },
  { name: "योग", enName: "Yoga", count: 112, route: "/library/darshana/yoga" },
  { name: "ध्यान", enName: "Meditation", count: 54, route: "/library/knowledge" },
  { name: "यज्ञ", enName: "Yagya", count: 88, route: "/library/yagya-sanskar" },
  { name: "संस्कार", enName: "Samskara", count: 48, route: "/library/samskaras" },
  { name: "ग्रह", enName: "Planets", count: 92, route: "/library/jyotisha" },
  { name: "नक्षत्र", enName: "Nakshatra", count: 56, route: "/library/jyotisha" },
  { name: "राशि", enName: "Zodiac", count: 42, route: "/library/jyotisha" },
  { name: "वास्तु", enName: "Vastu", count: 65, route: "/library/knowledge" },
  { name: "मंत्र", enName: "Mantra", count: 180, route: "/library/mantra-stotra" },
  { name: "पूजा", enName: "Worship", count: 94, route: "/library/puja" },
  { name: "देवता", enName: "Deities", count: 130, route: "/library/devata" },
  { name: "तीर्थ", enName: "Pilgrimage", count: 72, route: "/library/knowledge" },
  { name: "गुरु", enName: "Guru", count: 45, route: "/library/knowledge" },
  { name: "संस्कृत", enName: "Sanskrit", count: 85, route: "/library/vedanga" }
];

// Sacred Upanishad Quote Card (Matching Client Reference Image)
export const SACRED_QUOTE = {
  sanskrit: "यतो वाचो निवर्तन्ते अप्राप्य मनसा सह",
  translation: "Where words return, along with the mind, unable to reach the Supreme Consciousness.",
  hindiTranslation: "जहाँ से वाणी मन सहित, उस परब्रह्म को प्राप्त किए बिना लौट आती है।",
  source: "Taittiriya Upanishad (तैत्तिरीयोपनिषद् २.९.१)"
};

// Research & References (Section 13 of doc)
export const RESEARCH_MODULES = [
  {
    titleHi: "शोध पत्र एवं समीक्षा",
    titleEn: "Research Articles",
    descHi: "शोध पत्र एवं शास्त्रीय समीक्षा",
    descEn: "Peer-reviewed papers, critical reviews, and Shastric essays.",
    icon: "FileText"
  },
  {
    titleHi: "पांडुलिपि संदर्भ",
    titleEn: "Manuscripts",
    descHi: "प्राचीन तालपत्र व भूर्जपत्र पांडुलिपि संदर्भ",
    descEn: "Palm-leaf and birch-bark ancient manuscript archives.",
    icon: "Scroll"
  },
  {
    titleHi: "दुर्लभ ग्रंथ",
    titleEn: "Rare Texts",
    descHi: "दुर्लभ वैदिक व दार्शनिक अप्रकाशित ग्रंथ",
    descEn: "Unpublished rare Vedic manuscripts and philosophical treatises.",
    icon: "Archive"
  },
  {
    titleHi: "प्रामाणिक भाष्य",
    titleEn: "Commentaries",
    descHi: "सायण, शंकर, रामानुज आदि के प्रामाणिक भाष्य",
    descEn: "Classical commentaries by Sayana, Shankara, Ramanuja, etc.",
    icon: "BookMarked"
  },
  {
    titleHi: "शास्त्रीय अनुवाद",
    titleEn: "Translations",
    descHi: "मूलनिष्ठ संस्कृत, हिंदी व अंग्रेजी अनुवाद",
    descEn: "Faithful Sanskrit, Hindi, and English verse translations.",
    icon: "Languages"
  },
  {
    titleHi: "ग्रंथसूची",
    titleEn: "Bibliography",
    descHi: "शोधार्थियों हेतु शास्त्रीय संदर्भ ग्रंथसूची",
    descEn: "Comprehensive scholarly citation catalog and references.",
    icon: "Library"
  }
];

// Audience Paths (Section 14 of doc)
export const AUDIENCE_PATHS = [
  {
    role: "विद्यार्थी",
    enRole: "Students & Learners",
    desc: "वैदिक साहित्य, व्याकरण, दर्शन और संस्कृत की मूलभूत संरचना को चरणबद्ध समझें।",
    enDesc: "Foundational understanding of Vedic literature, grammar, philosophy, and Sanskrit structure.",
    cta: "Start Learning",
    ctaHi: "अध्ययन प्रारंभ करें"
  },
  {
    role: "साधक",
    enRole: "Spiritual Seekers",
    desc: "मंत्र, स्तोत्र, देवता उपासना, जप विधि और दैनिक आध्यात्मिक अनुष्ठान करें।",
    enDesc: "Explore daily mantras, stotras, deity worship, japa meditation, and spiritual practices.",
    cta: "Explore Sadhana",
    ctaHi: "साधना देखें"
  },
  {
    role: "शोधकर्ता",
    enRole: "Scholars & Researchers",
    desc: "मूल संस्कृत पाठ, पांडुलिपि विवरण, भाष्य-तुलना और ग्रंथ-संदर्भों का गहन अध्ययन करें।",
    enDesc: "In-depth study of root Sanskrit recensions, manuscript archives, comparative commentaries, and citations.",
    cta: "Research Archive",
    ctaHi: "अनुसंधान आर्काइव"
  }
];

// Principles (Section 15 of doc)
export const PRINCIPLES = [
  {
    num: "01",
    title: "मूल स्रोत",
    enTitle: "Primary Sources",
    desc: "जहाँ उपलब्ध हो, प्रामाणिक हस्तलिखित प्रतियां और मूल संहिताओं को प्राथमिकता।",
    enDesc: "Prioritizing authentic root manuscripts and primary Samhita recensions wherever available."
  },
  {
    num: "02",
    title: "संदर्भ",
    enTitle: "Rigorous Citation",
    desc: "प्रत्येक मंत्र व श्लोक को ग्रंथ, अध्याय, सूक्त और पद संख्या के साथ लिंक करना।",
    enDesc: "Linking every verse and mantra to its exact canonical grantha, chapter, sukta, and pada index."
  },
  {
    num: "03",
    title: "संरचना",
    enTitle: "Taxonomic Structure",
    desc: "सामग्री को विषय, वेद शाखा और शास्त्रीय परंपरा के अनुसार वर्गीकृत करना।",
    enDesc: "Systematically organizing knowledge by subject, Shakha recension, and classical traditions."
  },
  {
    num: "04",
    title: "परंपरा का सम्मान",
    enTitle: "Living Lineage",
    desc: "वैदिक, स्मार्त, आगम और पौराणिक परंपराओं को उनके मूल स्वरूप में प्रस्तुत करना।",
    enDesc: "Faithfully presenting Vedic, Smarta, Agama, and Puranic traditions in their authentic living forms."
  }
];

// Roadmap (Section 16 of doc)
export const ROADMAP_STAGES = [
  {
    step: "01",
    titleHi: "मूल पाठ",
    titleEn: "Text",
    statusHi: "सक्रिय",
    statusEn: "Active",
    descHi: "विशुद्ध देवनागरी पाठ संकलन",
    descEn: "Canonical Devanagari root text compilation"
  },
  {
    step: "02",
    titleHi: "संरचित ज्ञान",
    titleEn: "Structured Knowledge",
    statusHi: "सक्रिय",
    statusEn: "Active",
    descHi: "शाखा, ऋषि, देवता संबंध",
    descEn: "Shakha, Rishi, and Devata relational mapping"
  },
  {
    step: "03",
    titleHi: "ध्वनि पाठ",
    titleEn: "Audio",
    statusHi: "शीघ्र",
    statusEn: "Coming Soon",
    descHi: "वैदिक स्वर आधारित शुद्ध पाठ",
    descEn: "Vedic svara accented authentic audio recitation"
  },
  {
    step: "04",
    titleHi: "सामगान",
    titleEn: "Chanting",
    statusHi: "शीघ्र",
    statusEn: "Coming Soon",
    descHi: "पारंपरिक सामगान व जटापाठ",
    descEn: "Traditional Samavedic musical chanting and Jatapaatha"
  },
  {
    step: "05",
    titleHi: "अनुष्ठान दृश्य",
    titleEn: "Video",
    statusHi: "योजना",
    statusEn: "Roadmap",
    descHi: "यज्ञ प्रक्रिया व अनुष्ठान चित्रण",
    descEn: "Visual documentation of Vedic Yagyas and rituals"
  },
  {
    step: "06",
    titleHi: "शोध आर्काइव",
    titleEn: "Research Archive",
    statusHi: "योजना",
    statusEn: "Roadmap",
    descHi: "अंतरराष्ट्रीय पाण्डुलिपि सहयोग",
    descEn: "International manuscript preservation and scholarly collaboration"
  }
];

// Footer Links (Section 19 / 20 of doc)
export const FOOTER_COLUMNS = {
  explore: [
    { label: "वेद (The Vedas)", href: "#four-vedas" },
    { label: "वेदाङ्ग (Vedangas)", href: "#categories" },
    { label: "उपनिषद एवं दर्शन", href: "#categories" },
    { label: "पुराण एवं इतिहास", href: "#categories" },
    { label: "मंत्र, सूक्त एवं स्तोत्र", href: "#mantras" },
    { label: "ज्योतिष (Jyotisha)", href: "#categories" },
    { label: "वास्तु (Vastu Shastra)", href: "#categories" },
    { label: "शास्त्र (Classical Shastras)", href: "#categories" }
  ],
  resources: [
    { label: "Grantha Archive (ग्रंथ संग्रह)", href: "#granthas" },
    { label: "Explore by Topic (विषय सूची)", href: "#topics" },
    { label: "Knowledge Connection Graph", href: "#connections" },
    { label: "Research & References", href: "#research" },
    { label: "Featured Knowledge", href: "#featured" },
    { label: "Recently Added Articles", href: "#recent" }
  ],
  structure: [
    { label: "About Veda Library", href: "#about" },
    { label: "Our Principles & Methodology", href: "#principles" },
    { label: "Library Growth Roadmap", href: "#roadmap" },
    { label: "Newsletter Updates", href: "#newsletter" },
    { label: "Terms & Citations", href: "#" },
    { label: "Contact & Collaboration", href: "#" }
  ]
};
