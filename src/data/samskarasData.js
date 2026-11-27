/**
 * SHODASHA SAMSKARAS (षोडश संस्कार) - Canonical Vedic Dataset
 * Rigorously compiled & cross-verified against:
 * 1. Paraskara Grihyasutra (Shukla Yajurveda tradition)
 * 2. Ashvalayana Grihyasutra (Rigveda tradition)
 * 3. Baudhayana Grihyasutra & Gobhila Grihyasutra
 * 4. Rigveda, Yajurveda, Samaveda, and Atharvaveda Samhitas
 * 5. Charaka Samhita (Sharirasthana) & Sushruta Samhita (Sharirasthana/Sutrasthana)
 * 6. Sanskar Vidhi of Maharshi Dayananda Saraswati (Chaukhamba Sanskrit Series)
 * 7. Samskara Prakash & Nityakarma Vidhi (Gita Press Gorakhpur)
 * 8. Bhaktilok.in, WisdomLib & Vedic Heritage Portal (IGNCA, Ministry of Culture)
 */

export const SAMSKARA_STAGES = [
  {
    id: "all",
    labelHi: "समस्त १६ संस्कार",
    labelEn: "All 16 Samskaras",
    descHi: "गर्भाधान से लेकर अन्त्येष्टि तक जीवन की १६ पावन अवस्थाएँ।",
    descEn: "Complete lifecycle refinement from conception to final liberation."
  },
  {
    id: "prenatal",
    labelHi: "जन्म-पूर्व संस्कार (३)",
    labelEn: "Pre-Natal Rites (3)",
    descHi: "मातृ-स्वास्थ्य, पवित्र गर्भाधान एवं भ्रूण संरक्षण विधान।",
    descEn: "Conception, fetal protection, and mental wellbeing of the expectant mother."
  },
  {
    id: "childhood",
    labelHi: "शैशव व बाल संस्कार (६)",
    labelEn: "Infancy & Childhood Rites (6)",
    descHi: "जन्म से लेकर प्रथम अन्न, मुंडन व कर्णवेध तक बाल-विकास के चरण।",
    descEn: "Birth rituals, naming, first solar contact, solid food, hair cutting, and immunity."
  },
  {
    id: "education",
    labelHi: "विद्या व ब्रह्मचर्य संस्कार (५)",
    labelEn: "Educational & Spiritual Rites (5)",
    descHi: "अक्षरारम्भ, यज्ञोपवीत, वेदारम्भ से लेकर गुरुकुल दीक्षांत (समावर्तन)।",
    descEn: "Initiation into literacy, sacred thread, Vedic study, and spiritual graduation."
  },
  {
    id: "grihastha-final",
    labelHi: "गृहस्थ व अन्तिम संस्कार (२)",
    labelEn: "Householder & Final Rites (2)",
    descHi: "पाणिग्रहण-सप्तपदी द्वारा दाम्पत्य धर्म एवं पंचतत्त्व में विलीन होने की अन्त्येष्टि।",
    descEn: "Sacred matrimony (Vivaha) and the final sacrificial offering into Agni (Antyeshti)."
  }
];

export const SHODASHA_SAMSKARAS_LIST = [
  {
    id: 1,
    slug: "garbhadhana",
    nameHi: "गर्भाधान संस्कार",
    nameEn: "Garbhadhana Samskara",
    titleTagHi: "प्रथम संस्कार • बीज विक्षेप व दिव्य सृष्टि",
    titleTagEn: "1st Rite • Conscious Conception",
    stage: "prenatal",
    timingHi: "ऋतुकाल में चतुर्थ से षोडश रात्रि के मध्य (शुभ नक्षत्र व मुहूर्त)",
    timingEn: "During Ritu-kala between 4th and 16th nights under auspicious Nakshatras",
    grihyasutraRef: "पारस्कर गृह्यसूत्र १.११, आश्वलायन १.१३, चरक संहिता (शारीरस्थानम् ८.४)",
    devata: "विष्णु, त्वष्टा, प्रजापति, धाता, सूर्य",
    shortDescHi: "उत्तम, मेधावी और धर्मपरायण संतान की उत्पत्ति हेतु पति-पत्नी द्वारा की जाने वाली मन, प्राण और शरीर की पावन वैदिक साधना।",
    shortDescEn: "Conscious union of husband and wife through prayer, mental purity, and physical sanctity to invite a noble soul.",
    muhurta: {
      nakshatrasHi: "रोहिणी, मृगशिरा, उत्तराफाल्गुनी, हस्त, चित्रा, स्वाती, अनुराधा, उत्तराषाढा, श्रवण, शतभिषा, उत्तराभाद्रपदा",
      nakshatrasEn: "Rohini, Mrigashira, Uttara Phalguni, Hasta, Chitra, Swati, Anuradha, Uttara Ashadha, Shravana, Shatabhisha, Uttara Bhadrapada",
      tithiHi: "द्वितीया, तृतीया, पंचमी, सप्तमी, दशमी, द्वादशी, त्रयोदशी (रिक्ता तिथियां ४, ९, १४ वर्जित)",
      tithiEn: "Dvitiya, Tritiya, Panchami, Saptami, Dashami, Dvadashi, Trayodashi (Rikta tithis 4, 9, 14 avoided)",
      idealTimingHi: "रजोधर्म के बाद ऋतुकाल की सम रात्रियाँ (६ठी, ८वीं, १०वीं, १२वीं, १४वीं अथवा १६वीं रात्रि) पुत्र तथा विषम रात्रियाँ कन्या हेतु श्रेष्ठ मानी गई हैं।"
    },
    samagri: [
      { itemHi: "गोघृत एवं पलाश समिधा", itemEn: "Cow ghee & Palasha sacred wood" },
      { itemHi: "अक्षत, रोली, चंदन एवं पुष्प", itemEn: "Unbroken rice, kumkum, sandalwood, flowers" },
      { itemHi: "सुगंधित गंगाजल व ताम्र कलश", itemEn: "Fragrant Ganga water & copper kalasha" },
      { itemHi: "केसर युक्त गोदुग्ध", itemEn: "Saffron-infused pure cow milk" }
    ],
    ahutis: {
      deitiesHi: "धाता, प्रजापति, अग्नि, विष्णु, सिनीवाली एवं सरस्वती",
      deitiesEn: "Dhata, Prajapati, Agni, Vishnu, Sinivali, and Saraswati",
      mantrasDescriptionHi: "'ॐ विष्णवे स्वाहा', 'ॐ प्रजापतये स्वाहा', 'ॐ धात्रे स्वाहा' मन्त्रों से आज्याहुति।"
    },
    mantra: {
      sanskrit: "वि॒ष्णुर्योनिं॑ कल्पयतु॒ त्वष्टा॑ रू॒पाणि॑ पिंशतु।\nआ सि॑ञ्चतु प्र॒जाप॑तिर्धा॒ता गर्भं॑ दधातु ते॥",
      iast: "víṣṇur yoníṃ kalpayatu tváṣṭā rūpā́ṇi piṃśatu |\nā́ siñcatu prajā́patir dhātā́ gárbhaṃ dadhātu te ||",
      source: "ऋग्वेद १०.१८४.१ / अथर्ववेद ५.२५.५",
      padarthaHi: [
        { word: "विष्णुः", meaning: "सर्वव्यापक परमेश्वर" },
        { word: "योनिं कल्पयतु", meaning: "गर्भाशय को सन्तानोत्पत्ति के सर्वथा अनुकूल व पुष्ट करें" },
        { word: "त्वष्टा", meaning: "दिव्य शिल्पी (सूक्ष्म रूपकार)" },
        { word: "रूपाणि पिंशतु", meaning: "शिशु के समस्त अंगों को सुघड़ रूप प्रदान करें" },
        { word: "प्रजापतिः", meaning: "प्रजापालक परमात्मा" },
        { word: "आ सिञ्चतु", meaning: "प्राणशक्ति और चैतन्यता का सिंचन करें" },
        { word: "धाता", meaning: "समस्त ब्रह्माण्ड के पोषक विधाता" },
        { word: "ते गर्भं दधातु", meaning: "तुम्हारे गर्भ को सुदृढ़ता से स्थापित करें" }
      ],
      meaningHi: "सर्वव्यापी भगवान् विष्णु गर्भाशय को सन्तानोत्पत्ति के अनुकूल पुष्ट करें, देवशिल्पी त्वष्टा रूप-अंगों का सूक्ष्म निर्माण करें, प्रजापति प्राणों का सिंचन करें और जगदाधार धाता तुम्हारे गर्भ को सुस्थापित करें।"
    },
    vidhiSteps: [
      { stepHi: "शुद्धि स्नान, सात्विक संकल्प एवं गणेश पूजन", stepEn: "Purification bath, satvik sankalpa, and worship of Lord Ganesha" },
      { stepHi: "अग्निहोत्र एवं धाता-प्रजापति-विष्णु आहुतियाँ", stepEn: "Sacred fire offerings to Dhata, Prajapati, and Vishnu for physical vitality" },
      { stepHi: "पति द्वारा पत्नी के हृदय का संस्पर्श तथा 'मम हृदये हृदयं ते अस्तु' मन्त्रोच्चार", stepEn: "Husband touches the heart of the wife chanting Vedic verses of emotional harmony" },
      { stepHi: "सात्विक, शांत और भगवच्चिन्तन युक्त मानसिक अवस्था में गर्भाधान", stepEn: "Consummation with tranquil, spiritual, and elevated consciousness" }
    ],
    scientificRelevance: {
      hi: "आधुनिक एपिजेनेटिक्स (Epigenetics) और चरक संहिता (शारीरस्थान ८.४) के अनुसार गर्भाधान के क्षण में माता-पिता की मानसिक शांति, सात्विक विचार और पोषण भावी संतान के जीन एक्सप्रेशन और न्यूरोलॉजिकल आधारशिला को तय करते हैं। तनाव से कोर्टिसोल बढ़ता है जो गर्भधारण में बाधक है, जबकि शांति एंडोर्फिन व स्वस्थ हार्मोनल वातावरण बनाती है।",
      en: "Modern epigenetics and Charaka Samhita confirm that parental emotional tranquility, satvik diet, and positive mental state during conception program cellular memory and fetal neurological foundation.",
      ayurvedicSource: "चरक संहिता शारीरस्थानम् अ. ८ (जातिसूत्रीय शारीर)",
      modernCorrelation: "Epigenetic gene expression and neuro-endocrine balance during conception."
    },
    authorities: [
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड १, कण्डिका ११", noteHi: "गर्भाधान विधान एवं ऋतुकाल निरूपण" },
      { sourceName: "आश्वलायन गृह्यसूत्र", treatise: "अध्याय १, खण्ड १३", noteHi: "ऋग्वेदीय गर्भाधान मन्त्र व आहुतियाँ" },
      { sourceName: "चरक संहिता", treatise: "शारीरस्थानम् अध्याय ८", noteHi: "शुद्ध शुक्र-आर्तव एवं मानसिक पवित्रता का महत्व" }
    ]
  },
  {
    id: 2,
    slug: "pumsavana",
    nameHi: "पुंसवन संस्कार",
    nameEn: "Pumsavana Samskara",
    titleTagHi: "द्वितीय संस्कार • भ्रूण रक्षण व ओज संवर्धन",
    titleTagEn: "2nd Rite • Fetal Health & Vigor",
    stage: "prenatal",
    timingHi: "गर्भ के द्वितीय या तृतीय माह में (पुष्य अथवा श्रवण नक्षत्र युक्त शुभ दिन)",
    timingEn: "During the 2nd or 3rd month of pregnancy, under Pushya or Shravana Nakshatra",
    grihyasutraRef: "आश्वलायन गृह्यसूत्र १.१३.२, पारस्कर १.१४, सुश्रुत संहिता (शारीरस्थानम् २.३२)",
    devata: "सोम, मरुद्गण, मित्रावरुण, अश्विनीकुमार",
    shortDescHi: "गर्भस्थ शिशु के सुदृढ़ शारीरिक व मानसिक विकास, गर्भपात से रक्षा तथा तेजस्वी संतान के उद्भव हेतु वैदिक अनुष्ठान।",
    shortDescEn: "Vedic ritual to nourish and safeguard the embryo in the 3rd month, fostering robust vitality and preventing miscarriages.",
    muhurta: {
      nakshatrasHi: "पुष्य, मूल, श्रवण, पुनर्वसु, रोहिणी, मृगशिरा (पुरुष संज्ञक नक्षत्र)",
      nakshatrasEn: "Pushya, Mula, Shravana, Punarvasu, Rohini, Mrigashira",
      tithiHi: "शुक्ल पक्ष की द्वितीया, तृतीया, पंचमी, सप्तमी, दशमी, त्रयोदशी",
      tithiEn: "Shukla Paksha Dvitiya, Tritiya, Panchami, Saptami, Dashami, Trayodashi",
      idealTimingHi: "गर्भावस्था के तीसरे माह में जब भ्रूण में अंग-प्रत्यंगों का प्रादुर्भाव प्रारंभ होता है।"
    },
    samagri: [
      { itemHi: "वटवृक्ष (बरगद) की पूर्व-उत्तर शाखा की कोमल कोपलें (वट-अंकुर)", itemEn: "Fresh tender sprouts of banyan tree (Vata-ankura)" },
      { itemHi: "दो माष (उड़द) के दाने एवं श्वेत सरसों", itemEn: "Two grains of black gram (masha) and white mustard" },
      { itemHi: "गोदुग्ध, घृत एवं कुश", itemEn: "Fresh cow milk, pure ghee, and kusha grass" },
      { itemHi: "हवन समिधा एवं खीर", itemEn: "Sacred homa sticks and sanctified kheer" }
    ],
    ahutis: {
      deitiesHi: "मित्र, वरुण, सोम, मरुद्गण एवं अग्नि",
      deitiesEn: "Mitra, Varuna, Soma, Maruts, and Agni",
      mantrasDescriptionHi: "'ॐ मित्रावरुणाभ्यां स्वाहा', 'ॐ सोमाय स्वाहा' से नवनीत-घृत की आहुतियाँ।"
    },
    mantra: {
      sanskrit: "पुमांसौ॑ मि॒त्रावरु॑णौ॒ पुमांसा॑व॒श्विना॑वु॒भौ।\nपुमा॑न॒ग्निश्च॑ वा॒युश्च॒ पुमान् गर्भ॒स्तवो॒दरे॑॥",
      iast: "pumā́ṃsau mitrā́-váruṇau pumā́ṃsāv aśvínāv ubháu |\npumā́n a॒gniś ca vā॒yuś ca pumā́n gárbhas tavódare ||",
      source: "सामवेद मन्त्र ब्राह्मण १.४.२ / आश्वलायन गृह्यसूत्र १.१३",
      padarthaHi: [
        { word: "पुमांसौ मित्रावरुणौ", meaning: "जैसे मित्र और वरुण देव परम सामर्थ्यवान् व ओजस्वी हैं" },
        { word: "पुमांसावश्विनावुभौ", meaning: "जैसे दोनों अश्विनीकुमार दिव्य आरोग्य व तेज से सम्पन्न हैं" },
        { word: "पुमानग्निश्च वायुश्च", meaning: "जैसे अग्नि और वायु असीम शक्तिमान हैं" },
        { word: "पुमान् गर्भस्तवोदरे", meaning: "वैसा ही समर्थ, सबल और ओजस्वी गर्भ तुम्हारे उदर में सुरक्षित पुष्ट हो" }
      ],
      meaningHi: "जैसे मित्र और वरुण बलशाली हैं, जैसे दोनों अश्विनीकुमार तेजस्वी हैं, जैसे अग्नि और वायु समर्थ हैं, वैसे ही तुम्हारा गर्भस्थ शिशु पूर्ण समर्थ, ओजस्वी व स्वस्थ बने।"
    },
    vidhiSteps: [
      { stepHi: "प्रातःकालीन शुद्धि स्नान, स्वस्तिवाचन एवं मातृका पूजन", stepEn: "Morning purificatory rites, Svastivachana, and Matrika worship" },
      { stepHi: "घृत-समिधा द्वारा अग्नि में सोम व मित्रावरुण आहुतियाँ", stepEn: "Fire offerings to Soma, Mitra, and Varuna with clarified butter" },
      { stepHi: "वटवृक्ष की कोमल कोपलों का स्वरस नासिका में नस्य रूप में स्थापन", stepEn: "Administering fresh drops of banyan sprout extract nasally" },
      { stepHi: "गर्भवती के उदर का पावन स्पर्श एवं रक्षा संकल्प पाठ", stepEn: "Sanctified touching of mother's abdomen with Vedic protective verses" }
    ],
    scientificRelevance: {
      hi: "सुश्रुत संहिता (शारीरस्थान २.३२) के अनुसार तीसरे माह में भ्रूण के प्रमुख अंगों का निर्माण (Organogenesis) प्रारंभ होता है। वटवृक्ष (Ficus benghalensis) की कोपलों में प्रचुर फाइटोएस्ट्रोजेन, फ्लेवोनोइड्स एवं एंटीऑक्सीडेंट्स होते हैं, जो नासिका म्यूकोसा द्वारा शीघ्र अवशोषित होकर अपरा (Placenta) पोषण को सुरक्षित करते हैं और गर्भपात रोकते हैं।",
      en: "Organogenesis stabilizes in the 3rd trimester. Nasal administration of banyan sprout bio-extract delivers natural phytoestrogens and antioxidants, balancing maternal hormones and preventing placental detachment.",
      ayurvedicSource: "सुश्रुत संहिता शारीरस्थानम् अ. २ एवं चरक संहिता शारीरस्थानम् ८.१९",
      modernCorrelation: "Embryonic organogenesis support and placental stabilization via natural phyto-compounds."
    },
    authorities: [
      { sourceName: "आश्वलायन गृह्यसूत्र", treatise: "अध्याय १, खण्ड १३.२", noteHi: "पुंसवन विहित काल एवं नस्य विधान" },
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड १, कण्डिका १४", noteHi: "पुंसवन मन्त्र एवं भ्रूण रक्षा संकल्प" },
      { sourceName: "सुश्रुत संहिता", treatise: "शारीरस्थानम् अध्याय २", noteHi: "तृतीय मास में गर्भ-स्थिरीकरण प्रक्रिया" }
    ]
  },
  {
    id: 3,
    slug: "simantonnayana",
    nameHi: "सीमन्तोन्नयन संस्कार",
    nameEn: "Simantonnayana Samskara",
    titleTagHi: "तृतीय संस्कार • सीमन्त उन्नयन व मातृ-चित्त शुद्धि",
    titleTagEn: "3rd Rite • Maternal Mental Elevation",
    stage: "prenatal",
    timingHi: "गर्भ के चतुर्थ, षष्ठ अथवा अष्टम माह में (विशेषकर छठे माह में)",
    timingEn: "In the 4th, 6th, or 8th month of gestation (especially 6th month)",
    grihyasutraRef: "पारस्कर गृह्यसूत्र १.१५, आश्वलायन १.१४, सुश्रुत संहिता (शारीरस्थानम् ३.३०)",
    devata: "राका, सिनीवाली, धाता, सोम",
    shortDescHi: "गर्भवती माता को मानसिक तनाव से मुक्त रखने, प्रसन्नचित्त वातावरण प्रदान करने तथा गर्भस्थ शिशु की संवेदनशीलता को जागृत करने की पावन वैदिक रस्म।",
    shortDescEn: "Vedic ceremony ensuring emotional and psychological serenity for the mother through hair-parting, music, and joyful celebration.",
    muhurta: {
      nakshatrasHi: "रोहिणी, मृगशिरा, पुनर्वसु, पुष्य, हस्त, स्वाती, अनुराधा, श्रवण",
      nakshatrasEn: "Rohini, Mrigashira, Punarvasu, Pushya, Hasta, Swati, Anuradha, Shravana",
      tithiHi: "शुक्ल पक्ष की द्वितीया, तृतीया, पंचमी, सप्तमी, दशमी, त्रयोदशी अथवा पूर्णिमा",
      tithiEn: "Shukla Paksha Dvitiya, Tritiya, Panchami, Saptami, Dashami, Trayodashi or Purnima",
      idealTimingHi: "गर्भ के छठे माह में जब गर्भस्थ शिशु की चेतना व श्रवण इन्द्रियाँ जागृत होती हैं।"
    },
    samagri: [
      { itemHi: "साही का कांटा (शशल्य) एवं उदुम्बर (गूलर) की हरी शाखा", itemEn: "Porcupine quill and fresh Udumbara (wild fig) branch" },
      { itemHi: "तीन कुश (दर्भ) की पत्तियां एवं सूत्र", itemEn: "Three sacred kusha blades and thread" },
      { itemHi: "वीणा वाद्य यंत्र एवं सुगंधित तेल", itemEn: "Classical Veena and aromatic oils" },
      { itemHi: "पायस (खीर), पंचामृत एवं फल", itemEn: "Sweet kheer, panchamrita, and fresh fruits" }
    ],
    ahutis: {
      deitiesHi: "राका (पूर्णिमा अधिष्ठात्री), सिनीवाली (अमावस्या पूर्व कला), धाता एवं सोम",
      deitiesEn: "Raka, Sinivali, Dhata, and Soma",
      mantrasDescriptionHi: "राका और सिनीवाली सूक्त से घृत एवं पायस की आहुतियाँ।"
    },
    mantra: {
      sanskrit: "येना॑दि॒त्या अदी॑धयन् सीम॒न्तोन्न॑यनं शु॒भम्।\nतेना॒हं ते॒ प्रप॑द्येऽद्य॒ माते॑व पु॒त्रम॑न्ववे॒हि॥",
      iast: "yená̄dityā́ adī́dhayan sīmántónnayanaṃ śúbham |\ntená̄haṃ te prápadye'dya mā́teva pútram anvavéhi ||",
      source: "पारस्कर गृह्यसूत्र १.१५.३ / अथर्ववेद",
      padarthaHi: [
        { word: "येन", meaning: "जिस कल्याणकारी विधान द्वारा" },
        { word: "आदित्याः अदीधयन्", meaning: "देवमाता अदिति ने तेजस्वी देव-पुत्रों के अभ्युदय का चिंतन किया" },
        { word: "शुभं सीमन्तोन्नयनम्", meaning: "मंगलकारी मांग-विभाजन संस्कार को संपन्न किया" },
        { word: "तेनाहं ते प्रपद्येऽद्य", meaning: "उसी पवित्र विधि से आज मैं तुम्हारी मानसिक शांति व रक्षा का संकल्प लेता हूँ" },
        { word: "मातेव पुत्रमन्ववेहि", meaning: "जैसे माता अपने पुत्र का स्नेहमयी रक्षण करती है, वैसे ही तुम सदा प्रसन्न रहो" }
      ],
      meaningHi: "जिस प्रकार देवमाता अदिति ने देवों के कल्याण के लिए पावन सीमन्त संस्कार किया था, उसी प्रकार मैं तुम्हारी रक्षा और मानसिक प्रसन्नता का संकल्प करता हूँ। तुम सदा आनंदमयी रहो।"
    },
    vidhiSteps: [
      { stepHi: "स्वस्तिवाचन, नवग्रह होम एवं राका-सिनीवाली आहुति", stepEn: "Svastivachana, Navagraha homa, and Raka-Sinivali oblations" },
      { stepHi: "पति द्वारा साही के कांटे व उदुंबर शाखा से पत्नी के केशों की मांग का ऊपर की ओर विभाजन", stepEn: "Husband gently parts wife's hair upwards using quill and Udumbara twig" },
      { stepHi: "वीणा वादन एवं मधुर आध्यात्मिक गीतों का गायन", stepEn: "Playing the soothing Veena and elevating devotional melodies" },
      { stepHi: "कुटुम्ब के वृद्धजनों द्वारा गर्भवती को आशीर्वाद एवं सात्विक पायस का भोजन", stepEn: "Elders shower blessings and serving nutritious satvik feast" }
    ],
    scientificRelevance: {
      hi: "सुश्रुत संहिता (शारीरस्थान ३.३०) के अनुसार: 'पञ्चमे मनः प्रतिबुद्धतरं भवति, षष्ठे बुद्धिः।' छठे माह में गर्भस्थ शिशु का श्रवण तंत्र और न्यूरोनल पाथवे सक्रिय हो जाते हैं। संगीत और शांत वातावरण माँ के मस्तिष्क में सेरोटोनिन व एंडोर्फिन बढ़ाते हैं तथा तनाव हार्मोन (Cortisol) को घटाते हैं, जिससे शिशु के बौद्धिक स्वास्थ्य की आधारशिला रखी जाती है।",
      en: "By the 6th month, fetal auditory pathways and cerebral cortex activate. Soothing classical music and loving rituals reduce maternal cortisol and elevate neuroprotective endorphins, optimizing fetal brain development.",
      ayurvedicSource: "सुश्रुत संहिता शारीरस्थानम् अ. ३ एवं चरक शारीरस्थानम् ४.१५ (दौहृद अवस्था)",
      modernCorrelation: "Fetal auditory cortex stimulation, reduction of gestational stress, and sensory integration."
    },
    authorities: [
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड १, कण्डिका १५", noteHi: "सीमन्तोन्नयन विधि, वीणा वादन एवं मांग-संस्कार" },
      { sourceName: "आश्वलायन गृह्यसूत्र", treatise: "अध्याय १, खण्ड १४", noteHi: "उदुम्बर शाखा व साही कांटा विधान" },
      { sourceName: "सुश्रुत संहिता", treatise: "शारीरस्थानम् अध्याय ३", noteHi: "दौहृद अवस्था एवं भ्रूण की चेतना का विकास" }
    ]
  },
  {
    id: 4,
    slug: "jatakarma",
    nameHi: "जातकर्म संस्कार",
    nameEn: "Jatakarma Samskara",
    titleTagHi: "चतुर्थ संस्कार • जन्मोत्सव, मेधाजनन व आयुष्य",
    titleTagEn: "4th Rite • Birth Ceremony & Medha Induction",
    stage: "childhood",
    timingHi: "शिशु के जन्म के तुरंत बाद, नाल-छेदन से पूर्व अथवा तुरंत उपरांत",
    timingEn: "Immediately upon birth, prior to or right after umbilical cord severing",
    grihyasutraRef: "पारस्कर गृह्यसूत्र १.१६, आश्वलायन १.१५, शतपथ ब्राह्मण (१४.९.४.२६)",
    devata: "मेधा, अग्नि, सविता, सरस्वती, पंचप्राण",
    shortDescHi: "नवजात शिशु के भूलोक पर अवतरण के साथ ही पिता द्वारा स्वर्ण शलाका से विषम मात्रा में घृत व मधु चटाकर मेधा, दीर्घायु एवं ज्ञान की प्रार्थना।",
    shortDescEn: "Father's first sacred welcome to the newborn: offering honey and clarified butter with a golden rod while whispering prayers of longevity and brilliant intellect.",
    muhurta: {
      nakshatrasHi: "शिशु के जन्म का तात्कालिक समय (शुभ लग्न विचार)",
      nakshatrasEn: "Immediate birth moment under current natal asterism",
      tithiHi: "जन्म तिथि (तात्कालिक शुद्धि काल)",
      tithiEn: "Birth Tithi (immediate post-partum moment)",
      idealTimingHi: "शिशु जन्म के तुरंत पश्चात् जब वह प्रथम श्वास ग्रहण करता है।"
    },
    samagri: [
      { itemHi: "शुद्ध स्वर्ण शलाका अथवा स्वर्ण मुद्रिका", itemEn: "Pure gold rod or sterilized gold ring" },
      { itemHi: "देशी गोघृत एवं शुद्ध प्राकृतिक मधु (विषम मात्रा में)", itemEn: "Pure cow ghee & natural honey in unequal proportions" },
      { itemHi: "कांस्य पात्र एवं गंगाजल", itemEn: "Bronze vessel and holy water" },
      { itemHi: "सुगंधित चंदन एवं कुश", itemEn: "Aromatic sandalwood and kusha grass" }
    ],
    ahutis: {
      deitiesHi: "मेधा, अग्नि, सविता एवं पंचप्राण (प्राण, अपान, व्यान, उदान, समान)",
      deitiesEn: "Medha, Agni, Savita, and the Five Pranas",
      mantrasDescriptionHi: "पिता द्वारा अग्नि एवं दिशाओं का स्मरण करते हुए मेधाजनन आहुति।"
    },
    mantra: {
      sanskrit: "अश्मा॑ भव पर॒शुर्भव॒ हिर॑ण्य॒मस्तृ॑तं भव।\nवेदो॒ वै पु॑त्र॒ नामा॑सि॒ स जी॑व श॒रदः॑ श॒तम्॥",
      iast: "áśmā bhava paraśúr bhava híraṇyam astṛ́taṃ bhava |\nvédo vái putra nā́māsi sa jī́va śáradaḥ śatám ||",
      source: "पारस्कर गृह्यसूत्र १.१६.१८ / शतपथ ब्राह्मण १४.९.४.२६",
      padarthaHi: [
        { word: "अश्मा भव", meaning: "तुम पाषाण (पत्थर) के सदृश जीवन के संघर्षों में अडिग और सुदृढ़ बनो" },
        { word: "परशुर्भव", meaning: "तुम कुल्हाड़े के समान समस्त बुराइयों और अज्ञान को काटने वाले अजेय बनो" },
        { word: "हिरण्यमस्तृतं भव", meaning: "तुम निष्कलंक, कभी नष्ट न होने वाले शुद्ध स्वर्ण के समान तेजोमय बनो" },
        { word: "वेदो वै पुत्र नामासि", meaning: "हे पुत्र! तुम साक्षात् ज्ञानस्वरूप आत्मज हो" },
        { word: "स जीव शरदः शतम्", meaning: "तुम सौ शरदों (१०० वर्षों) तक पूर्ण चैतन्यता से दीर्घायु रहो" }
      ],
      meaningHi: "हे पुत्र! तुम पत्थर के समान दृढ़ बनो, कुल्हाड़ी के समान अजेय बनो, और अखंड सोने के समान पवित्र बनो। तुम मेरी आत्मा का विस्तार हो, तुम सौ शरद् ऋतुओं तक दीर्घायु जियो।"
    },
    vidhiSteps: [
      { stepHi: "स्वर्ण शलाका से विषम मात्रा में गोघृत व मधु की सूक्ष्म मात्रा जिह्वा पर स्पर्श (मेधाजनन)", stepEn: "Touching micro-drop of cow ghee & honey (unequal ratio) to infant's tongue with gold rod" },
      { stepHi: "दाहिने कान में 'वेदोऽसि' और 'आयुष्मान् भव' का पवित्र मूक उच्चारण", stepEn: "Whispering Vedic affirmation 'You are pure knowledge' into child's right ear" },
      { stepHi: "माता द्वारा प्रथम स्तन्यपान (पीयूष / कोलोस्ट्रम) का शुभारंभ", stepEn: "Commencing the sacred colostrum feeding from the mother" },
      { stepHi: "पंचप्राणों (प्राण, अपान, व्यान, उदान, समान) का आह्वाहन व रक्षा संकल्प", stepEn: "Invoking the five vital life-breaths for physical vigor and vitality" }
    ],
    scientificRelevance: {
      hi: "काश्यप संहिता और आधुनिक बाल-रोग विज्ञान के अनुसार स्वर्ण के सूक्ष्म कण (Gold Nanoparticles) तथा शुद्ध मधु-घृत का यह पारम्परिक योग 'स्वर्णप्राशन' कहलाता है। यह नवजात की अविकसित रोग-प्रतिरोधक प्रणाली (Innate Immunity) को त्वरित सक्रिय करता है, पाचन तंत्र में लाभकारी माइक्रोबायोम की स्थापना करता है और फ्री रेडिकल्स से रक्षा करता है।",
      en: "Ayurvedic Swarnaprashana (gold nano-trace with unequal honey & ghee) stimulates the infant's naive immune system, promotes healthy gut microbiome colonization, and provides antioxidant protection.",
      ayurvedicSource: "काश्यप संहिता (लेहन अध्याय) एवं चरक संहिता शारीरस्थानम् ८.४६",
      modernCorrelation: "Neonatal innate immune priming and early gut microbiome colonization."
    },
    authorities: [
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड १, कण्डिका १६", noteHi: "मेधाजनन मन्त्र, स्वर्ण-प्राशन एवं आयुष्य प्रार्थना" },
      { sourceName: "आश्वलायन गृह्यसूत्र", treatise: "अध्याय १, खण्ड १५", noteHi: "स्तन्यपान प्रवर्तन एवं पंचप्राण आह्वाहन" },
      { sourceName: "शतपथ ब्राह्मण", treatise: "काण्ड १४, प्रपाठक ९", noteHi: "पिता द्वारा पुत्र के कान में वेदनाम उच्चारण" }
    ]
  },
  {
    id: 5,
    slug: "namakarana",
    nameHi: "नामकरण संस्कार",
    nameEn: "Namakarana Samskara",
    titleTagHi: "पंचम संस्कार • नामकरण व ध्वनि-विज्ञान",
    titleTagEn: "5th Rite • Sacred Naming & Phonosemantics",
    stage: "childhood",
    timingHi: "जन्म के १०वें, ११वें अथवा १२वें दिन (सूतक निवृत्ति के उपरांत)",
    timingEn: "On the 10th, 11th, or 12th day after birth (after purificatory period)",
    grihyasutraRef: "आश्वलायन गृह्यसूत्र १.१५.४, पारस्कर १.१७, मनुस्मृति (२.३०-३२)",
    devata: "बृहस्पति, चन्द्रमा, जन्म-नक्षत्र अधिपति, कुलदेवता",
    shortDescHi: "शिशु के जन्म नक्षत्र, चरण एवं कुल परंपरा के अनुरूप सार्थक, कल्याणकारी एवं ध्वनि-विज्ञान से युक्त चार वैदिक नामों का निर्धारण।",
    shortDescEn: "Formal naming according to birth nakshatra phonetics, ancestral lineage, and spiritual invocation.",
    muhurta: {
      nakshatrasHi: "अश्विनी, रोहिणी, मृगशिरा, पुनर्वसु, पुष्य, हस्त, अनुराधा, श्रवण, धनिष्ठा, शतभिषा",
      nakshatrasEn: "Ashwini, Rohini, Mrigashira, Punarvasu, Pushya, Hasta, Anuradha, Shravana, Dhanishtha, Shatabhisha",
      tithiHi: "रिक्ता तिथियों (४, ९, १४) को छोड़कर शुक्ल पक्ष की शुभ तिथियाँ",
      tithiEn: "All auspicious tithis avoiding Rikta tithis (4th, 9th, 14th)",
      idealTimingHi: "जन्म के १०वें या १२वें दिन प्रातःकाल सूतिका-शुद्धि के उपरांत।"
    },
    samagri: [
      { itemHi: "कांस्य थाली एवं अक्षत (अखंड चावल)", itemEn: "Bronze platter and unbroken white rice grains" },
      { itemHi: "स्वर्ण शलाका अथवा दूर्वा दल", itemEn: "Gold stylus or fresh durva blades" },
      { itemHi: "रोली, चंदन, गंगाजल एवं कलावा", itemEn: "Kumkum, sandalwood paste, holy water, sacred thread" },
      { itemHi: "हवन सामग्री, समिधा एवं खीर", itemEn: "Sacred homa mix, wood sticks, and kheer" }
    ],
    ahutis: {
      deitiesHi: "जन्म नक्षत्र अधिपति, तिथि देवता, अग्नि एवं प्रजापति",
      deitiesEn: "Birth Nakshatra deity, Tithi deity, Agni, and Prajapati",
      mantrasDescriptionHi: "'ॐ अग्नये स्वाहा', 'ॐ सोमाय स्वाहा', 'ॐ प्रजापतये स्वाहा' से आज्याहुतियाँ।"
    },
    mantra: {
      sanskrit: "आयु॑र्दा अ॒ग्ने ह॒विषा॑ जुषा॒णो घृ॒तप्र॑तीको घृ॒तयो॑निरेधि।\nपी॒त्वा घृ॒तं चारु॒ गव्यं॑ पि॒तेव॑ पु॒त्रम॒भिर॑क्षतादि॒मम्॥",
      iast: "ā́yurdā ágne havíṣā जुषाणो́ ghṛtá-pratīko ghṛtá-yonir edhi |\npītvā́ ghṛtáṃ cā́ru gávyaṃ pitéva pútram abhírakṣatādimam ||",
      source: "ऋग्वेद ३.२६.७ / आश्वलायन गृह्यसूत्र १.१५.४",
      padarthaHi: [
        { word: "आयुरदाः अग्ने", meaning: "हे दीर्घायु प्रदान करने वाले परम पावन अग्निदेव!" },
        { word: "हविषा जुषाणः", meaning: "इस भक्तिपूर्वक समर्पित हविष्य से प्रसन्न होकर" },
        { word: "घृतप्रतीको घृतयोनिरेधि", meaning: "घृत की दीप्ति से प्रदीप्त होकर हमारे सम्मुख पधारें" },
        { word: "पीत्वा घृतं चारु गव्यं", meaning: "पवित्र गोघृत का पान करके" },
        { word: "पितेव पुत्रमभिरक्षतादिमम्", meaning: "जैसे पिता अपने पुत्र की रक्षा करता है, वैसे ही इस नवजात की सर्वत्र रक्षा करें" }
      ],
      meaningHi: "हे आयु देने वाले अग्निदेव! इस पवित्र हवि से प्रसन्न होकर इस शिशु की वैसे ही रक्षा करें जैसे पिता अपने पुत्र की रक्षा करता है।"
    },
    vidhiSteps: [
      { stepHi: "सूतिका शुद्धि स्नान एवं स्वस्तिवाचन", stepEn: "Purification bath of mother & child and chanting of Svastivachana" },
      { stepHi: "चार नामों का चयन: नक्षत्र नाम, गुप्त नाम, व्यावहारिक नाम, एवं ईष्ट/कुल नाम", stepEn: "Selection of four names: Nakshatra, Secret, Social, and Deity name" },
      { stepHi: "कांस्य थाली में चावल फैलाकर स्वर्ण शलाका से नाम का अंकन", stepEn: "Inscribing the chosen sacred name on rice grains with a golden quill" },
      { stepHi: "शिशु के दाहिने कान में पिता द्वारा तीन बार नाम का सस्वर उच्चारण", stepEn: "Father softly whispering the chosen name into child's right ear thrice" }
    ],
    scientificRelevance: {
      hi: "ध्वनि-तरंगों (Acoustic Phonetics) का मानव मस्तिष्क पर गहरा प्रभाव पड़ता है। जन्म नक्षत्र के कंपन के अनुकूल उच्चारित शब्द शिशु के ऑडिटरी कॉर्टेक्स में स्थायी न्यूरल पाथवे बनाते हैं। सार्थक और ओजस्वी नाम जीवनपर्यंत व्यक्ति के आत्म-सम्मान, व्यक्तित्व और सकारात्मक चेतना को दिशा देते हैं।",
      en: "Phonosemantics and resonant acoustics: the birth-star acoustic syllable harmonizes the auditory brainstem with cosmic rhythms, creating lifelong neuro-affirmative resonance and positive self-identity.",
      ayurvedicSource: "चरक संहिता शारीरस्थानम् ८.५० एवं मनुस्मृति २.३१",
      modernCorrelation: "Auditory cortex neuroplasticity, phonosemantic priming, and identity formation."
    },
    authorities: [
      { sourceName: "आश्वलायन गृह्यसूत्र", treatise: "अध्याय १, खण्ड १५.४", noteHi: "चार प्रकार के नाम (नक्षत्र, गुप्त, व्यावहारिक, ईष्ट) का निरूपण" },
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड १, कण्डिका १७", noteHi: "घोषवान् अक्षरों से युक्त नामकरण की शास्त्रीय विधि" },
      { sourceName: "मनुस्मृति", treatise: "अध्याय २, श्लोक ३०-३२", noteHi: "नामकरण की तिथियाँ एवं वर्णानुकूल नाम विन्यास" }
    ]
  },
  {
    id: 6,
    slug: "nishkramana",
    nameHi: "निष्क्रमण संस्कार",
    nameEn: "Nishkramana Samskara",
    titleTagHi: "षष्ठ संस्कार • प्रथम बहिर्गमन व सूर्य-चन्द्र दर्शन",
    titleTagEn: "6th Rite • First Step into the World",
    stage: "childhood",
    timingHi: "जन्म के चतुर्थ माह में (शुभ तिथि व नक्षत्र)",
    timingEn: "In the 4th month after birth under auspicious Nakshatras",
    grihyasutraRef: "पारस्कर गृह्यसूत्र १.१७.५-६, मनुस्मृति (२.३४), यमस्मृति",
    devata: "सूर्य, चन्द्रमा, दिशाएं, आकाश, वायु",
    shortDescHi: "शिशु को गृह की चहारदीवारी से बाहर निकालकर पहली बार प्रकृति, भगवान् सूर्य की किरणें और चन्द्रमा के अमृत दर्शन कराने का विधान।",
    shortDescEn: "First formal outing of the child: introducing the infant to nature, the morning Sun for vitality, and the Moon for mental tranquility.",
    muhurta: {
      nakshatrasHi: "मृगशिरा, पुनर्वसु, पुष्य, हस्त, अनुराधा, श्रवण, उत्तराषाढा, शतभिषा",
      nakshatrasEn: "Mrigashira, Punarvasu, Pushya, Hasta, Anuradha, Shravana, Uttara Ashadha, Shatabhisha",
      tithiHi: "शुक्ल पक्ष की तृतीया, पंचमी, सप्तमी, दशमी, एकादशी, द्वादशी",
      tithiEn: "Shukla Paksha Tritiya, Panchami, Saptami, Dashami, Ekadashi, Dvadashi",
      idealTimingHi: "चतुर्थ मास में प्रातःकाल सूर्योदय के समय।"
    },
    samagri: [
      { itemHi: "शंख, गंगाजल एवं सुगंधित पुष्प", itemEn: "Conch shell, holy water, and fragrant flowers" },
      { itemHi: "दीपक, अक्षत, चंदन एवं रोली", itemEn: "Ghee lamp, unbroken rice, sandalwood, and kumkum" },
      { itemHi: "शिशु हेतु नवीन सूती वस्त्र", itemEn: "Fresh unwashed cotton clothes for infant" },
      { itemHi: "पंचामृत एवं फल", itemEn: "Panchamrita and seasonal fruits" }
    ],
    ahutis: {
      deitiesHi: "सूर्य, चन्द्रमा, दिक्पाल एवं पंचमहाभूत",
      deitiesEn: "Surya, Chandra, Dikpalas, and the Five Great Elements",
      mantrasDescriptionHi: "'ॐ सूर्याय स्वाहा', 'ॐ चन्द्रमसे स्वाहा' से शांति आहुतियाँ।"
    },
    mantra: {
      sanskrit: "उद्य॒न्न॒द्य मि॑त्रमह आ॒रोह॒न्नुत्त॑रां॒ दिव॑म्।\nहृ॒द्रो॒गं मम॑ सूर्य हरि॒माणं॑ च नाशय॥",
      iast: "údyann adyá mitra-maha āróhann úttarāṃ dívam |\nhṛdrogáṃ máma sūrya harimā́ṇaṃ ca nāśaya ||",
      source: "ऋग्वेद १.५०.११ (सौर्य सूक्त) / पारस्कर गृह्यसूत्र १.१७.५",
      padarthaHi: [
        { word: "मित्रमहः सूर्य", meaning: "हे समस्त जगत के परम मित्र, तेजोमय सूर्यदेव!" },
        { word: "अद्य उद्यन्", meaning: "आज प्रातःकाल उदित होते हुए" },
        { word: "उत्तरां दिवमारोहन्", meaning: "गगन के उच्च शिखर पर आरूढ़ होते हुए" },
        { word: "मम हृद्रोगं नाशय", meaning: "हमारे हृदय की समस्त दुर्बलताओं व भय को नष्ट करें" },
        { word: "हरिमाणं च नाशय", meaning: "शरीर के पाण्डुरोग, पीलिया एवं समस्त सूक्ष्म व्याधियों का विनाश कर इस शिशु को आरोग्य दें" }
      ],
      meaningHi: "हे दिव्य प्रकाशमान सूर्यदेव! आप उदय होकर समस्त रोगों का नाश करते हैं। हमारे इस शिशु को आरोग्य, तेज और दीर्घायु प्रदान करें।"
    },
    vidhiSteps: [
      { stepHi: "शिशु का पावन स्नान एवं नवीन वस्त्र परिधान", stepEn: "Purifying bath and dressing the infant in fresh cotton garments" },
      { stepHi: "शंख ध्वनि एवं स्वस्तिवाचन के साथ गृह की देहरी पार कराना", stepEn: "Crossing the home threshold accompanied by conch blowing and chants" },
      { stepHi: "सूर्यदेव का प्रत्यक्ष दर्शन एवं गायत्री मंत्र से अर्घ्य", stepEn: "Gentle exposure to morning sunlight and offering Arghya" },
      { stepHi: "सायंकाल में चन्द्र दर्शन एवं पंचमहाभूतों को प्रणाम", stepEn: "Evening viewing of the Moon and revering the five elements" }
    ],
    scientificRelevance: {
      hi: "चार महीने पर शिशु की दृष्टि (Visual Acuity) और गर्दन साधने की क्षमता परिपक्व होती है। प्रातःकालीन धूप से त्वचा में प्राकृतिक विटामिन D3 का संश्लेषण प्रारंभ होता है जो हड्डियों व कैल्शियम अवशोषण के लिए अनिवार्य है। खुली प्राकृतिक वायु फेफड़ों के एल्वियोली को सुदृढ़ करती है और सर्कैडियन रिदम (Circadian Rhythm) को नियमित करती है।",
      en: "At 4 months, visual tracking and neck motor control mature. Morning UV-B exposure triggers cutaneous Vitamin D3 synthesis, essential for skeletal ossification, while open-air exposure regularizes circadian biology.",
      ayurvedicSource: "सुश्रुत संहिता सूत्रस्थान एवं पारस्कर गृह्यसूत्र १.१७",
      modernCorrelation: "Photobiology of cutaneous Vitamin D synthesis and circadian entrainment."
    },
    authorities: [
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड १, कण्डिका १७.५-६", noteHi: "चतुर्थ मास में सूर्य एवं चन्द्र दर्शन का विधान" },
      { sourceName: "मनुस्मृति", treatise: "अध्याय २, श्लोक ३४", noteHi: "चतुर्थे मासि निष्क्रमणम्" },
      { sourceName: "ऋग्वेद", treatise: "मण्डल १, सूक्त ५०", noteHi: "सौर्य सूक्त द्वारा आरोग्य व तेज की प्रार्थना" }
    ]
  },
  {
    id: 7,
    slug: "annaprashana",
    nameHi: "अन्नप्राशन संस्कार",
    nameEn: "Annaprashana Samskara",
    titleTagHi: "सप्तम संस्कार • प्रथम अन्न ग्रहण व रुचि परीक्षा",
    titleTagEn: "7th Rite • First Solid Food & Weaning",
    stage: "childhood",
    timingHi: "पुत्र हेतु षष्ठ अथवा अष्टम माह; कन्या हेतु पंचम अथवा सप्तम माह में",
    timingEn: "6th or 8th month for male infant; 5th or 7th month for female infant",
    grihyasutraRef: "पारस्कर गृह्यसूत्र १.१९, आश्वलायन १.१६, सुश्रुत संहिता (सूत्रस्थानम्)",
    devata: "अन्नपूर्णा, प्रजापति, अग्नि, वाक्",
    shortDescHi: "केवल दुग्धाहार से ठोस सात्विक भोजन (खीर, घृत व मधु मिश्रित अन्न) की ओर संक्रमण। अन्न को साक्षात् ब्रह्म मानकर आदर देने की दीक्षा।",
    shortDescEn: "Sacred transition from mother's milk to wholesome solid nourishment (sacred rice kheer with honey & ghee), honoring food as divinity.",
    muhurta: {
      nakshatrasHi: "अश्विनी, रोहिणी, मृगशिरा, पुनर्वसु, पुष्य, उत्तराफाल्गुनी, हस्त, चित्रा, स्वाती, अनुराधा",
      nakshatrasEn: "Ashwini, Rohini, Mrigashira, Punarvasu, Pushya, Uttara Phalguni, Hasta, Chitra, Swati, Anuradha",
      tithiHi: "द्वितीया, तृतीया, पंचमी, सप्तमी, दशमी, द्वादशी, त्रयोदशी (पूर्णिमा व अमावस्या वर्जित)",
      tithiEn: "Dvitiya, Tritiya, Panchami, Saptami, Dashami, Dvadashi, Trayodashi (Purnima & Amavasya avoided)",
      idealTimingHi: "छठे माह में जब शिशु के पहले दाँत निकलने का समय हो।"
    },
    samagri: [
      { itemHi: "चांदी का पात्र एवं स्वर्ण चम्मच", itemEn: "Silver bowl and small golden spoon" },
      { itemHi: "देशी गोदुग्ध, साठी चावल (षष्टिक शाली), घृत एवं शहद", itemEn: "Pure cow milk, shashtika rice, cow ghee, and pure honey" },
      { itemHi: "हवन सामग्री, समिधा एवं गंगाजल", itemEn: "Sacred homa mix, wood sticks, and holy water" },
      { itemHi: "रुचि परीक्षा हेतु: पुस्तक, कलम, स्वर्ण, मिट्टी व शस्त्र", itemEn: "Choice test items: scripture, pen, gold, soil, and tools" }
    ],
    ahutis: {
      deitiesHi: "अन्नपति अग्नि, प्रजापति, एवं विश्वेदेवा",
      deitiesEn: "Annapati Agni, Prajapati, and Vishvedevas",
      mantrasDescriptionHi: "'ॐ अन्नपते अन्नस्य नो देहि...' मन्त्र से अग्नि में आहुति।"
    },
    mantra: {
      sanskrit: "शि॒वौ ते॑ स्तां व्रीहि॒यवा॑वब॒लाव॑दोषधौ।\nए॒तौ यक्ष्पं॒ वि बा॑धेते ए॒तौ मु॑ञ्चतो॒ अंह॑सः॥",
      iast: "śiváu te stāṃ vrīhi-yavā́v abalāv adoṣadhau |\netáu yakṣmáṃ ví bādhete etáu muñcato áṃhasaḥ ||",
      source: "अथर्ववेद ८.२.१८ / पारस्कर गृह्यसूत्र १.१९.४",
      padarthaHi: [
        { word: "ते", meaning: "तुम्हारे लिए" },
        { word: "व्रीहियवौ", meaning: "चावल (व्रीहि) और जौ (यव) के ये अन्नांश" },
        { word: "अबलावदोषधौ", meaning: "बल प्रदान करने वाली परम कल्याणकारी औषधियां" },
        { word: "शिवौ स्ताम्", meaning: "सुखद, कल्याणकारी और सुपाच्य सिद्ध हों" },
        { word: "एतौ यक्ष्मं वि बाधेते", meaning: "ये क्षय, दुर्बलता और कुपोषण को दूर भगाएं" },
        { word: "एतौ मुञ्चतो अंहसः", meaning: "ये शरीर को समस्त रोगों और विषाक्त पदार्थों से मुक्त रखें" }
      ],
      meaningHi: "हे शिशु! तुम्हारे लिए यह चावल और जौ का अन्न कल्याणकारी और रोगमुक्त हो। यह अन्न समस्त दुर्बलताओं को दूर करे और तुम्हें शक्ति प्रदान करे।"
    },
    vidhiSteps: [
      { stepHi: "चांदी के पात्र में गोदुग्ध, घृत, मधु व अक्षत से खीर निर्माण", stepEn: "Preparing sacred kheer with organic cow milk, ghee, and rice in silver vessel" },
      { stepHi: "अन्नपूर्णा एवं यज्ञीय अग्नि में 'अन्नपते...' मन्त्र से आहुति", stepEn: "Offering preliminary oblations to Goddess Annapurna and Agni" },
      { stepHi: "स्वर्ण शलाका से तीन बार शिशु को अन्न का सूक्ष्म ग्रास", stepEn: "Feeding three sanctified micro-morsels with golden spoon" },
      { stepHi: "रुचि परीक्षा (पुस्तक, शस्त्र, स्वर्ण, कलम व मिट्टी के खिलौने सामने रखना)", stepEn: "Traditional choice test to observe infant's innate inclinations" }
    ],
    scientificRelevance: {
      hi: "छठे महीने में शिशु के पहले दाँत (Incisors) निकलते हैं और पाचन तंत्र में लार-ग्रंथियों तथा अग्न्याशय में एमाइलेज व पेप्सिन एंजाइम का स्राव प्रारंभ होता है, जो ठोस आहार पचाने में सक्षम होता है। चांदी के पात्र का ओलिगोडायनामिक प्रभाव (Oligodynamic Effect) भोजन को बैक्टीरिया-मुक्त रखता है।",
      en: "Gastrointestinal weaning milestone: salivary and pancreatic amylase enzymes mature by month six, enabling starch digestion. Silver dinnerware delivers proven oligodynamic antibacterial protection.",
      ayurvedicSource: "सुश्रुत संहिता सूत्रस्थानम् एवं काश्यप संहिता (खिलास्थान)",
      modernCorrelation: "Infant weaning physiology, amylase enzymatic readiness, and silver oligodynamics."
    },
    authorities: [
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड १, कण्डिका १९", noteHi: "अन्नप्राशन काल, खीर निर्माण एवं मन्त्र विधान" },
      { sourceName: "आश्वलायन गृह्यसूत्र", treatise: "अध्याय १, खण्ड १६", noteHi: "दधि, मधु, घृत व ओदन का प्राशन" },
      { sourceName: "अथर्ववेद", treatise: "काण्ड ८, सूक्त २", noteHi: "व्रीहि व यव की औषधीय व पुष्टिकारक महिमा" }
    ]
  },
  {
    id: 8,
    slug: "chudakarana",
    nameHi: "चूड़ाकर्म (मुण्डन) संस्कार",
    nameEn: "Chudakarana (Mundan) Samskara",
    titleTagHi: "अष्टम संस्कार • मुण्डन व शिखा संरक्षण",
    titleTagEn: "8th Rite • First Tonsure & Shikha Preservation",
    stage: "childhood",
    timingHi: "प्रथम वर्ष के अंत में अथवा तृतीय वर्ष में (उत्तरायण सूर्य में)",
    timingEn: "During the 1st year end or 3rd year of life under Uttarayana",
    grihyasutraRef: "पारस्कर गृह्यसूत्र २.१, आश्वलायन १.१७, सुश्रुत संहिता (चिकित्सास्थानम्)",
    devata: "सविता, वरुण, सोम, रुद्र, बृहस्पति",
    shortDescHi: "गर्भकालीन अशुद्ध केशों का त्याग कर सिर पर ब्रह्मरंध्र की रक्षा हेतु शिखा (चोटी) रखने का विधान, जिससे बौद्धिक तेज व स्वास्थ्य में वृद्धि होती है।",
    shortDescEn: "First ceremonial haircut to shed past-birth impurities and preserve the central crown tuft (Shikha) over the Sahasrara Chakra for intellect and vitality.",
    muhurta: {
      nakshatrasHi: "अश्विनी, रोहिणी, मृगशिरा, पुनर्वसु, पुष्य, हस्त, चित्रा, स्वाती, श्रवण, शतभिषा",
      nakshatrasEn: "Ashwini, Rohini, Mrigashira, Punarvasu, Pushya, Hasta, Chitra, Swati, Shravana, Shatabhisha",
      tithiHi: "शुक्ल पक्ष की द्वितीया, तृतीया, पंचमी, सप्तमी, दशमी, एकादशी, त्रयोदशी",
      tithiEn: "Shukla Paksha Dvitiya, Tritiya, Panchami, Saptami, Dashami, Ekadashi, Trayodashi",
      idealTimingHi: "तृतीय वर्ष में उत्तरायण काल में जब बच्चा चलने-बोलने लगे।"
    },
    samagri: [
      { itemHi: "गोघृत, ताजा दही एवं शीतल जल", itemEn: "Cow ghee, fresh curd, and cool water" },
      { itemHi: "नाई का नया निष्फलित (sterilized) क्षुर", itemEn: "Barber's sterilized razor" },
      { itemHi: "कुश (दर्भ) एवं कांस्य पात्र", itemEn: "Sacred kusha grass and bronze vessel" },
      { itemHi: "चंदन, हल्दी का लेप एवं गंगाजल", itemEn: "Sandalwood, turmeric paste, and holy water" }
    ],
    ahutis: {
      deitiesHi: "सविता, वरुण, सोम एवं अग्नि",
      deitiesEn: "Savita, Varuna, Soma, and Agni",
      mantrasDescriptionHi: "'ॐ सवित्रे स्वाहा', 'ॐ वरुणाय स्वाहा' से घृताहुतियाँ।"
    },
    mantra: {
      sanskrit: "येना॑वपत्सवि॒ता क्षु॒रेण॒ सोम॑स्य॒ राज्ञो॒ वरु॑णस्य वि॒द्वान्।\nतेन॑ ब्रह्मा॒णो व॑प॒तेद॑म॒स्यायु॑ष्मान् ज॒रद॑ष्टि॒र्यथास॑त्॥",
      iast: "yénāvapat savitā́ kṣúreṇa sómasya rā́jño váruṇasya vidvā́n |\nténa brahmāṇo vapatédam asyā́yuṣmān jaradáṣṭir yáthā́sat ||",
      source: "आश्वलायन गृह्यसूत्र १.१७.८ / यजुर्वेद ३.६३",
      padarthaHi: [
        { word: "येन क्षुरेण", meaning: "जिस पवित्र एवं सूक्ष्म उपकरण से" },
        { word: "सविता विद्वान्", meaning: "सर्वज्ञ प्रकाशक सविता देव ने" },
        { word: "सोमस्य राज्ञो वरुणस्य आवपत्", meaning: "राजा सोम और वरुण के केशोपनयन का विधान किया था" },
        { word: "तेन ब्रह्माणो वपतेदम्", meaning: "उसी कल्याणकारी विधि से ज्ञानीजन इस बालक के केशों का मुण्डन करें" },
        { word: "अस्यायुष्मान् जरदष्टिर्यथासत्", meaning: "ताकि यह बालक दीर्घायु हो, मेधावी बने और शतायु तक नीरोग रहे" }
      ],
      meaningHi: "जिस पवित्र छुरे से सर्वज्ञ सविता देव ने राजा सोम और वरुण के केश उतारे थे, उसी कल्याणकारी विधि से इस बालक के केश उतारते हैं ताकि यह दीर्घायु और तेजस्वी बने।"
    },
    vidhiSteps: [
      { stepHi: "हवन एवं स्वस्तिवाचन द्वारा सिर पर घृत-दधि का लेप", stepEn: "Applying soothing mixture of ghee and curd on the child's scalp" },
      { stepHi: "पूर्व दिशा की ओर मुख कराकर प्रथम नाई द्वारा केश-कर्तन", stepEn: "Gently shaving hair facing east while chanting protective verses" },
      { stepHi: "मस्तिष्क के केंद्र में शिखा (शिरो-बिंदु) का संरक्षण", stepEn: "Preserving sacred tuft (Shikha) at cranial fontanelle" },
      { stepHi: "चंदन-हल्दी का लेप एवं गंगाजल से स्नान", stepEn: "Cooling sandalwood-turmeric application and sacred bath" }
    ],
    scientificRelevance: {
      hi: "जन्म के समय के बाल पतले और कमजोर होते हैं। मुण्डन के बाद सिर पर रक्त संचार (Dermal Microcirculation) सुधरता है, विटामिन डी का अवशोषण बढ़ता है। मस्तिष्क के ब्रह्मरंध्र (Anterior Fontanelle) पर शिखा रखने से सेरेब्रल कॉर्टेक्स का तापमान नियंत्रित रहता है और दंतोद्भव (Teething) की बेचैनी से राहत मिलती है।",
      en: "Tonsure stimulates scalp microcirculation, thickens follicular density, optimizes cranial thermoregulation, and eases teething discomfort. Preserving the central Shikha shields the anterior fontanelle.",
      ayurvedicSource: "सुश्रुत संहिता (चिकित्सास्थान २४.७२) एवं चरक सूत्रस्थान",
      modernCorrelation: "Cranial thermoregulation, scalp hygiene, and fontanelle protection."
    },
    authorities: [
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड २, कण्डिका १", noteHi: "चूड़ाकरण काल, शिखा स्थापन एवं आहुतियाँ" },
      { sourceName: "आश्वलायन गृह्यसूत्र", treatise: "अध्याय १, खण्ड १७", noteHi: "सविता-वरुण मन्त्र एवं नाई को दक्षिणा" },
      { sourceName: "सुश्रुत संहिता", treatise: "चिकित्सास्थानम् अध्याय २४", noteHi: "केश कर्तन से आयु, लाघव एवं शुचिता की प्राप्ति" }
    ]
  },
  {
    id: 9,
    slug: "karnavedha",
    nameHi: "कर्णवेध संस्कार",
    nameEn: "Karnavedha Samskara",
    titleTagHi: "नवम संस्कार • कर्ण छेदन व एक्यूप्रेशर विज्ञान",
    titleTagEn: "9th Rite • Ear Piercing & Acupressure Meridian",
    stage: "childhood",
    timingHi: "६ठे, ७वें, ८वें माह में अथवा तीसरे या पाँचवें वर्ष में",
    timingEn: "In the 6th, 7th, 8th month or 3rd to 5th year",
    grihyasutraRef: "पारस्कर गृह्यसूत्र २.१, सुश्रुत संहिता (सूत्रस्थानम् १६.१), व्यास स्मृति",
    devata: "सूर्य, अश्विनीकुमार, दिशाएं",
    shortDescHi: "शिशु के दोनों कानों को स्वर्ण अथवा रजत शलाका से बींधने का संस्कार, जिससे श्रवण शक्ति, मेधा एवं रोग-प्रतिरोधक क्षमता का विकास होता है।",
    shortDescEn: "Sacred piercing of earlobes with gold or silver wire to balance nervous meridians, prevent hydrocele, and sharpen cognitive hearing.",
    muhurta: {
      nakshatrasHi: "हस्त, चित्रा, अनुराधा, पुष्य, अश्विनी, रोहिणी, मृगशिरा, श्रवण",
      nakshatrasEn: "Hasta, Chitra, Anuradha, Pushya, Ashwini, Rohini, Mrigashira, Shravana",
      tithiHi: "शुक्ल पक्ष की द्वितीया, तृतीया, पंचमी, सप्तमी, दशमी, एकादशी, त्रयोदशी",
      tithiEn: "Shukla Paksha Dvitiya, Tritiya, Panchami, Saptami, Dashami, Ekadashi, Trayodashi",
      idealTimingHi: "प्रातःकाल सूर्योदय के उपरांत जब प्रकाश प्रचुर हो।"
    },
    samagri: [
      { itemHi: "निष्फलित (sterilized) स्वर्ण अथवा रजत तार", itemEn: "Sterilized gold or silver wire" },
      { itemHi: "शुद्ध हरिद्रा (हल्दी) एवं गोघृत लेप", itemEn: "Pure turmeric and cow ghee ointment" },
      { itemHi: "कुश, गंगाजल एवं रुई", itemEn: "Kusha grass, holy water, and cotton swabs" },
      { itemHi: "हवन सामग्री एवं धूप", itemEn: "Homa materials and fragrant incense" }
    ],
    ahutis: {
      deitiesHi: "सूर्य, अश्विनीकुमार एवं दिशाएं",
      deitiesEn: "Surya, Ashvinikumaras, and Dikpalas",
      mantrasDescriptionHi: "सूर्य एवं अश्विनीकुमारों के निमित्त शांति आहुतियाँ।"
    },
    mantra: {
      sanskrit: "भ॒द्रं कर्णे॑भिः शृणु॒याम॑ देवा भ॒द्रं प॑श्येमा॒क्षभि॑र्यजत्राः।\nस्थि॒रैरङ्गै॑स्तुष्टु॒वांस॑स्त॒नूभि॒र्व्यशे॑म दे॒वहि॑तं॒ यदायूं॑॥",
      iast: "bhadráṃ karṇébhiḥ śṛṇuyā́ma devā bhadráṃ paśyemā́kṣábhir yajatrāḥ |\nsthiraír áṅgais tuṣṭuvā́ṃsas tanū́bhir vyáśema devá-hitaṃ yád ā́yuḥ ||",
      source: "ऋग्वेद १.८९.८ (शांति मन्त्र) / सुश्रुत संहिता सूत्रस्थान १६.१",
      padarthaHi: [
        { word: "देवाः यजत्राः", meaning: "हे पूजनीय दिव्य शक्तियों!" },
        { word: "कर्णेभिः भद्रं शृणुयाम", meaning: "हम अपने कानों से सर्वदा कल्याणकारी, ज्ञानयुक्त और सत्य वचन सुनें" },
        { word: "अक्षभिः भद्रं पश्येम", meaning: "नेत्रों से सदा शुभ, पवित्र और न्यायसंगत आचरण देखें" },
        { word: "स्थिरैरङ्गैस्तुष्टुवांसस्तनूभिः", meaning: "हमारे समस्त अंग और शारीरिक संस्थान सुदृढ़, स्वस्थ व स्थिर रहें" },
        { word: "व्यशेम देवहितं यदायूः", meaning: "ईश्वर द्वारा प्रदत्त दीर्घायु का सदुपयोग लोक-कल्याण में करें" }
      ],
      meaningHi: "हे देवताओं! हम कानों से सदा कल्याणकारी और शुभ वचन सुनें। आँखों से सदा मंगल देखें। स्वस्थ अंगों और शरीर से हम ईश्वरीय आयु का उपभोग करें।"
    },
    vidhiSteps: [
      { stepHi: "शिशु को माता की गोद में पूर्वाभिमुख बिठाना", stepEn: "Seating the child on mother's lap facing the morning sun" },
      { stepHi: "बालक के पहले दाहिने कान और कन्या के पहले बाएँ कान का वेधन", stepEn: "Piercing right ear first for boys, left ear first for girls" },
      { stepHi: "स्वर्ण अथवा रजत के तार का रोपण", stepEn: "Inserting sterilized gold or silver thread" },
      { stepHi: "घाव पर रोगाणुरोधी घृत एवं हल्दी का लेप", stepEn: "Application of antiseptic medicated ghee and turmeric" }
    ],
    scientificRelevance: {
      hi: "सुश्रुत संहिता (सूत्रस्थान १६.१) में कहा गया है: 'रक्षाभूषणनिमित्तं बालस्य कर्णौ विध्येते।' कर्णपाली (Ear Lobe) के केंद्र में एक अत्यंत संवेदनशील एक्यूप्रेशर बिंदु होता है, जिसका सीधा संबंध ऑप्टिक नर्व (दृष्टि तंत्रिका), श्रवण शक्ति और अंडकोषीय तंत्रिकाओं (Hydrocele व Hernia की रोकथाम) से है। स्वर्ण तार संक्रमण से बचाता है और मस्तिष्क के दोनों गोलार्द्धों को संतुलित करता है।",
      en: "Sushruta Samhita documents earlobe piercing as preventive medicine. Modern auricular acupuncture identifies this locus as regulating optic meridians, preventing pediatric hydrocele, and coordinating cerebral hemispheres.",
      ayurvedicSource: "सुश्रुत संहिता सूत्रस्थानम् अध्याय १६ (कर्णव्यधबन्धविधि)",
      modernCorrelation: "Auricular acupuncture reflexology, optic meridian stimulation, and hydrocele prophylaxis."
    },
    authorities: [
      { sourceName: "सुश्रुत संहिता", treatise: "सूत्रस्थानम् अध्याय १६.१", noteHi: "कर्णवेध का स्वास्थ्य, रक्षा एवं आभूषण विधान" },
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड २, कण्डिका १", noteHi: "कर्णवेध संस्कार काल एवं मन्त्र निर्देश" },
      { sourceName: "ऋग्वेद", treatise: "मण्डल १, सूक्त ८९", noteHi: "कर्णेभिः भद्रं शृणुयाम शान्ति मन्त्र" }
    ]
  },
  {
    id: 10,
    slug: "vidyarambha",
    nameHi: "विद्यारम्भ संस्कार",
    nameEn: "Vidyarambha Samskara",
    titleTagHi: "दशम संस्कार • अक्षरारम्भ व वाणी साधना",
    titleTagEn: "10th Rite • Initiation into Letters & Primary Literacy",
    stage: "education",
    timingHi: "पाँचवें वर्ष में उत्तरायण काल (वसंत पंचमी अथवा विजयादशमी)",
    timingEn: "During the 5th year under Uttarayana (Vasant Panchami or Vijayadashami)",
    grihyasutraRef: "पारस्कर गृह्यसूत्र २.२, स्मृति चन्द्रिका, संस्कार प्रकाश",
    devata: "सरस्वती, गणेश, बृहस्पति, वेदमाता गायत्री",
    shortDescHi: "शिशु द्वारा प्रथम बार अक्षर लेखन और पठन का शुभारंभ। गणेश व सरस्वती का पूजन कर ॐकार, गायत्री और वर्णमाला का पावन अभ्यास।",
    shortDescEn: "Formal commencement of primary literacy: invoking Saraswati and Ganesha to write sacred Om and alphabet on rice or sand.",
    muhurta: {
      nakshatrasHi: "रोहिणी, आर्द्रा, पुनर्वसु, पुष्य, हस्त, चित्रा, स्वाती, अनुराधा, श्रवण",
      nakshatrasEn: "Rohini, Ardra, Punarvasu, Pushya, Hasta, Chitra, Swati, Anuradha, Shravana",
      tithiHi: "शुक्ल पक्ष की द्वितीया, तृतीया, पंचमी (वसंत पंचमी), दशमी (विजयादशमी), एकादशी",
      tithiEn: "Shukla Paksha Dvitiya, Tritiya, Panchami (Vasant Panchami), Dashami (Vijayadashami), Ekadashi",
      idealTimingHi: "पाँचवें वर्ष में जब बालक में अक्षर पहचान की स्वाभाविक जिज्ञासा हो।"
    },
    samagri: [
      { itemHi: "चांदी अथवा काष्ठ की पाटी एवं अक्षत (चावल)", itemEn: "Silver or wooden slate and raw rice grains" },
      { itemHi: "स्वर्ण अथवा चांदी की लेखनी (शलाका)", itemEn: "Gold or silver stylus" },
      { itemHi: "केसर, रोली, चंदन, पुष्प एवं दूर्वा", itemEn: "Saffron, kumkum, sandalwood, flowers, durva" },
      { itemHi: "मोदक, मिष्ठान्न एवं गुरु दक्षिणा", itemEn: "Sweets, prasad, and offering for teacher" }
    ],
    ahutis: {
      deitiesHi: "गणेश, सरस्वती एवं बृहस्पति",
      deitiesEn: "Ganesha, Saraswati, and Brihaspati",
      mantrasDescriptionHi: "'ॐ सरस्वत्यै स्वाहा', 'ॐ गं गणपतये स्वाहा' से समिधा-घृत आहुतियाँ।"
    },
    mantra: {
      sanskrit: "प्र णो॑ दे॒वी सर॑स्वती वा॒जेभि॑र्वा॒जिनी॑वती। धी॒नाम॑वि॒त्र्य॑वतु॥\nसर॑स्वति॒ नम॑स्तुभ्यं॒ व॒रदे॑ कामरू॑पिणि। वि॒द्यार॑म्भं क॑रिष्या॒मि सि॒द्धिर्भव॑तु मे॒ सदा॑॥",
      iast: "prá ṇo devī́ sárasvatī vājébhir vājínīvatī | dhīnā́m avítry avatu ||\nsárasvati námas-tubhyaṃ várade kā́marūpiṇi | vidyā́rambhaṃ káriṣyāmi síddhir bhavatu me sádā ||",
      source: "ऋग्वेद ६.६१.४ एवं पारम्परिक सारस्वत स्तोत्र",
      padarthaHi: [
        { word: "वाजेभिर्वाजिनीवती", meaning: "ज्ञान, ओज और अनंत ऐश्वर्य से संपन्न" },
        { word: "देवी सरस्वती", meaning: "दिव्य ज्ञान की अधिष्ठात्री भगवती सरस्वती" },
        { word: "धीनामवित्री नः प्र अवतु", meaning: "हमारी प्रज्ञा, मेधा और बुद्धिवृत्तियों का सम्यक् रक्षण व पोषण करें" },
        { word: "वरदे कामरूपिणी", meaning: "समस्त शुभ कामनाओं को पूर्ण करने वाली वरदायिनी माँ" },
        { word: "विद्यारम्भं करिष्यामि", meaning: "मैं विद्या का शुभारंभ करता हूँ" },
        { word: "सिद्धिर्भवतु मे सदा", meaning: "मुझे विद्या व आचरण में सर्वदा सफलता प्राप्त हो" }
      ],
      meaningHi: "हे ज्ञानदायिनी भगवती सरस्वती! आप हमें श्रेष्ठ बुद्धि और प्रेरणा दें। मैं विद्या का आरंभ कर रहा हूँ, मुझे इसमें सर्वदा सफलता प्राप्त हो।"
    },
    vidhiSteps: [
      { stepHi: "गुरु अथवा पिता द्वारा गणेश एवं सरस्वती पूजन", stepEn: "Worship of Lord Ganesha and Goddess Saraswati by guru and father" },
      { stepHi: "चांदी की थाली में चावल फैलाकर 'ॐ' एवं 'श्री' का लेखन", stepEn: "Inscribing 'Om' and 'Shri' on a silver tray filled with raw rice" },
      { stepHi: "शिशु की अंगुली पकड़कर वर्णमाला (स्वर-व्यंजन) लिखवाना", stepEn: "Guiding the child's index finger to trace the Devanagari alphabet" },
      { stepHi: "गुरु को दक्षिणा व मिष्ठान्न वितरण", stepEn: "Honoring the teacher with dakshina and distributing prasad" }
    ],
    scientificRelevance: {
      hi: "पाँच वर्ष की अवस्था में बच्चे का कॉग्निटिव न्यूरोलॉजिकल नेटवर्क और फाइन मोटर स्किल्स (Fine Motor Skills) परिपक्व होते हैं। चावल के दानों पर उंगली चलाने से स्पर्श, दृष्टि और मस्तिष्क के सेरेब्रल कॉर्टेक्स के बीच न्यूरो-मस्कुलर समन्वय (Tactile Sensory Tracing) तीव्र होता है, जिससे भाषा-बोध और स्मृति सुदृढ़ होती है।",
      en: "Fine-motor neuroplasticity milestone: multisensory tactile tracing of letters on grain surfaces accelerates kinetic literacy, visual-phonetic integration, and cognitive motor coordination.",
      ayurvedicSource: "संस्कार प्रकाश एवं स्मृति चन्द्रिका",
      modernCorrelation: "Tactile-kinetic literacy learning, multisensory neuroplasticity, and fine-motor coordination."
    },
    authorities: [
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड २, कण्डिका २", noteHi: "विद्यारम्भ एवं प्राथमिक अक्षर ग्रहण" },
      { sourceName: "ऋग्वेद", treatise: "मण्डल ६, सूक्त ६१", noteHi: "सरस्वती सूक्त - बुद्धि व मेधा संवर्धन" },
      { sourceName: "संस्कार प्रकाश", treatise: "विद्यारम्भ प्रकरण", noteHi: "चावल पर ॐकार व मातृका लेखन विधान" }
    ]
  },
  {
    id: 11,
    slug: "upanayana",
    nameHi: "उपनयन (यज्ञोपवीत) संस्कार",
    nameEn: "Upanayana (Sacred Thread) Samskara",
    titleTagHi: "एकादश संस्कार • गायत्री दीक्षा व द्विजत्व प्राप्ति",
    titleTagEn: "11th Rite • The Sacred Thread & Spiritual Rebirth",
    stage: "education",
    timingHi: "८वें से १२वें वर्ष के मध्य (वसंत ऋतु श्रेष्ठ)",
    timingEn: "Between 8th and 12th year (ideal Brahmacharya entry in Vasant Ritu)",
    grihyasutraRef: "पारस्कर गृह्यसूत्र २.२-५, आश्वलायन १.१९-२२, बौधायन २.५, मनुस्मृति (२.३६-४८)",
    devata: "गायत्री, सविता, बृहस्पति, इन्द्र, अग्नि",
    shortDescHi: "सनातन धर्म का सर्वाधिक महत्वपूर्ण संस्कार। बालक को यज्ञोपवीत (जनेऊ) धारण कराकर गायत्री मंत्र की दीक्षा दी जाती है, जिससे उसका आध्यात्मिक पुनर्जन्म (द्विज) होता है।",
    shortDescEn: "The monumental spiritual milestone: bestowing the sacred three-strand thread (Yajnopavita), initiating into Gayatri Mantra, and formal entry into student life.",
    muhurta: {
      nakshatrasHi: "रोहिणी, मृगशिरा, पुष्य, हस्त, चित्रा, स्वाती, अनुराधा, श्रवण, धनिष्ठा, शतभिषा",
      nakshatrasEn: "Rohini, Mrigashira, Pushya, Hasta, Chitra, Swati, Anuradha, Shravana, Dhanishtha, Shatabhisha",
      tithiHi: "शुक्ल पक्ष की द्वितीया, तृतीया, पंचमी, सप्तमी, दशमी, एकादशी, द्वादशी",
      tithiEn: "Shukla Paksha Dvitiya, Tritiya, Panchami, Saptami, Dashami, Ekadashi, Dvadashi",
      idealTimingHi: "उत्तरायण सूर्य में वसंत अथवा ग्रीष्म ऋतु में ब्रह्म मुहूर्त से मध्याह्न तक।"
    },
    samagri: [
      { itemHi: "त्रिवृत्त (३ सूतों से निर्मित ९ तारों वाला) यज्ञोपवीत", itemEn: "Three-ply consecrated cotton Yajnopavita" },
      { itemHi: "मूँज की मेखला (कमरधनी) एवं पलाश/बिल्व का दण्ड", itemEn: "Munja girdle (Mekhala) and sacred staff (Danda)" },
      { itemHi: "मृगचर्म, पीला उत्तरीय एवं भिक्षापात्र", itemEn: "Deerskin, yellow student robes, and alms bowl" },
      { itemHi: "हवन सामग्री, समिधा, घृत एवं तिल", itemEn: "Homa materials, sacred wood, ghee, and sesame" }
    ],
    ahutis: {
      deitiesHi: "व्याहृतियां (भूः, भुवः, स्वः), सविता, अग्नि एवं गायत्री",
      deitiesEn: "Vyahritis (Bhur, Bhuvas, Svar), Savita, Agni, and Gayatri",
      mantrasDescriptionHi: "महाव्याहृति होम एवं गायत्री मन्त्र से १०८ आहुतियाँ।"
    },
    mantra: {
      sanskrit: "य॒ज्ञो॒प॒वी॒तं प॑र॒मं प॒वित्रं॑ प्र॒जाप॑ते॒र्यत्स॑ह॒जं पु॒रस्ता॑त्।\nआयु॑ष्य॒मग्र्यं॑ प्र॑तिमुञ्च शु॒भ्रं य॑ज्ञोपवी॒तं बल॑मस्तु॒ तेजः॑॥",
      iast: "yajñópa-vī́taṃ paramáṃ pavítraṃ prajā́páter yat sahajáṃ purastā́t |\nā́yuṣyam agryáṃ pratimuñca śúbhraṃ yajñopavī́taṃ bálam astu téjaḥ ||",
      source: "पारस्कर गृह्यसूत्र २.२.११ / सामविधान ब्राह्मण",
      padarthaHi: [
        { word: "यज्ञोपवीतं परमं पवित्रम्", meaning: "यह यज्ञोपवीत (जनेऊ) परम पावन और निष्पाप है" },
        { word: "यत् प्रजापतेः पुरस्तात् सहजम्", meaning: "जो सृष्टि के आदि में प्रजापति द्वारा धर्म-साधना हेतु सहज प्रकट हुआ" },
        { word: "आयुष्यमग्र्यं शुभ्रं प्रतिमुञ्च", meaning: "यह सर्वोत्तम दीर्घायु और आंतरिक शुद्धि का साधन है, इसे हृदय पर धारण करो" },
        { word: "यज्ञोपवीतं बलमस्तु तेजः", meaning: "यह तुम्हारे जीवन में असीम आत्मबल, ओजस्विता और तेज का संचार करे" }
      ],
      meaningHi: "यज्ञोपवीत परम पवित्र है, जो प्रजापति के साथ अनादिकाल से प्रकट हुआ है। यह दीर्घायु, तेज और बल प्रदान करने वाला है। इसे धारण करने से आत्मिक प्रकाश प्राप्त होता है।"
    },
    vidhiSteps: [
      { stepHi: "यज्ञोपवीत (तीन तंतु — देवऋण, ऋषिऋण, पितृऋण) का अभिमंत्रण व धारण", stepEn: "Investiture with three-ply thread representing duties to gods, sages, and ancestors" },
      { stepHi: "मेखला (कटि-सूत्र), दण्ड और मृगचर्म धारण", stepEn: "Girding with Mekhala belt, staff (Danda), and brahmachari robes" },
      { stepHi: "गुरु द्वारा कान में सस्वर गायत्री महामंत्र का उपदेश", stepEn: "Guru whispering the sacred Gayatri Mahamantra into disciple's ear" },
      { stepHi: "भिक्षाचर्या (माता व सम्बंधियों से प्रथम भिक्षा ग्रहण कर अहंकार का त्याग)", stepEn: "Bhikshacharya: begging for first alms to cultivate ego-less humility" }
    ],
    scientificRelevance: {
      hi: "यज्ञोपवीत बाएं कंधे से दाहिनी कमर तक जाता है, जो हृदय और यकृत के प्रमुख एक्यूप्रेशर बिंदुओं को निरंतर स्पर्श करता है। शौच के समय कान पर जनेऊ लपेटने से वेगस नर्व (Vagus Nerve) उत्तेजित होती है, जिससे आंतों का संकुचन (Peristalsis) और मूत्राशय का निष्कासन सुचारू होता है तथा कब्ज व जननांग उत्तेजना का शमन होता है।",
      en: "The diagonal thread exerts gentle pressure across key lymphatic and cardiac reflex zones. Elevating the thread over the ear pinna stimulates the auricular vagus nerve branch, aiding peristalsis and bladder evacuation.",
      ayurvedicSource: "मनुस्मृति २.१३४ एवं चरक संहिता शारीरस्थानम्",
      modernCorrelation: "Auricular vagus nerve stimulation (tVNS), parasympathetic activation, and autonomic regulation."
    },
    authorities: [
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड २, कण्डिका २-५", noteHi: "उपनयन विधि, दण्ड, मेखला व यज्ञोपवीत मन्त्र" },
      { sourceName: "आश्वलायन गृह्यसूत्र", treatise: "अध्याय १, खण्ड १९-२२", noteHi: "गायत्री दीक्षा एवं ब्रह्मचारी धर्म" },
      { sourceName: "मनुस्मृति", treatise: "अध्याय २, श्लोक ३६-४८", noteHi: "द्विजत्व प्राप्ति एवं गुरुकुल प्रवेश नियम" }
    ]
  },
  {
    id: 12,
    slug: "vedarambha",
    nameHi: "वेदारम्भ संस्कार",
    nameEn: "Vedarambha Samskara",
    titleTagHi: "द्वादश संस्कार • श्रुति अध्ययन व सस्वर पाठ",
    titleTagEn: "12th Rite • Vedic Scriptural Study & Metrics",
    stage: "education",
    timingHi: "उपनयन के तुरंत बाद अथवा एक वर्ष के भीतर",
    timingEn: "Immediately following Upanayana or within the first year",
    grihyasutraRef: "पारस्कर गृह्यसूत्र २.५, व्यास स्मृति, मनुस्मृति (२.७०-७४)",
    devata: "चारों वेद, ओंकार, अग्नि, वेदव्यास",
    shortDescHi: "गुरुकुल में गुरु के सान्निध्य में चारों वेदों (ऋक्, यजुष्, साम, अथर्व) के सस्वर पाठ, संहितारूप, पदपाठ एवं अर्थबोध का विधिवत शुभारंभ।",
    shortDescEn: "Formal commencement of studying the four Vedas: learning accented chant (Udatta, Anudatta, Svarita), metric cadence, and deep hermeneutics.",
    muhurta: {
      nakshatrasHi: "रोहिणी, आर्द्रा, पुष्य, हस्त, श्रवण, शतभिषा, उत्तराषाढा",
      nakshatrasEn: "Rohini, Ardra, Pushya, Hasta, Shravana, Shatabhisha, Uttara Ashadha",
      tithiHi: "श्रावण पूर्णिमा (उपाकर्म), विजयादशमी अथवा शुक्ल पक्ष की शुभ तिथियाँ",
      tithiEn: "Shravana Purnima (Upakarma), Vijayadashami, or Shukla Paksha auspicious tithis",
      idealTimingHi: "प्रातःकालीन संध्या और अग्निहोत्र के उपरांत।"
    },
    samagri: [
      { itemHi: "पलाश की समिधा, गोघृत एवं हवन कुण्ड", itemEn: "Palasha sacred wood, cow ghee, and homa kunda" },
      { itemHi: "कुश की चटाई (आसन) एवं ताम्र कमण्डलु", itemEn: "Kusha grass mat and copper water vessel" },
      { itemHi: "वेद संहिता ग्रन्थ एवं कलावा", itemEn: "Vedic Samhita manuscripts and sacred red thread" },
      { itemHi: "चंदन, अक्षत एवं पुष्प", itemEn: "Sandalwood paste, unbroken rice, flowers" }
    ],
    ahutis: {
      deitiesHi: "ओंकार, चारों वेदों की अधिष्ठात्री शक्तियां एवं अग्नि",
      deitiesEn: "Omkara, Deities of the Four Vedas, and Agni",
      mantrasDescriptionHi: "चारों वेदों की प्रथम ऋचाओं से घृत एवं समिधा की आहुतियाँ।"
    },
    mantra: {
      sanskrit: "ऋचो॒ अ॒क्षरे॑ प॑र॒मे व्यो॑म॒न् यस्मि॑न् दे॒वा अधि॒ विश्वे॑ निषे॒दुः।\nयस्तन्न वेद॒ किमृ॒चा क॑रिष्यति॒ य इत्तद्वि॒दुस्त इ॒मे समा॑सते॥",
      iast: "ṛ́co akṣáre paramé vyóman yásmin devā́ ádhi víśve niṣéduḥ |\nyástan na véda kím ṛcā́ kariṣyati yá it tad vidús ta i॒me sám āsate ||",
      source: "ऋग्वेद १.१६४.३९ / श्वेताश्वतर उपनिषद् ४.८",
      padarthaHi: [
        { word: "ऋचः अक्षरे परमे व्योमन्", meaning: "वेद की समस्त ऋचाएं उस अविनाशी परम व्योम (ब्रह्म) में प्रतिष्ठित हैं" },
        { word: "यस्मिन् विश्वे देवाः अधि निषेदुः", meaning: "जिसमें समस्त दिव्य शक्तियां और प्रकृति के नियम अवस्थित हैं" },
        { word: "यस्तन्न वेद किमृचा करिष्यति", meaning: "जो उस अंतर्निहित मूल तत्व को नहीं जानता, वह केवल शब्दों के रटने से क्या पाएगा?" },
        { word: "य इत्तद्विदुस्त इमे समासते", meaning: "जो उस ब्रह्म को जान लेते हैं, वे ही समत्व, तृप्ति और मोक्ष को प्राप्त होते हैं" }
      ],
      meaningHi: "ऋचाएँ उस परम अविनाशी व्योम में स्थित हैं जहाँ समस्त देव प्रतिष्ठित हैं। जो उस परम सत्य को नहीं जानता, वह केवल मन्त्रों को रटने से क्या करेगा? जो इसे जानते हैं, वे ही समत्व को प्राप्त होते हैं।"
    },
    vidhiSteps: [
      { stepHi: "दैनिक अग्निहोत्र एवं समिधा दान", stepEn: "Daily offering of palasha samidha into the consecrated fire" },
      { stepHi: "सस्वर ओंकार एवं व्याहृतियों के साथ वेद मंत्रों का उच्चारण", stepEn: "Pronouncing Vyahritis and accented phonetics under Guru's guidance" },
      { stepHi: "ऋग्वेद, यजुर्वेद, सामवेद अथवा अथर्ववेद की कुल शाखा का चयन", stepEn: "Selection of specific Vedic Shakha lineage" },
      { stepHi: "स्वाध्याय और ब्रह्मचर्य व्रत का संकल्प", stepEn: "Lifelong vow of daily study (Svadhyaya) and disciplined self-restraint" }
    ],
    scientificRelevance: {
      hi: "वैदिक स्वर प्रणाली (उदात्त, अनुदात्त, स्वरित) का सटीक उच्चारण मस्तिष्क के वोकल कॉर्टेक्स और हिप्पोकैम्पस को सक्रिय करता है, जिससे स्मृति शक्ति (Photographic Memory) और वाक्-शक्ति में असाधारण वृद्धि होती है। न्यूरो-इमेजिंग अध्ययनों में इसे 'संस्कृत प्रभाव' (The Sanskrit Effect) कहा गया है।",
      en: "Melodic Vedic chanting activates the planum temporale and hippocampus, significantly enhancing cognitive bandwidth, auditory working memory ('The Sanskrit Effect'), and respiratory vital capacity.",
      ayurvedicSource: "पाणिनीय शिक्षा एवं व्यास स्मृति",
      modernCorrelation: "'The Sanskrit Effect' - Hippocampal gray matter expansion and verbal memory enhancement."
    },
    authorities: [
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड २, कण्डिका ५", noteHi: "वेदारम्भ विधि एवं साण्डिल्य शाखा विचार" },
      { sourceName: "ऋग्वेद", treatise: "मण्डल १, सूक्त १६४.३९", noteHi: "ऋचो अक्षरे परमे व्योमन् - ज्ञान का सार" },
      { sourceName: "मनुस्मृति", treatise: "अध्याय २, श्लोक ७०-७४", noteHi: "ब्रह्मयज्ञ, ओंकार एवं स्वाध्याय नियम" }
    ]
  },
  {
    id: 13,
    slug: "keshanta",
    nameHi: "केशान्त (गोदान) संस्कार",
    nameEn: "Keshanta (Godana) Samskara",
    titleTagHi: "त्रयोदश संस्कार • दाढ़ी-मूंछ का प्रथम कर्तन व गोदान",
    titleTagEn: "13th Rite • First Shave of Adulthood & Charity",
    stage: "education",
    timingHi: "१६ वर्ष की आयु में (किशोरावस्था से युवावस्था में प्रवेश)",
    timingEn: "At age 16 (transition from adolescence to mature youth)",
    grihyasutraRef: "पारस्कर गृह्यसूत्र २.१, आश्वलायन १.१८, मनुस्मृति (२.६५)",
    devata: "वरुण, सूर्य, इन्द्र, सोम",
    shortDescHi: "युवावस्था में पदार्पण के समय प्रथम बार दाढ़ी व मूंछों का कर्तन। साथ ही गुरु के प्रति कृतज्ञता स्वरूप गौ का दान कर शील व संयम की प्रतिज्ञा।",
    shortDescEn: "First ceremonial shave of facial hair at age 16 marking physical manhood, accompanied by the traditional gift of a cow to the Guru.",
    muhurta: {
      nakshatrasHi: "पुष्य, हस्त, श्रवण, अनुराधा, अश्विनी, रोहिणी, मृगशिरा",
      nakshatrasEn: "Pushya, Hasta, Shravana, Anuradha, Ashwini, Rohini, Mrigashira",
      tithiHi: "शुक्ल पक्ष की द्वितीया, तृतीया, पंचमी, सप्तमी, दशमी, त्रयोदशी",
      tithiEn: "Shukla Paksha Dvitiya, Tritiya, Panchami, Saptami, Dashami, Trayodashi",
      idealTimingHi: "१६ वर्ष की आयु पूर्ण होने पर उत्तरायण काल में।"
    },
    samagri: [
      { itemHi: "गोघृत, सुगंधित तेल एवं कांस्य पात्र", itemEn: "Cow ghee, fragrant oil, and bronze basin" },
      { itemHi: "निष्फलित क्षुर एवं गर्म जल", itemEn: "Sterilized razor and warm water" },
      { itemHi: "गुरु हेतु दुधारू गाय अथवा समतुल्य दक्षिणा", itemEn: "Milch cow (Godana) or respectful offering to Guru" },
      { itemHi: "नवीन वस्त्र, कलावा एवं चंदन", itemEn: "Fresh garments, sacred thread, and sandalwood" }
    ],
    ahutis: {
      deitiesHi: "वरुण, अग्नि, इन्द्र एवं प्रजापति",
      deitiesEn: "Varuna, Agni, Indra, and Prajapati",
      mantrasDescriptionHi: "'ॐ वरुणाय स्वाहा', 'ॐ अग्नये स्वाहा' से आज्याहुतियाँ।"
    },
    mantra: {
      sanskrit: "आयु॑षे पवते॒ सोमः॑ क॒विभिः॑ प॒वित्रं॑ ध्या॒यमा॑नः।\nऋषि॒र्विप्रो॑ विचक्ष॒णः पा॑वमा॒नो अती॑त्य॒ सर्व॑म्॥",
      iast: "ā́yuṣe pavate sómaḥ kavíbhiḥ pavítraṃ dhyā́yamānaḥ |\nṛ́ṣir vípro vicakṣaṇáḥ pāvamānó atī́tya sárvam ||",
      source: "सामवेद छन्द आर्चिक / आश्वलायन गृह्यसूत्र १.१८",
      padarthaHi: [
        { word: "सोमः आयुषे पवते", meaning: "यह दिव्य सोमतत्व (ओज व वीर्य) दीर्घायु के लिए शुद्ध प्रवाहित होता है" },
        { word: "कविभिः पवित्रं ध्यायमानः", meaning: "ऋषियों द्वारा पवित्र रूप में ध्यात यह तत्व" },
        { word: "ऋषिर्विप्रो विचक्षणः", meaning: "यह युवा साधक संयमी, मेधावी और दूरदर्शी बने" },
        { word: "पावमानो अतीत्य सर्वम्", meaning: "समस्त पाशविक वृत्तियों को पार कर विशुद्ध ब्रह्मचर्य में प्रतिष्ठित हो" }
      ],
      meaningHi: "जैसे सोम रस शुद्ध और बलवर्धक होता है, वैसे ही यह युवा समस्त दुर्गुणों को त्यागकर प्रज्ञा, विवेक और पवित्रता से परिपूर्ण बने।"
    },
    vidhiSteps: [
      { stepHi: "हवन एवं ब्रह्मचर्य व्रत की समीक्षा", stepEn: "Reviewing Brahmacharya discipline through sacred fire oblations" },
      { stepHi: "प्रथम बार दाढ़ी व मूंछों का वैदिक विधि से कर्तन", stepEn: "Ritual trimming of facial hair with prayers for radiant youth" },
      { stepHi: "गुरु को दुधारू गाय (गौ-दान) अथवा श्रद्धा-दक्षिणा का समर्पण", stepEn: "Offering a milch cow (Godana) or respectful offering to the master" },
      { stepHi: "एक वर्ष तक और अधिक संयम व सादगी का पालन", stepEn: "Commitment to heightened self-discipline and celibacy for another cycle" }
    ],
    scientificRelevance: {
      hi: "१६ वर्ष की अवस्था में टेस्टोस्टेरोन हार्मोन का स्राव तीव्र होता है और द्वितीयक लैंगिक लक्षण पूर्ण होते हैं। यह संस्कार युवा को शारीरिक परिवर्तनों के प्रति मानसिक रूप से जागरूक करता है तथा उसकी ऊर्जा को काम-विकार से बचाकर ओज (Sublimation of Sexual Energy) और बौद्धिक लक्ष्य में रूपांतरित करता है।",
      en: "Pubertal maturation milestone: psychological formalization of manhood that anchors testosterone surge into disciplined purpose, emotional maturity, and civic responsibility.",
      ayurvedicSource: "सुश्रुत संहिता शारीरस्थानम् एवं मनुस्मृति २.६५",
      modernCorrelation: "Adolescent endocrine transition, testosterone management, and emotional grounding."
    },
    authorities: [
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड २, कण्डिका १", noteHi: "केशान्त विधि एवं गोदान निरूपण" },
      { sourceName: "आश्वलायन गृह्यसूत्र", treatise: "अध्याय १, खण्ड १८", noteHi: "षोडश वर्षे केशान्तः" },
      { sourceName: "मनुस्मृति", treatise: "अध्याय २, श्लोक ६५", noteHi: "केशान्तः षोडशे वर्षे ब्राह्मणस्य विधीयते" }
    ]
  },
  {
    id: 14,
    slug: "samavartana",
    nameHi: "समावर्तन (स्नान) संस्कार",
    nameEn: "Samavartana (Graduation) Samskara",
    titleTagHi: "चतुर्दश संस्कार • दीक्षान्त व स्नातकोत्सव",
    titleTagEn: "14th Rite • Graduation & Return from Gurukul",
    stage: "education",
    timingHi: "विद्या समाप्ति पर (सामान्यतः २० से २५ वर्ष की आयु में)",
    timingEn: "Upon completion of education (around 20-25 years of age)",
    grihyasutraRef: "पारस्कर गृह्यसूत्र २.६, आश्वलायन ३.८, तैत्तिरीय उपनिषद् (१.११)",
    devata: "विश्वेदेवा, प्रजापति, वरुण, इन्द्र",
    shortDescHi: "गुरुकुल से विदाई और गृहस्थाश्रम में प्रवेश की दीक्षा। 'सत्यं वद, धर्मं चर' जैसे अमर उपदेशों के साथ स्नातक (स्नान्) होकर समाज में प्रवेश।",
    shortDescEn: "The ancient Vedic convocation: receiving graduation ceremonial bath (Snana) and legendary ethical valediction: 'Speak the Truth, Practice Dharma'.",
    muhurta: {
      nakshatrasHi: "रोहिणी, पुष्य, हस्त, अनुराधा, श्रवण, शतभिषा, उत्तराषाढा",
      nakshatrasEn: "Rohini, Pushya, Hasta, Anuradha, Shravana, Shatabhisha, Uttara Ashadha",
      tithiHi: "शुक्ल पक्ष की द्वितीया, तृतीया, पंचमी, सप्तमी, दशमी, एकादशी, त्रयोदशी",
      tithiEn: "Shukla Paksha Dvitiya, Tritiya, Panchami, Saptami, Dashami, Ekadashi, Trayodashi",
      idealTimingHi: "विद्या समाप्ति पर गुरु की अनुमति से शुभ मुहूर्त में।"
    },
    samagri: [
      { itemHi: "अष्टकुंभ (आठ कलश सुगंधित तीर्थ जल)", itemEn: "Eight pots filled with fragrant holy water" },
      { itemHi: "छत्र (छाता), पादुका (खड़ाऊं) एवं स्वर्ण कुंडल", itemEn: "Umbrella, sandals, and gold earrings" },
      { itemHi: "नागरिक उत्तरीय, पुष्पमाला एवं दर्पण", itemEn: "Householder garments, flower garland, and mirror" },
      { itemHi: "गुरुदक्षिणा एवं मिष्ठान्न", itemEn: "Valuable Gurudakshina and sweets" }
    ],
    ahutis: {
      deitiesHi: "विश्वेदेवा, अग्नि एवं प्रजापति",
      deitiesEn: "Vishvedevas, Agni, and Prajapati",
      mantrasDescriptionHi: "दीक्षांत होम एवं समिधा-आहुतियाँ।"
    },
    mantra: {
      sanskrit: "स॒त्यं व॑द। ध॒र्मं च॑र। स्वा॒ध्या॒यान्मा प्र॑मदः।\nमा॒तृदे॑वो भव। पि॒तृदे॑वो भव। आ॒चा॒र्यदे॑वो भव। अ॒ति॒थिदे॑वो भव॥",
      iast: "satyáṃ vada | dhármaṃ cara | svādhyāyā́n mā́ pramadaḥ |\nmātṛ́-devo bhava | pitṛ́-devo bhava | ācā́rya-devo bhava | atithí-devo bhava ||",
      source: "तैत्तिरीयोपनिषद् १.११.१ (शिक्षावल्ली) / पारस्कर गृह्यसूत्र २.६",
      padarthaHi: [
        { word: "सत्यं वद", meaning: "जीवन में सदैव सत्य का सम्भाषण करो" },
        { word: "धर्मं चर", meaning: "अपने कर्तव्य व नीतिपरायण धर्म का निष्ठा से आचरण करो" },
        { word: "स्वाध्यायान्मा प्रमदः", meaning: "नित्य स्वाध्याय और ज्ञान-चिन्तन में कभी प्रमाद मत करो" },
        { word: "मातृदेवो भव", meaning: "जन्मदात्री माता को साक्षात् देवी तुल्य मानो" },
        { word: "पितृदेवो भव", meaning: "पालनकर्ता पिता का देवता तुल्य आदर करो" },
        { word: "आचार्यदेवो भव", meaning: "ज्ञानदाता गुरु को पूजनीय समझो" },
        { word: "अतिथिदेवो भव", meaning: "द्वार पर आए अतिथि का सादर सत्कार करो" }
      ],
      meaningHi: "सत्य बोलो। धर्म का आचरण करो। स्वाध्याय में कभी प्रमाद मत करो। माता को देवता मानो, पिता को देवता मानो, आचार्य को देवता मानो और अतिथि को देवता तुल्य सत्कार दो।"
    },
    vidhiSteps: [
      { stepHi: "अष्टकुंभ जल (आठ कलशों के सुगंधित जल) से पावन दीक्षांत स्नान", stepEn: "Purificatory convocation bath with water from eight sacred pots" },
      { stepHi: "ब्रह्मचर्य के वेश का त्याग कर राजसी वस्त्र, पादुका, छत्र व माला धारण", stepEn: "Discarding ascetic student robes to wear householder garments, sandals, umbrella, and garland" },
      { stepHi: "गुरु द्वारा तैत्तिरीयोपनिषद् के दीक्षांत उपदेश का वाचन", stepEn: "Guru delivering the immortal Taittiriya ethical convocation address" },
      { stepHi: "गुरु-दक्षिणा अर्पण कर गृह के लिए प्रस्थान", stepEn: "Offering final Gurudakshina and returning home as a respected 'Snataka'" }
    ],
    scientificRelevance: {
      hi: "यह संस्कार छात्र जीवन की तपस्या से सामाजिक व व्यावसायिक उत्तरदायित्वों में संक्रमण का मनोवैज्ञानिक सेतु (Psychological Transition) है। सुगंधित औषधीय जलों से स्नान संवेदी तंत्रिकाओं को ताज़गी देता है और तैत्तिरीयोपनिषद् की आचार-संहिता व्यक्ति के अंतःकरण में सामाजिक व नैतिक परिपक्वता को स्थायी रूप से स्थापित करती है।",
      en: "Psychological rite of passage: bridges theoretical academic mastery with real-world ethical stewardship, civic accountability, and family leadership.",
      ayurvedicSource: "तैत्तिरीयोपनिषद् शिक्षावल्ली एवं पारस्कर गृह्यसूत्र",
      modernCorrelation: "Ethical socialization, adult role transition, and psychological maturity."
    },
    authorities: [
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड २, कण्डिका ६", noteHi: "स्नान विधि, छत्र-पादुका धारण एवं दीक्षांत होम" },
      { sourceName: "तैत्तिरीयोपनिषद्", treatise: "शिक्षावल्ली, अनुवाक ११", noteHi: "वेदमनूच्याचार्योऽन्तेवासिनमनुशास्ति - सत्यं वद धर्मं चर" },
      { sourceName: "आश्वलायन गृह्यसूत्र", treatise: "अध्याय ३, खण्ड ८", noteHi: "समावर्तन स्नान एवं स्नातक उपाधि" }
    ]
  },
  {
    id: 15,
    slug: "vivaha",
    nameHi: "विवाह संस्कार",
    nameEn: "Vivaha (Sacred Matrimony) Samskara",
    titleTagHi: "पंचदश संस्कार • पाणिग्रहण व सप्तपदी",
    titleTagEn: "15th Rite • Panigrahana & The Seven Sacred Steps",
    stage: "grihastha-final",
    timingHi: "गृहस्थाश्रम में प्रवेश हेतु योग्य परिपक्व आयु",
    timingEn: "Upon attaining full maturity for Grihastha Ashram",
    grihyasutraRef: "पारस्कर गृह्यसूत्र १.४-८, आश्वलायन १.७, ऋग्वेद (१०.८५ विवाह सूक्त)",
    devata: "अग्नि, सूर्य, इन्द्र, सोम, भग, अर्यमा",
    shortDescHi: "सनातन धर्म की रीढ़। दो आत्माओं का पवित्र धर्म-बंधन, जिसमें पाणिग्रहण, लाजा होम, अश्मारोहण, ध्रुव दर्शन एवं सप्तपदी द्वारा जीवनपर्यंत साथ निभाने का संकल्प लिया जाता है।",
    shortDescEn: "The bedrock of Vedic civilization: solemn union of two souls around consecrated fire through hand-holding (Panigrahana) and Seven Sacred Steps (Saptapadi).",
    muhurta: {
      nakshatrasHi: "रोहिणी, मृगशिरा, मघा, उत्तराफाल्गुनी, हस्त, स्वाती, अनुराधा, मूल, उत्तराषाढा, उत्तराभाद्रपदा",
      nakshatrasEn: "Rohini, Mrigashira, Magha, Uttara Phalguni, Hasta, Swati, Anuradha, Mula, Uttara Ashadha, Uttara Bhadrapada",
      tithiHi: "द्वितीया, तृतीया, पंचमी, सप्तमी, दशमी, एकादशी, त्रयोदशी (शुक्ल पक्ष विशेष)",
      tithiEn: "Dvitiya, Tritiya, Panchami, Saptami, Dashami, Ekadashi, Trayodashi (especially Shukla Paksha)",
      idealTimingHi: "गोधूलि वेला अथवा शुभ लग्न काल।"
    },
    samagri: [
      { itemHi: "पवित्र अग्नि एवं समिधा", itemEn: "Sacred fire and consecrated wood" },
      { itemHi: "लाजा (धान की खील) एवं शिला (पाषाण)", itemEn: "Laja (parched paddy) and flat stone" },
      { itemHi: "सप्तपदी हेतु सात अन्न-पुंज (चावल)", itemEn: "Seven mounds of sacred rice grains" },
      { itemHi: "कलावा, सिंदूर, मंगलसूत्र, नारियल एवं फल", itemEn: "Sacred thread, vermilion, mangalsutra, coconut, fruits" }
    ],
    ahutis: {
      deitiesHi: "राष्ट्रभृत, जया, अभ्यातान, लाजा होम आहुतियाँ एवं अग्नि साक्ष्य",
      deitiesEn: "Rashtrabhrit, Jaya, Abhyatana, Laja Homa, and Agni witness",
      mantrasDescriptionHi: "अग्नि के समक्ष लाजा होम एवं सप्तपदी मन्त्रोच्चार।"
    },
    mantra: {
      sanskrit: "गृ॒भ्णामि॑ ते सौभग॒त्वाय॒ हस्तं॒ मया॒ पत्या॑ ज॒रद॑ष्टि॒र्यथासः॑।\nभगो॑ अ॒र्यमा स॑वि॒ता पुर॑न्धि॒र्मह्यं॑ त्वादु॒र्गा॒र्हप॑त्याय दे॒वाः॥",
      iast: "gṛbhṇā́mi te saubhagátvāya hástaṃ máyā pátyā jaradáṣṭir yáthā́saḥ |\nbhagó aryamā́ savitā́ purándhir máhyaṃ tvādur gā́rhapatyāya devā́ḥ ||",
      source: "ऋग्वेद १०.८५.३६ / पारस्कर गृह्यसूत्र १.६.३",
      padarthaHi: [
        { word: "सौभगत्वाय ते हस्तं गृभ्णामि", meaning: "उत्तम सौभाग्य, समृद्धि और आत्मिक ऐक्य के लिए मैं तुम्हारा हाथ पकड़ता हूँ" },
        { word: "मया पत्या जरदष्टिर्यथासः", meaning: "ताकि तुम मेरे साथ सुख-दुःख की सहभागिनी बनकर वृद्धावस्था तक स्वस्थ व सुखी रहो" },
        { word: "भगो अर्यमा सविता पुरन्धिः देवाः", meaning: "भग (ऐश्वर्य), अर्यमा (न्याय), सविता (सृजन) और पुरन्धि (पोषण) देवों ने" },
        { word: "मह्यं गार्हपत्याय त्वा अदुः", meaning: "गृहस्थाश्रम के पावन धर्म-पालन हेतु तुम्हें मुझे सौंपा है" }
      ],
      meaningHi: "हे कल्याणी! सौभाग्य की वृद्धि के लिए मैं तुम्हारा हाथ पकड़ता हूँ, ताकि तुम मेरे साथ वृद्धावस्था तक सुखपूर्वक रहो। भग, अर्यमा, सविता और पुरन्धि देवों ने तुम्हें गृहस्थ धर्म के पालन हेतु मुझे सौंपा है।"
    },
    vidhiSteps: [
      { stepHi: "कन्यादान एवं पाणिग्रहण (हाथ थामने का पवित्र संकल्प)", stepEn: "Kanyadana and Panigrahana: taking sacred vows holding hands" },
      { stepHi: "लाजा होम (अग्नि में खील की आहुति देकर भाई व पति की मंगलकामना)", stepEn: "Laja Homa: offering parched grains to Agni for prosperity and longevity" },
      { stepHi: "अश्मारोहण (पत्थर पर पैर रखकर विपत्तियों में अडिग रहने की शपथ)", stepEn: "Ashmarohana: stepping on a stone to symbolize steadfast unshakeability in trials" },
      { stepHi: "सप्तपदी (अग्नि के समक्ष सात वचनों के साथ सात पावन पग चलना)", stepEn: "Saptapadi: walking seven cosmic steps together for food, strength, wealth, happiness, progeny, seasons, and eternal friendship" },
      { stepHi: "ध्रुव-अरुन्धती दर्शन (ध्रुव तारे के समान निष्ठा और अरुन्धती के समान पातिव्रत्य)", stepEn: "Gazing at Polaris (Dhruva) and Arundhati stars symbolizing cosmic constancy" }
    ],
    scientificRelevance: {
      hi: "विवाह दो भिन्न अनुवांशिक कुलों (Genetic Lineages) का वैज्ञानिक संगम है, जिसके लिए सगोत्र/सप्रवर निषेध का विधान किया गया ताकि जेनेटिक विकारों से बचा जा सके। सप्तपदी के सात कदम पोषण, शारीरिक बल, आर्थिक संतुलन, मानसिक सामंजस्य, संतति, पर्यावरण-अनुकूलन और मित्रता का सर्वांगीण मनोवैज्ञानिक अनुबंध हैं। पवित्र अग्नि और मंत्रोच्चार अवचेतन मन में स्थायी न्यूरो-कमिटमेंट (Oxytocin bonding) बनाते हैं।",
      en: "Psychological and genetic contract: non-consanguineous marriage prevents recessive genetic disorders. The 7 steps address nutrition, physical vitality, wealth, shared joy, progeny, seasonal harmony, and lifelong companionship, building permanent oxytocinergic bonding.",
      ayurvedicSource: "चरक संहिता शारीरस्थानम् अ. ८ एवं मनुस्मृति ३.५",
      modernCorrelation: "Genetic diversity optimization, oxytocinergic pair-bonding, and social contract theory."
    },
    authorities: [
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड १, कण्डिका ४-८", noteHi: "लाजा होम, अश्मारोहण, पाणिग्रहण एवं सप्तपदी विधान" },
      { sourceName: "ऋग्वेद", treatise: "मण्डल १०, सूक्त ८५", noteHi: "सूर्या-सावित्री विवाह सूक्त - गृहस्थ धर्म की आधारशिला" },
      { sourceName: "आश्वलायन गृह्यसूत्र", treatise: "अध्याय १, खण्ड ७", noteHi: "अग्नि प्रदक्षिणा एवं ध्रुव दर्शन" }
    ]
  },
  {
    id: 16,
    slug: "antyeshti",
    nameHi: "अन्त्येष्टि संस्कार",
    nameEn: "Antyeshti (Final Transition) Samskara",
    titleTagHi: "षोडश संस्कार • अन्तिम महायज्ञ व पंचतत्त्व विलीनता",
    titleTagEn: "16th Rite • The Final Consecrated Offering",
    stage: "grihastha-final",
    timingHi: "जीवन के अवसान पर (मृत्यु के उपरांत सूर्यास्त से पूर्व श्रेयस्कर)",
    timingEn: "Upon the soul's departure from the physical vessel (preferably before sunset)",
    grihyasutraRef: "पारस्कर गृह्यसूत्र ३.१०, आश्वलायन ४.१-५, ऋग्वेद (१०.१६ अन्त्येष्टि सूक्त)",
    devata: "अग्नि (क्रव्याद व जातवेदा), यम, पितृगण, पंचमहाभूत",
    shortDescHi: "मानव देह का अंतिम यज्ञ। पंचमहाभूतों (पृथ्वी, जल, तेज, वायु, आकाश) से बने शरीर को पुनः पंचतत्त्वों में समर्पित कर जीवात्मा की सद्गति व मोक्ष की प्रार्थना।",
    shortDescEn: "The final homa: consigning the mortal frame of earth, water, fire, air, and ether back to nature, praying for the departed soul's liberation (Moksha).",
    muhurta: {
      nakshatrasHi: "मृत्यु का तात्कालिक काल (पञ्चक आदि का शास्त्रीय विचार व शांति विधान)",
      nakshatrasEn: "Immediate post-mortem time with Panchaka shanti rites if applicable",
      tithiHi: "तात्कालिक तिथि",
      tithiEn: "Immediate Tithi",
      idealTimingHi: "मृत्यु के पश्चात् यथाशीघ्र दिन के समय।"
    },
    samagri: [
      { itemHi: "चंदन काष्ठ, पलाश/आम्र समिधा एवं गोघृत", itemEn: "Sandalwood, palasha/mango wood, and cow ghee" },
      { itemHi: "तिल, जौ, कुश, तुलसी पत्र एवं गंगाजल", itemEn: "Sesame seeds, barley, kusha, tulsi leaves, holy water" },
      { itemHi: "नवीन श्वेत/रक्त वस्त्र (कफन) एवं मिट्टी का कलश", itemEn: "Fresh unstitched shroud cloth and earthen pot" },
      { itemHi: "कर्पूर, लोबान एवं गुग्गल", itemEn: "Camphor, frankincense, and guggulu" }
    ],
    ahutis: {
      deitiesHi: "अग्नि जातवेदा, कव्यवाहन, यम एवं पितृगण",
      deitiesEn: "Agni Jataveda, Kavyavahana, Yama, and Ancestors",
      mantrasDescriptionHi: "'ॐ अग्नये कव्यवाहनाय स्वाहा', 'ॐ सोमाय पितृमते स्वाहा' से आज्याहुतियाँ।"
    },
    mantra: {
      sanskrit: "सूर्यं॒ चक्षु॑र्गच्छतु॒ वात॑मा॒त्मा द्यां च॑ गच्छ पृथि॒वीं च॒ धर्म॑णा।\nअ॒पो वा॑ गच्छ॒ यदि॒ तत्र॑ ते हि॒तमोष॑धीषु॒ प्रति॑ तिष्ठा॒ शरी॑रैः॥",
      iast: "sū́ryaṃ cákṣur gacchatu vā́tam ātmā́ dyā́ṃ ca gaccha pṛthivī́ṃ ca dhármaṇā |\napó vā gaccha yádi tátra te hítam óṣadhīṣu práti tiṣṭhā śarī́raiḥ ||",
      source: "ऋग्वेद १०.१६.३ / पारस्कर गृह्यसूत्र ३.१०",
      padarthaHi: [
        { word: "सूर्यम् चक्षुर्गच्छतु", meaning: "तुम्हारी दृष्टि सूर्य के प्रकाश में विलीन हो" },
        { word: "वातमात्मा (प्राणः) गच्छतु", meaning: "तुम्हारा प्राण वायु के अनन्त प्रवाह में समाहित हो" },
        { word: "द्यां च गच्छ पृथिवीं च धर्मणा", meaning: "तुम्हारे सत्कर्म आकाश और पृथ्वी के कल्याण में व्याप्त हों" },
        { word: "अपो वा गच्छ यदि तत्र ते हितम्", meaning: "तुम्हारा जलीय तत्त्व पवित्र जलों को प्राप्त हो" },
        { word: "शरीरैः ओषधीषु प्रति तिष्ठा", meaning: "तुम्हारा पार्थिव शरीर औषधियों और वनस्पतियों की उर्वरता बनकर प्रकृति को नवजीवन दे" }
      ],
      meaningHi: "हे जीवात्मा! तुम्हारी आँखें सूर्य में, तुम्हारा प्राण वायु में, तुम्हारा धर्म आकाश व पृथ्वी में विलीन हो। तुम्हारा जल तत्त्व जलों में जाए और तुम्हारा पार्थिव शरीर औषधियों व वनस्पतियों को पोषित करे।"
    },
    vidhiSteps: [
      { stepHi: "पार्थिव शरीर का गंगाजल व कुश से शुद्ध स्नान, चन्दन लेप व नवीन कफन", stepEn: "Purificatory bathing with holy water, sandalwood paste, and unstitched shroud" },
      { stepHi: "शवयात्रा में 'राम नाम सत्य है' और 'ॐ' का सतत कीर्तन", stepEn: "Chanting the eternal Divine name throughout the funeral procession" },
      { stepHi: "चिता में अग्नि-स्थापन (मुखाग्नि) एवं वैदिक मन्त्रोच्चार", stepEn: "Offering the sacred fire (Mukhagni) accompanied by Vedic verses" },
      { stepHi: "कपाल क्रिया एवं भस्म संचयन (अस्थि विसर्जन पावन तीर्थ में)", stepEn: "Kapala kriya and collecting sanctified ashes for immersion in sacred rivers" },
      { stepHi: "दशगात्र, एकादशाह, द्वादशाह एवं त्रयोदशी श्राद्ध-तर्पण", stepEn: "Post-cremation 13-day Shraddha and Tarpan rites for the soul's peace" }
    ],
    scientificRelevance: {
      hi: "अन्त्येष्टि संस्कार पार्थिव देह का अंतिम यज्ञ है। अग्निदाह से मृत शरीर के समस्त रोगाणु व बैक्टीरिया उच्च तापमान पर तुरंत नष्ट हो जाते हैं, जिससे महामारियों का प्रसार रुकता है। अस्थि भस्म नदियों में जाकर प्राकृतिक कैल्शियम व खनिजों के रूप में जल-पारिस्थितिकी (Aquatic Ecology) को समृद्ध बनाती है। परिजनों के लिए यह दृश्य शोक मुक्ति और अनित्यता के बोध (Psychological Grief Resolution) का सशक्त माध्यम है।",
      en: "Hygienic dissolution of biological mass through cremation prevents epidemics. Mineral ash enriches aquatic ecosystems, while the ceremonial closure provides decisive psychological grief resolution for the bereaved family.",
      ayurvedicSource: "शतपथ ब्राह्मण १२.५.२ एवं पारस्कर गृह्यसूत्र ३.१०",
      modernCorrelation: "Epidemiological hygiene, aquatic mineral recycling, and psychological grief closure."
    },
    authorities: [
      { sourceName: "पारस्कर गृह्यसूत्र", treatise: "काण्ड ३, कण्डिका १०", noteHi: "अन्त्येष्टि विधान, चिता निर्माण व भस्म संचयन" },
      { sourceName: "ऋग्वेद", treatise: "मण्डल १०, सूक्त १६", noteHi: "अन्त्येष्टि सूक्त - पंचमहाभूतों में विलीनता की प्रार्थना" },
      { sourceName: "आश्वलायन गृह्यसूत्र", treatise: "अध्याय ४, खण्ड १-५", noteHi: "पितृमेध, अस्थि संचयन एवं शान्ति कर्म" }
    ]
  }
];

export function getSamskaraBySlug(slug) {
  if (!slug) return null;
  const s = String(slug).toLowerCase().trim();
  return SHODASHA_SAMSKARAS_LIST.find((item) => item.slug === s || String(item.id) === s);
}
