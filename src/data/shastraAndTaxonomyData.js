// Canonical Taxonomy, Shastra & Indic Knowledge Systems Data
// Verified against Authentic Portals:
// 1. Vedic Heritage Portal (IGNCA / Ministry of Culture)
// 2. WisdomLib (Darshana, Vastu, Shastra, Sanskrit)
// 3. Gita Press Gorakhpur
// 4. Bhaktilok.in
// 5. Digital South Asia Library (DSAL) / Sanskrit Lexicon
// 6. Muktabodha Indological Research Institute
// 7. Chaukhamba Sanskrit Pratishthan
// 8. National Mission for Manuscripts (NAMAMI)

export const EXPANDED_SHASTRA_CATEGORIES_DATA = {
  // 1. VASTU SHASTRA (वास्तु शास्त्र)
  vastu: {
    id: "vastu",
    slug: "vastu",
    name: "वास्तु शास्त्र",
    enName: "Vastu Shastra (Vedic Architecture)",
    eyebrow: "VEDA LIBRARY • स्थापत्य वेद",
    description: "मानसार, मयमत, विश्वकर्मा प्रकाश, वास्तु पुरुष मंडल, पंचमहाभूत संतुलन, प्रासाद एवं मंदिर स्थापत्य।",
    detailedDescription: "मानसार, मयमत, विश्वकर्मा प्रकाश एवं बृहत्संहिता पर आधारित वैदिक स्थापत्य, नगर योजना, दिङ्निर्णय, गृह रचना एवं मंदिर निर्माण विज्ञान का प्रामाणिक संग्रह।",
    quickStats: "मानसार (७० अध्याय) • मयमत (३६ अध्याय) • विश्वकर्मा प्रकाश • ८१ पद मंडल",
    exploreBy: "Manasara · Mayamata · Vishvakarma Prakasha · Vastu Purusha · Mandir Vastu · Griha Vastu",
    primaryCta: "Explore Vastu Texts →",
    secondaryCta: "Browse Architecture Treatises →",
    introHeading: "वैदिक स्थापत्य एवं ऊर्जा विज्ञान",
    introText: "वास्तुशास्त्रं प्रवक्ष्यामि लोकानां हितकाम्यया — समस्त मानव जाति के कल्याण और प्रकृति के पंचमहाभूतों के साथ सामंजस्य स्थापित करने हेतु महर्षि मानसार, मयमुनि एवं विश्वकर्मा ने वास्तु शास्त्र की रचना की।",
    subCategories: [
      {
        id: "manasara",
        slug: "manasara",
        name: "मानसार शिल्पशास्त्र",
        enName: "Manasara Shilpa Shastra",
        desc: "७० अध्यायों का प्राचीनतम स्थापत्य महाग्रंथ — विमान, गोपुरम, स्तम्भ, रथ, प्रासाद एवं स्थपति लक्षण।",
        stats: "७० अध्याय • स्थापत्य कोष",
        imageKey: "cat-vastu-shastra.jpg"
      },
      {
        id: "mayamata",
        slug: "mayamata",
        name: "मयमतम् वास्तुशास्त्र",
        enName: "Mayamata Vastu Shastra",
        desc: "मयमुनि प्रणीत द्रविड स्थापत्य एवं नगर-ग्राम-देवालय निर्माण का प्रामाणिक दक्षिण भारतीय वास्तु ग्रंथ।",
        stats: "३६ अध्याय • द्रविड प्रासाद",
        imageKey: "cat-vastu-shastra.jpg"
      },
      {
        id: "vishvakarma-prakasha",
        slug: "vishvakarma-prakasha",
        name: "विश्वकर्मा प्रकाश",
        enName: "Vishvakarma Prakasha",
        desc: "देवशिल्पी विश्वकर्मा प्रणीत उत्तर भारतीय नागर वास्तु — आय-व्यय साधन, दिग्निर्णय, गृहप्रवेश एवं शालिग्राम परीक्षा।",
        stats: "१३ अध्याय • आय-साधन",
        imageKey: "card-vastu.jpg"
      },
      {
        id: "vastu-purusha",
        slug: "vastu-purusha",
        name: "वास्तु पुरुष मंडल",
        enName: "Vastu Purusha Mandala",
        desc: "८१ पद (परमशायिक) व ६४ पद (मण्डूक) ग्रिड, मर्मस्थान एवं ४५ अधिष्ठाता देवता।",
        stats: "८१ व ६४ पद ग्रिड",
        imageKey: "card-vastu.jpg"
      },
      {
        id: "griha-vastu",
        slug: "griha-vastu",
        name: "गृह वास्तु एवं दिशा विज्ञान",
        enName: "Domestic Vastu Principles",
        desc: "ईशान (जल), आग्नेय (अग्नि), नैऋत्य (पृथ्वी), वायव्य (वायु) एवं ब्रह्मस्थान का ऊर्जा संतुलन।",
        stats: "१६ दिशाएँ • पंचभूत",
        imageKey: "card-vastu.jpg"
      },
      {
        id: "mandir-vastu",
        slug: "mandir-vastu",
        name: "मंदिर स्थापत्य व प्रासाद लक्षण",
        enName: "Temple Architecture & Vimana",
        desc: "नागर, द्रविड़ एवं वेसर शैली — गर्भगृह, शिखर, मण्डप, गोपुरम, अधिष्ठान एवं आमलक विज्ञान।",
        stats: "प्रासाद विधान",
        imageKey: "banner-temple-ghat.jpg"
      }
    ],
    topics: ["मानसार", "मयमत", "विश्वकर्मा प्रकाश", "वास्तु पुरुष मंडल", "ब्रह्मस्थान", "नागर शैली", "द्रविड़ शैली", "ईशान कोण", "आय-व्यय साधन"],
    featuredKnowledge: [
      {
        id: "manasara-sthapati",
        title: "मानसार में स्थापत्य चतुष्टय",
        enTitle: "The Four Architects in Manasara",
        type: "Vastu • Manasara",
        desc: "स्थपति, सूत्रग्राही, तक्षक और वर्धकी — प्राचीन भारतीय शिल्पकारों का श्रेणी विभाजन।",
        subjectSlug: "manasara",
        articleSlug: "manasara-shilpa"
      },
      {
        id: "vastu-purusha-tattva",
        title: "वास्तु पुरुष मंडल का तात्विक रहस्य",
        enTitle: "Secret of Vastu Purusha",
        type: "Vastu • Mandala",
        desc: "८१ पदों में ४५ देवताओं की अवस्थिति और चुंबकीय ऊर्जा क्षेत्रों का आध्यात्मिक मानचित्र।",
        subjectSlug: "vastu-purusha",
        articleSlug: "vastu-purusha-mandala"
      }
    ],
    faqs: [
      {
        q: "मानसार एवं मयमत में मुख्य अंतर क्या है?",
        a: "मानसार अखिल भारतीय व्यापक वास्तु महाकोश है जिसमें ७० अध्यायों में मूर्तिकला, नगर नियोजन, रथ और प्रासादों का विवरण है; जबकि मयमत मयमुनि प्रणीत प्रमुख रूप से दक्षिण भारतीय द्रविड मंदिर एवं नगर स्थापत्य का आधारभूत ग्रंथ है।"
      },
      {
        q: "विश्वकर्मा प्रकाश में 'आय-साधन' का क्या अर्थ है?",
        a: "विश्वकर्मा प्रकाश में भवन निर्माण से पूर्व ध्वज, धूम्र, सिंह, श्वान, वृष, खर, गज और काक — इन आठ आयों (आय-व्यय अष्टक) के गणितीय आकलन द्वारा शुभत्व व ऊर्जा संतुलन सुनिश्चित किया जाता है।"
      }
    ]
  },

  // 2. SACRED TIRTHAS (तीर्थ एवं पावन धाम)
  tirtha: {
    id: "tirtha",
    slug: "tirtha",
    name: "तीर्थ एवं पावन धाम",
    enName: "Sacred Tirthas & Geography",
    eyebrow: "VEDA LIBRARY • पौराणिक पावन भूगोल",
    description: "चार महाधाम, द्वादश ज्योतिर्लिंग, ५२ महाशक्तिपीठ एवं मोक्षदायिनी सप्तपुरियाँ — प्रामाणिक पौराणिक संदर्भ सहित।",
    detailedDescription: "शिव पुराण, देवीभागवत महापुराण, स्कंद पुराण, पद्म पुराण एवं महाभारत के तीर्थयात्रा पर्व पर आधारित भारतीय पावन भूगोल, आत्म-मुक्ति स्थल एवं महात्म्य।",
    quickStats: "४ महाधाम • १२ ज्योतिर्लिंग • ५२ शक्तिपीठ • ७ सप्तपुरियाँ",
    exploreBy: "Char Dham · Jyotirlinga · Shaktipeetha · Saptapuri · Puranic Citations",
    primaryCta: "Explore Sacred Tirthas →",
    secondaryCta: "Browse Tirtha Mahatmya →",
    introHeading: "तीर्थ — आत्म-शुद्धि के पावन तट",
    introText: "तरन्ति पापादिकं येन तत् तीर्थम् — जिसके द्वारा मनुष्य अज्ञान, भवसागर और पापों को पार कर जाता है, वही तीर्थ है। भारत के तीर्थ चेतना के जीवंत केंद्र हैं।",
    subCategories: [
      {
        id: "char-dham",
        slug: "char-dham",
        name: "चार महाधाम",
        enName: "The Four Great Dhams",
        desc: "बद्रीनाथ (उत्तर), द्वारका (पश्चिम), जगन्नाथ पुरी (पूर्व) एवं रामेश्वरम (दक्षिण) — स्कन्द व पद्म पुराण संदर्भ।",
        stats: "४ चतुर्धाम",
        imageKey: "banner-temple-ghat.jpg"
      },
      {
        id: "jyotirlinga",
        slug: "jyotirlinga",
        name: "द्वादश ज्योतिर्लिंग",
        enName: "12 Sacred Jyotirlingas",
        desc: "सौराष्ट्रे सोमनाथं च श्रीशैले मल्लिकार्जुनम्... — शिवपुराण कोटिरुद्र संहिता १.२१-२४ सम्मत १२ स्वयंभू ज्योतिर्लिंग।",
        stats: "१२ ज्योतिर्लिंग",
        imageKey: "deity-shiva.jpg"
      },
      {
        id: "shaktipeetha",
        slug: "shaktipeetha",
        name: "५२ महाशक्तिपीठ",
        enName: "52 Sacred Shaktipeethas",
        desc: "कामाख्या, कालीघाट, हिंगलाज, तारापीठ, ज्वालामुखी आदि — देवीभागवत ७.३० व कालिका पुराण सम्मत पावन पीठ।",
        stats: "५२ शक्तिपीठ",
        imageKey: "deity-durga.jpg"
      },
      {
        id: "saptapuri",
        slug: "saptapuri",
        name: "मोक्षदायिनी सप्तपुरियाँ",
        enName: "The 7 Moksha-Giving Cities",
        desc: "अयोध्या, मथुरा, माया (हरिद्वार), काशी, कांची, अवंतिका (उज्जैन) व द्वारावती — गरुड़ पुराण २.४९ संदर्भ।",
        stats: "७ मोक्ष पुरियाँ",
        imageKey: "banner-kashi-ghat.png"
      }
    ],
    topics: ["बद्रीनाथ", "रामेश्वरम", "जगन्नाथ पुरी", "द्वारका", "सोमनाथ", "काशी विश्वनाथ", "कामाख्या", "अयोध्या", "महाकालेश्वर"],
    featuredKnowledge: [
      {
        id: "jyotirlinga-stotram",
        title: "द्वादश ज्योतिर्लिंग स्तोत्र एवं पौराणिक प्रमाण",
        enTitle: "12 Jyotirlingas Puranic Pramana",
        type: "Tirtha • Shiva Purana",
        desc: "शिव पुराण कोटिरुद्र संहिता में वर्णित द्वादश ज्योतिर्लिंगों की भौगोलिक स्थिति व फलश्रुति।",
        subjectSlug: "jyotirlinga",
        articleSlug: "dvadasha-jyotirlinga"
      },
      {
        id: "shaktipeetha-darshan",
        title: "५२ शक्तिपीठों का प्राकट्य एवं तंत्र रहस्य",
        enTitle: "52 Shaktipeethas in Devi Bhagavata",
        type: "Tirtha • Devi Bhagavata",
        desc: "सती के पावन अंगों के पतन स्थल एवं भैरव-शक्ति युगल का तांत्रिक महत्व।",
        subjectSlug: "shaktipeetha",
        articleSlug: "shaktipeetha-darshan"
      }
    ],
    faqs: [
      {
        q: "द्वादश ज्योतिर्लिंगों का प्रामाणिक श्लोक क्या है?",
        a: "शिव पुराण कोटिरुद्र संहिता (१.२१-२४): 'सौराष्ट्रे सोमनाथं च श्रीशैले मल्लिकार्जुनम् । उज्जयिन्यां महाकालमोंकारममलेश्वरम् ॥ परल्यां वैद्यनाथं च डाकिन्यां भीमशङ्करम् । सेतुबन्धे तु रामेशं नागेशं दारुकावने ॥ वाराणस्यां तु विश्वेशं त्र्यम्बकं गौतमीतटे । हिमालये तु केदारं घुश्मेशं च शिवालये ॥'"
      },
      {
        q: "मोक्षदायिनी सप्तपुरियाँ कौन सी हैं?",
        a: "गरुड़ पुराण (प्रेतकल्प २.४९): 'अयोध्या मथुरा माया काशी काञ्ची अवन्तिका । पुरी द्वारावती चैव सप्तैता मोक्षदायिकाः ॥' — अयोध्या, मथुरा, माया (हरिद्वार), काशी, कांचीपुरम, अवंतिका (उज्जैन) और द्वारिका।"
      }
    ]
  },

  // 3. TRADITIONAL KNOWLEDGE (पारंपरिक ज्ञान व विज्ञान)
  "traditional-knowledge": {
    id: "traditional-knowledge",
    slug: "traditional-knowledge",
    name: "पारंपरिक ज्ञान व विज्ञान",
    enName: "Indic Knowledge Systems (IKS)",
    eyebrow: "VEDA LIBRARY • भारतीय वैज्ञानिक परंपरा",
    description: "आयुर्वेद (चरक, सुश्रुत, अष्टांग हृदय), गांधर्ववेद, धनुर्वेद, शुल्ब सूत्र एवं वृक्षायुर्वेद का संपूर्ण प्रामाणिक संकलन।",
    detailedDescription: "ऋग्वेद से लेकर चरक-सुश्रुत तक भारत के समृद्ध वैज्ञानिक चिंतन, चिकित्सा, संगीत, अस्त्र-शस्त्र, ज्यामिति एवं पर्यावरण विज्ञान का विशद संग्रह।",
    quickStats: "बृहत्त्रयी आयुर्वेद • गांधर्ववेद • धनुर्वेद • शुल्ब सूत्र ज्यामिति",
    exploreBy: "Charaka Samhita · Sushruta Samhita · Ashtanga Hridaya · Gandharvaveda · Dhanurveda · Shulba Sutras",
    primaryCta: "Explore Indic Sciences →",
    secondaryCta: "Browse IKS Heritage →",
    introHeading: "भारतीय ज्ञान परंपरा — समग्र विज्ञान",
    introText: "ज्ञानं विज्ञानसहितं यज्ज्ञात्वा मोक्ष्यसेऽशुभात् — ज्ञान वह है जो प्रत्यक्ष विज्ञान और शास्त्रीय अनुभव से पुष्ट हो। प्राचीन भारत ने चिकित्सा, गणित, खगोल और कला के क्षेत्र में शाश्वत योगदान दिया है।",
    subCategories: [
      {
        id: "ayurveda-shastra",
        slug: "ayurveda-shastra",
        name: "आयुर्वेद — बृहत्त्रयी",
        enName: "Ayurveda — Brihat-Trayi",
        desc: "चरक संहिता (कायचिकित्सा), सुश्रुत संहिता (शल्यतंत्र) एवं अष्टांग हृदय (वाग्भट) — त्रिदोष व अष्टांग आयुर्वेद।",
        stats: "चरक • सुश्रुत • वाग्भट",
        imageKey: "cat-ayurveda-health.jpg"
      },
      {
        id: "gandharvaveda",
        slug: "gandharvaveda",
        name: "गांधर्ववेद — संगीत व नाट्य",
        enName: "Gandharvaveda (Aesthetics & Music)",
        desc: "सामवेद का उपवेद — भरतमुनि प्रणीत नाट्यशास्त्र, शारङ्गदेव संगीतरत्नाकर, स्वर, ग्राम, मूर्च्छना व रस सिद्धांत।",
        stats: "सामगान • रस सिद्धांत",
        imageKey: "banner-articles-hero.jpg"
      },
      {
        id: "dhanurveda",
        slug: "dhanurveda",
        name: "धनुर्वेद — अस्त्र-शस्त्र विज्ञान",
        enName: "Dhanurveda (Martial Sciences)",
        desc: "यजुर्वेद का उपवेद — वसिष्ठ व सदाशिव धनुर्वेद, चातुर्विध्य अस्त्र-शस्त्र (मुक्त, अमुक्त), पादसंधान व व्यूहरचना।",
        stats: "४ अस्त्र वर्ग • व्यूहरचना",
        imageKey: "card-dharmasutra.jpg"
      },
      {
        id: "shulba-geometry",
        slug: "shulba-geometry",
        name: "शुल्ब सूत्र — यज्ञवेदी ज्यामिति",
        enName: "Shulba Sutra Geometry",
        desc: "बौधायन, आपस्तम्ब एवं कात्यायन शुल्ब सूत्र — विश्व का प्रथम बौधायन प्रमेय (पाइथागोरस पूर्व) व वेदी रचना।",
        stats: "बौधायन प्रमेय • श्येनचिति",
        imageKey: "card-shrautasutra.jpg"
      },
      {
        id: "vrikshayurveda",
        slug: "vrikshayurveda",
        name: "वृक्षायुर्वेद — पादप विज्ञान",
        enName: "Vrikshayurveda (Botany)",
        desc: "सुरपाल प्रणीत वृक्षायुर्वेद — औषधीय पादप संवर्धन, कुणपजल (जैव उर्वरक) एवं प्राचीन वनस्पति शास्त्र।",
        stats: "पादप चिकित्सा • जैव उर्वरक",
        imageKey: "cat-ayurveda-health.jpg"
      }
    ],
    topics: ["चरक संहिता", "सुश्रुत संहिता", "अष्टांग हृदय", "नाट्यशास्त्र", "गांधर्ववेद", "धनुर्वेद", "बौधायन प्रमेय", "श्येनचिति", "वृक्षायुर्वेद"],
    featuredKnowledge: [
      {
        id: "brihattrayi-tattva",
        title: "आयुर्वेद की बृहत्त्रयी — चरक, सुश्रुत, वाग्भट",
        enTitle: "Brihat-Trayi of Ayurveda",
        type: "IKS • Ayurveda",
        desc: "कायचिकित्सा से लेकर प्लास्टिक सर्जरी और अष्टांग हृदय तक का कालजयी ज्ञानकोश।",
        subjectSlug: "ayurveda-shastra",
        articleSlug: "brihattrayi-ayurveda"
      },
      {
        id: "baudhayana-shulba",
        title: "बौधायन शुल्ब सूत्र एवं यज्ञवेदी ज्यामिति",
        enTitle: "Baudhayana Theorem in Shulba Sutras",
        type: "IKS • Mathematics",
        desc: "दीर्घचतुरस्रस्याक्ष्णया रज्जुः — वैदिक वेदी निर्माण में त्रिकोणमिति और ज्यामिति का अद्भुत उपयोग।",
        subjectSlug: "shulba-geometry",
        articleSlug: "baudhayana-geometry"
      }
    ],
    faqs: [
      {
        q: "आयुर्वेद की 'बृहत्त्रयी' में कौन से तीन ग्रंथ आते हैं?",
        a: "१. महर्षि चरक प्रणीत 'चरक संहिता' (कायचिकित्सा प्रधान), २. महर्षि सुश्रुत प्रणीत 'सुश्रुत संहिता' (शल्यचिकित्सा प्रधान), और ३. आचार्य वाग्भट प्रणीत 'अष्टांग हृदय' (समग्र अष्टांग आयुर्वेद का पद्यमय सार)।"
      },
      {
        q: "बौधायन प्रमेय का मूल शुल्ब सूत्र क्या है?",
        a: "बौधायन शुल्ब सूत्र (१.४८): 'दीर्घचतुरस्रस्याक्ष्णया रज्जुः पार्श्वमानी तिर्यङ्मानी च यत्पृथग्भूते कुरुतस्तदुभयं करोति ॥' — आयत के विकर्ण की रस्सी से बना वर्ग उसकी लंबाई और चौड़ाई पर बनी रस्सियों के वर्गों के योग के बराबर होता है।"
      }
    ]
  },

  // 4. BRAHMANA TEXTS (ब्राह्मण ग्रंथ)
  brahmana: {
    id: "brahmana",
    slug: "brahmana",
    name: "ब्राह्मण ग्रंथ",
    enName: "Brahmana Literature",
    eyebrow: "VEDA LIBRARY • वैदिक कर्म एवं यज्ञ मीमांसा",
    description: "शतपथ, ऐतरेय, तैत्तिरीय, ताण्ड्य एवं गोपथ ब्राह्मण — वेदों के विधि, अर्थवाद एवं यज्ञीय रहस्य का महासागर।",
    detailedDescription: "चारों वेदों की संहिताओं के गूढ़ यज्ञीय, दार्शनिक और आख्यानात्मक अंशों की प्रामाणिक व्याख्या प्रस्तुत करने वाले ब्राह्मण ग्रंथ। वैदिक हेरिटेज पोर्टल (IGNCA) सम्मत संकलन।",
    quickStats: "शतपथ (१०० अध्याय) • ऐतरेय (४० अध्याय) • तैत्तिरीय • ताण्ड्य • गोपथ",
    exploreBy: "Shatapatha · Aitareya · Taittiriya · Tandya · Gopatha",
    primaryCta: "Explore Brahmana Texts →",
    secondaryCta: "Browse Liturgical Treatises →",
    introHeading: "ब्राह्मण साहित्य — वेदों की कर्म-मीमांसा",
    introText: "ब्रह्म वै यज्ञः तस्य व्याख्यानानि ब्राह्मणानि — यज्ञ और वैदिक मंत्रों के तात्विक एवं व्यावहारिक विधान की प्रामाणिक व्याख्या करने वाले ग्रंथ ब्राह्मण कहलाते हैं।",
    subCategories: [
      {
        id: "shatapatha-brahmana",
        slug: "shatapatha-brahmana",
        name: "शतपथ ब्राह्मण",
        enName: "Shatapatha Brahmana",
        desc: "शुक्ल यजुर्वेद का विराट ग्रंथ — १०० अध्याय, १४ काण्ड, अश्वमेध, राजसूय, विदेह माधव आख्यान व बृहदारण्यक।",
        stats: "१०० अध्याय • १४ काण्ड",
        imageKey: "card-brahmana.jpg"
      },
      {
        id: "aitareya-brahmana",
        slug: "aitareya-brahmana",
        name: "ऐतरेय ब्राह्मण",
        enName: "Aitareya Brahmana",
        desc: "ऋग्वेद का प्रमुख ब्राह्मण — महीदास ऐतरेय, ४० अध्याय, ८ पंचिका, सोमयाग, राज्याभिषेक व शुनःशेप आख्यान।",
        stats: "४० अध्याय • ८ पंचिका",
        imageKey: "card-brahmana.jpg"
      },
      {
        id: "taittiriya-brahmana",
        slug: "taittiriya-brahmana",
        name: "तैत्तिरीय ब्राह्मण",
        enName: "Taittiriya Brahmana",
        desc: "कृष्ण यजुर्वेद का ब्राह्मण — ३ काण्ड, नक्षत्र याग, सौत्रामणि, नचिकेतोपाख्यान एवं आहुति विज्ञान।",
        stats: "३ काण्ड • नक्षत्र विधान",
        imageKey: "card-brahmana.jpg"
      },
      {
        id: "tandya-panchavimsha",
        slug: "tandya-panchavimsha",
        name: "ताण्ड्य (पंचविंश) ब्राह्मण",
        enName: "Tandya (Panchavimsha) Brahmana",
        desc: "सामवेद का प्रौढ़ ब्राह्मण — २५ प्रपाठक, व्रात्यस्तोम याग, सामगान स्तोम एवं उद्गातृ कर्म।",
        stats: "२५ प्रपाठक • सामगान",
        imageKey: "card-brahmana.jpg"
      },
      {
        id: "gopatha-brahmana",
        slug: "gopatha-brahmana",
        name: "गोपथ ब्राह्मण",
        enName: "Gopatha Brahmana",
        desc: "अथर्ववेद का एकमात्र उपलब्ध ब्राह्मण — पूर्व गोपथ (५ प्रपाठक) व उत्तर गोपथ (६ प्रपाठक), ॐकार व ब्रह्मत्व।",
        stats: "११ प्रपाठक • ब्रह्मवेद",
        imageKey: "card-brahmana.jpg"
      }
    ],
    topics: ["शतपथ ब्राह्मण", "ऐतरेय ब्राह्मण", "तैत्तिरीय ब्राह्मण", "ताण्ड्य ब्राह्मण", "गोपथ ब्राह्मण", "विदेह माधव", "शुनःशेप", "अश्वमेध"],
    featuredKnowledge: [
      {
        id: "shatapatha-vijnana",
        title: "शतपथ ब्राह्मण का ब्रह्मांडीय यज्ञ दर्शन",
        enTitle: "Cosmic Yajna in Shatapatha Brahmana",
        type: "Brahmana • Shukla Yajurveda",
        desc: "अग्निचयन और प्रजापति के विराट स्वरूप का तात्विक निरूपण।",
        subjectSlug: "shatapatha-brahmana",
        articleSlug: "shatapatha-brahmana-darshan"
      }
    ],
    faqs: [
      {
        q: "शतपथ ब्राह्मण को शतपथ क्यों कहा जाता है?",
        a: "इसमें कुल १०० अध्याय (प्रपाठक) हैं, इसलिए इसे 'शतपथ' (सौ मार्गों वाला ग्रंथ) कहा जाता है। यह शुक्ल यजुर्वेद की माध्यन्दिन शाखा का सर्वाधिक विस्तृत ब्राह्मण है।"
      }
    ]
  },

  // 5. ARANYAKA TEXTS (आरण्यक ग्रंथ)
  aranyaka: {
    id: "aranyaka",
    slug: "aranyaka",
    name: "आरण्यक ग्रंथ",
    enName: "Aranyaka Literature",
    eyebrow: "VEDA LIBRARY • वानप्रस्थ एवं गूढ़ चिंतन",
    description: "ऐतरेय, तैत्तिरीय, बृहदारण्यक एवं शांखायन आरण्यक — कर्मकांड से ज्ञानकांड (उपनिषद) की ओर संक्रमण।",
    detailedDescription: "अरण्य (एकांत तपोवन) में वानप्रस्थी ऋषियों द्वारा अध्ययन किए जाने वाले गूढ़ रहस्यमयी एवं दार्शनिक ग्रंथ। प्राणविद्या, उक्थ एवं आत्म-चिंतन का मूल।",
    quickStats: "ऐतरेय • तैत्तिरीय • बृहदारण्यक • शांखायन",
    exploreBy: "Aitareya Aranyaka · Taittiriya Aranyaka · Brihadaranyaka · Shankhayana",
    primaryCta: "Explore Aranyakas →",
    secondaryCta: "Browse Forest Treatises →",
    introHeading: "आरण्यक — तपोवन का चिंतन",
    introText: "अरण्येऽधीयमानत्वादारण्यकमितीर्यते — वन में अध्ययन किए जाने के कारण इन्हें आरण्यक कहा जाता है। ये कर्मकांडीय यज्ञों के आंतरिक, मानसिक और तात्विक रूपांतरण का मार्ग हैं।",
    subCategories: [
      {
        id: "aitareya-aranyaka",
        slug: "aitareya-aranyaka",
        name: "ऐतरेय आरण्यक",
        enName: "Aitareya Aranyaka",
        desc: "ऋग्वेद का आरण्यक — ५ भाग, महाव्रत, प्राणविद्या, उक्थ उपासना एवं द्वितीय आरण्यक में ऐतरेयोपनिषद।",
        stats: "५ आरण्यक • प्राणविद्या",
        imageKey: "card-aranyaka.jpg"
      },
      {
        id: "taittiriya-aranyaka",
        slug: "taittiriya-aranyaka",
        name: "तैत्तिरीय आरण्यक",
        enName: "Taittiriya Aranyaka",
        desc: "कृष्ण यजुर्वेद का आरण्यक — १० प्रपाठक, आरुण केतुक अग्नि, महाप्रपाठक व तैत्तिरीयोपनिषद।",
        stats: "१० प्रपाठक",
        imageKey: "card-aranyaka.jpg"
      },
      {
        id: "brihadaranyaka",
        slug: "brihadaranyaka",
        name: "बृहदारण्यक",
        enName: "Brihadaranyaka",
        desc: "शुक्ल यजुर्वेद शतपथ ब्राह्मण का १४वां काण्ड — याज्ञवल्क्य-मैत्रेयी संवाद व 'असतो मा सद्गमय' का उद्घोष।",
        stats: "६ प्रपाठक • विराट् दर्शन",
        imageKey: "card-aranyaka.jpg"
      },
      {
        id: "shankhayana-aranyaka",
        slug: "shankhayana-aranyaka",
        name: "शांखायन (कौषीतकि) आरण्यक",
        enName: "Shankhayana (Kaushitaki) Aranyaka",
        desc: "ऋग्वेद की कौषीतकि शाखा का आरण्यक — १५ अध्याय, अंतर्यज्ञ, प्राणोपासना एवं कौषीतकि उपनिषद।",
        stats: "१५ अध्याय • अंतर्यज्ञ",
        imageKey: "card-aranyaka.jpg"
      }
    ],
    topics: ["ऐतरेय आरण्यक", "तैत्तिरीय आरण्यक", "बृहदारण्यक", "शांखायन आरण्यक", "प्राणविद्या", "उक्थ", "अंतर्यज्ञ"],
    featuredKnowledge: [
      {
        id: "antaryajna-tattva",
        title: "आरण्यकों में बाह्य यज्ञ का अंतर्यज्ञ में रूपांतरण",
        enTitle: "Internalized Yajna in Aranyakas",
        type: "Aranyaka • Philosophy",
        desc: "प्राण, श्वास और चित्त की आहुतियों द्वारा आत्म-साक्षात्कार का वैदिक मार्ग।",
        subjectSlug: "aitareya-aranyaka",
        articleSlug: "aranyaka-antaryajna"
      }
    ],
    faqs: [
      {
        q: "आरण्यक और उपनिषद में क्या संबंध है?",
        a: "आरण्यक ब्राह्मण ग्रंथों के अंतिम भाग हैं और उपनिषद प्रायः आरण्यकों के अंतिम अध्याय होते हैं। आरण्यक कर्मकांड और ज्ञानकांड के बीच सेतु का कार्य करते हैं।"
      }
    ]
  },

  // 6. UPAVEDAS (उपवेद)
  upaveda: {
    id: "upaveda",
    slug: "upaveda",
    name: "उपवेद",
    enName: "Upaveda (Applied Vedic Sciences)",
    eyebrow: "VEDA LIBRARY • व्यावहारिक वैदिक विज्ञान",
    description: "आयुर्वेद (ऋग्वेद/अथर्ववेद), धनुर्वेद (यजुर्वेद), गांधर्ववेद (सामवेद) एवं स्थापत्यवेद/अर्थशास्त्र (अथर्ववेद)।",
    detailedDescription: "चरणव्यूह एवं सुश्रुत संहिता सम्मत चारों उपवेद — चिकित्सा, युद्ध कला, संगीत-कला एवं स्थापत्य-प्रशासन का संपूर्ण प्रामाणिक वाङ्मय।",
    quickStats: "४ उपवेद • आयुर्वेद • धनुर्वेद • गांधर्ववेद • स्थापत्यवेद",
    exploreBy: "Ayurveda · Dhanurveda · Gandharvaveda · Sthapatyaveda · Charana Vyuha",
    primaryCta: "Explore Upavedas →",
    secondaryCta: "Browse Applied Treatises →",
    introHeading: "उपवेद — वेदों का व्यावहारिक विस्तार",
    introText: "उपवेदाः चतुर्विधाः — वेदों के चार मुख्य उपवेद हैं जो मानवीय जीवन को आरोग्य, सुरक्षा, सांस्कृतिक आनंद एवं भौतिक समृद्धि प्रदान करते हैं।",
    subCategories: [
      {
        id: "ayurveda",
        slug: "ayurveda",
        name: "आयुर्वेद (ऋक/अथर्व उपवेद)",
        enName: "Ayurveda (Life Science)",
        desc: "आरोग्य, त्रिदोष, अष्टांग चिकित्सा, धन्वन्तरि व चरक-सुश्रुत परंपरा।",
        stats: "जीवन विज्ञान",
        imageKey: "cat-ayurveda-health.jpg"
      },
      {
        id: "dhanurveda",
        slug: "dhanurveda",
        name: "धनुर्वेद (यजुर्वेद उपवेद)",
        enName: "Dhanurveda (Martial Arts)",
        desc: "अस्त्र-शस्त्र, पादसंधान, व्यूहरचना, सैन्य विज्ञान एवं धर्मयुद्ध नीति।",
        stats: "युद्ध कला",
        imageKey: "card-dharmasutra.jpg"
      },
      {
        id: "gandharvaveda",
        slug: "gandharvaveda",
        name: "गांधर्ववेद (सामवेद उपवेद)",
        enName: "Gandharvaveda (Sacred Music)",
        desc: "सामगान, ७ स्वर, राग-रागिनी, भरतमुनि नाट्यशास्त्र व संगीत रत्नाकर।",
        stats: "नाद ब्रह्म",
        imageKey: "banner-articles-hero.jpg"
      },
      {
        id: "sthapatyaveda",
        slug: "sthapatyaveda",
        name: "स्थापत्यवेद (अथर्ववेद उपवेद)",
        enName: "Sthapatyaveda (Architecture)",
        desc: "विश्वकर्मा व मयमुनि प्रणीत नगर, प्रासाद, दुर्ग, यंत्र व मंदिर निर्माण विज्ञान।",
        stats: "वास्तु व शिल्प",
        imageKey: "card-vastu.jpg"
      }
    ],
    topics: ["आयुर्वेद", "धनुर्वेद", "गांधर्ववेद", "स्थापत्यवेद", "धन्वन्तरि", "नाट्यशास्त्र", "सदाशिव धनुर्वेद", "मानसार"],
    featuredKnowledge: [
      {
        id: "charanavyuha-upaveda",
        title: "चरणव्यूह के अनुसार चारों वेदों के उपवेद",
        enTitle: "The 4 Upavedas in Charana Vyuha",
        type: "Upaveda • Scripture",
        desc: "ऋग्वेद का आयुर्वेद, यजुर्वेद का धनुर्वेद, सामवेद का गांधर्ववेद और अथर्ववेद का स्थापत्यवेद।",
        subjectSlug: "ayurveda",
        articleSlug: "charanavyuha-upaveda"
      }
    ],
    faqs: [
      {
        q: "चारों वेदों के संबंधित उपवेद कौन से हैं?",
        a: "ऋग्वेद का आयुर्वेद (कुछ मतों में अथर्ववेद का), यजुर्वेद का धनुर्वेद, सामवेद का गांधर्ववेद तथा अथर्ववेद का स्थापत्यवेद (शिल्प/अर्थशास्त्र) उपवेद माना जाता है।"
      }
    ]
  },

  // 7. AGAMA & TANTRA (आगम एवं तंत्र)
  "agama-tantra": {
    id: "agama-tantra",
    slug: "agama-tantra",
    name: "आगम एवं तंत्र",
    enName: "Agama & Tantra Corpus",
    eyebrow: "VEDA LIBRARY • शैव, वैष्णव एवं शाक्त आगम",
    description: "२८ शैवागम, पांचरात्र व वैखानस वैष्णवागम, एवं ६४ शाक्त तंत्र — ज्ञान, योग, क्रिया एवं चर्या के चार पाद।",
    detailedDescription: "मुक्ताबोध एवं इंदिरा गांधी राष्ट्रीय कला केंद्र (IGNCA) सम्मत आगम साहित्य — देवालय प्रतिष्ठा, विग्रह पूजा, कुंडलिनी योग, श्रीविद्या एवं तांत्रिक साधनाओं का प्रामाणिक कोष।",
    quickStats: "२८ शैवागम • पांचरात्र संहिताएं • ६४ शाक्त तंत्र",
    exploreBy: "Shaivagama · Pancharatra · Vaikhanasa · Shakta Tantra · Trika · Spanda",
    primaryCta: "Explore Agamas →",
    secondaryCta: "Browse Tantric Texts →",
    introHeading: "आगम एवं तंत्र — प्रत्यक्ष साधना शास्त्र",
    introText: "आगतं शिववक्त्रेभ्यो गतं च गिरिजामुखे । मन्मतं वासुदेवस्य तस्मादागम उच्यते ॥ — भगवान शिव, विष्णु और भगवती के मुख से प्रकट होकर प्रत्यक्ष उपासना, मंदिर प्रतिष्ठा और आत्म-साधना का मार्ग दिखाने वाले शास्त्र आगम कहलाते हैं।",
    subCategories: [
      {
        id: "shaivagama",
        slug: "shaivagama",
        name: "शैव आगम एवं काश्मीर दर्शन",
        enName: "Shaiva Agamas & Kashmir Shaivism",
        desc: "२८ कामिकादि मुख्य आगम, पाशुपत, प्रत्यभिज्ञा, स्पंद शास्त्र एवं अभिनवगुप्त परंपरा।",
        stats: "२८ मुख्य आगम",
        imageKey: "deity-shiva.jpg"
      },
      {
        id: "vaishnavagama",
        slug: "vaishnavagama",
        name: "वैष्णव आगम — पांचरात्र व वैखानस",
        enName: "Vaishnava Agamas (Pancharatra & Vaikhanasa)",
        desc: "अहिर्बुध्न्य, जयाख्य, सात्वत संहिताएं व वैखानस सूत्र — वैष्णव देवालय प्रतिष्ठा व पूजा विधान।",
        stats: "१०८ पांचरात्र संहिताएं",
        imageKey: "deity-vishnu.jpg"
      },
      {
        id: "shakta-tantra",
        slug: "shakta-tantra",
        name: "शाक्त तंत्र एवं श्रीविद्या",
        enName: "Shakta Tantras & Sri Vidya",
        desc: "६४ तंत्र, कुलार्णव, महानिर्वाण, शारदातिलक, ललिता सहस्रनाम व श्रीयंत्र उपासना।",
        stats: "६४ तंत्र • श्रीचक्र",
        imageKey: "deity-durga.jpg"
      }
    ],
    topics: ["कामिकागम", "पांचरात्र", "अहिर्बुध्न्य संहिता", "श्रीयंत्र", "कुलार्णव तंत्र", "प्रत्यभिज्ञा", "कुण्डलिनी"],
    featuredKnowledge: [
      {
        id: "chaturpada-agama",
        title: "आगमों के चार पाद — ज्ञान, योग, क्रिया, चर्या",
        enTitle: "The Four Padas of Agamas",
        type: "Agama • Philosophy",
        desc: "मंदिर निर्माण से लेकर कुंडलिनी जागरण और दैनिक पूजा तक का संपूर्ण विज्ञान।",
        subjectSlug: "shaivagama",
        articleSlug: "agama-chaturpada"
      }
    ],
    faqs: [
      {
        q: "आगम के चार पाद कौन से हैं?",
        a: "१. ज्ञान पाद (दार्शनिक तत्वमीमांसा), २. योग पाद (ध्यान व प्राणसाधना), ३. क्रिया पाद (मंदिर निर्माण, मूर्ति प्रतिष्ठा व मंत्रन्यास), ४. चर्या पाद (दैनिक उत्सव, आचार व नियम)।"
      }
    ]
  },

  // 8. SUBHASHITA & NITI (सुभाषित एवं नीति साहित्य)
  subhashita: {
    id: "subhashita",
    slug: "subhashita",
    name: "सुभाषित एवं नीति साहित्य",
    enName: "Subhashita & Niti Literature",
    eyebrow: "VEDA LIBRARY • सनातन सूक्ति एवं नीति वितान",
    description: "भर्तृहरि नीतिशतक, चाणक्य नीति, विदुर नीति, सुभाषित रत्न भाण्डागार एवं पंचतंत्र के अमर श्लोक।",
    detailedDescription: "संस्कृत साहित्य का अमूल्य सूक्ति कोष — जीवन प्रबंधन, सदाचार, विवेक, विद्या, मित्रता, धैर्य एवं व्यावहारिक बुद्धिमत्ता के सहस्रों श्लोक अर्थ सहित।",
    quickStats: "नीतिशतक • चाणक्य नीति • विदुर नीति • १०,०००+ सूक्तियाँ",
    exploreBy: "Niti Shataka · Chanakya Niti · Vidura Niti · Panchatantra · Subhashita Ratna Bhandagara",
    primaryCta: "Explore Subhashitas →",
    secondaryCta: "Browse Epigrams & Maxims →",
    introHeading: "सुभाषित — अमृतमयी संस्कृत सूक्तियाँ",
    introText: "पृथिव्यां त्रीणि रत्नानि जलमन्नं सुभाषितम् । मूढैः पाषाणखण्डेषु रत्नसंज्ञा विधीयते ॥ — पृथ्वी पर केवल तीन सच्चे रत्न हैं: जल, अन्न और सुभाषित। संस्कृत के ये श्लोक जीवन के प्रत्येक मोड़ पर प्रकाश स्तम्भ का कार्य करते हैं।",
    subCategories: [
      {
        id: "niti-shataka",
        slug: "niti-shataka",
        name: "भर्तृहरि नीतिशतकम्",
        enName: "Bhartrihari's Niti Shataka",
        desc: "राजा भर्तृहरि प्रणीत १०० अमर श्लोक — मूर्ख पद्धति, विद्वत् पद्धति, मान-शौर्य, अर्थ व धैर्य पद्धति।",
        stats: "१०० अमर श्लोक",
        imageKey: "card-dharmasutra.jpg"
      },
      {
        id: "chanakya-niti",
        slug: "chanakya-niti",
        name: "चाणक्य नीति दर्पण",
        enName: "Chanakya Niti Darpana",
        desc: "कौटिल्य चाणक्य प्रणीत व्यावहारिक नीति — मित्र परीक्षा, राजधर्म, विद्या, समय व धन प्रबंधन।",
        stats: "१७ अध्याय • ३००+ सूत्र",
        imageKey: "card-dharmasutra.jpg"
      },
      {
        id: "vidura-niti",
        slug: "vidura-niti",
        name: "विदुर नीति (महाभारत)",
        enName: "Vidura Niti (Mahabharata)",
        desc: "महाभारत उद्योगपर्व — महात्मा विदुर द्वारा धृतराष्ट्र को आत्मज्ञान, धर्म व शासन का उपदेश।",
        stats: "८ अध्याय • उद्योगपर्व",
        imageKey: "card-mahabharata.jpg"
      },
      {
        id: "subhashita-ratna-bhandagara",
        slug: "subhashita-ratna-bhandagara",
        name: "सुभाषितरत्नभाण्डागार",
        enName: "Subhashita Ratna Bhandagara",
        desc: "संस्कृत सूक्तियों का विशालतम महासागर — १०,००० से अधिक शास्त्रीय पद्यों का विषयवार संकलन।",
        stats: "१०,०००+ सूक्तियाँ",
        imageKey: "card-pratishakhya.jpg"
      },
      {
        id: "panchatantra-hitopadesha",
        slug: "panchatantra-hitopadesha",
        name: "पञ्चतन्त्र एवं हितोपदेश",
        enName: "Panchatantra & Hitopadesha",
        desc: "पंडित विष्णुशर्मा व नारायण पंडित प्रणीत कथा-सुभाषित — मित्रभेद, मित्रलाभ, संधिविग्रह।",
        stats: "५ तंत्र • नीति कथाएँ",
        imageKey: "card-dharmasutra.jpg"
      }
    ],
    topics: ["नीतिशतक", "चाणक्य नीति", "विदुर नीति", "सुभाषित", "सदाचार", "विद्या महिमा", "धैर्य", "पंचतंत्र"],
    featuredKnowledge: [
      {
        id: "bhartrihari-vidya",
        title: "भर्तृहरि नीतिशतक में विद्या का महत्व",
        enTitle: "Glory of Learning in Niti Shataka",
        type: "Subhashita • Bhartrihari",
        desc: "विद्या नाम नरस्य रूपमधिकं प्रच्छन्नगुप्तं धनम् — विद्या ही मनुष्य का सच्चा गुप्त धन है।",
        subjectSlug: "niti-shataka",
        articleSlug: "bhartrihari-vidya-mahatmya"
      }
    ],
    faqs: [
      {
        q: "नीतिशतक में कितनी पद्धतियाँ हैं?",
        a: "भर्तृहरि के नीतिशतक में १० प्रमुख पद्धतियाँ हैं: अज्ञ (मूर्ख) पद्धति, विद्वत् पद्धति, मान-शौर्य पद्धति, अर्थ पद्धति, दुर्जन पद्धति, सुजन पद्धति, परोपकार पद्धति, धैर्य पद्धति, दैव पद्धति और कर्म पद्धति।"
      }
    ]
  }
};


// Comprehensive Subject Detail Objects for Page 3: /library/:category/:subject
export const EXPANDED_SHASTRA_SUBJECTS_DATA = {
  // ==========================================
  // VASTU SHASTRA SUBJECTS
  // ==========================================
  "vastu/manasara": {
    categorySlug: "vastu",
    subjectSlug: "manasara",
    name: "मानसार शिल्पशास्त्र",
    enName: "Manasara Shilpa Shastra",
    eyebrow: "वास्तु शास्त्र • प्राचीनतम स्थापत्य महाकोश",
    enEyebrow: "VASTU SHASTRA • ENCYCLOPEDIC ARCHITECTURE",
    intro: "मानसार भारतीय स्थापत्य कला एवं वास्तु विज्ञान का सर्वाधिक विस्तृत ७० अध्यायों का महाग्रंथ है। इसमें नगर नियोजन, ग्राम रचना, राजप्रासाद, बहुमंजिला भवन, रथ, स्तम्भ, गोपुरम, विमान और मूर्तिकला के सूक्ष्म वैज्ञानिक माप (मानविधान) दिए गए हैं।",
    enIntro: "The Manasara is the most comprehensive 70-chapter classical Sanskrit compendium on architecture and iconography, detailing town planning, temples, multi-storey edifices, chariots, and exact proportions.",
    quickInfo: {
      type: "शिल्पशास्त्र / स्थापत्य महाग्रंथ",
      enType: "Architectural Treatise & Iconography",
      author: "महर्षि मानसार (ऋषि मानसार)",
      enAuthor: "Maharshi Manasara",
      pramanaText: "मानसार शिल्पशास्त्र (७० अध्याय)",
      enPramanaText: "Manasara Shilpa Shastra (70 Adhyayas)",
      division: "७० अध्याय (ग्राम, नगर, प्रासाद, विमान, रथ, मानविधान)",
      sthapatiVarga: "१. स्थपति (Architect), २. सूत्रग्राही (Surveyor), ३. तक्षक (Sculptor), ४. वर्धकी (Builder)",
      chiefRishis: "महर्षि मानसार, कश्यप, अगस्त्य",
      devata: "विश्वकर्मा एवं वास्तु पुरुष",
      canonicalCitation: "मानसारो महाशास्त्रं सर्ववास्तुप्रदर्शकम् । विमानरथगोपुराणां लक्षणं चात्र कथ्यते ॥"
    },
    overviewText: "मानसार शिल्पशास्त्र को भारतीय स्थापत्य का विश्वकोश माना जाता है। इसके ७० अध्यायों में वास्तुशास्त्र के सैद्धांतिक एवं व्यावहारिक पक्षों का सांगोपांग विवेचन है। प्रथम कुछ अध्यायों में भूमि-परीक्षा, दिशा-साधन और शङ्कु-स्थापन की वैज्ञानिक विधि है। इसके उपरांत स्थापत्य चतुष्टय — स्थपति (मुख्य वास्तुकार), सूत्रग्राही (रेखाकार व मापक), तक्षक (पाषाण व काष्ठ शिल्पी) एवं वर्धकी (निर्माण शिल्पी) के लक्षणों का विशद निरूपण है। इसमें १ से लेकर १२ मंजिलों तक के भवनों (प्रासादों) का विस्तृत अनुपातबद्ध गणित दिया गया है।",
    enOverviewText: "The Manasara Shilpa Shastra is celebrated as the encyclopedic authority on traditional Indian building sciences. Its 70 chapters cover soil testing, directional alignment via gnomons (shanku), classification of towns and villages, the guild of four craftsmen (Sthapati, Sutragrahin, Takshaka, Vardhaki), and proportional canons (talamana) for single to twelve-storey structures.",
    structureCards: [
      { num: "१-८", enNum: "1-8", title: "भूमि व दिशा साधन", enTitle: "Land & Orientation", desc: "भूमि परीक्षा, शङ्कु साधन, पदविन्यास एवं वास्तु पुरुष पूजा विधान।" },
      { num: "९-३०", enNum: "9-30", title: "ग्राम व नगर विन्यास", enTitle: "Town & Village Planning", desc: "दंडक, सर्वतोभद्र, नन्द्यावर्त, पद्मकादि नगर योजना एवं गृह विन्यास।" },
      { num: "३१-७०", enNum: "31-70", title: "प्रासाद, विमान व मूर्तिकला", enTitle: "Temples & Iconography", desc: "गोपुरम, शिखर, स्तम्भ, राजप्रासाद, काष्ठ रथ एवं प्रतिमा लक्षण।" }
    ],
    availableTexts: [
      { id: "manasara-mula", title: "मानसार मूल पाठ", desc: "शुद्ध देवनागरी पाठ, ७० अध्याय एवं मानविधान श्लोक।" },
      { id: "sthapati-lakshana", title: "स्थापत्य चतुष्टय लक्षण", desc: "स्थपति, सूत्रग्राही, तक्षक व वर्धकी के शास्त्रीय गुण।" }
    ],
    rishis: ["महर्षि मानसार", "कश्यप", "भृगु", "अगस्त्य"],
    devatas: ["वास्तु पुरुष", "विश्वकर्मा", "ब्रह्मा"],
    articles: [
      { id: "manasara-town-planning", title: "मानसार में प्राचीन नगर नियोजन", desc: "वैदिक ग्रिड और दिशा आधारित नगर विन्यास।", slug: "manasara-town-planning" }
    ],
    relatedGranthas: [
      { name: "मयमतम्", type: "वास्तुशास्त्र", author: "मयमुनि", slug: "mayamata" },
      { name: "विश्वकर्मा प्रकाश", type: "वास्तुशास्त्र", author: "विश्वकर्मा", slug: "vishvakarma-prakasha" }
    ]
  },

  "vastu/mayamata": {
    categorySlug: "vastu",
    subjectSlug: "mayamata",
    name: "मयमतम् वास्तुशास्त्र",
    enName: "Mayamata Vastu Shastra",
    eyebrow: "वास्तु शास्त्र • द्रविड स्थापत्य एवं प्रासाद विधान",
    enEyebrow: "VASTU SHASTRA • DRAVIDA ARCHITECTURAL CANON",
    intro: "मयमतम् दक्षिण भारतीय द्रविड वास्तु एवं शिल्प परंपरा का सर्वाधिक प्रामाणिक ३६ अध्यायों का शास्त्रीय ग्रंथ है। शिल्पाचार्य मय द्वारा प्रणीत इस ग्रंथ में भूमि चयन, पदविन्यास, प्रासाद निर्माण, गोपुरम, मण्डप एवं काष्ठ-पाषाण चयन के कालजयी नियम हैं।",
    enIntro: "The Mayamata is the premier 36-chapter classical Sanskrit treatise of South Indian Dravidian architecture attributed to Maya, detailing site selection, temple vimanas, gopurams, mandapas, and masonry.",
    quickInfo: {
      type: "द्रविड वास्तु शास्त्र",
      enType: "Dravidian Architectural Treatise",
      author: "मयमुनि (शिल्पाचार्य मय)",
      enAuthor: "Mayamuni (Architect Maya)",
      pramanaText: "मयमतम् (३६ अध्याय)",
      enPramanaText: "Mayamata (36 Adhyayas)",
      division: "३६ अध्याय (भूमिसंग्रह, पदविन्यास, प्रासाद, विमान, गोपुर)",
      shaili: "द्रविड एवं वेसर स्थापत्य शैली",
      chiefRishis: "मय, अगस्त्य, पुलस्त्य",
      devata: "शिव एवं वास्तु पुरुष",
      canonicalCitation: "मयमतं प्रवक्ष्यामि सर्वलोकहितावहम् । वास्तुशास्त्रं प्रवक्ष्यामि प्रासादादि-लक्षणम् ॥"
    },
    overviewText: "मयमतम् दक्षिण भारत के भव्य देवालयों, तंजौर के बृहदीश्वर जैसे गगनचुंबी विमानों और मदुरै जैसे गोपुरमों के निर्माण का आधार ग्रंथ है। इसके ३६ अध्यायों में भू-परीक्षा, जल-स्रोतों का विचार, ६४ व ८१ पदों का पदविन्यास, विभिन्न जातियों के लिए आवास, तथा एकतल से द्वादशतल तक के प्रासादों के निर्माण का गणितीय अनुपात वर्णित है।",
    enOverviewText: "The Mayamata served as the foundational canonical guide for the grand South Indian temples, soaring vimanas, and multi-tiered gopurams. In 36 chapters it codifies site investigation, soil compaction, stone joining, timber curing, and dimensional harmonics.",
    structureCards: [
      { num: "१-१०", enNum: "1-10", title: "भूमि व दिशा विन्यास", enTitle: "Site & Orientation", desc: "भूमि परीक्षा, मान-साधन, दिक्-साधन, पदविन्यास एवं बलि कर्म।" },
      { num: "११-२५", enNum: "11-25", title: "ग्राम, नगर व प्रासाद", enTitle: "Settlements & Temples", desc: "ग्राम-नगर-खेटक विधान, अधिष्ठान, स्तम्भ, प्रस्तर एवं विमान।" },
      { num: "२६-३६", enNum: "26-36", title: "गोपुर, मण्डप व संधान", enTitle: "Gopurams & Assemblies", desc: "गोपुरम, मण्डप, शयनासन, यान, काष्ठ-पाषाण संधान व प्रतिष्ठा।" }
    ],
    availableTexts: [
      { id: "mayamata-mula", title: "मयमतम् मूल श्लोक", desc: "शुद्ध देवनागरी पाठ, ३६ अध्याय।" }
    ],
    rishis: ["मयमुनि", "अगस्त्य"],
    devatas: ["सदाशिव", "वास्तु पुरुष"],
    articles: [],
    relatedGranthas: [
      { name: "मानसार", type: "वास्तुशास्त्र", author: "महर्षि मानसार", slug: "manasara" }
    ]
  },

  "vastu/vishvakarma-prakasha": {
    categorySlug: "vastu",
    subjectSlug: "vishvakarma-prakasha",
    name: "विश्वकर्मा प्रकाश",
    enName: "Vishvakarma Prakasha",
    eyebrow: "वास्तु शास्त्र • उत्तर भारतीय नागर गृह एवं मंदिर वास्तु",
    enEyebrow: "VASTU SHASTRA • NAGARA RESIDENTIAL & TEMPLE CANON",
    intro: "विश्वकर्मा प्रकाश उत्तर भारतीय एवं नागर वास्तु परंपरा का सर्वाधिक लोकप्रिय १३ अध्यायों का प्रामाणिक ग्रंथ है। इसमें गृह निर्माण, आय-व्यय साधन, दिग्निर्णय, द्वार-वेध, शालिग्राम परीक्षा, गृहप्रवेश एवं वास्तु शांति विधान का विशद वर्णन है।",
    enIntro: "The Vishvakarma Prakasha is the most widely practiced 13-chapter classical North Indian Vastu scripture attributed to Vishvakarma, covering domestic architecture, Ayadi formulas, door alignments, and Vastu Shanti rites.",
    quickInfo: {
      type: "नागर वास्तु शास्त्र",
      enType: "Nagara Vastu Scripture",
      author: "देवशिल्पी विश्वकर्मा",
      enAuthor: "Divine Architect Vishvakarma",
      pramanaText: "विश्वकर्मा प्रकाश (१३ अध्याय)",
      enPramanaText: "Vishvakarma Prakasha (13 Adhyayas)",
      division: "१३ अध्याय (आय-साधन, दिग्निर्णय, गृहप्रवेश, शालिग्राम)",
      ayadiShadvarga: "ध्वज, धूम्र, सिंह, श्वान, वृष, खर, गज, काक आय",
      chiefRishis: "विश्वकर्मा, पराशर, गर्ग, बृहद्रथ",
      devata: "वास्तु पुरुष एवं विश्वकर्मा",
      canonicalCitation: "वास्तुशास्त्रं प्रवक्ष्यामि लोकानां हितकाम्यया । गृहक्षेत्रादि-रचनां यदुक्तं विश्वकर्मणा ॥"
    },
    overviewText: "विश्वकर्मा प्रकाश गृहस्थों और वास्तु-विदों दोनों के लिए परम प्रमाण माना जाता है। इसमें गृह निर्माण की आधारशिला रखने से लेकर गृहप्रवेश तक के समस्त चरणों का विधान है। आय-व्यय साधन में क्षेत्रफल को ८ से गुणा कर ८ से भाग देने पर जो शेष बचता है, उससे ध्वज, सिंह, वृष, गज आदि आयों का निर्धारण होता है।",
    enOverviewText: "Vishvakarma Prakasha is the foremost manual for classical North Indian domestic and temple architecture. It formulates the eightfold Ayadi mathematical checks for prosperity, structural stability, directional energies, and protective consecration.",
    structureCards: [
      { num: "१-४", enNum: "1-4", title: "भूमि परीक्षा व आय साधन", enTitle: "Land & Ayadi Formulas", desc: "भूमि लक्षण, शल्योद्धार, आय-व्यय गणना एवं नक्षत्र शुद्धि।" },
      { num: "५-८", enNum: "5-8", title: "गृह विन्यास व द्वार वेध", enTitle: "Layout & Doorways", desc: "दिशा अनुसार कमरों का विन्यास, द्वार वेध दोष एवं परिहार।" },
      { num: "९-१३", enNum: "9-13", title: "गृहप्रवेश व वास्तु शांति", enTitle: "Consecration & Peace Rites", desc: "शालिग्राम लक्षण, वृक्ष रोपण, गृहप्रवेश मुहूर्त एवं शांति होम।" }
    ],
    availableTexts: [
      { id: "vishvakarma-mula", title: "विश्वकर्मा प्रकाश मूल पाठ", desc: "१३ अध्याय, आय-व्यय श्लोक व भावार्थ।" }
    ],
    rishis: ["विश्वकर्मा", "पाराशर", "गर्ग"],
    devatas: ["विश्वकर्मा", "वास्तु पुरुष"],
    articles: [],
    relatedGranthas: [
      { name: "मानसार", type: "वास्तुशास्त्र", author: "महर्षि मानसार", slug: "manasara" }
    ]
  },

  "vastu/vastu-purusha": {
    categorySlug: "vastu",
    subjectSlug: "vastu-purusha",
    name: "वास्तु पुरुष मंडल",
    enName: "Vastu Purusha Mandala",
    eyebrow: "वास्तु शास्त्र • ब्रह्मांडीय ऊर्जा ग्रिड एवं ४५ देवता",
    enEyebrow: "VASTU SHASTRA • COSMIC 81 & 64 PADA GRID",
    intro: "वास्तु पुरुष मंडल वैदिक स्थापत्य का परा-भौतिक ऊर्जा मानचित्र है। इसमें संपूर्ण भूखंड को एकात्म पुरुष (वास्तु पुरुष) मानकर ८१ पदों (परमशायिक) अथवा ६४ पदों (मण्डूक) में विभाजित किया जाता है, जिसके केंद्र में ब्रह्मस्थान तथा परिधि पर ४५ देवता विराजमान हैं।",
    enIntro: "The Vastu Purusha Mandala is the sacred metaphysical energy grid of Vedic architecture, harmonizing the earth with cosmic forces across 81 (Paramashayika) or 64 (Manduka) padas overseen by 45 presiding deities.",
    quickInfo: {
      type: "ऊर्जा मंडल ग्रिड",
      enType: "Cosmic Metaphysical Grid",
      author: "महर्षि वराहमिहिर / मत्स्य पुराण",
      enAuthor: "Varahamihira / Matsya Purana",
      gridTypes: "८१ पद (गृह) एवं ६४ पद (मंदिर)",
      deityCount: "४५ देवता (३२ बाह्य + १३ आभ्यंतर)",
      centralZone: "ब्रह्मस्थान (आकाश तत्त्व)",
      chiefRishis: "भृगु, अत्रि, वसिष्ठ, विश्वकर्मा",
      devata: "वास्तु पुरुष",
      canonicalCitation: "ईशानकोणशिरसः पादौ नैऋत्यगोचरौ । भुजौ वायव्य-आग्नेयौ वास्तुपुंसे नमोऽस्तु ते ॥"
    },
    overviewText: "मत्स्य पुराण (अध्याय २५२) एवं बृहत्संहिता (अध्याय ५३) में वास्तु पुरुष की उत्पत्ति का आख्यान है। जब शिव और अंधकासुर के युद्ध में उत्पन्न स्वेद से एक विराट पुरुष प्रकट हुआ, तो देवताओं ने उसे शांत कर भूमि पर अधोमुख स्थापित किया। जिस देवता ने उसके जिस अंग को स्पर्श किया, वह वहाँ का अधिष्ठाता बना। सिर ईशान में, पैर नैऋत्य में, दायां हाथ आग्नेय में और बायां हाथ वायव्य में स्थित है।",
    enOverviewText: "Described in the Matsya Purana (ch. 252) and Brihat Samhita (ch. 53), the Vastu Purusha lies face-down upon the plot with head in the northeast (Ishana) and feet in the southwest (Nairritya). The 45 deities resting upon his limbs govern elemental harmonics.",
    structureCards: [
      { num: "८१", enNum: "81", title: "परमशायिक ग्रिड", enTitle: "Paramashayika Grid", desc: "९x९ = ८१ पद, आवासीय व नागरिक भवनों के लिए प्रामाणिक।" },
      { num: "६४", enNum: "64", title: "मण्डूक ग्रिड", enTitle: "Manduka Grid", desc: "८x८ = ६४ पद, देवालयों व ध्यान संकुलों के लिए शास्त्रोक्त।" },
      { num: "९", enNum: "9", title: "ब्रह्मस्थान पद", enTitle: "Brahmasthana Padas", desc: "केंद्र के ९ पद, भार-मुक्त, खुला और शुद्ध आकाश तत्त्व।" }
    ],
    availableTexts: [
      { id: "vastu-purusha-dhyana", title: "वास्तु पुरुष ध्यान एवं स्तोत्र", desc: "वास्तु पूजा विधि एवं ४५ पद देवता नामावली।" }
    ],
    rishis: ["वराहमिहिर", "विश्वकर्मा"],
    devatas: ["वास्तु पुरुष", "ब्रह्मा", "ईशान"],
    articles: [],
    relatedGranthas: []
  },

  "vastu/griha-vastu": {
    categorySlug: "vastu",
    subjectSlug: "griha-vastu",
    name: "गृह वास्तु एवं दिशा विज्ञान",
    enName: "Domestic Vastu Principles",
    eyebrow: "वास्तु शास्त्र • १६ दिशाएँ एवं पंचमहाभूत संतुलन",
    enEyebrow: "VASTU SHASTRA • 16 DIRECTIONS & 5 ELEMENTS",
    intro: "गृह वास्तु आवासीय भवनों में प्रकृति के पंचमहाभूतों (पृथ्वी, जल, तेज, वायु, आकाश) और १६ दिशाओं के संतुलन का शास्त्र है। इसमें शयन, पाकशाला, पूजन, अध्ययन और जल संग्रह के लिए अचूक दिशा-निर्देश हैं।",
    enIntro: "Domestic Vastu balances the five primal elements (Pancha Mahabhutas) across 16 cardinal and inter-cardinal directional zones for health, harmony, and vitality in residential spaces.",
    quickInfo: {
      type: "आवासीय वास्तु विज्ञान",
      enType: "Domestic Architectural Science",
      author: "विश्वकर्मा एवं मानसार परंपरा",
      directions: "१६ दिशाएँ (४ मुख्य, ४ कोण, ८ उप-दिशाएँ)",
      elements: "जल (ईशान), अग्नि (आग्नेय), पृथ्वी (नैऋत्य), वायु (वायव्य), आकाश (ब्रह्मस्थान)",
      canonicalCitation: "ईशाने देवसदनं आग्नेय्यां पाकशासनम् । नैऋत्ये शयनं कुर्याद् वायव्ये धनधान्यकम् ॥"
    },
    overviewText: "गृह वास्तु का मूल सिद्धांत सौर ऊर्जा और पृथ्वी के चुंबकीय प्रवाह (उत्तर से दक्षिण) का सामंजस्य है। प्रातःकालीन सूर्य की पराबैंगनी किरणें ईशान कोण से प्रवेश करती हैं, इसलिए इसे जल और ध्यान के लिए खुला रखना चाहिए। आग्नेय कोण में ऊष्मा और पाचन का केंद्र रसोई उत्तम है। नैऋत्य भारी और पृथ्वी तत्त्व का होने से गृहस्वामी का शयनकक्ष यहाँ होना चाहिए।",
    enOverviewText: "Residential Vastu aligns human physiology with geomagnetic and solar cycles. Morning solar rays entering from the Northeast refresh the water and sanctum; the Southeast harnesses fire for the kitchen, while the heavy Southwest anchors the master bedroom.",
    structureCards: [
      { num: "ईशान", enNum: "NE", title: "जल व आकाश (ईशान)", enTitle: "Northeast (Water)", desc: "पूजा स्थल, ध्यान कक्ष, खुला प्रांगण एवं जल संचय।" },
      { num: "आग्नेय", enNum: "SE", title: "अग्नि तत्त्व (आग्नेय)", enTitle: "Southeast (Fire)", desc: "पाकशाला, विद्युत उपकरण, अग्नि स्थान एवं तेज।" },
      { num: "नैऋत्य", enNum: "SW", title: "पृथ्वी तत्त्व (नैऋत्य)", enTitle: "Southwest (Earth)", desc: "मुख्य शयनकक्ष, भारी निर्माण, स्थिरता एवं नेतृत्व।" }
    ],
    availableTexts: [],
    rishis: ["विश्वकर्मा"],
    devatas: ["अग्नि", "वरुण", "कुबेर", "यम"],
    articles: [],
    relatedGranthas: []
  },

  "vastu/mandir-vastu": {
    categorySlug: "vastu",
    subjectSlug: "mandir-vastu",
    name: "मंदिर स्थापत्य व प्रासाद लक्षण",
    enName: "Hindu Temple Architecture",
    eyebrow: "वास्तु शास्त्र • नागर, द्रविड़ व वेसर मंदिर शैली",
    enEyebrow: "VASTU SHASTRA • TEMPLE STYLES: NAGARA, DRAVIDA, VESARA",
    intro: "मंदिर स्थापत्य परमात्मा के साकार देह-स्वरूप का स्थापत्य रूपांतरण है। 'प्रासादो वासुदेवस्य मूर्तिकल्पो विराजते' — मंदिर स्वयं ईश्वर का स्थूल विग्रह है। इसमें गर्भगृह, अन्तराल, मण्डप, शिखर, विमान, गोपुरम एवं आमलक का गूढ़ विज्ञान समाहित है।",
    enIntro: "Hindu temple architecture embodies the cosmic Purusha in stone. It codifies the sacred geometry of the Garbhagriha (sanctum), Mandapa (assembly hall), Shikhara/Vimana (spire), and Gopuram across Nagara, Dravida, and Vesara styles.",
    quickInfo: {
      type: "देवालय स्थापत्य शास्त्र",
      enType: "Temple Sacred Geometry",
      author: "मानसार, मयमत एवं मत्स्य पुराण",
      styles: "नागर (उत्तर भारत), द्रविड़ (दक्षिण भारत), वेसर (दक्कन/कर्नाटक)",
      coreAnatomy: "गर्भगृह, अन्तराल, मण्डप, महामण्डप, अधिष्ठान, प्रदक्षिणापथ, शिखर/विमान, आमलक, कलश",
      canonicalCitation: "प्रासादं पुरुषं मत्वा पूजयेन्मन्त्रविद्बुधः । पादादारभ्य शीर्षान्तं तस्य रूपं विचिन्तयेत् ॥"
    },
    overviewText: "अग्नि पुराण एवं मानसार के अनुसार मंदिर साक्षात् पुरुष का रूप है: गर्भगृह पुरुष का सिर अथवा हृदय है, शिखर मस्तक और जटाएँ हैं, मण्डप वक्षःस्थल व बाहें हैं, और अधिष्ठान (नींव) चरण हैं। नागर शैली में शिखर वक्राकार रेखा-प्रासाद होता है जिस पर आमलक और कलश स्थापित होते हैं। द्रविड़ शैली में शिखर पिरामिडनुमा 'विमान' कहलाता है और परिसर के प्रवेश पर विशाल 'गोपुरम' होते हैं।",
    enOverviewText: "According to the Agni Purana and Shilpa shastras, the temple plan mirrors the Purusha: the Garbhagriha is the spiritual heart/head, the Shikhara represents the cranial crown, the Mandapas form the torso and arms, and the Adhishthana forms the feet.",
    structureCards: [
      { num: "नागर", enNum: "Nagara", title: "नागर शैली (उत्तर भारत)", enTitle: "Nagara Style", desc: "वक्राकार रेखा-शिखर, आमलक, जगती, खजुराहो, कोणार्क व काशी शैली।" },
      { num: "द्रविड़", enNum: "Dravida", title: "द्रविड़ शैली (दक्षिण भारत)", enTitle: "Dravida Style", desc: "पिरामिडनुमा विमान, विशाल गोपुरम, स्तम्भ मण्डप, तंजौर व मदुरै।" },
      { num: "वेसर", enNum: "Vesara", title: "वेसर शैली (मिश्रित)", enTitle: "Vesara Style", desc: "चालुक्य व होयसल शैली, गोलाकार व ताराकार प्रासाद विन्यास।" }
    ],
    availableTexts: [],
    rishis: ["मयमुनि", "विश्वकर्मा", "अगस्त्य"],
    devatas: ["सदाशिव", "विष्णु", "ब्रह्मा"],
    articles: [],
    relatedGranthas: []
  },

  // ==========================================
  // SACRED TIRTHAS SUBJECTS
  // ==========================================
  "tirtha/char-dham": {
    categorySlug: "tirtha",
    subjectSlug: "char-dham",
    name: "चार महाधाम",
    enName: "The Four Great Dhams",
    eyebrow: "तीर्थ एवं पावन धाम • आदि शंकराचार्य एवं पौराणिक चतुर्धाम",
    enEyebrow: "SACRED TIRTHAS • THE FOUR CORNERSTONE DHAMS",
    intro: "चार महाधाम भारत की चारों दिशाओं में स्थित सनातन संस्कृति के सर्वोच्च आध्यात्मिक स्तंभ हैं: उत्तर में श्री बद्रीनाथ, दक्षिण में श्री रामेश्वरम, पूर्व में श्री जगन्नाथ पुरी, एवं पश्चिम में श्री द्वारकाधीश। आदि गुरु शंकराचार्य ने इन चारों धामों में चार प्रधान आम्नाय पीठों की स्थापना की।",
    enIntro: "The Char Dham represents the four cardinal sanctums established across India: Badrinath in the North, Rameshwaram in the South, Jagannath Puri in the East, and Dwarka in the West, anchored by Adi Shankaracharya's monastic peethas.",
    quickInfo: {
      type: "महातीर्थ चतुष्टय",
      enType: "Four Supreme Pilgrimages",
      fourDhams: "बद्रीनाथ (उत्तर), रामेश्वरम (दक्षिण), जगन्नाथ पुरी (पूर्व), द्वारका (पश्चिम)",
      puranicCitations: "स्कन्द पुराण (बदरिकाश्रम व उत्कल खंड), पद्म पुराण, श्रीमद्भागवत (३.४.२२ व १०.५०-६९)",
      chiefDeities: "बद्रीनारायण, रामेश्वर शिव, जगन्नाथ (दारुब्रह्म), द्वारकाधीश श्रीकृष्ण",
      canonicalCitation: "बदरीनाथे ज्ञानं स्यात् रामेशे मुक्तिदायिनी । जगन्नाथे भक्तिः स्यात् द्वारकायां परा गतिः ॥"
    },
    overviewText: "स्कन्द पुराण के अनुसार चारों धामों की यात्रा जन्म-मरण के चक्र से मुक्ति प्रदान करने वाली है। उत्तर में हिमालय की गोद में अलकनंदा तट पर बद्रीनाथ धाम नर-नारायण की तपोभूमि है। दक्षिण में हिन्द महासागर के तट पर रामेश्वरम में मर्यादा पुरुषोत्तम श्रीराम द्वारा प्रतिष्ठापित ज्योतिर्लिंग स्थित है। पूर्व में बंगाल की खाड़ी के तट पर जगन्नाथ पुरी में दारुब्रह्म भगवान श्रीकृष्ण, बलभद्र और सुभद्रा जी की लीला विराजित है। पश्चिम में अरब सागर तट पर द्वारका मोक्षपुरी है।",
    enOverviewText: "Canonical references across the Skanda and Bhagavata Puranas celebrate the four dhams as nodes of spiritual emancipation. Badrinath represents Tapas; Rameshwaram stands for devotion and Shiva-Vishnu unity; Puri manifests supreme prema and Darubrahman; Dwarka embodies righteous sovereignty.",
    structureCards: [
      { num: "उत्तर", enNum: "North", title: "श्री बद्रीनाथ धाम (उत्तराखंड)", enTitle: "Badrinath Dham", desc: "अलकनंदा तट, नर-नारायण तपोभूमि, स्कन्द पुराण बदरिकाश्रम महात्म्य।" },
      { num: "दक्षिण", enNum: "South", title: "श्री रामेश्वरम धाम (तमिलनाडु)", enTitle: "Rameshwaram Dham", desc: "सेतुतीर्थ, श्रीराम प्रतिष्ठापित रामेश्वर ज्योतिर्लिंग, शिवपुराण कोटिरुद्र।" },
      { num: "पूर्व", enNum: "East", title: "श्री जगन्नाथ पुरी धाम (ओडिशा)", enTitle: "Jagannath Puri Dham", desc: "नीलाचल धाम, पुरुषोत्तम क्षेत्र, दारुब्रह्म, ब्रह्म व स्कन्द पुराण।" },
      { num: "पश्चिम", enNum: "West", title: "श्री द्वारकाधीश धाम (गुजरात)", enTitle: "Dwarkadhish Dham", desc: "गोमती-सिंधु संगम, कुशस्थली मोक्षपुरी, श्रीमद्भागवत दशम स्कन्ध।" }
    ],
    availableTexts: [],
    rishis: ["आदि शंकराचार्य", "वेदव्यास", "नर-नारायण"],
    devatas: ["बद्रीनारायण", "रामनाथ शिव", "जगन्नाथ", "द्वारकाधीश"],
    articles: [],
    relatedGranthas: []
  },

  "tirtha/jyotirlinga": {
    categorySlug: "tirtha",
    subjectSlug: "jyotirlinga",
    name: "द्वादश ज्योतिर्लिंग",
    enName: "12 Sacred Jyotirlingas",
    eyebrow: "तीर्थ एवं पावन धाम • शिव पुराण कोटिरुद्र संहिता १.२१-२४",
    enEyebrow: "SACRED TIRTHAS • 12 CANONICAL JYOTIRLINGAS",
    intro: "द्वादश ज्योतिर्लिंग भगवान् सदाशिव के १२ स्वयंभू तेजोमय ज्योति स्वरूप हैं। शिव पुराण की कोटिरुद्र संहिता (अध्याय १) में इनका स्पष्ट नाम, भौगोलिक अवस्थिति और प्रातः-सायं स्मरण का महात्म्य उल्लिखित है।",
    enIntro: "The 12 Jyotirlingas are radiant self-manifested pillars of Lord Shiva's supreme light, canonically enumerated with precise geographic locations and merit in Shiva Purana Kotirudra Samhita (1.21-24).",
    quickInfo: {
      type: "स्वयंभू ज्योतिर्मय लिंग",
      enType: "12 Self-Manifested Pillars of Light",
      pramanaGrantha: "शिव पुराण (कोटिरुद्र संहिता अध्याय १, श्लोक २१-२४)",
      enPramanaGrantha: "Shiva Purana Kotirudra Samhita (1.21-24)",
      twelveShrines: "सोमनाथ, मल्लिकार्जुन, महाकाल, ओंकारेश्वर, केदारनाथ, भीमाशंकर, विश्वनाथ, त्र्यंबकेश्वर, वैद्यनाथ, नागेश्वर, रामेश्वर, घृष्णेश्वर",
      chiefDeity: "भगवान् सदाशिव / ज्योतिर्लिंग",
      canonicalCitation: "सौराष्ट्रे सोमनाथं च श्रीशैले मल्लिकार्जुनम् । उज्जयिन्यां महाकालमोंकारममलेश्वरम् ॥ परल्यां वैद्यनाथं च डाकिन्यां भीमशङ्करम् । सेतुबन्धे तु रामेशं नागेशं दारुकावने ॥ वाराणस्यां तु विश्वेशं त्र्यम्बकं गौतमीतटे । हिमालये तु केदारं घुश्मेशं च शिवालये ॥"
    },
    overviewText: "शिव पुराण में वर्णित द्वादश ज्योतिर्लिंग: १. सोमनाथ (सौराष्ट्र, गुजरात), २. मल्लिकार्जुन (श्रीशैल, आंध्र प्रदेश), ३. महाकालेश्वर (उज्जयिनी, म.प्र.), ४. ओंकारेश्वर/अमलेश्वर (नर्मदा तट, म.प्र.), ५. केदारनाथ (हिमालय, उत्तराखंड), ६. भीमाशंकर (डाकिनी/सह्याद्रि, महाराष्ट्र), ७. काशी विश्वनाथ (वाराणसी, उ.प्र.), ८. त्र्यंबकेश्वर (गोदावरी उद्गम, नासिक, महाराष्ट्र), ९. वैद्यनाथ (देवघर, झारखंड), १०. नागेश्वर (दारुकावन, गुजरात), ११. रामेश्वरम (सेतुबंध, तमिलनाडु), १२. घृष्णेश्वर (वेरुल/एलोरा, महाराष्ट्र)।",
    enOverviewText: "According to the Kotirudra Samhita, Lord Shiva revealed Himself as a pillar of limitless light spanning all realms. The 12 sanctums embody specific cosmic energies from Somnath on the western shore to Kedarnath in the high Himalayas.",
    structureCards: [
      { num: "१-४", enNum: "1-4", title: "सोमनाथ, मल्लिकार्जुन, महाकाल, ओंकार", enTitle: "Western & Central Lingas", desc: "प्रभास पाटण, श्रीशैलम, अवंतिका एवं नर्मदा का पावन ओंकार।" },
      { num: "५-८", enNum: "5-8", title: "केदार, भीमशंकर, काशी, त्र्यंबकेश्वर", enTitle: "Himalayan & Riverine Lingas", desc: "हिमालय शिखर, सह्याद्रि डाकिनी, मोक्षनगरी काशी व गोदावरी तट।" },
      { num: "९-१२", enNum: "9-12", title: "वैद्यनाथ, नागेश, रामेश, घृष्णेश्वर", enTitle: "Southern & Eastern Lingas", desc: "संथाल देवघर, दारुकावन, हिन्द महासागर सेतुबंध एवं एलोरा।" }
    ],
    availableTexts: [
      { id: "dvadasha-stotram", title: "द्वादश ज्योतिर्लिंग स्तोत्र पाठ", desc: "शिव पुराणोक्त मूल संस्कृत पाठ व फलश्रुति।" }
    ],
    rishis: ["महर्षि वेदव्यास", "सूत जी"],
    devatas: ["सदाशिव", "रुद्र"],
    articles: [],
    relatedGranthas: []
  },

  "tirtha/shaktipeetha": {
    categorySlug: "tirtha",
    subjectSlug: "shaktipeetha",
    name: "५२ महाशक्तिपीठ",
    enName: "52 Sacred Shaktipeethas",
    eyebrow: "तीर्थ एवं पावन धाम • देवीभागवत महापुराण एवं कालिका पुराण",
    enEyebrow: "SACRED TIRTHAS • 52 DIVINE SHAKTIPEETHAS",
    intro: "५२ शक्तिपीठ आद्यशक्ति भगवती सती के पावन अंगों और आभूषणों के पतन स्थल हैं। देवीभागवत महापुराण (स्कन्ध ७, अध्याय ३०), कालिका पुराण (अध्याय १८) और शिव पुराण (रुद्र संहिता) में इन तीर्थों का तात्विक रहस्य और प्रत्येक पीठ पर शक्ति एवं भैरव युगल का वर्णन है।",
    enIntro: "The 52 Shaktipeethas mark the sacred sanctums where the holy limbs and ornaments of Devi Sati fell, canonically documented in the Devi Bhagavata Purana (7.30), Kalika Purana, and Shiva Purana.",
    quickInfo: {
      type: "भगवती आद्यशक्ति पीठ",
      enType: "Cosmic Mother Sanctuaries",
      pramanaGrantha: "देवीभागवत महापुराण (स्कन्ध ७, अध्याय ३०) एवं कालिका पुराण",
      enPramanaGrantha: "Devi Bhagavata Purana (7.30) & Kalika Purana",
      totalCount: "५१ / ५२ महापीठ",
      premierPeethas: "कामाख्या (असम), कालीघाट (कोलकाता), हिंगलाज, तारापीठ, ज्वालामुखी, शारदा पीठ, विशालाक्षी (काशी)",
      shaktiBhairava: "प्रत्येक पीठ पर शक्ति एवं उनके रक्षक भैरव की युगल प्रतिष्ठा",
      canonicalCitation: "कामाख्यां योनिरूपां च कालीं पादाङ्गुली तथा । ज्वालामुख्यां तथा जिह्वां विशालाक्षीं मणिकर्णी ॥"
    },
    overviewText: "दक्ष प्रजापति के यज्ञ में सती के आत्मदाह के उपरांत भगवान शिव उनके पार्थिव शरीर को लेकर तांडव करने लगे। संसार को प्रलय से बचाने के लिए भगवान विष्णु ने सुदर्शन चक्र से सती के शरीर को ५२ भागों में विभक्त किया। जहाँ-जहाँ सती के अंग, वस्त्र और आभूषण गिरे, वे स्थान परम जाग्रत शक्तिपीठ बने। असम के नीलाचल पर्वत पर कामाख्या में सती की महामुद्रा (योनि) गिरी, कोलकाता के कालीघाट में दक्षिण पैर की अंगुली गिरी, हिमाचल में ज्वालामुखी में जिह्वा गिरी, और काशी के मणिकर्णिका पर कर्णकुंडल गिरे जहाँ विशालाक्षी शक्तिपीठ प्रतिष्ठित है।",
    enOverviewText: "Following Sati's self-immolation at Daksha's sacrifice, Lord Vishnu released His Sudarshana Chakra to sever the body into 52 sacred parts to release Shiva from His cosmic grief. Each sanctum houses a specific Shakti and protecting Bhairava.",
    structureCards: [
      { num: "योनि", enNum: "Yoni", title: "कामाख्या शक्तिपीठ (असम)", enTitle: "Kamakhya (Assam)", desc: "नीलाचल पर्वत, सती की योनि मुद्रा, तांत्रिक कौल साधना का सर्वोच्च केंद्र।" },
      { num: "चरण", enNum: "Foot", title: "कालीघाट शक्तिपीठ (कोलकाता)", enTitle: "Kalighat (Kolkata)", desc: "भागीरथी तट, दक्षिण चरणांगुली पतन, कालिका शक्ति व नकुलेश भैरव।" },
      { num: "जिह्वा", enNum: "Tongue", title: "ज्वालामुखी शक्तिपीठ (हिमाचल)", enTitle: "Jwalamukhi (Himachal)", desc: "कांगड़ा घाटी, जिह्वा पतन, शाश्वत प्रज्वलित दिव्य ज्योति स्वरूप।" },
      { num: "कर्ण", enNum: "Ear", title: "मणिकर्णिका विशालाक्षी (काशी)", enTitle: "Vishalakshi (Kashi)", desc: "मणिकर्णिका घाट, कर्णकुंडल पतन, विशालाक्षी शक्ति व कालभैरव।" }
    ],
    availableTexts: [],
    rishis: ["महर्षि वेदव्यास", "अगस्त्य"],
    devatas: ["आद्यशक्ति दुर्गा", "कामाख्या", "कालभैरव"],
    articles: [],
    relatedGranthas: []
  },

  "tirtha/saptapuri": {
    categorySlug: "tirtha",
    subjectSlug: "saptapuri",
    name: "मोक्षदायिनी सप्तपुरियाँ",
    enName: "The 7 Moksha-Giving Cities",
    eyebrow: "तीर्थ एवं पावन धाम • गरुड़ पुराण प्रेतकल्प २.४९",
    enEyebrow: "SACRED TIRTHAS • THE 7 MOKSHA-LIBERATING CITIES",
    intro: "सप्तपुरियाँ सनातन संस्कृति की वे सात परम पावन नगरियाँ हैं जो जीवात्मा को जन्म-मरण के बंधन से मुक्त कर मोक्ष प्रदान करने में समर्थ मानी गई हैं: अयोध्या, मथुरा, माया (हरिद्वार), काशी, कांचीपुरम, अवंतिका (उज्जैन) और द्वारावती (द्वारका)।",
    enIntro: "The Saptapuri are the seven canonical liberation-bestowing cities of sacred India enumerated in the Garuda Purana and Skanda Purana: Ayodhya, Mathura, Maya (Haridwar), Kashi, Kanchi, Avantika (Ujjain), and Dvaravati (Dwarka).",
    quickInfo: {
      type: "मोक्षदायिनी पुरियाँ",
      enType: "7 Cities of Emancipation",
      pramanaGrantha: "गरुड़ पुराण (प्रेतकल्प २.४९) एवं स्कन्द पुराण",
      enPramanaGrantha: "Garuda Purana Pretakalpa (2.49) & Skanda Purana",
      sevenCities: "अयोध्या, मथुरा, माया (हरिद्वार), काशी, कांची, अवंतिका (उज्जैन), द्वारावती (द्वारका)",
      canonicalCitation: "अयोध्या मथुरा माया काशी काञ्ची अवन्तिका । पुरी द्वारावती चैव सप्तैता मोक्षदायिकाः ॥"
    },
    overviewText: "गरुड़ पुराण में स्पष्ट उद्घोष है कि इन सात पुरियों में वास, दर्शन अथवा देहत्याग करने से प्राणी परम गति को प्राप्त होता है। १. अयोध्या (सरयू तट पर प्रभु श्रीराम की जन्मभूमि), २. मथुरा (यमुना तट पर भगवान श्रीकृष्ण की प्राकट्य भूमि), ३. माया/हरिद्वार (गंगाद्वार, जहाँ अमृत कुंभ छलका था), ४. काशी (भगवान शिव के त्रिशूल पर स्थित अविमुक्त क्षेत्र जहाँ तारकमंत्र से मोक्ष मिलता है), ५. कांचीपुरम (दक्षिण भारत की मोक्षपुरी, कामाक्षी व वरदराज पीठ), ६. अवंतिका/उज्जैन (शिप्रा तट पर महाकाल की नगरी), ७. द्वारावती/द्वारका (गोमती-सागर संगम पर श्रीकृष्ण की राजधानी)।",
    enOverviewText: "As celebrated in the classic verse 'Ayodhya Mathura Maya Kashi Kanchi Avantika, Puri Dvaravati chaiva saptaita mokshadayikah', these seven cities represent living continuums of avataric descent, riverine purifications, and supreme liberation.",
    structureCards: [
      { num: "१-२", enNum: "1-2", title: "अयोध्या एवं मथुरा", enTitle: "Ayodhya & Mathura", desc: "प्रभु श्रीराम (सरयू) एवं भगवान श्रीकृष्ण (यमुना) की पावन जन्मस्थली।" },
      { num: "३-४", enNum: "3-4", title: "माया (हरिद्वार) एवं काशी", enTitle: "Maya & Kashi", desc: "गंगाद्वार मोक्ष-द्वार एवं देवाधिदेव महादेव की अविमुक्त तारक नगरी।" },
      { num: "५-७", enNum: "5-7", title: "कांची, अवंतिका व द्वारका", enTitle: "Kanchi, Ujjain & Dwarka", desc: "दक्षिण पीठ कांची, शिप्रा तट महाकाल अवंतिका एवं गोमती तट द्वारका।" }
    ],
    availableTexts: [],
    rishis: ["महर्षि वेदव्यास"],
    devatas: ["श्रीराम", "श्रीकृष्ण", "काशी विश्वनाथ", "महाकालेश्वर"],
    articles: [],
    relatedGranthas: []
  },

  // ==========================================
  // TRADITIONAL KNOWLEDGE SUBJECTS
  // ==========================================
  "traditional-knowledge/ayurveda-shastra": {
    categorySlug: "traditional-knowledge",
    subjectSlug: "ayurveda-shastra",
    name: "आयुर्वेद — बृहत्त्रयी",
    enName: "Ayurveda — The Brihat-Trayi Canon",
    eyebrow: "पारंपरिक विज्ञान • चरक, सुश्रुत एवं अष्टांग हृदय",
    enEyebrow: "TRADITIONAL KNOWLEDGE • BRIHAT-TRAYI MEDICAL CANON",
    intro: "आयुर्वेद अथर्ववेद एवं ऋग्वेद का उपवेद है, जो ५००० वर्षों से अक्षुण्ण जीवन एवं स्वास्थ्य विज्ञान है। इसकी आधारशिला 'बृहत्त्रयी' है: महर्षि चरक प्रणीत चरक संहिता (कायचिकित्सा), महर्षि सुश्रुत प्रणीत सुश्रुत संहिता (शल्यतंत्र) एवं आचार्य वाग्भट प्रणीत अष्टांग हृदय।",
    enIntro: "Ayurveda is the timeless Upaveda of longevity and medicine anchored by the supreme triad 'Brihat-Trayi': Charaka Samhita (Internal Medicine), Sushruta Samhita (Surgery), and Ashtanga Hridaya by Vagbhata.",
    quickInfo: {
      type: "उपवेद / समग्र चिकित्सा विज्ञान",
      enType: "Medical Science & Upaveda",
      author: "धन्वन्तरि, महर्षि चरक, सुश्रुत, वाग्भट",
      brihatTrayi: "१. चरक संहिता (८ स्थान, १२० अध्याय), २. सुश्रुत संहिता (६ स्थान, १८६ अध्याय), ३. अष्टांग हृदय (६ स्थान)",
      eightBranches: "कायचिकित्सा, शल्य, शालाक्य, कौमारभृत्य, अगदतंत्र, भूतविद्या, रसायन, वाजीकरण",
      coreTheory: "वात-पित्त-कफ (त्रिदोष), रस-रक्त-मांस-मेद-अस्थि-मज्जा-शुक्र (सप्तधातु)",
      canonicalCitation: "हिताहितं सुखं दुःखमायुस्तस्य हिताहितम् । मानं च तच्च यत्रोक्तमायुर्वेदः स उच्यते ॥ (चरक सूत्र १.४१)"
    },
    overviewText: "चरक संहिता में महर्षि अग्निवेश और पुनर्वसु आत्रेय का संवाद है, जिसे महर्षि चरक ने प्रतिसंस्कृत किया। इसमें दिनचर्या, ऋतुचर्या, पंचकर्म एवं कायचिकित्सा का निरूपण है। सुश्रुत संहिता विश्व का प्रथम शल्य-चिकित्सा (Surgery) ग्रंथ है, जिसमें १२५ से अधिक शल्य-यंत्र, राइनोप्लास्टी (प्लास्टिक सर्जरी), मोतियाबिंद आपरेशन, सिजेरियन और शव-विच्छेदन (Anatomy) का वर्णन है। अष्टांग हृदय में इन दोनों का सुगम पद्यमय समन्वय है।",
    enOverviewText: "The Charaka Samhita focuses on internal medicine, immunology (Ojas), and lifestyle chronobiology. The Sushruta Samhita is mankind's oldest surgical treatise, pioneering 125+ instruments, rhinoplasty, skin grafting, and cataract surgery. Vagbhata synthesized both in the poetic Ashtanga Hridaya.",
    structureCards: [
      { num: "चरक", enNum: "Charaka", title: "चरक संहिता (८ स्थान)", enTitle: "Charaka Samhita", desc: "सूत्र, निदान, विमान, शारीर, इन्द्रिय, चिकित्सा, कल्प व सिद्धि स्थान।" },
      { num: "सुश्रुत", enNum: "Sushruta", title: "सुश्रुत संहिता (६ स्थान)", enTitle: "Sushruta Samhita", desc: "शल्यतंत्र, प्लास्टिक सर्जरी, शल्य-उपकरण, क्षार, अग्नि व शारीर स्थान।" },
      { num: "वाग्भट", enNum: "Vagbhata", title: "अष्टांग हृदय व संग्रह", enTitle: "Ashtanga Hridaya", desc: "समस्त अष्टांग आयुर्वेद का पद्यमय, वैज्ञानिक व कण्ठस्थ करने योग्य सार।" }
    ],
    availableTexts: [
      { id: "charaka-samhita-mula", title: "चरक संहिता सूत्रस्थान", desc: "प्रयोजनं चास्य स्वस्थस्य स्वास्थ्यरक्षणम्... मूल श्लोक।" },
      { id: "sushruta-shalyatantra", title: "सुश्रुत संहिता शल्य विज्ञान", desc: "शल्ययंत्र, शस्त्र एवं प्लास्टिक सर्जरी पाठांश।" }
    ],
    rishis: ["भगवान धन्वन्तरि", "महर्षि चरक", "महर्षि सुश्रुत", "आचार्य वाग्भट"],
    devatas: ["धन्वन्तरि", "अश्विनीकुमार"],
    articles: [],
    relatedGranthas: []
  },

  "traditional-knowledge/gandharvaveda": {
    categorySlug: "traditional-knowledge",
    subjectSlug: "gandharvaveda",
    name: "गांधर्ववेद — संगीत व नाट्य",
    enName: "Gandharvaveda (Aesthetics & Music)",
    eyebrow: "पारंपरिक विज्ञान • सामवेद उपवेद एवं भरतमुनि नाट्यशास्त्र",
    enEyebrow: "TRADITIONAL KNOWLEDGE • GANDHARVAVEDA & NATYASHASTRA",
    intro: "गांधर्ववेद सामवेद का उपवेद है, जो नादब्रह्म, स्वर, ताल, राग और नाट्य रस का परम विज्ञान है। महर्षि भरतमुनि प्रणीत नाट्यशास्त्र और आचार्य शारङ्गदेव प्रणीत संगीतरत्नाकर इसके प्रमुख आधार ग्रंथ हैं।",
    enIntro: "Gandharvaveda is the Upaveda of the Samaveda, articulating the sonic science of Nada-Brahman, seven musical notes (Svaras), 22 microtones (Shrutis), Ragas, and the Bharata Muni Natyashastra aesthetic theory.",
    quickInfo: {
      type: "उपवेद / नाद एवं नाट्य विज्ञान",
      enType: "Aesthetics, Music & Dramaturgy",
      author: "भरतमुनि, शारङ्गदेव, नारद, तुम्बुरु",
      pramanaTexts: "नाट्यशास्त्र (३६ अध्याय), संगीतरत्नाकर (७ अध्याय), नारदीय शिक्षा",
      sevenNotes: "षड्ज (सा), ऋषभ (रे), गांधार (ग), मध्यम (म), पंचम (प), धैवत (ध), निषाद (नि)",
      rasaTheory: "शृंगार, हास्य, करुण, रौद्र, वीर, भयानक, बीभत्स, अद्भुत एवं शांत",
      canonicalCitation: "न तज्ज्ञानं न तच्छिल्पं न सा विद्या न सा कला । नासौ योगो न तत्कर्म नाट्येऽस्मिन् यन्न दृश्यते ॥ (नाट्यशास्त्र १.११६)"
    },
    overviewText: "सामवेद के गान से उद्भूत गांधर्ववेद ध्वनि (Sound) को केवल मनोरंजन नहीं, अपितु समाधि और मोक्ष का साधन मानता है। भरतमुनि के नाट्यशास्त्र में प्रसिद्ध रस-सूत्र है: 'विभावानुभावव्यभिचारिसंयोगाद्रसनिष्पत्तिः'। इसमें संगीत के चार वर्ग — तत (तार वाले), अवनद्ध (ढोल/मृदंग), सुषिर (बांसुरी/शंख) एवं घन (झांझ/कांस्य) का वर्गीकरण है।",
    enOverviewText: "Arising from the melodic chanting of the Samaveda, Gandharvaveda views musical sound (Nada) as a direct vehicle for transcendent realization. Bharata Muni's 36-chapter Natyashastra formulates the definitive Rasa theory and musical classification.",
    structureCards: [
      { num: "७", enNum: "7", title: "सप्त स्वर व २२ श्रुति", enTitle: "7 Svaras & 22 Shrutis", desc: "सा, रे, ग, म, प, ध, नि — मानव कंठ और वीणा के सूक्ष्म नाद।" },
      { num: "९", enNum: "9", title: "नवरस मीमांसा", enTitle: "The 9 Aesthetic Rasas", desc: "विभाव, अनुभाव व संचारी भावों के संयोग से रस की निष्पत्ति।" },
      { num: "४", enNum: "4", title: "चतुर्विध वाद्य", enTitle: "4 Classes of Instruments", desc: "तत (string), अवनद्ध (percussion), सुषिर (wind), घन (solid)।" }
    ],
    availableTexts: [],
    rishis: ["भरतमुनि", "शारङ्गदेव", "नारद"],
    devatas: ["सरस्वती", "शिव नटराज"],
    articles: [],
    relatedGranthas: []
  },

  "traditional-knowledge/dhanurveda": {
    categorySlug: "traditional-knowledge",
    subjectSlug: "dhanurveda",
    name: "धनुर्वेद — अस्त्र-शस्त्र विज्ञान",
    enName: "Dhanurveda (Martial Sciences)",
    eyebrow: "पारंपरिक विज्ञान • यजुर्वेद उपवेद एवं सैन्य नीति",
    enEyebrow: "TRADITIONAL KNOWLEDGE • DHANURVEDA MARTIAL CANON",
    intro: "धनुर्वेद यजुर्वेद का उपवेद है, जिसमें प्राचीन भारतीय युद्धकला, अस्त्र-शस्त्र निर्माण, पादसंधान, लक्ष्यभेद, व्यूहरचना और धर्मयुद्ध की आचार-संहिता का वैज्ञानिक निरूपण है।",
    enIntro: "Dhanurveda is the Upaveda of the Yajurveda, preserving ancient Indian martial arts, ballistics, archery, battlefield formations (Vyuhas), and the strict code of righteous warfare (Dharma-Yuddha).",
    quickInfo: {
      type: "उपवेद / सैन्य एवं अस्त्र विज्ञान",
      enType: "Martial & Ballistic Science",
      author: "महर्षि वसिष्ठ, विश्वामित्र, द्रोणाचार्य, परशुराम, सदाशिव",
      foundationalTexts: "वसिष्ठ धनुर्वेद, सदाशिव धनुर्वेद, अग्नि पुराण (धनुर्वेद अध्याय २४९-२५२)",
      fourClasses: "१. मुक्त (प्रक्षेपास्त्र/बाण), २. अमुक्त (खड्ग/गदा), ३. मुक्तामुक्त (प्रास/त्रिशूल), ४. यन्त्रमुक्त (यन्त्र प्रक्षेपित)",
      chariotRanks: "पदासिन, अश्वारोही, रथी, अतिरथी, महारथी",
      canonicalCitation: "चातुर्विध्यं तु बाणानां धनुर्वेदस्य लक्षणम् । मुक्तं चामुक्तमुक्तं च मुक्तामुक्तं च यन्त्रजम् ॥"
    },
    overviewText: "धनुर्वेद केवल बाण चलाने की विद्या नहीं, अपितु सर्वांगीण आत्मरक्षा, शारीरिक दृढ़ता, मानसिक एकाग्रता और धर्म की रक्षा का साधन है। इसमें धनुष, प्रत्यंचा और बाण के चयन, विभिन्न मुद्राओं (आलीढ, प्रत्यालीढ), लक्ष्य के प्रकारों और चक्रव्यूह, गरुड़व्यूह, मकरव्यूह जैसी सैन्य व्यूहरचनाओं का विस्तृत विवरण है।",
    enOverviewText: "Far beyond physical archery, Dhanurveda is an integrated discipline of mental concentration, breath mastery, ballistics, and battlefield strategy anchored in strict ethical rules that protected civilians and upheld honor.",
    structureCards: [
      { num: "४", enNum: "4", title: "चातुर्विध्य अस्त्र-शस्त्र", enTitle: "4 Weapon Classes", desc: "मुक्त (बाण/चक्र), अमुक्त (खड्ग), मुक्तामुक्त (त्रिशूल), यन्त्रमुक्त।" },
      { num: "८", enNum: "8", title: "स्थानक मुद्राएँ", enTitle: "8 Stances & Footwork", desc: "समपद, विशाख, मण्डल, आलीढ, प्रत्यालीढ, जात, दंडायत, स्वस्तिक।" },
      { num: "व्यूह", enNum: "Vyuha", title: "सैन्य व्यूहरचना", enTitle: "Battle Formations", desc: "चक्रव्यूह, पद्मव्यूह, गरुड़व्यूह, क्रौंचव्यूह एवं वज्रव्यूह।" }
    ],
    availableTexts: [],
    rishis: ["महर्षि वसिष्ठ", "विश्वामित्र", "परशुराम", "द्रोणाचार्य"],
    devatas: ["कार्तिकेय", "शिव पिनाकी"],
    articles: [],
    relatedGranthas: []
  },

  "traditional-knowledge/shulba-geometry": {
    categorySlug: "traditional-knowledge",
    subjectSlug: "shulba-geometry",
    name: "शुल्ब सूत्र — यज्ञवेदी ज्यामिति",
    enName: "Shulba Sutra Geometry",
    eyebrow: "पारंपरिक विज्ञान • कल्पवेदाङ्ग एवं वैदिक रेखागणित",
    enEyebrow: "TRADITIONAL KNOWLEDGE • VEDIC ALTAR GEOMETRY",
    intro: "शुल्ब सूत्र कल्प वेदांग के श्रौतसूत्रों का वह अंग हैं जिनमें यज्ञवेदियों के निर्माण हेतु ज्यामिति (Geometry) के मौलिक प्रमेय संकलित हैं। महर्षि बौधायन, आपस्तम्ब एवं कात्यायन के शुल्ब सूत्रों में पाइथागोरस प्रमेय से सदियों पूर्व का ज्यामितीय सिद्धांत सुरक्षित है।",
    enIntro: "The Shulba Sutras are the geometric manuals of the Kalpa Vedanga, detailing the precise mathematical principles, irrational numbers, and geometric conversions required to construct complex fire altars (Chitis).",
    quickInfo: {
      type: "वैदिक ज्यामिति एवं गणित",
      enType: "Vedic Geometry & Mathematics",
      author: "महर्षि बौधायन, आपस्तम्ब, कात्यायन, मानव",
      keySutra: "बौधायन शुल्ब सूत्र १.४८ (बौधायन-पाइथागोरस प्रमेय)",
      altarTypes: "श्येनचिति (बाज वेदी), कूर्मचिति (कछुआ वेदी), रथांगचिति, गरुड़चिति",
      mathematicalMilestones: "√२ का सूक्ष्म सन्निकट मान (1.4142156...), वृत्त का वर्गीकरण (Squaring the Circle)",
      canonicalCitation: "दीर्घचतुरस्रस्याक्ष्णया रज्जुः पार्श्वमानी तिर्यङ्मानी च यत्पृथग्भूते कुरुतस्तदुभयं करोति ॥ (बौधायन शुल्बसूत्र १.४८)"
    },
    overviewText: "बौधायन शुल्ब सूत्र (१.४८) में स्पष्ट उल्लेख है: आयताकार क्षेत्र के विकर्ण की रस्सी से जो क्षेत्रफल बनता है, वह उसकी दोनों भुजाओं पर बनी रस्सियों के क्षेत्रफलों के योग के बराबर होता है। इसके अतिरिक्त, श्येनचिति (बाज के आकार की वेदी) में ७.५ वर्ग पुरुष के क्षेत्रफल को शत-प्रतिशत संरक्षित रखते हुए विभिन्न आकारों में रूपांतरित करने का जटिल ज्यामितीय विज्ञान यहाँ उपलब्ध है।",
    enOverviewText: "Baudhayana Shulba Sutra 1.48 articulates the geometric theorem later credited to Pythagoras. The texts solve complex geometric challenges like squaring the circle and calculating the square root of 2 to five decimal places.",
    structureCards: [
      { num: "१.४८", enNum: "1.48", title: "बौधायन प्रमेय", enTitle: "Baudhayana Theorem", desc: "विकर्ण की रज्जु द्वारा दोनों भुजाओं के वर्गों का योग — मौलिक प्रमेय।" },
      { num: "श्येन", enNum: "Shyena", title: "श्येनचिति रचना", enTitle: "Falcon Fire Altar", desc: "बाज के पंखों व पूंछ के रूप में ईंटों की ५ परतों की जटिल रचना।" },
      { num: "√२", enNum: "√2", title: "करणी मान (Irrational Numbers)", enTitle: "Approximation of √2", desc: "१ + १/३ + १/(३x४) - १/(३x४x३४) = १.४१४२१५६... सूक्ष्म गणित।" }
    ],
    availableTexts: [],
    rishis: ["महर्षि बौधायन", "आपस्तम्ब", "कात्यायन"],
    devatas: ["अग्नि", "प्रजापति"],
    articles: [],
    relatedGranthas: []
  },

  "traditional-knowledge/vrikshayurveda": {
    categorySlug: "traditional-knowledge",
    subjectSlug: "vrikshayurveda",
    name: "वृक्षायुर्वेद — पादप विज्ञान",
    enName: "Vrikshayurveda (Botany)",
    eyebrow: "पारंपरिक विज्ञान • सुरपाल प्रणीत वनस्पति एवं पर्यावरण शास्त्र",
    enEyebrow: "TRADITIONAL KNOWLEDGE • BOTANY & PLANT PATHOLOGY",
    intro: "वृक्षायुर्वेद प्राचीन भारत का वनस्पति एवं पादप चिकित्सा शास्त्र है। सुरपाल प्रणीत वृक्षायुर्वेद एवं वराहमिहिर की बृहत्संहिता में बीजोत्पत्ति, रोपण, संवर्धन, पादप-रोग निदान, जैविक खाद (कुणपजल) और पर्यावरण संरक्षण के कालजयी सूत्र हैं।",
    enIntro: "Vrikshayurveda is the classical Sanskrit science of arbori-horticulture authored by Surapala, detailing seed preparation, grafting, plant pathology, bio-fertilizers (Kunapajala), and ecological equilibrium.",
    quickInfo: {
      type: "पादप एवं वनस्पति विज्ञान",
      enType: "Botany & Horticulture",
      author: "सुरपाल, वराहमिहिर, महर्षि पराशर",
      pramanaTexts: "सुरपाल वृक्षायुर्वेद, बृहत्संहिता (अध्याय ५५ पादपविवक्षा), कृषि-पराशर",
      keyInventions: "कुणपजल (विश्व की प्रथम जैविक किण्वित खाद), बीजोपचार, पादप-शल्यक्रिया",
      canonicalCitation: "दश कूप समा वापी दशवापी समो ह्रदः । दशह्रद समः पुत्रो दशपुत्र समो द्रुमः ॥ (मत्स्य पुराण १५४.५१२)"
    },
    overviewText: "वृक्षायुर्वेद में वृक्षों को मानव की भांति वात-पित्त-कफ त्रिदोष से युक्त माना गया है। पत्तियों का सूखना, असमय फल गिरना अथवा कीट लगना वात व कफ दोष के लक्षण हैं, जिनका उपचार नीम, तिल, घी, दूध और कुणपजल के लेप से किया जाता था। मत्स्य पुराण का यह श्लोक कि 'दस पुत्रों के बराबर एक वृक्ष होता है' भारतीय पर्यावरण चिंतन का शिखर है।",
    enOverviewText: "Surapala's Vrikshayurveda applies Tridosha theory to plant biology. It pioneered organic fertilizers like Kunapajala, natural insecticides from Azadirachta indica (Neem), grafting techniques, and sacred grove ecology.",
    structureCards: [
      { num: "१", enNum: "1", title: "बीजोत्पत्ति व संस्कार", enTitle: "Seed Preparation", desc: "दुग्ध, भस्म, गोबर व तिल के लेप द्वारा बीजों का शुद्धिकरण।" },
      { num: "२", enNum: "2", title: "कुणपजल (जैव उर्वरक)", enTitle: "Kunapajala Fertilizer", desc: "किण्वित प्राकृतिक अर्क जो पादपों को असीम पोषण देता है।" },
      { num: "३", enNum: "3", title: "पादप रोग व चिकित्सा", enTitle: "Plant Pathology", desc: "त्रिदोष आधारित वनस्पति रोगों की प्राकृतिक वनौषधियों से चिकित्सा।" }
    ],
    availableTexts: [],
    rishis: ["सुरपाल", "वराहमिहिर", "पराशर"],
    devatas: ["वनस्पति देव", "सोम"],
    articles: [],
    relatedGranthas: []
  },

  // ==========================================
  // BRAHMANA SUBJECTS
  // ==========================================
  "brahmana/shatapatha-brahmana": {
    categorySlug: "brahmana",
    subjectSlug: "shatapatha-brahmana",
    name: "शतपथ ब्राह्मण",
    enName: "Shatapatha Brahmana",
    eyebrow: "ब्राह्मण ग्रंथ • शुक्ल यजुर्वेद वाजसनेयि माध्यन्दिन शाखा",
    enEyebrow: "BRAHMANA LITERATURE • SHUKLA YAJURVEDA CANON",
    intro: "शतपथ ब्राह्मण वैदिक वाङ्मय का सर्वाधिक विशाल एवं महत्वपूर्ण ब्राह्मण ग्रंथ है। इसमें १०० अध्याय और १४ काण्ड हैं। महर्षि याज्ञवल्क्य द्वारा उपदिष्ट इस ग्रंथ में दर्शपूर्णमास, अग्निहोत्र, सोमयाग, राजसूय, अश्वमेध, अग्निचयन एवं १४वें काण्ड में विश्वविख्यात बृहदारण्यकोपनिषद् समाहित है।",
    enIntro: "The Shatapatha Brahmana is the monumental 100-chapter liturgical and cosmological scripture of the Shukla Yajurveda, concluding in its 14th Kanda with the magnificent Brihadaranyaka Upanishad.",
    quickInfo: {
      type: "वैदिक ब्राह्मण ग्रंथ",
      enType: "Vedic Brahmana Scripture",
      veda: "शुक्ल यजुर्वेद",
      shakha: "माध्यन्दिन एवं काण्व शाखा",
      chiefRishis: "महर्षि याज्ञवल्क्य",
      division: "१०० अध्याय, १४ काण्ड, ४३८ ब्राह्मण, ७६२४ कण्डिकाएँ",
      narratives: "विदेह माधव, मनु-मत्स्य जलप्लावन आख्यान, उर्वशी-पुरूरवा आख्यान",
      canonicalCitation: "यज्ञो वै श्रेष्ठतमं कर्म — शतपथ ब्राह्मण १.७.१.५"
    },
    overviewText: "शतपथ ब्राह्मण को वैदिक कर्मकांड का एनसाइक्लोपीडिया कहा जाता है। इसके प्रथम काण्ड में दर्शपूर्णमास याग, द्वितीय में अग्न्याधान व अग्निहोत्र, पंचम में राजसूय व वाजपेय, छठे से दसवें में अग्निचयन (वेदी निर्माण का ब्रह्मांडीय रहस्य), तेरहवें में अश्वमेध व नरमेध, तथा चौदहवें काण्ड में आरण्यक और बृहदारण्यक उपनिषद स्थित है। विदेह माधव द्वारा सरस्वती तट से सदानीरा (गंडकी) तक वैदिक संस्कृति के प्रसार का ऐतिहासिक विवरण इसी ग्रंथ में है।",
    enOverviewText: "The Shatapatha Brahmana provides the cosmic rationale behind Vedic rituals, viewing the altar as a reproduction of the universe and time itself. It preserves seminal narratives including the Deluge of Manu, Videha Madhava's eastward migration, and Pururavas-Urvashi.",
    structureCards: [
      { num: "१-५", enNum: "1-5", title: "हविर्यज्ञ व सोमयाग", enTitle: "Haviryajna & Soma", desc: "दर्शपूर्णमास, अग्निहोत्र, चातुर्मास्य, वाजपेय एवं राजसूय विधान।" },
      { num: "६-१०", enNum: "6-10", title: "शाण्डिल्य काण्ड (अग्निचयन)", enTitle: "Agnicayana Geometry", desc: "५ परतों की ईंटों से महावेदी निर्माण एवं प्रजापति का तात्विक स्वरूप।" },
      { num: "११-१४", enNum: "11-14", title: "अश्वमेध व बृहदारण्यक", enTitle: "Ashvamedha & Upanishad", desc: "सौत्रामणि, अश्वमेध याग तथा १४वें काण्ड में बृहदारण्यकोपनिषद्।" }
    ],
    availableTexts: [],
    rishis: ["महर्षि याज्ञवल्क्य", "शाण्डिल्य"],
    devatas: ["प्रजापति", "अग्नि", "इन्द्र"],
    articles: [],
    relatedGranthas: []
  },

  "brahmana/aitareya-brahmana": {
    categorySlug: "brahmana",
    subjectSlug: "aitareya-brahmana",
    name: "ऐतरेय ब्राह्मण",
    enName: "Aitareya Brahmana",
    eyebrow: "ब्राह्मण ग्रंथ • ऋग्वेद शाकल शाखा",
    enEyebrow: "BRAHMANA LITERATURE • RIGVEDA REPUTED CANON",
    intro: "ऐतरेय ब्राह्मण ऋग्वेद का सर्वाधिक प्रमुख ब्राह्मण ग्रंथ है। महर्षि महीदास ऐतरेय द्वारा संकलित इस ग्रंथ में ४० अध्याय और ८ पंचिकाएँ हैं। इसमें सोमयाग, अग्निष्टोम, राजसूय, महाभिषेक और विश्वप्रसिद्ध शुनःशेप आख्यान तथा 'चरैवेति चरैवेति' का अमृत संदेश है।",
    enIntro: "The Aitareya Brahmana is the premier ritual treatise of the Rigveda attributed to Mahidasa Aitareya, spanning 40 chapters across 8 Panchikas, renowned for the Shunahshepa legend and the 'Charaiveti' exhortation.",
    quickInfo: {
      type: "ऋग्वेदीय ब्राह्मण ग्रंथ",
      enType: "Rigvedic Brahmana Treatise",
      veda: "ऋग्वेद",
      shakha: "शाकल शाखा",
      chiefRishis: "महीदास ऐतरेय (इतरा के पुत्र)",
      division: "८ पंचिकाएँ, ४० अध्याय, २८५ खंड",
      famousHymn: "चरैवेति चरैवेति (चलते रहो, चलते रहो)",
      canonicalCitation: "नाना श्रान्ताय श्रीरस्ति इति रोहित शुश्रुम । चरैवेति चरैवेति ॥ — ऐतरेय ब्राह्मण ७.१५"
    },
    overviewText: "ऐतरेय ब्राह्मण में होता (ऋग्वेद के पुरोहित) के कर्तव्यों का विशद विवेचन है। प्रथम पांच पंचिकाओं में सोमयाग का वर्णन है। सातवीं पंचिका में शुनःशेप की प्रसिद्ध कथा है, जिसमें राजा हरिश्चंद्र, वरुण देव और विश्वामित्र का प्रसंग आता है। इसी में इंद्र द्वारा रोहित को दिया गया अमर उपदेश 'चरैवेति चरैवेति' (जो चलता है उसका भाग्य भी जाग उठता है) संकलित है। आठवीं पंचिका में चक्रवर्ती राजाओं के ऐन्द्र महाभिषेक का प्रामाणिक विधान है।",
    enOverviewText: "Focusing on the Hotri priest of the Rigveda, the Aitareya Brahmana details the Soma sacrifice, the royal consecration of paramount rulers (Aindra Mahabhisheka), and the golden philosophy of tireless perseverance in the 'Charaiveti' hymn.",
    structureCards: [
      { num: "१-५", enNum: "1-5", title: "सोमयाग व अग्निष्टोम", enTitle: "Soma & Agnishtoma", desc: "दीक्षा, प्रवर्ग्य, प्रातर्सवन, माध्यन्दिन एवं तृतीयसवन का विधान।" },
      { num: "६-७", enNum: "6-7", title: "शुनःशेप व चरैवेति", enTitle: "Shunahshepa & Charaiveti", desc: "शुनःशेप उपाख्यान, विश्वामित्र का अनुग्रह एवं चरैवेति उपदेश।" },
      { num: "८", enNum: "8", title: "राज्याभिषेक व महाभिषेक", enTitle: "Royal Consecrations", desc: "चक्रवर्ती राजाओं का ऐन्द्र महाभिषेक एवं पुरोहित का महत्व।" }
    ],
    availableTexts: [],
    rishis: ["महीदास ऐतरेय", "विश्वामित्र"],
    devatas: ["इन्द्र", "वरुण", "अग्नि"],
    articles: [],
    relatedGranthas: []
  },

  "brahmana/taittiriya-brahmana": {
    categorySlug: "brahmana",
    subjectSlug: "taittiriya-brahmana",
    name: "तैत्तिरीय ब्राह्मण",
    enName: "Taittiriya Brahmana",
    eyebrow: "ब्राह्मण ग्रंथ • कृष्ण यजुर्वेद तैत्तिरीय शाखा",
    enEyebrow: "BRAHMANA LITERATURE • KRISHNA YAJURVEDA",
    intro: "तैत्तिरीय ब्राह्मण कृष्ण यजुर्वेद की तैत्तिरीय शाखा का ब्राह्मण ग्रंथ है। इसमें ३ अष्टक (काण्ड) हैं। इसमें नक्षत्र याग, सौत्रामणि, अश्वमेध, पुरुषमेध एवं नचिकेता का आख्यान स्थित है, जो आगे चलकर कठोपनिषद् का आधार बना।",
    enIntro: "The Taittiriya Brahmana belongs to the Krishna Yajurveda, arranged in 3 Ashtakas, illuminating stellar astronomy (Nakshatra sacrifices), the Sautramani rite, and the seminal narrative of Nachiketa.",
    quickInfo: {
      type: "कृष्ण यजुर्वेदीय ब्राह्मण",
      enType: "Krishna Yajurvedic Brahmana",
      veda: "कृष्ण यजुर्वेद",
      shakha: "तैत्तिरीय शाखा",
      chiefRishis: "तित्तिरि ऋषि, महर्षि वैशम्पायन",
      division: "३ अष्टक (काण्ड), २८ प्रपाठक",
      keyNarrative: "नचिकेतोपाख्यान (कठोपनिषद का पूर्व रूप)"
    },
    overviewText: "तैत्तिरीय ब्राह्मण में नक्षत्रों और उनकी अधिष्ठाता देवियों के अनुसार यज्ञों का विशेष विधान है। इसके तृतीय अष्टक (३.११) में नचिकेता की कथा आती है, जहाँ वह यमराज से संवाद कर 'नाचिकेत अग्नि' का रहस्य प्राप्त करता है।",
    enOverviewText: "Spanning three Ashtakas, this text pairs astral observations with sacrificial timing and preserves the primordial seed of the Katha Upanishad through the dialogue between young Nachiketa and Yama.",
    structureCards: [],
    availableTexts: [],
    rishis: ["तित्तिरि", "वैशम्पायन"],
    devatas: ["प्रजापति", "यम", "अग्नि"],
    articles: [],
    relatedGranthas: []
  },

  "brahmana/tandya-panchavimsha": {
    categorySlug: "brahmana",
    subjectSlug: "tandya-panchavimsha",
    name: "ताण्ड्य (पंचविंश) ब्राह्मण",
    enName: "Tandya (Panchavimsha) Brahmana",
    eyebrow: "ब्राह्मण ग्रंथ • सामवेद कौथुम व राणायनीय शाखा",
    enEyebrow: "BRAHMANA LITERATURE • SAMAVEDA PRAUDHA BRAHMANA",
    intro: "ताण्ड्य ब्राह्मण (जिसे २५ अध्यायों के कारण पंचविंश अथवा प्रौढ़ ब्राह्मण भी कहा जाता है) सामवेद का सर्वाधिक महत्वपूर्ण ब्राह्मण ग्रंथ है। इसमें सामगान की विविध धुनों, स्तोमों एवं व्रात्यस्तोम याग का निरूपण है।",
    enIntro: "The Tandya (Panchavimsha) Brahmana is the master liturgical compendium of the Samaveda spanning 25 Prapathakas, formulating the Vratyastoma purification rites and the sonic architecture of Saman chants.",
    quickInfo: {
      type: "सामवेदीय ब्राह्मण ग्रंथ",
      enType: "Samavedic Liturgical Brahmana",
      veda: "सामवेद",
      shakha: "कौथुम एवं राणायनीय शाखा",
      chiefRishis: "महर्षि ताण्ड्य",
      division: "२५ प्रपाठक (अध्याय)",
      specialRites: "व्रात्यस्तोम (आर्य संस्कृति में समावेशन संस्कार)"
    },
    overviewText: "ताण्ड्य ब्राह्मण में उद्गातृ पुरोहितों के सामगान का पूर्ण विधान है। इसमें 'व्रात्यस्तोम' का अत्यंत ऐतिहासिक महत्व है, जिसके द्वारा वैदिक मर्यादा से च्युत अथवा बाह्य जनों को संस्कारित कर वैदिक समाज में सम्मिलित किया जाता था।",
    enOverviewText: "The 25 Prapathakas govern the melodic chanting of the Udgatri priesthood, providing vital historical evidence of the Vratyastoma integration rites.",
    structureCards: [],
    availableTexts: [],
    rishis: ["महर्षि ताण्ड्य"],
    devatas: ["इन्द्र", "सोम"],
    articles: [],
    relatedGranthas: []
  },

  "brahmana/gopatha-brahmana": {
    categorySlug: "brahmana",
    subjectSlug: "gopatha-brahmana",
    name: "गोपथ ब्राह्मण",
    enName: "Gopatha Brahmana",
    eyebrow: "ब्राह्मण ग्रंथ • अथर्ववेद शौनक व पैप्पलाद शाखा",
    enEyebrow: "BRAHMANA LITERATURE • ATHARVAVEDA SOLE BRAHMANA",
    intro: "गोपथ ब्राह्मण अथर्ववेद का एकमात्र उपलब्ध ब्राह्मण ग्रंथ है। इसमें दो भाग हैं: पूर्व गोपथ (५ प्रपाठक) एवं उत्तर गोपथ (६ प्रपाठक)। इसमें ब्रह्मा पुरोहित के सर्वोच्च महत्व, ॐकार की तात्विक उत्पत्ति एवं गायत्री के गूढ़ार्थ का वर्णन है।",
    enIntro: "The Gopatha Brahmana is the sole surviving ritual commentary of the Atharvaveda, divided into Purva (5 Prapathakas) and Uttara (6 Prapathakas), illuminating the primordial sound Om and the Brahma priesthood.",
    quickInfo: {
      type: "अथर्ववेदीय ब्राह्मण ग्रंथ",
      enType: "Atharvavedic Brahmana",
      veda: "अथर्ववेद",
      shakha: "शौनक एवं पैप्पलाद शाखा",
      chiefRishis: "गोपथ ऋषि, अथर्वा, अङ्गिरा",
      division: "११ प्रपाठक (पूर्व गोपथ ५ + उत्तर गोपथ ६)",
      keySubjects: "ॐकार निरूपण, गायत्री महात्म्य, ब्रह्मा पुरोहित की प्रतिष्ठा"
    },
    overviewText: "गोपथ ब्राह्मण में सृष्टि के प्रारंभ में ब्रह्म से ॐकार की उत्पत्ति, गायत्री के २४ अक्षरों का तात्विक रहस्य और यज्ञ में चतुर्ऋत्विज (होता, अध्वर्यु, उद्गाता और ब्रह्मा) में ब्रह्मा के मौन व सर्व-निरीक्षक रूप का निरूपण है।",
    enOverviewText: "Preserving eleven Prapathakas, the Gopatha Brahmana establishes the Atharvaveda as the consummate 'Brahmaveda' overseeing and rectifying all sacrificial omissions through supreme knowledge.",
    structureCards: [],
    availableTexts: [],
    rishis: ["गोपथ", "अथर्वा"],
    devatas: ["परब्रह्म", "गायत्री"],
    articles: [],
    relatedGranthas: []
  },

  // ==========================================
  // ARANYAKA SUBJECTS
  // ==========================================
  "aranyaka/aitareya-aranyaka": {
    categorySlug: "aranyaka",
    subjectSlug: "aitareya-aranyaka",
    name: "ऐतरेय आरण्यक",
    enName: "Aitareya Aranyaka",
    eyebrow: "आरण्यक ग्रंथ • ऋग्वेद शाकल शाखा",
    enEyebrow: "ARANYAKA LITERATURE • RIGVEDA FOREST TREATISE",
    intro: "ऐतरेय आरण्यक ऋग्वेद का प्रमुख आरण्यक है, जिसमें ५ आरण्यक (भाग) हैं। इसमें महाव्रत, प्राणविद्या और उक्थ की दार्शनिक मीमांसा है। इसके द्वितीय आरण्यक के अध्याय ४ से ६ तक सुप्रसिद्ध 'ऐतरेयोपनिषद्' समाहित है।",
    enIntro: "The Aitareya Aranyaka of the Rigveda consists of five forest books, expounding the Mahavrata liturgy, breath meditation, and culminating in chapters 4-6 of Book II as the Aitareya Upanishad.",
    quickInfo: {
      type: "ऋग्वेदीय आरण्यक ग्रंथ",
      enType: "Rigvedic Aranyaka Treatise",
      veda: "ऋग्वेद",
      shakha: "शाकल शाखा",
      chiefRishis: "महीदास ऐतरेय",
      division: "५ आरण्यक (भाग)",
      includedUpanishad: "ऐतरेयोपनिषद् (द्वितीय आरण्यक में)",
      canonicalCitation: "पुरुषे ह्येवाविस्तरां तमात्मा स हि प्रज्ञानेन संपन्नतमो विज्ञातं वदति — ऐतरेय आरण्यक २.३.२"
    },
    overviewText: "ऐतरेय आरण्यक में मनुष्य में चेतना के क्रमिक विकास का अत्यंत वैज्ञानिक दार्शनिक सिद्धांत है: वनस्पतियों में केवल रस का भान है, पशुओं में संवेदन है, किंतु मनुष्य में प्रज्ञान (विवेक) सर्वाधिक विकसित है।",
    enOverviewText: "Book II (2.3.2) contains an astonishing classical evolutionary insight: consciousness manifests progressively from plants to animals, finding deliberate self-conscious reflection (prajnana) in humanity.",
    structureCards: [],
    availableTexts: [],
    rishis: ["महीदास ऐतरेय"],
    devatas: ["प्राण", "परब्रह्म"],
    articles: [],
    relatedGranthas: []
  },

  "aranyaka/taittiriya-aranyaka": {
    categorySlug: "aranyaka",
    subjectSlug: "taittiriya-aranyaka",
    name: "तैत्तिरीय आरण्यक",
    enName: "Taittiriya Aranyaka",
    eyebrow: "आरण्यक ग्रंथ • कृष्ण यजुर्वेद तैत्तिरीय शाखा",
    enEyebrow: "ARANYAKA LITERATURE • KRISHNA YAJURVEDA",
    intro: "तैत्तिरीय आरण्यक में १० प्रपाठक हैं। इसमें आरुण केतुक अग्निचयन, प्रवर्ग्य याग, तथा सातवें, आठवें और नवें प्रपाठक में 'तैत्तिरीयोपनिषद्' (शिक्षावल्ली, ब्रह्मानन्दवल्ली, भृगुवल्ली) एवं दसवें में 'महानारायणोपनिषद्' स्थित है।",
    enIntro: "The Taittiriya Aranyaka comprises ten Prapathakas of the Krishna Yajurveda, housing both the Taittiriya Upanishad (Prapathakas 7-9) and the Mahanarayana Upanishad (Prapathaka 10).",
    quickInfo: {
      type: "कृष्ण यजुर्वेदीय आरण्यक",
      enType: "Krishna Yajurvedic Aranyaka",
      veda: "कृष्ण यजुर्वेद",
      shakha: "तैत्तिरीय शाखा",
      chiefRishis: "भृगु, वरुण, त्रिशंकु",
      division: "१० प्रपाठक",
      includedUpanishads: "तैत्तिरीयोपनिषद् एवं महानारायणोपनिषद्"
    },
    overviewText: "तैत्तिरीय आरण्यक में ब्रह्मांडीय ऊर्जाओं, आरुण केतुकों और पंचमहायज्ञों का विशद वर्णन है। इसी में प्रसिद्ध मंत्र 'सत्यं वद धर्मं चर' और पंचकोश विवेक (अन्नमय, प्राणमय, मनोमय, विज्ञानमय, आनंदमय) का मूल आधार है।",
    enOverviewText: "This text bridges liturgical offerings with deep contemplation on the five sheaths of the soul (Pancha Koshas) and eternal ethical vows ('Satyam Vada, Dharmam Chara').",
    structureCards: [],
    availableTexts: [],
    rishis: ["वरुण", "भृगु"],
    devatas: ["नारायण", "सूर्य"],
    articles: [],
    relatedGranthas: []
  },

  "aranyaka/brihadaranyaka": {
    categorySlug: "aranyaka",
    subjectSlug: "brihadaranyaka",
    name: "बृहदारण्यक",
    enName: "Brihadaranyaka",
    eyebrow: "आरण्यक ग्रंथ • शुक्ल यजुर्वेद शतपथ ब्राह्मण १४वां काण्ड",
    enEyebrow: "ARANYAKA LITERATURE • SHUKLA YAJURVEDA 14TH KANDA",
    intro: "बृहदारण्यक ('विशाल वन ग्रंथ') शतपथ ब्राह्मण का चौदहवां काण्ड है। इसमें महर्षि याज्ञवल्क्य, विदुषी गार्गी, मैत्रेयी और राजा जनक के ऐतिहासिक ब्रह्म-संवाद तथा अमर प्रार्थना 'असतो मा सद्गमय' स्थित है।",
    enIntro: "The Brihadaranyaka ('Great Forest Book') forms the 14th Kanda of the Shatapatha Brahmana, immortalizing the dialogues of Sage Yajnavalkya with Maitreyi, Gargi, and King Janaka.",
    quickInfo: {
      type: "महा-आरण्यक एवं उपनिषद",
      enType: "The Monumental Forest Scripture",
      veda: "शुक्ल यजुर्वेद",
      shakha: "माध्यन्दिन एवं काण्व शाखा",
      chiefRishis: "महर्षि याज्ञवल्क्य, गार्गी वाचक्नवी, मैत्रेयी",
      division: "६ प्रपाठक (मधु, मुनि व खिल काण्ड)",
      canonicalCitation: "असतो मा सद्गमय तमसो मा ज्योतिर्गमय मृत्योर्माऽमृतं गमय ॥ — बृहदारण्यक १.३.२८"
    },
    overviewText: "बृहदारण्यक में अश्वमेध के आध्यात्मिक रूपांतरण से लेकर आत्मतत्व की सर्वोच्च मीमांसा है। याज्ञवल्क्य मैत्रेयी से कहते हैं: 'न वा अरे पत्युः कामाय पतिः प्रियो भवत्यात्मनस्तु कामाय पतिः प्रियो भवति' — आत्मा के ही निमित्त सब कुछ प्रिय होता है; 'आत्मा वा अरे द्रष्टव्यः श्रोतव्यो मन्तव्यो निदिध्यासितव्यः'।",
    enOverviewText: "Uniting forest contemplation with non-dual philosophy, it expounds the celebrated prayer 'Lead us from the unreal to the real, from darkness to light, from death to immortality' and the imperishable Neti-Neti realization.",
    structureCards: [],
    availableTexts: [],
    rishis: ["याज्ञवल्क्य", "मैत्रेयी", "गार्गी"],
    devatas: ["परब्रह्म"],
    articles: [],
    relatedGranthas: []
  },

  "aranyaka/shankhayana-aranyaka": {
    categorySlug: "aranyaka",
    subjectSlug: "shankhayana-aranyaka",
    name: "शांखायन (कौषीतकि) आरण्यक",
    enName: "Shankhayana (Kaushitaki) Aranyaka",
    eyebrow: "आरण्यक ग्रंथ • ऋग्वेद कौषीतकि शाखा",
    enEyebrow: "ARANYAKA LITERATURE • RIGVEDA KAUSHITAKI RECENSION",
    intro: "शांखायन आरण्यक ऋग्वेद की कौषीतकि शाखा का १५ अध्यायों का आरण्यक ग्रंथ है। इसमें प्राणोपासना, आंतरिक अग्निहोत्र और अध्याय ३ से ६ तक कौषीतकि उपनिषद समाहित है।",
    enIntro: "The Shankhayana (Kaushitaki) Aranyaka comprises 15 chapters of the Rigveda, exploring the internal Agnihotra, meditation on vital energy (Prana), and housing the Kaushitaki Upanishad in chapters 3-6.",
    quickInfo: {
      type: "ऋग्वेदीय कौषीतकि आरण्यक",
      enType: "Rigvedic Forest Scripture",
      veda: "ऋग्वेद",
      shakha: "कौषीतकि / शांखायन शाखा",
      chiefRishis: "कौषीतकि, शांखायन, कहोल",
      division: "१५ अध्याय",
      includedUpanishad: "कौषीतकि उपनिषद् (अध्याय ३-६)"
    },
    overviewText: "शांखायन आरण्यक में बाह्य कर्मकांड के स्थान पर मानसिक प्राणाग्निहोत्र का विधान है — जब तक मनुष्य बोलता है तब तक श्वास की आहुति देता है, और जब श्वास लेता है तब वाणी की आहुति देता है।",
    enOverviewText: "This treatise interiorizes the external sacrificial fires into the unbroken cycle of breath and speech as continuous spiritual offering.",
    structureCards: [],
    availableTexts: [],
    rishis: ["शांखायन", "कौषीतकि"],
    devatas: ["प्राण", "ब्रह्म"],
    articles: [],
    relatedGranthas: []
  },

  // ==========================================
  // UPAVEDA SUBJECTS
  // ==========================================
  "upaveda/ayurveda": {
    categorySlug: "upaveda",
    subjectSlug: "ayurveda",
    name: "आयुर्वेद (उपवेद)",
    enName: "Ayurveda Upaveda",
    eyebrow: "उपवेद • ऋग्वेद / अथर्ववेद उपवेद",
    enEyebrow: "UPAVEDA • TRADITIONAL MEDICINE & LONGEVITY",
    intro: "आयुर्वेद सनातन परंपरा का आदि चिकित्सा एवं जीवन विज्ञान उपवेद है। इसमें त्रिदोष, अष्टांग आयुर्वेद एवं प्राकृतिक चिकित्सा द्वारा शारीरिक, मानसिक एवं आध्यात्मिक स्वास्थ्य की रक्षा का विधान है।",
    enIntro: "Ayurveda is the classical Upaveda of life and longevity, harmonizing physiological doshas, herbal pharmacology, and mind-body equilibrium.",
    quickInfo: {
      type: "उपवेद (चिकित्सा विज्ञान)",
      enType: "Medical Upaveda",
      vedaAffiliation: "ऋग्वेद एवं अथर्ववेद",
      chiefAcharyas: "धन्वन्तरि, चरक, सुश्रुत, कश्यप",
      ashtanga: "८ अंग (काय, शल्य, शालाक्य, कौमारभृत्य, अगद, भूतविद्या, रसायन, वाजीकरण)",
      canonicalCitation: "धर्मार्थकाममोक्षाणामारोग्यं मूलमुत्तमम् — चरक सूत्र १.१५"
    },
    overviewText: "आयुर्वेद केवल रोगों की चिकित्सा नहीं करता, अपितु स्वास्थ्य के संरक्षण (स्वस्थस्य स्वास्थ्यरक्षणम्) पर बल देता है। इसमें दिनचर्या, ऋतुचर्या और सद्वृत्त के पालन से दीर्घायु की प्राप्ति होती है।",
    enOverviewText: "Ayurveda defines health (Svastha) as equilibrium of doshas, digestive fire (Agni), tissue states (Dhatus), waste excretion (Malas), paired with serene senses, mind, and soul.",
    structureCards: [],
    availableTexts: [],
    rishis: ["धन्वन्तरि", "चरक"],
    devatas: ["धन्वन्तरि"],
    articles: [],
    relatedGranthas: []
  },

  "upaveda/dhanurveda": {
    categorySlug: "upaveda",
    subjectSlug: "dhanurveda",
    name: "धनुर्वेद (उपवेद)",
    enName: "Dhanurveda Upaveda",
    eyebrow: "उपवेद • यजुर्वेद उपवेद एवं अस्त्र विज्ञान",
    enEyebrow: "UPAVEDA • MARTIAL SCIENCES OF YAJURVEDA",
    intro: "धनुर्वेद यजुर्वेद का उपवेद है। इसमें बाण-संधान, अस्त्र-शस्त्र निर्माण, पादकौशल, व्यूह-रचना एवं धर्मयुद्ध की संपूर्ण नीति समाहित है।",
    enIntro: "Dhanurveda is the martial Upaveda of the Yajurveda, transmitting combat discipline, strategic formations, and the ethical defense of righteousness.",
    quickInfo: {
      type: "उपवेद (सैन्य विज्ञान)",
      enType: "Martial Upaveda",
      vedaAffiliation: "यजुर्वेद",
      chiefAcharyas: "वसिष्ठ, विश्वामित्र, द्रोण, परशुराम"
    },
    overviewText: "वसिष्ठ धनुर्वेद के अनुसार धनुर्वेद का मुख्य प्रयोजन दुष्टों का दमन और साधुओं व धर्म की रक्षा करना है। इसमें धनुष, चक्र, खड्ग, गदा, कुंत और पाश आदि अस्त्रों के प्रयोग का विधान है।",
    enOverviewText: "Anchored in righteous statecraft, Dhanurveda codifies the weapon classifications, psychological composure in combat, and the defense of the vulnerable.",
    structureCards: [],
    availableTexts: [],
    rishis: ["वसिष्ठ", "विश्वामित्र"],
    devatas: ["शिव पिनाकी"],
    articles: [],
    relatedGranthas: []
  },

  "upaveda/gandharvaveda": {
    categorySlug: "upaveda",
    subjectSlug: "gandharvaveda",
    name: "गांधर्ववेद (उपवेद)",
    enName: "Gandharvaveda Upaveda",
    eyebrow: "उपवेद • सामवेद उपवेद एवं नाद विद्या",
    enEyebrow: "UPAVEDA • SACRED MUSIC OF SAMAVEDA",
    intro: "गांधर्ववेद सामवेद का उपवेद है। इसमें नाद, स्वर, ग्राम, मूर्च्छना, राग एवं भरतमुनि प्रणीत नाट्यशास्त्र के रस सिद्धांत का निरूपण है।",
    enIntro: "Gandharvaveda is the aesthetic Upaveda of the Samaveda, elevating vocal and instrumental melody into direct spiritual absorption.",
    quickInfo: {
      type: "उपवेद (संगीत व रस विज्ञान)",
      enType: "Aesthetics & Music Upaveda",
      vedaAffiliation: "सामवेद",
      chiefAcharyas: "भरतमुनि, नारद, तुम्बुरु, शारङ्गदेव"
    },
    overviewText: "सामवेद की ऋचाओं के सस्वर गान से रागों की उत्पत्ति हुई। गांधर्ववेद मन को एकाग्र कर ईश्वर में लीन करने का सर्वाधिक सुगम और आनंदमयी मार्ग है।",
    enOverviewText: "Synthesizing vocal chanting, instruments, and classical dance, it celebrates sound vibration as the primal expression of the absolute Divine.",
    structureCards: [],
    availableTexts: [],
    rishis: ["भरतमुनि", "नारद"],
    devatas: ["सरस्वती"],
    articles: [],
    relatedGranthas: []
  },

  "upaveda/sthapatyaveda": {
    categorySlug: "upaveda",
    subjectSlug: "sthapatyaveda",
    name: "स्थापत्यवेद (उपवेद)",
    enName: "Sthapatyaveda Upaveda",
    eyebrow: "उपवेद • अथर्ववेद उपवेद एवं वास्तु शास्त्र",
    enEyebrow: "UPAVEDA • ARCHITECTURE & ENGINEERING OF ATHARVAVEDA",
    intro: "स्थापत्यवेद (अर्थशास्त्र व शिल्प) अथर्ववेद का उपवेद है। इसमें नगर नियोजन, बांध, जलाशय, दुर्ग, प्रासाद एवं यंत्र निर्माण की संपूर्ण यांत्रिकी समाहित है।",
    enIntro: "Sthapatyaveda is the architectural and engineering Upaveda of the Atharvaveda, encompassing civic design, temple geometry, water management, and mechanical arts.",
    quickInfo: {
      type: "उपवेद (शिल्प एवं स्थापत्य)",
      enType: "Engineering & Architectural Upaveda",
      vedaAffiliation: "अथर्ववेद",
      chiefAcharyas: "विश्वकर्मा, मय, मानसार, भोज"
    },
    overviewText: "स्थापत्यवेद केवल भवन निर्माण नहीं, अपितु समाज के भौतिक आधारभूत ढांचे — सेतु, जलाशय, नगर सुरक्षा और प्राकृतिक संपदा के प्रबंधन का प्राचीन भारतीय विज्ञान है।",
    enOverviewText: "From rock-cut temples to intricate urban reservoirs, Sthapatyaveda codified the mechanical mastery of ancient Indian civil engineering.",
    structureCards: [],
    availableTexts: [],
    rishis: ["विश्वकर्मा", "मयमुनि"],
    devatas: ["विश्वकर्मा"],
    articles: [],
    relatedGranthas: []
  },

  // ==========================================
  // AGAMA & TANTRA SUBJECTS
  // ==========================================
  "agama-tantra/shaivagama": {
    categorySlug: "agama-tantra",
    subjectSlug: "shaivagama",
    name: "शैव आगम एवं काश्मीर दर्शन",
    enName: "Shaiva Agamas & Kashmir Shaivism",
    eyebrow: "आगम एवं तंत्र • २८ मुख्य कामिकादि आगम व प्रत्यभिज्ञा",
    enEyebrow: "AGAMA & TANTRA • 28 SHAIVA AGAMAS & PRATYABHIJNA",
    intro: "शैव आगम भगवान शिव द्वारा प्रकट किए गए २८ मुख्य आगम ग्रंथ हैं (कामिकादि)। इसमें देवालय निर्माण, शिवलिंग प्रतिष्ठा, नित्य पूजा एवं काश्मीर शैव दर्शन (त्रिक, स्पंद, प्रत्यभिज्ञा) की अद्वैत साधना समाहित है।",
    enIntro: "The Shaiva Agamas comprise the 28 foundational Kamikadi scriptures spoken by Lord Shiva, anchoring temple rituals, Shivalinga consecrations, and the non-dual Kashmir Shaiva Trika philosophy.",
    quickInfo: {
      type: "शैव आगम एवं अद्वैत दर्शन",
      enType: "Shaiva Canon & Non-Dual Philosophy",
      division: "२८ मुख्य आगम (१० शिव भेद + १८ रुद्र भेद)",
      fourPadas: "ज्ञान, योग, क्रिया एवं चर्या",
      kashmirTraditions: "त्रिक, स्पंद, प्रत्यभिज्ञा (वसुगुप्त, अभिनवगुप्त)",
      canonicalCitation: "शैवागमाः पराः प्रोक्ताः शिववक्त्रसमुद्गताः । कामिकाद्याश्चतुर्विंशदष्टाविंशतिसंख्यया ॥"
    },
    overviewText: "शैव आगमों के चार पाद हैं: ज्ञान पाद (पति, पशु, पाश का तात्विक स्वरूप), योग पाद (अष्टांग योग व षट्चक्र भेदन), क्रिया पाद (मंदिर निर्माण, मूर्ति निर्माण, प्रतिष्ठा) एवं चर्या पाद (दैनिक अनुष्ठान व आचार)। काश्मीर शैव दर्शन में विश्व को परमशिव का 'उन्मीलन' माना गया है।",
    enOverviewText: "The 28 Agamas outline the threefold reality of Pati (Lord), Pashu (individual soul), and Pasha (bonds). In Kashmir Shaivism, the cosmos is the dynamic self-revelation (Sphuratta) of Parama Shiva.",
    structureCards: [],
    availableTexts: [],
    rishis: ["अभिनवगुप्त", "वसुगुप्त", "उत्पलदेव"],
    devatas: ["सदाशिव", "भैरव"],
    articles: [],
    relatedGranthas: []
  },

  "agama-tantra/vaishnavagama": {
    categorySlug: "agama-tantra",
    subjectSlug: "vaishnavagama",
    name: "वैष्णव आगम — पांचरात्र व वैखानस",
    enName: "Vaishnava Agamas (Pancharatra & Vaikhanasa)",
    eyebrow: "आगम एवं तंत्र • अहिर्बुध्न्य, जयाख्य व वैखानस सूत्र",
    enEyebrow: "AGAMA & TANTRA • PANCHARATRA & VAIKHANASA",
    intro: "वैष्णव आगम भगवान श्रीमन नारायण की उपासना, देवालय प्रतिष्ठा और मूर्ति पूजन की प्रामाणिक पद्धति हैं। इसकी दो मुख्य धाराएँ हैं: पांचरात्र (१०८ संहिताएँ) एवं वैखानस आगम। तिरुपति बालाजी और श्रीरंगम के मंदिर इन्हीं आगमों पर आधारित हैं।",
    enIntro: "The Vaishnava Agamas codify devotional temple liturgy and sacred iconography for Lord Narayana across the Pancharatra and Vaikhanasa traditions governing grand temples like Tirupati and Srirangam.",
    quickInfo: {
      type: "वैष्णव आगम परंपरा",
      enType: "Vaishnava Liturgical Canon",
      twoStreams: "पांचरात्र (अहिर्बुध्न्य, जयाख्य, सात्वत) एवं वैखानस (मरीचि, भृगु)",
      fiveAspects: "पर, व्यूह, विभव, अंतर्यामी एवं अर्चावतार",
      canonicalTemples: "तिरुपति वेंकटेश्वर, श्रीरंगम रंगनाथ स्वामी, जगन्नाथ पुरी"
    },
    overviewText: "पांचरात्र में भगवान के पांच रूपों का निरूपण है: पर (गोलोक/वैकुंठ), व्यूह (वासुदेव, संकर्षण, प्रद्युम्न, अनिरुद्ध), विभव (दशावतार), अंतर्यामी (हृदयस्थ परमात्मा) और अर्चावतार (मंदिर की प्रतिष्ठित मूर्ति साक्षात् ईश्वर है)।",
    enOverviewText: "Pancharatra theology celebrates the Archavatara—the living presence of the Divine inhabiting the consecrated consecrated idol to receive the devotee's surrender.",
    structureCards: [],
    availableTexts: [],
    rishis: ["मरीचि", "भृगु", "नारद"],
    devatas: ["श्रीमन्नारायण", "वेंकटेश्वर", "श्रीरंगनाथ"],
    articles: [],
    relatedGranthas: []
  },

  "agama-tantra/shakta-tantra": {
    categorySlug: "agama-tantra",
    subjectSlug: "shakta-tantra",
    name: "शाक्त तंत्र एवं श्रीविद्या",
    enName: "Shakta Tantras & Sri Vidya",
    eyebrow: "आगम एवं तंत्र • ६४ तंत्र, कुलार्णव एवं श्रीयंत्र उपासना",
    enEyebrow: "AGAMA & TANTRA • 64 SHAKTA TANTRAS & SRI CHAKRA",
    intro: "शाक्त तंत्र पराशक्ति जगदम्बा की उपासना, कुंडलिनी जागरण, मंत्र विज्ञान एवं यंत्र साधना का गूढ़ शास्त्र है। इसमें ६४ तंत्र, कुलार्णव तंत्र, महानिर्वाण तंत्र, शारदातिलक एवं ललिता सहस्रनाम आधारित श्रीविद्या सम्मिलित है।",
    enIntro: "Shakta Tantra is the experiential science of Mother Kundalini, esoteric acoustics (Mantras), and sacred geometry (Sri Yantra), preserved in the 64 Tantras, Kularnava, and Sharadatilaka.",
    quickInfo: {
      type: "शाक्त तंत्र एवं श्रीविद्या",
      enType: "Shakta Sacred Tantric Science",
      division: "६४ तंत्र, कुलार्णव, महानिर्वाण, शारदातिलक, प्रपंचसार",
      centralYantra: "श्रीयंत्र / श्रीचक्र (९ त्रिकोण, ४३ लघु त्रिकोण)",
      supremeGoddess: "ललिता महात्रिपुरसुंदरी, राजराजेश्वरी, काली"
    },
    overviewText: "शाक्त तंत्र में शिव को निराकार चैतन्य और शक्ति को उनकी क्रियाशील सृष्टि-ऊर्जा माना गया है। 'शिवः शक्त्या युक्तो यदि भवति शक्तः प्रभवितुम्' — शक्ति के बिना शिव भी क्रिया करने में असमर्थ हैं। श्रीविद्या में श्रीयंत्र की नौ आवरणों की पूजा आत्म-साक्षात्कार की सीढ़ी है।",
    enOverviewText: "Shakta philosophy views the universe as the playful manifestation of the Mother. Sri Vidya integrates Advaita metaphysics with the rigorous contemplation of the nine circuits of the Sri Chakra.",
    structureCards: [],
    availableTexts: [],
    rishis: ["आदि शंकराचार्य", "अगस्त्य", "लोपामुद्रा"],
    devatas: ["ललिता त्रिपुरसुंदरी", "महाकाली"],
    articles: [],
    relatedGranthas: []
  },

  // ==========================================
  // SUBHASHITA SUBJECTS
  // ==========================================
  "subhashita/niti-shataka": {
    categorySlug: "subhashita",
    subjectSlug: "niti-shataka",
    name: "भर्तृहरि नीतिशतकम्",
    enName: "Bhartrihari's Niti Shataka",
    eyebrow: "सुभाषित एवं नीति • राजा भर्तृहरि प्रणीत १०० अमर श्लोक",
    enEyebrow: "SUBHASHITA • BHARTRIHARI'S CENTURY OF ETHICAL MAXIMS",
    intro: "नीतिशतकम् राजा भर्तृहरि द्वारा रचित सौ अमर श्लोकों का संग्रह है। इसमें मानवीय स्वभाव, विद्या की महिमा, धन का उपयोग, धैर्य, सज्जनता, दुर्जनता और प्रारब्ध का अद्भुत काव्यात्मक एवं व्यावहारिक निरूपण है।",
    enIntro: "The Niti Shataka is King Bhartrihari's celebrated Sanskrit classic of 100 verses, offering timeless reflections on wisdom, character, courage, karma, and righteous conduct.",
    quickInfo: {
      type: "नीति काव्य / सुभाषित शतक",
      enType: "Century of Ethical Maxims",
      author: "राजा भर्तृहरि",
      enAuthor: "King Bhartrihari",
      division: "१० पद्धतियाँ (मूर्ख, विद्वत्, मान-शौर्य, अर्थ, दुर्जन, सुजन, परोपकार, धैर्य, दैव, कर्म)",
      verseCount: "१००+ श्लोक",
      canonicalCitation: "विद्या नाम नरस्य रूपमधिकं प्रच्छन्नगुप्तं धनम् । विद्या भोगकरी यशः सुखकरी विद्या गुरूणां गुरुः ॥"
    },
    overviewText: "नीतिशतक में भर्तृहरि ने जीवन के समस्त अनुभवों का निचोड़ प्रस्तुत किया है। विद्वत् पद्धति में वे कहते हैं कि विद्या मनुष्य का सच्चा रूप और गुप्त धन है। धैर्य पद्धति में 'प्रारभ्यते न खलु विघ्नभयेन नीचैः' श्लोक में श्रेष्ठ व्यक्तियों के विघ्न आने पर भी कार्य न छोड़ने के संकल्प का गुणगान है।",
    enOverviewText: "Structured into ten thematic 'Paddhatis', Bhartrihari illustrates human virtues with crystalline metaphors, celebrating perseverance, noble friendship, and intellectual refinement above transient wealth.",
    structureCards: [],
    availableTexts: [],
    rishis: ["भर्तृहरि"],
    devatas: ["सरस्वती"],
    articles: [],
    relatedGranthas: []
  },

  "subhashita/chanakya-niti": {
    categorySlug: "subhashita",
    subjectSlug: "chanakya-niti",
    name: "चाणक्य नीति दर्पण",
    enName: "Chanakya Niti Darpana",
    eyebrow: "सुभाषित एवं नीति • आचार्य कौटिल्य चाणक्य प्रणीत सूत्र",
    enEyebrow: "SUBHASHITA • CHANAKYA'S PRAGMATIC APHORISMS",
    intro: "चाणक्य नीति तक्षशिला के आचार्य विष्णुगुप्त चाणक्य प्रणीत व्यावहारिक बुद्धिमत्ता, राजनीति, आचरण, मित्रता और जीवन प्रबंधन का अमर ग्रंथ है।",
    enIntro: "Chanakya Niti is Acharya Chanakya's practical guide to statecraft, ethical diplomacy, family harmony, financial vigilance, and keen human discernment.",
    quickInfo: {
      type: "व्यावहारिक नीति शास्त्र",
      enType: "Pragmatic Wisdom & Governance",
      author: "आचार्य चाणक्य (विष्णुगुप्त / कौटिल्य)",
      division: "१७ अध्याय • ३००+ नीति श्लोक",
      canonicalCitation: "नास्ति कामसमो व्याधिर्नास्ति मोहसमो रिपुः । नास्ति क्रोधसमो वह्निर्नास्ति ज्ञानात्परं सुखम् ॥"
    },
    overviewText: "चाणक्य नीति व्यक्ति को व्यावहारिक जीवन में सजग, बुद्धिमान और कर्तव्यनिष्ठ बनाती है। इसमें मित्र की परीक्षा, शत्रु से बचाव, धन की रक्षा, समय की कीमत और ज्ञान के महत्व पर अत्यंत सटीक उपदेश हैं।",
    enOverviewText: "Chanakya's maxims balance ethical idealism with sharp realpolitik, teaching discipline, vigilance against deception, and the supreme strength of knowledge.",
    structureCards: [],
    availableTexts: [],
    rishis: ["आचार्य चाणक्य"],
    devatas: ["सरस्वती"],
    articles: [],
    relatedGranthas: []
  },

  "subhashita/vidura-niti": {
    categorySlug: "subhashita",
    subjectSlug: "vidura-niti",
    name: "विदुर नीति (महाभारत)",
    enName: "Vidura Niti (Mahabharata)",
    eyebrow: "सुभाषित एवं नीति • महाभारत उद्योगपर्व अध्याय ३३-४०",
    enEyebrow: "SUBHASHITA • MAHABHARATA UDYOGA PARVA",
    intro: "विदुर नीति महाभारत के उद्योगपर्व में महात्मा विदुर द्वारा महाराज धृतराष्ट्र को दिया गया गहन नैतिक, दार्शनिक और राजनैतिक उपदेश है।",
    enIntro: "Vidura Niti comprises the profound ethical counsel delivered by the righteous statesman Mahatma Vidura to King Dhritarashtra in the Udyoga Parva of the Mahabharata.",
    quickInfo: {
      type: "महाभारत नीति संवाद",
      enType: "Epic Ethical Dialogue",
      source: "महाभारत (उद्योगपर्व अध्याय ३३ से ४०)",
      speaker: "महात्मा विदुर (धर्मराज के अवतार)",
      canonicalCitation: "यस्य कृत्यं न जानन्ति मन्त्रं वा मन्त्रितं परे । कृतमेवास्य जानन्ति स वै पण्डित उच्यते ॥ (उद्योगपर्व ३३.१६)"
    },
    overviewText: "जब कौरव-पांडव युद्ध अवश्यंभावी दिख रहा था, तब व्यथित धृतराष्ट्र को विदुर जी ने 'पंडित के लक्षण', अष्टदोष, सत्य, क्षमा, इंद्रिय-निग्रह और धर्मराज की नीति का बोध कराया।",
    enOverviewText: "Vidura lays down the quintessential definition of a true Pandit (wise person) as one unaffected by praise or censure, steadfast in self-mastery, truth, and impartial justice.",
    structureCards: [],
    availableTexts: [],
    rishis: ["महात्मा विदुर", "महर्षि वेदव्यास"],
    devatas: ["धर्मराज"],
    articles: [],
    relatedGranthas: []
  },

  "subhashita/subhashita-ratna-bhandagara": {
    categorySlug: "subhashita",
    subjectSlug: "subhashita-ratna-bhandagara",
    name: "सुभाषितरत्नभाण्डागार",
    enName: "Subhashita Ratna Bhandagara",
    eyebrow: "सुभाषित एवं नीति • १०,००० से अधिक संस्कृत पद्यों का महासागर",
    enEyebrow: "SUBHASHITA • OCEANIC TREASURY OF 10,000+ SANSKRIT MAXIMS",
    intro: "सुभाषितरत्नभाण्डागार संस्कृत वाङ्मय का विशालतम सूक्ति महाकोश है। इसमें वेदों, उपनिषदों, रामायण, महाभारत, कालिदास, भवभूति, भर्तृहरि आदि कवियों के १०,००० से अधिक पद्यों का विषयवार संकलन है।",
    enIntro: "The Subhashita Ratna Bhandagara is the grandest anthology of classical Sanskrit epigrams, cataloging over 10,000 verses across every realm of human thought and virtue.",
    quickInfo: {
      type: "संस्कृत सूक्ति महाकोश",
      enType: "Oceanic Anthology of Sanskrit Maxims",
      compiler: "पंडित काशीनाथ शर्मा",
      totalVerses: "१०,०००+ सुभाषित",
      division: "६ प्रकरण (मंगलाचरण, सामान्य नीति, राजनीति, प्रकृति, विविध)"
    },
    overviewText: "यह ग्रंथ संस्कृत भाषा की काव्यात्मक मिठास और दार्शनिक प्रज्ञा का दर्पण है। इसमें सूर्य, चंद्र, नदियां, मित्रता, दान, शूरता, गुरु-भक्ति और परोपकार पर अद्वितीय पद्य संगृहीत हैं।",
    enOverviewText: "An indispensable treasure of Sanskrit literature, it distills centuries of Vedic, epic, and classical kavya into memorizable gems of life-affirming wisdom.",
    structureCards: [],
    availableTexts: [],
    rishis: ["काशीनाथ शर्मा", "कालिदास", "भर्तृहरि"],
    devatas: ["सरस्वती"],
    articles: [],
    relatedGranthas: []
  },

  "subhashita/panchatantra-hitopadesha": {
    categorySlug: "subhashita",
    subjectSlug: "panchatantra-hitopadesha",
    name: "पञ्चतन्त्र एवं हितोपदेश",
    enName: "Panchatantra & Hitopadesha",
    eyebrow: "सुभाषित एवं नीति • पंडित विष्णुशर्मा प्रणीत कथा-नीति",
    enEyebrow: "SUBHASHITA • ANIMAL FABLES & ETHICAL DIPLOMACY",
    intro: "पञ्चतन्त्र और हितोपदेश विश्व साहित्य की सर्वाधिक अनूदित नीति-कथाएँ हैं। पंडित विष्णुशर्मा ने राजकुमारों को व्यावहारिक नीति सिखाने हेतु पशु-पक्षियों के माध्यम से मित्रभेद, मित्रलाभ, संधिविग्रह आदि ५ तंत्रों की रचना की।",
    enIntro: "The Panchatantra and Hitopadesha are the world-renowned Sanskrit animal fables authored by Vishnusharma to teach statecraft, strategic friendship, and practical intelligence.",
    quickInfo: {
      type: "नीति कथा साहित्य",
      enType: "Wisdom Fables & Diplomacy",
      author: "पंडित विष्णुशर्मा एवं नारायण पंडित",
      fiveTantras: "१. मित्रभेद, २. मित्रलाभ, ३. काकोलूकीय (संधिविग्रह), ४. लब्धप्रणाश, ५. अपरीक्षितकारक",
      canonicalCitation: "उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः । न हि सुप्तस्य सिंहस्य प्रविशन्ति मुखे मृगाः ॥"
    },
    overviewText: "पंचतंत्र की प्रत्येक कथा में जीवन की जटिल परिस्थितियों को सुलझाने का सूत्र है। 'उद्यमेन हि सिध्यन्ति' जैसे श्लोक कर्म और पुरुषार्थ की अनिवार्यता को सिद्ध करते हैं।",
    enOverviewText: "Translated into over 50 languages throughout history, these fables impart enduring lessons on strategic alliances, vigilance against deceit, and decisive action.",
    structureCards: [],
    availableTexts: [],
    rishis: ["विष्णुशर्मा", "नारायण पंडित"],
    devatas: ["सरस्वती"],
    articles: [],
    relatedGranthas: []
  }
,

  "puja/panchayatana": {
  "categorySlug": "puja",
  "subjectSlug": "panchayatana",
  "name": "स्मार्त पंचायतन पूजन विधान",
  "enName": "Smarta Panchayatana Puja Vidhi",
  "eyebrow": "पूजा एवं अनुष्ठान • पंचदेव समष्टि उपासना",
  "enEyebrow": "PUJA & RITUALS • FIVEFOLD HARMONIC PANCHAYATANA",
  "intro": "स्मार्त पंचायतन पूजा सनातन धर्म की समन्वयवादी सर्वोच्च उपासना पद्धति है, जिसे जगद्गुरु आदि शंकराचार्य ने पुनरुज्जीवित किया। इसमें एक मुख्य इष्टदेव को केंद्र में और अन्य चार देवताओं को चारों दिशाओं (कोणों) में स्थापित कर संपूर्ण ब्रह्म-शक्ति की एक साथ आराधना की जाती है।",
  "enIntro": "The Smarta Panchayatana is the classical quintuple altar worship formalized by Adi Shankaracharya, reconciling the five major Vedic traditions by installing one chosen deity (Ishta) in the center flanked by the other four in the cardinal corners.",
  "quickInfo": {
    "type": "शास्त्रोक्त पंचदेवोपासना",
    "enType": "Quintuple Smarta Puja Vidhi",
    "originator": "जगद्गुरु आदि शंकराचार्य / स्मार्त परंपरा",
    "enOriginator": "Jagadguru Adi Shankaracharya / Smarta Tradition",
    "panchaDevata": "१. शिव (ईशान), २. विष्णु (अग्नि), ३. सूर्य (नैऋत्य), ४. गणेश (वायव्य), ५. दुर्गा / अम्बा (मध्य/कोण)",
    "enPanchaDevata": "Shiva, Vishnu, Surya, Ganesha, Ambika (Durga)",
    "vigrahaRupa": "बाणलिंग (नर्मदा), शालिग्राम (गंडकी), स्फटिक/स्वर्ण (सूर्य), शोणशिला (गणेश), स्वर्णमुखी शिला (दुर्गा)",
    "canonicalCitation": "आदित्यमम्बिकां विष्णुं गणनाथं महेश्वरम् । पञ्चयज्ञपरो नित्यं गृहस्थः पूजयेद्बुधः ॥"
  },
  "overviewText": "पंचायतन पूजा का मूल सिद्धांत यह है कि ईश्वर एक ही है, जो पांच विभिन्न रूपों में सृष्टि के विभिन्न कार्यों का संपादन करता है। इसमें साधक के इष्ट के अनुसार व्यवस्था बदलती है: शिव पंचायतन में भगवान शिव केंद्र में, विष्णु उत्तर-पूर्व में, सूर्य दक्षिण-पूर्व में, गणेश दक्षिण-पश्चिम में और भगवती पार्वती उत्तर-पश्चिम में विराजमान होती हैं। इसी प्रकार विष्णु पंचायतन, सूर्य पंचायतन, गणेश पंचायतन और शक्ति पंचायतन की व्यवस्था शास्त्रों में निर्दिष्ट है।",
  "enOverviewText": "The core theology of Panchayatana Puja is non-dualistic integration (Advaita Harmony): the single transcendent Brahman manifests through five divine energies. Depending on one is chosen deity, the central position is given to that deity while the other four occupy the four corners.",
  "structureCards": [
    {
      "num": "१",
      "enNum": "1",
      "title": "शिव पंचायतन",
      "enTitle": "Shiva Panchayatana",
      "desc": "मध्य: शिव (बाणलिंग) • उत्तर-पूर्व: विष्णु • दक्षिण-पूर्व: सूर्य • दक्षिण-पश्चिम: गणेश • उत्तर-पश्चिम: दुर्गा"
    },
    {
      "num": "२",
      "enNum": "2",
      "title": "विष्णु पंचायतन",
      "enTitle": "Vishnu Panchayatana",
      "desc": "मध्य: विष्णु (शालिग्राम) • उत्तर-पूर्व: शिव • दक्षिण-पूर्व: सूर्य • दक्षिण-पश्चिम: गणेश • उत्तर-पश्चिम: दुर्गा"
    },
    {
      "num": "३",
      "enNum": "3",
      "title": "शक्ति व गणेश पंचायतन",
      "enTitle": "Shakti & Ganesha Altars",
      "desc": "मध्य: देवी दुर्गा अथवा गणेश • चारों कोणों में अन्य चार देव विग्रहों का समष्टि अधिष्ठान"
    }
  ],
  "availableTexts": [
    {
      "id": "panchayatana-vidhi",
      "title": "पंचायतन प्रतिष्ठा व षोडशोपचार",
      "desc": "पंचदेवों का आवाहन, न्यास, पंचामृत स्नान एवं नीराजन विधि।"
    }
  ],
  "rishis": [
    "आदि शंकराचार्य",
    "याज्ञवल्क्य",
    "बौधायन"
  ],
  "devatas": [
    "शिव",
    "विष्णु",
    "सूर्य",
    "गणेश",
    "दुर्गा"
  ],
  "articles": [
    {
      "id": "panchayatana-darshan",
      "title": "स्मार्त पंचायतन का अद्वैत दर्शन",
      "desc": "पंच तत्वों और पंच देवों का आध्यात्मिक सामंजस्य।",
      "slug": "panchayatana-darshan"
    }
  ],
  "relatedGranthas": []
},

  "puja/navagraha": {
  "categorySlug": "puja",
  "subjectSlug": "navagraha",
  "name": "नवग्रह शांति, समिधा एवं होम विधान",
  "enName": "Navagraha Shanti, Samidhas & Vedic Homa",
  "eyebrow": "पूजा एवं ज्योतिष • नवग्रह मंडल एवं वैदिक शांति",
  "enEyebrow": "PUJA & JYOTISHA • NINE CELESTIAL GRIDS & PEACE HOMAM",
  "intro": "नवग्रह शांति पूजा वैदिक खगोल विज्ञान और मंत्र चिकित्सा का अद्भुत समन्वय है। इसमें सूर्य, चंद्र, मंगल, बुध, गुरु, शुक्र, शनि, राहु और केतु — इन ९ ग्रहों के अनिष्ट प्रभाव को शांत करने और शुभ ऊर्जा को जागृत करने हेतु विशिष्ट समिधाओं, वैदिक ऋचाओं और आहुतियों का विधान है।",
  "enIntro": "Navagraha Shanti is the Vedic liturgical propitiation of the nine planetary forces using consecrated herbal samidhas, specific Vedic suktas, adhidevata/pratyadhidevata invocations, and sacrificial ahutis.",
  "quickInfo": {
    "type": "वैदिक शांति पौष्टिक अनुष्ठान",
    "enType": "Planetary Propitiation & Vedic Homa",
    "chiefTexts": "ऋग्वेद, यजुर्वेद, मत्स्य पुराण, पराशर होरा शास्त्र",
    "nineSamidhas": "अर्क (सूर्य), पलाश (चंद्र), खदिर (मंगल), अपामार्ग (बुध), अश्वत्थ (गुरु), उदुम्बर (शुक्र), शमी (शनि), दूर्वा (राहु), कुश (केतु)",
    "mandalGrid": "९ कोष्ठक नवग्रह यंत्र मंडल (Surya in Center)",
    "canonicalCitation": "ब्रह्मामुरारिस्त्रिपुरान्तकारी भानुः शशी भूमिसुतो बुधश्च । गुरुश्च शुक्रः शनिराहुकेतवः सर्वे ग्रहाः शान्तिकरा भवन्तु ॥"
  },
  "overviewText": "नवग्रह केवल आकाशीय पिंड नहीं हैं, अपितु जीव के संचित प्रारब्ध कर्मों के अधिष्ठाता हैं। मत्स्य पुराण और बौधायन गृह्यसूत्र के अनुसार नवग्रह मंडल में सूर्य मध्य में, चंद्र दक्षिण-पूर्व में, मंगल दक्षिण में, बुध उत्तर-पूर्व में, गुरु उत्तर में, शुक्र पूर्व में, शनि पश्चिम में, राहु दक्षिण-पश्चिम में और केतु उत्तर-पश्चिम में स्थापित किए जाते हैं।",
  "enOverviewText": "According to the Matsya Purana and Baudhayana Grihyasutras, the nine cosmic forces govern the fruition of human karmas. Propitiating each graha with its consecrated botanical samidha restores balance and cosmic harmony.",
  "structureCards": [
    {
      "num": "१-९",
      "enNum": "1-9",
      "title": "नव समिधा विज्ञान",
      "enTitle": "Nine Sacred Samidhas",
      "desc": "९ ग्रहों हेतु ९ विशिष्ट पवित्र औषधीय काष्ठ (अर्क से कुश तक) की आहुति"
    },
    {
      "num": "१०",
      "enNum": "10",
      "title": "मंडल रचना व वर्ण",
      "enTitle": "Mandala Geometry & Colors",
      "desc": "रक्त (सूर्य), श्वेत (चंद्र), रक्त (मंगल), पीत (बुध/गुरु), धूसर (शुक्र), कृष्ण (शनि/राहु/केतु)"
    },
    {
      "num": "११",
      "enNum": "11",
      "title": "अधिदेवता व प्रत्यधिदेवता",
      "enTitle": "Adhidevata & Pratyadhidevata",
      "desc": "अग्नि-रुद्र (सूर्य), अपा-गौरी (चंद्र), पृथ्वी-क्षेत्रपाल (मंगल), विष्णु-नारायण (बुध)"
    }
  ],
  "availableTexts": [
    {
      "id": "navagraha-suktam",
      "title": "वैदिक नवग्रह सूक्त पाठ",
      "desc": "यजुर्वेदीय नवग्रह मंत्र एवं आहुति श्लोक संग्रह।"
    }
  ],
  "rishis": [
    "पराशर",
    "व्यास",
    "बौधायन",
    "गर्ग"
  ],
  "devatas": [
    "सूर्य",
    "चंद्र",
    "मंगल",
    "बुध",
    "गुरु",
    "शुक्र",
    "शनि",
    "राहु",
    "केतु"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "puja/agnihotra": {
  "categorySlug": "puja",
  "subjectSlug": "agnihotra",
  "name": "नित्य अग्निहोत्र एवं हविष्य विज्ञान",
  "enName": "Daily Agnihotra & Bio-energetic Homa",
  "eyebrow": "यज्ञ एवं संस्कार • सूर्योदय-सूर्यास्त कालसंधि उपासना",
  "enEyebrow": "YAGYA & SAMSKARA • SOLAR-DIURNAL BIORESONANCE FIRE RITUAL",
  "intro": "अग्निहोत्र वेदों का सर्वाधिक मूलभूत, नित्य और सार्वभौमिक अग्नि अनुष्ठान है। शतपथ ब्राह्मण और ऐतरेय ब्राह्मण के अनुसार सूर्योदय और सूर्यास्त के सटीक संधिकाल पर ताम्र कुण्ड में गाय के शुद्ध घृत और अक्षत से दी जाने वाली आहुति वायुमंडल को शुद्ध करती है और प्राण-ऊर्जा को सहस्र गुना बढ़ाती है।",
  "enIntro": "Agnihotra is the primordial daily Vedic fire ritual prescribed in the Shatapatha and Aitareya Brahmanas, performed exactly at local sunrise and sunset in an inverted pyramid copper pot with pure cow ghee and unbroken rice.",
  "quickInfo": {
    "type": "नित्य श्रौत-स्मार्त कर्म",
    "enType": "Diurnal Vedic Bio-Fire Rite",
    "pramanaText": "ऐतरेय ब्राह्मण (५.३१), शतपथ ब्राह्मण (२.३.१)",
    "timings": "सटीक स्थानीय सूर्योदय एवं सूर्यास्त कालसंधि",
    "samagri": "उल्टे पिरामिड का ताम्र पात्र, देशी गाय के उपले, शुद्ध गोघृत, अक्षत (अखंड चावल)",
    "canonicalCitation": "अग्निर्ज्योतिर्ज्योतिरग्निः स्वाहा । सूर्यो ज्योतिर्ज्योतिः सूर्यः स्वाहा ॥"
  },
  "overviewText": "अग्निहोत्र का विज्ञान काल-संधि पर आधारित है। सूर्योदय के समय सौर ऊर्जा की एक सूक्ष्म विद्युत-चुंबकीय तरंग पृथ्वी पर आती है, जो सभी जीवधारियों को नवजीवन देती है। ठीक इसी क्षण तांबे के पिरामिड में गोमय, गोघृत और अक्षत की आहुति देने से पिरामिड प्रभाव उत्पन्न होता है, जो वातावरण को प्रदूषणमुक्त और प्राणवान बनाता है।",
  "enOverviewText": "Modern physics and bio-energetics validate the ancient Shatapatha insights: at the sunrise transition, a flood of subtle photonic energy bathes the earth. The geometry of the copper pyramid concentrates this resonance to detoxify the bio-sphere.",
  "structureCards": [
    {
      "num": "प्रातः",
      "enNum": "Dawn",
      "title": "प्रातःकालीन मंत्र",
      "enTitle": "Sunrise Invocations",
      "desc": "सूर्याय स्वाहा, सूर्याय इदं न मम । प्रजापतये स्वाहा, प्रजापतये इदं न मम ॥"
    },
    {
      "num": "सायं",
      "enNum": "Dusk",
      "title": "सायंकालीन मंत्र",
      "enTitle": "Sunset Invocations",
      "desc": "अग्नये स्वाहा, अग्नये इदं न मम । प्रजापतये स्वाहा, प्रजापतये इदं न मम ॥"
    },
    {
      "num": "यंत्र",
      "enNum": "Pot",
      "title": "ताम्र पिरामिड ज्यामिति",
      "enTitle": "Copper Pyramid Geometry",
      "desc": "ऋणात्मक आयन उत्पादन एवं विकिरण-शमन हेतु ऊर्जा संकेंद्रक ताम्र कुण्ड।"
    }
  ],
  "availableTexts": [
    {
      "id": "agnihotra-vidhi-text",
      "title": "अग्निहोत्र दैनिक प्रयोग विधि",
      "desc": "कुण्ड सज्जा, समिधा प्रज्वलन एवं आहुति नियम।"
    }
  ],
  "rishis": [
    "महर्षि याज्ञवल्क्य",
    "कश्यप",
    "भारद्वाज"
  ],
  "devatas": [
    "अग्नि",
    "सूर्य",
    "प्रजापति"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "dharma/purushartha": {
  "categorySlug": "dharma",
  "subjectSlug": "purushartha",
  "name": "चतुर्विध पुरुषार्थ — धर्म, अर्थ, काम, मोक्ष",
  "enName": "Chaturvidha Purushartha (Four Universal Aims)",
  "eyebrow": "धर्म एवं जीवन • मानव जीवन के चार सार्वभौमिक लक्ष्य",
  "enEyebrow": "DHARMA & LIFE • THE FOUR INTEGRATED PILLARS OF HUMAN FULFILLMENT",
  "intro": "सनातन दर्शन में मानव जीवन का उद्देश्य एकांगी नहीं, अपितु चतुर्विध पुरुषार्थ — धर्म (नैतिक व्यवस्था), अर्थ (समृद्धि व संसाधन), काम (इच्छाओं व कलाओं का आनंद), और मोक्ष (परम मुक्ति) के संतुलित समन्वय में निहित है।",
  "enIntro": "The Four Purusharthas constitute the complete Vedic teleology of human existence, balancing moral order (Dharma), economic abundance (Artha), sensory and aesthetic fulfillment (Kama), and ultimate self-realization (Moksha).",
  "quickInfo": {
    "type": "जीवन दर्शन एवं चतुर्वर्ग",
    "enType": "Vedic Teleology & Ethics",
    "pramanaTexts": "महाभारत शान्तिपर्व, मनुस्मृति (२.२२४), कामसूत्र, वेदान्त दर्शन",
    "fourPillars": "१. धर्म (कर्तव्य), २. अर्थ (संसाधन), ३. काम (आनंद), ४. मोक्ष (मुक्ति)",
    "ashramaCoordination": "ब्रह्मचर्य (धर्मार्जन), गृहस्थ (अर्थ-काम), वानप्रस्थ (त्याग), संन्यास (मोक्ष)",
    "canonicalCitation": "धर्मे चार्थे च कामे च मोक्षे च भरतर्षभ । यदिहास्ति तदन्यत्र यन्नेहास्ति न तत्क्वचित् ॥"
  },
  "overviewText": "महाभारत के अनुसार जो कुछ इन चार पुरुषार्थों में है, वही संसार में है। धर्म अन्य तीनों का आधार स्तंभ है; धर्मरहित अर्थ विनाश लाता है और धर्मरहित काम वासना बन जाता है। जब धर्म के आधार पर अर्थ का उपार्जन और काम का उपभोग किया जाता है, तो अंततः मनुष्य का चित्त शुद्ध होकर मोक्ष का अधिकारी बनता है।",
  "enOverviewText": "In Sanatana jurisprudence, Dharma is the bedrock foundation. Wealth (Artha) accumulated without Dharma leads to societal collapse, and desire (Kama) unregulated by Dharma degenerates into self-destructive hedonism. When harmonized, they naturally mature into spiritual liberation (Moksha).",
  "structureCards": [
    {
      "num": "१",
      "enNum": "1",
      "title": "धर्म (Dharma)",
      "enTitle": "Righteous Duty & Moral Law",
      "desc": "विश्व-व्यवस्था, सत्य, अहिंसा, सदाचार एवं आश्रम धर्म का निष्ठापूर्वक पालन।"
    },
    {
      "num": "२",
      "enNum": "2",
      "title": "अर्थ (Artha)",
      "enTitle": "Ethical Wealth & Resources",
      "desc": "न्यायपूर्वक जीविकोपार्जन, संपत्ति सृजन एवं लोक-कल्याणकारी कार्यों हेतु धन संग्रह।"
    },
    {
      "num": "३-४",
      "enNum": "3-4",
      "title": "काम एवं मोक्ष",
      "enTitle": "Fulfillment & Liberation",
      "desc": "सदाचार सम्मत जीवन-रस तथा अंततः जन्म-मरण चक्र से आत्यंतिक कैवल्य मुक्ति।"
    }
  ],
  "availableTexts": [
    {
      "id": "purushartha-samuccaya",
      "title": "चतुर्वर्ग संग्रह एवं मीमांसा",
      "desc": "मनुस्मृति एवं महाभारत शान्तिपर्व से संकलित श्लोक।"
    }
  ],
  "rishis": [
    "महर्षि व्यास",
    "मनु",
    "कौटिल्य",
    "वात्स्यायन",
    "आदि शंकराचार्य"
  ],
  "devatas": [
    "परब्रह्म",
    "धर्मराज"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "dharma/dharmashastra": {
  "categorySlug": "dharma",
  "subjectSlug": "dharmashastra",
  "name": "धर्मशास्त्र एवं स्मृति संहिताएँ",
  "enName": "Classical Dharmashastras & Smriti Tradition",
  "eyebrow": "धर्म एवं जीवन • सनातन विधि, न्याय एवं आचार संहिता",
  "enEyebrow": "DHARMA & LIFE • CLASSICAL JURISPRUDENCE & ETHICAL CODES",
  "intro": "धर्मशास्त्र भारतीय विधि-विज्ञान (न्यायशास्त्र) और आचार संहिता की आधारशिला हैं। महर्षि मनु, याज्ञवल्क्य, पाराशर और नारद द्वारा प्रणीत स्मृतियों में आचार (सदाचार), व्यवहार (न्यायिक प्रक्रिया व नागरिक कानून) और प्रायश्चित्त (दोष निवारण) का कालजयी विधान है।",
  "enIntro": "Dharmashastras represent the bedrock of classical Indian jurisprudence and ethics. Codified by sages Manu, Yajnavalkya, Parashara, and Narada, they govern Achara (conduct), Vyavahara (civil/penal law), and Prayashchitta (restorative justice).",
  "quickInfo": {
    "type": "स्मृति साहित्य / विधि शास्त्र",
    "enType": "Smriti Literature & Jurisprudence",
    "chiefTexts": "मनुस्मृति (१२ अध्याय), याज्ञवल्क्य स्मृति (३ काण्ड), पाराशर स्मृति (१२ अध्याय), नारद स्मृति",
    "threeVibhagas": "१. आचार (सदाचार), २. व्यवहार (कानून व न्याय), ३. प्रायश्चित्त (प्रायश्चित्त व शुद्धि)",
    "eighteenPadas": "१८ व्यवहार पद (ऋणादान, निक्षेप, संभूयसमुत्थान, सीमाविवाद, दण्डपारुष्य आदि)",
    "canonicalCitation": "श्रुतिस्मृत्युदितं धर्ममनुतिष्ठन् हि मानवः । इह कीर्तिमवाप्नोति प्रेत्य चानुत्तमं सुखम् ॥"
  },
  "overviewText": "धर्मशास्त्र वेदों के कल्प वेदांग के अंतर्गत धर्मसूत्रों से विकसित हुए। याज्ञवल्क्य स्मृति विशेष रूप से अपनी विज्ञानेश्वर कृत मिताक्षरा टीका के कारण पूरे भारत में संपत्ति और उत्तराधिकार कानून का आधार बनी। इसमें राजा के कर्तव्य (राजधर्म), गवाहों की परीक्षा (साक्षी विधान), और न्याय निष्पक्षता के सार्वभौमिक सिद्धांत प्रतिपादित हैं।",
  "enOverviewText": "The Dharmashastras systematized Vedic social jurisprudence. The Yajnavalkya Smriti, notably via Vijnaneshvara is Mitakshara commentary, provided the legal precedent across India for inheritance, contract law, trial by evidence, and judicial impartiality.",
  "structureCards": [
    {
      "num": "१",
      "enNum": "1",
      "title": "आचार काण्ड",
      "enTitle": "Achara Kanda",
      "desc": "वर्णाश्रम धर्म, संस्कार, ब्रह्मचर्य, विवाह, पंचमहायज्ञ एवं दैनिक कर्त्तव्य।"
    },
    {
      "num": "२",
      "enNum": "2",
      "title": "व्यवहार काण्ड",
      "enTitle": "Vyavahara Kanda",
      "desc": "राजा की न्यायपीठ, १८ विवाद पद, साक्ष्य विधि, शपथ एवं दण्ड विधान।"
    },
    {
      "num": "३",
      "enNum": "3",
      "title": "प्रायश्चित्त काण्ड",
      "enTitle": "Prayashchitta Kanda",
      "desc": "पापों का वर्गीकरण, आत्म-शुद्धि, तपस्या एवं चांद्रायणादि व्रत।"
    }
  ],
  "availableTexts": [
    {
      "id": "yajnavalkya-smriti-mula",
      "title": "याज्ञवल्क्य स्मृति मूल पाठ",
      "desc": "आचार, व्यवहार एवं प्रायश्चित्त काण्ड के श्लोक।"
    }
  ],
  "rishis": [
    "मनु",
    "याज्ञवल्क्य",
    "पाराशर",
    "नारद",
    "विज्ञानेश्वर"
  ],
  "devatas": [
    "धर्मराज",
    "ब्रह्मा"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "sanskrit/ashtadhyayi": {
  "categorySlug": "sanskrit",
  "subjectSlug": "ashtadhyayi",
  "name": "पाणिनीय अष्टाध्यायी एवं माहेश्वर सूत्र",
  "enName": "Panini Ashtadhyayi & Generative Linguistics",
  "eyebrow": "वेदाङ्ग व्याकरण • विश्व की प्रथम परिपूर्ण भाषा-वैज्ञानिक संरचना",
  "enEyebrow": "VEDANGA VYAKARANA • WORLD FIRST ALGEBRAIC GENERATIVE GRAMMAR",
  "intro": "महर्षि पाणिनि प्रणीत अष्टाध्यायी (लगभग ५०० ई.पू.) मानव इतिहास की सर्वाधिक परिष्कृत भाषा-वैज्ञानिक कृति है। भगवान शिव के डमरू से निकले १४ माहेश्वर सूत्रों पर आधारित इसके ३,९९५ संक्षिप्त सूत्रों में संस्कृत भाषा के समस्त पदों, संधियों, समासों और धातु-प्रत्यय संरचना का पूर्ण बीजगणितीय विश्लेषण है।",
  "enIntro": "Panini Ashtadhyayi is revered by modern computational linguists as the world first formal generative grammar. Formulated in ~3,995 algebraic sutras based on the 14 Shiva Sutras, it generates the entirety of Sanskrit morphology and syntax.",
  "quickInfo": {
    "type": "वेदाङ्ग व्याकरण महाग्रंथ",
    "enType": "Vedanga Vyakarana & Generative Grammar",
    "author": "महर्षि पाणिनि (शलातुर, गंधार)",
    "enAuthor": "Maharshi Panini (Salatura)",
    "structure": "८ अध्याय • प्रत्येक में ४ पाद • कुल ३२ पाद • ~३,९९५ सूत्र",
    "foundation": "१४ माहेश्वर सूत्र (शिव ताण्डव डमरू नाद)",
    "muniTraya": "१. पाणिनि (सूत्रकार), २. कात्यायन (वार्तिककार), ३. पतंजलि (महाभाष्यकार)",
    "canonicalCitation": "नृत्तावसाने नटराजराजो ननाद ढक्कां नवपञ्चवारम् । उद्धर्तुकामः सनकादिसिद्धानेतद्विमर्शे शिवसूत्रजालम् ॥"
  },
  "overviewText": "अष्टाध्यायी केवल व्याकरण की पुस्तक नहीं, अपितु एक पूर्ण कंप्यूटर प्रोग्राम की भांति कार्य करने वाला भाषा का ऑपरेटिंग सिस्टम है। पाणिनि ने प्रत्याहार (संक्षेप), इत्-संज्ञा, अनुवृत्ति (संदर्भ संवहन) और कारक-सिद्धांत का ऐसा तार्किक ढांचा तैयार किया जिसकी तुलना नोआम चोम्स्की ने आधुनिक कंप्यूटर कम्पाइलर से की है।",
  "enOverviewText": "Modern computer scientists recognize the Ashtadhyayi as an axiomatic algorithmic engine. Using meta-rules, recursion, context-free grammar mechanisms, and inheritance trees, Panini compressed the vast complexities of Vedic and classical Sanskrit into under 4,000 compact formulas.",
  "structureCards": [
    {
      "num": "१४",
      "enNum": "14",
      "title": "माहेश्वर सूत्र",
      "enTitle": "Maheshwara Sutras",
      "desc": "१४ ध्वन्यात्मक सूत्र — अइउण् से लेकर हल् तक, जिनसे ४२ प्रत्याहार बनते हैं।"
    },
    {
      "num": "६",
      "enNum": "6",
      "title": "षड् कारक सिद्धांत",
      "enTitle": "Six Karaka Relations",
      "desc": "कर्ता, कर्म, करण, सम्प्रदान, अपादान और अधिकरण — क्रिया के साथ पदों का संबंध।"
    },
    {
      "num": "८",
      "enNum": "8",
      "title": "अष्ट अध्याय रचना",
      "enTitle": "Eight Chapter Matrix",
      "desc": "संज्ञा, परिभाषा, समास, कृदन्त, तद्धित, तिङन्त एवं स्वर प्रक्रिया।"
    }
  ],
  "availableTexts": [
    {
      "id": "maheshwara-sutrani",
      "title": "माहेश्वर सूत्राणि एवं प्रत्याहार",
      "desc": "१४ शिव सूत्र और प्रत्याहार निर्माण तालिका।"
    }
  ],
  "rishis": [
    "पाणिनि",
    "कात्यायन",
    "पतंजलि",
    "भट्टोजि दीक्षित"
  ],
  "devatas": [
    "नटराज शिव",
    "सरस्वती"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "veda/sutra": {
  "categorySlug": "veda",
  "subjectSlug": "sutra",
  "name": "कल्प सूत्र साहित्य — श्रौत, गृह्य, धर्म व शुल्ब सूत्र",
  "enName": "Kalpa Sutra Literature (Vedic Canonical Manuals)",
  "eyebrow": "वेदाङ्ग कल्प • वेदोक्त कर्मकांड, संस्कार एवं ज्यामिति का सूत्रबद्ध कोष",
  "enEyebrow": "VEDANGA KALPA • SUTRA MANUALS OF RITUAL, DOMESTICITY & GEOMETRY",
  "intro": "कल्प वेदाङ्ग वेदों का हस्त (हाथ) कहलाता है। सूत्रों के रूप में निबद्ध यह साहित्य चार भागों में विभक्त है: १. श्रौत सूत्र (महा-यज्ञ), २. गृह्य सूत्र (षोडश संस्कार व पारिवारिक पूजा), ३. धर्म सूत्र (सामाजिक आचार व न्याय), और ४. शुल्ब सूत्र (वेदी निर्माण एवं प्राचीनतम भारतीय ज्यामिति)।",
  "enIntro": "Kalpa is the Vedanga representing the arms of the Veda Purusha—action and ritual execution. It is systematically classified into Shrauta (solemn state sacrifices), Grihya (domestic lifecycle rites), Dharma (societal ethics), and Sulba (altar geometry).",
  "quickInfo": {
    "type": "वेदाङ्ग कल्प सूत्र साहित्य",
    "enType": "Vedanga Kalpa Manuals",
    "fourDivisions": "१. श्रौत सूत्र, २. गृह्य सूत्र, ३. धर्म सूत्र, ४. शुल्ब सूत्र",
    "majorAuthors": "बौधायन, आपस्तम्ब, आश्वलायन, कात्यायन, पारस्कर, गोभिल, गौतम",
    "vedicBranches": "ऋग्वेद, यजुर्वेद, सामवेद, अथर्ववेद के पृथक्-पृथक् कल्प सूत्र",
    "canonicalCitation": "छन्दः पादौ तु वेदस्य हस्तौ कल्पोऽथ पठ्यते । ज्योतिषामयनं चक्षुर्निरुक्तं श्रोत्रमुच्यते ॥"
  },
  "overviewText": "कल्प सूत्रों ने वेदों के विशाल ब्राह्मण ग्रंथों में बिखरी हुई यज्ञ विधियों को संक्षिप्त, त्रुटिरहित और स्मरण करने योग्य सूत्रों में ढाला। बौधायन शुल्ब सूत्र में पाइथागोरस से सदियों पूर्व समकोण त्रिभुज का प्रमेय प्रतिपादित किया गया था। गृह्यसूत्रों में गर्भाधान से लेकर विवाह और अंत्येष्टि तक के १६ संस्कारों का वैज्ञानिक विधि-विधान सुरक्षित है।",
  "enOverviewText": "The Kalpa Sutras codified complex Vedic ceremonies into concise mnemonic axioms. Notably, the Baudhayana Sulba Sutra explicitly formulated the geometric theorem of diagonal cord tension centuries before Greek mathematics.",
  "structureCards": [
    {
      "num": "१",
      "enNum": "1",
      "title": "श्रौत सूत्र",
      "enTitle": "Shrauta Sutras",
      "desc": "दर्शपूर्णमास, सोमयाग, अग्निष्टोम, राजसूय एवं अश्वमेध जैसे सार्वजनिक महायज्ञ।"
    },
    {
      "num": "२",
      "enNum": "2",
      "title": "गृह्य सूत्र",
      "enTitle": "Grihya Sutras",
      "desc": "पारस्कर व आश्वलायन — दैनिक पंचमहायज्ञ, १६ संस्कार, गृहप्रवेश व विवाह विधि।"
    },
    {
      "num": "३",
      "enNum": "3",
      "title": "शुल्ब सूत्र",
      "enTitle": "Sulba Sutras",
      "desc": "बौधायन, आपस्तम्ब व कात्यायन — यज्ञवेदी ज्यामिति, वृत्त-वर्ग परिवर्तन व गणित।"
    }
  ],
  "availableTexts": [
    {
      "id": "baudhayana-sulba-mula",
      "title": "बौधायन शुल्ब सूत्र मूल पाठ",
      "desc": "यज्ञवेदी निर्माण, रज्जु माप एवं ज्यामितीय सूत्र।"
    }
  ],
  "rishis": [
    "बौधायन",
    "आपस्तम्ब",
    "आश्वलायन",
    "कात्यायन",
    "पारस्कर"
  ],
  "devatas": [
    "अग्नि",
    "प्रजापति"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "panchayatana": {
  "categorySlug": "puja",
  "subjectSlug": "panchayatana",
  "name": "स्मार्त पंचायतन पूजन विधान",
  "enName": "Smarta Panchayatana Puja Vidhi",
  "eyebrow": "पूजा एवं अनुष्ठान • पंचदेव समष्टि उपासना",
  "enEyebrow": "PUJA & RITUALS • FIVEFOLD HARMONIC PANCHAYATANA",
  "intro": "स्मार्त पंचायतन पूजा सनातन धर्म की समन्वयवादी सर्वोच्च उपासना पद्धति है, जिसे जगद्गुरु आदि शंकराचार्य ने पुनरुज्जीवित किया। इसमें एक मुख्य इष्टदेव को केंद्र में और अन्य चार देवताओं को चारों दिशाओं (कोणों) में स्थापित कर संपूर्ण ब्रह्म-शक्ति की एक साथ आराधना की जाती है।",
  "enIntro": "The Smarta Panchayatana is the classical quintuple altar worship formalized by Adi Shankaracharya, reconciling the five major Vedic traditions by installing one chosen deity (Ishta) in the center flanked by the other four in the cardinal corners.",
  "quickInfo": {
    "type": "शास्त्रोक्त पंचदेवोपासना",
    "enType": "Quintuple Smarta Puja Vidhi",
    "originator": "जगद्गुरु आदि शंकराचार्य / स्मार्त परंपरा",
    "enOriginator": "Jagadguru Adi Shankaracharya / Smarta Tradition",
    "panchaDevata": "१. शिव (ईशान), २. विष्णु (अग्नि), ३. सूर्य (नैऋत्य), ४. गणेश (वायव्य), ५. दुर्गा / अम्बा (मध्य/कोण)",
    "enPanchaDevata": "Shiva, Vishnu, Surya, Ganesha, Ambika (Durga)",
    "vigrahaRupa": "बाणलिंग (नर्मदा), शालिग्राम (गंडकी), स्फटिक/स्वर्ण (सूर्य), शोणशिला (गणेश), स्वर्णमुखी शिला (दुर्गा)",
    "canonicalCitation": "आदित्यमम्बिकां विष्णुं गणनाथं महेश्वरम् । पञ्चयज्ञपरो नित्यं गृहस्थः पूजयेद्बुधः ॥"
  },
  "overviewText": "पंचायतन पूजा का मूल सिद्धांत यह है कि ईश्वर एक ही है, जो पांच विभिन्न रूपों में सृष्टि के विभिन्न कार्यों का संपादन करता है। इसमें साधक के इष्ट के अनुसार व्यवस्था बदलती है: शिव पंचायतन में भगवान शिव केंद्र में, विष्णु उत्तर-पूर्व में, सूर्य दक्षिण-पूर्व में, गणेश दक्षिण-पश्चिम में और भगवती पार्वती उत्तर-पश्चिम में विराजमान होती हैं। इसी प्रकार विष्णु पंचायतन, सूर्य पंचायतन, गणेश पंचायतन और शक्ति पंचायतन की व्यवस्था शास्त्रों में निर्दिष्ट है।",
  "enOverviewText": "The core theology of Panchayatana Puja is non-dualistic integration (Advaita Harmony): the single transcendent Brahman manifests through five divine energies. Depending on one is chosen deity, the central position is given to that deity while the other four occupy the four corners.",
  "structureCards": [
    {
      "num": "१",
      "enNum": "1",
      "title": "शिव पंचायतन",
      "enTitle": "Shiva Panchayatana",
      "desc": "मध्य: शिव (बाणलिंग) • उत्तर-पूर्व: विष्णु • दक्षिण-पूर्व: सूर्य • दक्षिण-पश्चिम: गणेश • उत्तर-पश्चिम: दुर्गा"
    },
    {
      "num": "२",
      "enNum": "2",
      "title": "विष्णु पंचायतन",
      "enTitle": "Vishnu Panchayatana",
      "desc": "मध्य: विष्णु (शालिग्राम) • उत्तर-पूर्व: शिव • दक्षिण-पूर्व: सूर्य • दक्षिण-पश्चिम: गणेश • उत्तर-पश्चिम: दुर्गा"
    },
    {
      "num": "३",
      "enNum": "3",
      "title": "शक्ति व गणेश पंचायतन",
      "enTitle": "Shakti & Ganesha Altars",
      "desc": "मध्य: देवी दुर्गा अथवा गणेश • चारों कोणों में अन्य चार देव विग्रहों का समष्टि अधिष्ठान"
    }
  ],
  "availableTexts": [
    {
      "id": "panchayatana-vidhi",
      "title": "पंचायतन प्रतिष्ठा व षोडशोपचार",
      "desc": "पंचदेवों का आवाहन, न्यास, पंचामृत स्नान एवं नीराजन विधि।"
    }
  ],
  "rishis": [
    "आदि शंकराचार्य",
    "याज्ञवल्क्य",
    "बौधायन"
  ],
  "devatas": [
    "शिव",
    "विष्णु",
    "सूर्य",
    "गणेश",
    "दुर्गा"
  ],
  "articles": [
    {
      "id": "panchayatana-darshan",
      "title": "स्मार्त पंचायतन का अद्वैत दर्शन",
      "desc": "पंच तत्वों और पंच देवों का आध्यात्मिक सामंजस्य।",
      "slug": "panchayatana-darshan"
    }
  ],
  "relatedGranthas": []
},

  "navagraha": {
  "categorySlug": "puja",
  "subjectSlug": "navagraha",
  "name": "नवग्रह शांति, समिधा एवं होम विधान",
  "enName": "Navagraha Shanti, Samidhas & Vedic Homa",
  "eyebrow": "पूजा एवं ज्योतिष • नवग्रह मंडल एवं वैदिक शांति",
  "enEyebrow": "PUJA & JYOTISHA • NINE CELESTIAL GRIDS & PEACE HOMAM",
  "intro": "नवग्रह शांति पूजा वैदिक खगोल विज्ञान और मंत्र चिकित्सा का अद्भुत समन्वय है। इसमें सूर्य, चंद्र, मंगल, बुध, गुरु, शुक्र, शनि, राहु और केतु — इन ९ ग्रहों के अनिष्ट प्रभाव को शांत करने और शुभ ऊर्जा को जागृत करने हेतु विशिष्ट समिधाओं, वैदिक ऋचाओं और आहुतियों का विधान है।",
  "enIntro": "Navagraha Shanti is the Vedic liturgical propitiation of the nine planetary forces using consecrated herbal samidhas, specific Vedic suktas, adhidevata/pratyadhidevata invocations, and sacrificial ahutis.",
  "quickInfo": {
    "type": "वैदिक शांति पौष्टिक अनुष्ठान",
    "enType": "Planetary Propitiation & Vedic Homa",
    "chiefTexts": "ऋग्वेद, यजुर्वेद, मत्स्य पुराण, पराशर होरा शास्त्र",
    "nineSamidhas": "अर्क (सूर्य), पलाश (चंद्र), खदिर (मंगल), अपामार्ग (बुध), अश्वत्थ (गुरु), उदुम्बर (शुक्र), शमी (शनि), दूर्वा (राहु), कुश (केतु)",
    "mandalGrid": "९ कोष्ठक नवग्रह यंत्र मंडल (Surya in Center)",
    "canonicalCitation": "ब्रह्मामुरारिस्त्रिपुरान्तकारी भानुः शशी भूमिसुतो बुधश्च । गुरुश्च शुक्रः शनिराहुकेतवः सर्वे ग्रहाः शान्तिकरा भवन्तु ॥"
  },
  "overviewText": "नवग्रह केवल आकाशीय पिंड नहीं हैं, अपितु जीव के संचित प्रारब्ध कर्मों के अधिष्ठाता हैं। मत्स्य पुराण और बौधायन गृह्यसूत्र के अनुसार नवग्रह मंडल में सूर्य मध्य में, चंद्र दक्षिण-पूर्व में, मंगल दक्षिण में, बुध उत्तर-पूर्व में, गुरु उत्तर में, शुक्र पूर्व में, शनि पश्चिम में, राहु दक्षिण-पश्चिम में और केतु उत्तर-पश्चिम में स्थापित किए जाते हैं।",
  "enOverviewText": "According to the Matsya Purana and Baudhayana Grihyasutras, the nine cosmic forces govern the fruition of human karmas. Propitiating each graha with its consecrated botanical samidha restores balance and cosmic harmony.",
  "structureCards": [
    {
      "num": "१-९",
      "enNum": "1-9",
      "title": "नव समिधा विज्ञान",
      "enTitle": "Nine Sacred Samidhas",
      "desc": "९ ग्रहों हेतु ९ विशिष्ट पवित्र औषधीय काष्ठ (अर्क से कुश तक) की आहुति"
    },
    {
      "num": "१०",
      "enNum": "10",
      "title": "मंडल रचना व वर्ण",
      "enTitle": "Mandala Geometry & Colors",
      "desc": "रक्त (सूर्य), श्वेत (चंद्र), रक्त (मंगल), पीत (बुध/गुरु), धूसर (शुक्र), कृष्ण (शनि/राहु/केतु)"
    },
    {
      "num": "११",
      "enNum": "11",
      "title": "अधिदेवता व प्रत्यधिदेवता",
      "enTitle": "Adhidevata & Pratyadhidevata",
      "desc": "अग्नि-रुद्र (सूर्य), अपा-गौरी (चंद्र), पृथ्वी-क्षेत्रपाल (मंगल), विष्णु-नारायण (बुध)"
    }
  ],
  "availableTexts": [
    {
      "id": "navagraha-suktam",
      "title": "वैदिक नवग्रह सूक्त पाठ",
      "desc": "यजुर्वेदीय नवग्रह मंत्र एवं आहुति श्लोक संग्रह।"
    }
  ],
  "rishis": [
    "पराशर",
    "व्यास",
    "बौधायन",
    "गर्ग"
  ],
  "devatas": [
    "सूर्य",
    "चंद्र",
    "मंगल",
    "बुध",
    "गुरु",
    "शुक्र",
    "शनि",
    "राहु",
    "केतु"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "navagraha-puja": {
  "categorySlug": "puja",
  "subjectSlug": "navagraha",
  "name": "नवग्रह शांति, समिधा एवं होम विधान",
  "enName": "Navagraha Shanti, Samidhas & Vedic Homa",
  "eyebrow": "पूजा एवं ज्योतिष • नवग्रह मंडल एवं वैदिक शांति",
  "enEyebrow": "PUJA & JYOTISHA • NINE CELESTIAL GRIDS & PEACE HOMAM",
  "intro": "नवग्रह शांति पूजा वैदिक खगोल विज्ञान और मंत्र चिकित्सा का अद्भुत समन्वय है। इसमें सूर्य, चंद्र, मंगल, बुध, गुरु, शुक्र, शनि, राहु और केतु — इन ९ ग्रहों के अनिष्ट प्रभाव को शांत करने और शुभ ऊर्जा को जागृत करने हेतु विशिष्ट समिधाओं, वैदिक ऋचाओं और आहुतियों का विधान है।",
  "enIntro": "Navagraha Shanti is the Vedic liturgical propitiation of the nine planetary forces using consecrated herbal samidhas, specific Vedic suktas, adhidevata/pratyadhidevata invocations, and sacrificial ahutis.",
  "quickInfo": {
    "type": "वैदिक शांति पौष्टिक अनुष्ठान",
    "enType": "Planetary Propitiation & Vedic Homa",
    "chiefTexts": "ऋग्वेद, यजुर्वेद, मत्स्य पुराण, पराशर होरा शास्त्र",
    "nineSamidhas": "अर्क (सूर्य), पलाश (चंद्र), खदिर (मंगल), अपामार्ग (बुध), अश्वत्थ (गुरु), उदुम्बर (शुक्र), शमी (शनि), दूर्वा (राहु), कुश (केतु)",
    "mandalGrid": "९ कोष्ठक नवग्रह यंत्र मंडल (Surya in Center)",
    "canonicalCitation": "ब्रह्मामुरारिस्त्रिपुरान्तकारी भानुः शशी भूमिसुतो बुधश्च । गुरुश्च शुक्रः शनिराहुकेतवः सर्वे ग्रहाः शान्तिकरा भवन्तु ॥"
  },
  "overviewText": "नवग्रह केवल आकाशीय पिंड नहीं हैं, अपितु जीव के संचित प्रारब्ध कर्मों के अधिष्ठाता हैं। मत्स्य पुराण और बौधायन गृह्यसूत्र के अनुसार नवग्रह मंडल में सूर्य मध्य में, चंद्र दक्षिण-पूर्व में, मंगल दक्षिण में, बुध उत्तर-पूर्व में, गुरु उत्तर में, शुक्र पूर्व में, शनि पश्चिम में, राहु दक्षिण-पश्चिम में और केतु उत्तर-पश्चिम में स्थापित किए जाते हैं।",
  "enOverviewText": "According to the Matsya Purana and Baudhayana Grihyasutras, the nine cosmic forces govern the fruition of human karmas. Propitiating each graha with its consecrated botanical samidha restores balance and cosmic harmony.",
  "structureCards": [
    {
      "num": "१-९",
      "enNum": "1-9",
      "title": "नव समिधा विज्ञान",
      "enTitle": "Nine Sacred Samidhas",
      "desc": "९ ग्रहों हेतु ९ विशिष्ट पवित्र औषधीय काष्ठ (अर्क से कुश तक) की आहुति"
    },
    {
      "num": "१०",
      "enNum": "10",
      "title": "मंडल रचना व वर्ण",
      "enTitle": "Mandala Geometry & Colors",
      "desc": "रक्त (सूर्य), श्वेत (चंद्र), रक्त (मंगल), पीत (बुध/गुरु), धूसर (शुक्र), कृष्ण (शनि/राहु/केतु)"
    },
    {
      "num": "११",
      "enNum": "11",
      "title": "अधिदेवता व प्रत्यधिदेवता",
      "enTitle": "Adhidevata & Pratyadhidevata",
      "desc": "अग्नि-रुद्र (सूर्य), अपा-गौरी (चंद्र), पृथ्वी-क्षेत्रपाल (मंगल), विष्णु-नारायण (बुध)"
    }
  ],
  "availableTexts": [
    {
      "id": "navagraha-suktam",
      "title": "वैदिक नवग्रह सूक्त पाठ",
      "desc": "यजुर्वेदीय नवग्रह मंत्र एवं आहुति श्लोक संग्रह।"
    }
  ],
  "rishis": [
    "पराशर",
    "व्यास",
    "बौधायन",
    "गर्ग"
  ],
  "devatas": [
    "सूर्य",
    "चंद्र",
    "मंगल",
    "बुध",
    "गुरु",
    "शुक्र",
    "शनि",
    "राहु",
    "केतु"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "agnihotra": {
  "categorySlug": "puja",
  "subjectSlug": "agnihotra",
  "name": "नित्य अग्निहोत्र एवं हविष्य विज्ञान",
  "enName": "Daily Agnihotra & Bio-energetic Homa",
  "eyebrow": "यज्ञ एवं संस्कार • सूर्योदय-सूर्यास्त कालसंधि उपासना",
  "enEyebrow": "YAGYA & SAMSKARA • SOLAR-DIURNAL BIORESONANCE FIRE RITUAL",
  "intro": "अग्निहोत्र वेदों का सर्वाधिक मूलभूत, नित्य और सार्वभौमिक अग्नि अनुष्ठान है। शतपथ ब्राह्मण और ऐतरेय ब्राह्मण के अनुसार सूर्योदय और सूर्यास्त के सटीक संधिकाल पर ताम्र कुण्ड में गाय के शुद्ध घृत और अक्षत से दी जाने वाली आहुति वायुमंडल को शुद्ध करती है और प्राण-ऊर्जा को सहस्र गुना बढ़ाती है।",
  "enIntro": "Agnihotra is the primordial daily Vedic fire ritual prescribed in the Shatapatha and Aitareya Brahmanas, performed exactly at local sunrise and sunset in an inverted pyramid copper pot with pure cow ghee and unbroken rice.",
  "quickInfo": {
    "type": "नित्य श्रौत-स्मार्त कर्म",
    "enType": "Diurnal Vedic Bio-Fire Rite",
    "pramanaText": "ऐतरेय ब्राह्मण (५.३१), शतपथ ब्राह्मण (२.३.१)",
    "timings": "सटीक स्थानीय सूर्योदय एवं सूर्यास्त कालसंधि",
    "samagri": "उल्टे पिरामिड का ताम्र पात्र, देशी गाय के उपले, शुद्ध गोघृत, अक्षत (अखंड चावल)",
    "canonicalCitation": "अग्निर्ज्योतिर्ज्योतिरग्निः स्वाहा । सूर्यो ज्योतिर्ज्योतिः सूर्यः स्वाहा ॥"
  },
  "overviewText": "अग्निहोत्र का विज्ञान काल-संधि पर आधारित है। सूर्योदय के समय सौर ऊर्जा की एक सूक्ष्म विद्युत-चुंबकीय तरंग पृथ्वी पर आती है, जो सभी जीवधारियों को नवजीवन देती है। ठीक इसी क्षण तांबे के पिरामिड में गोमय, गोघृत और अक्षत की आहुति देने से पिरामिड प्रभाव उत्पन्न होता है, जो वातावरण को प्रदूषणमुक्त और प्राणवान बनाता है।",
  "enOverviewText": "Modern physics and bio-energetics validate the ancient Shatapatha insights: at the sunrise transition, a flood of subtle photonic energy bathes the earth. The geometry of the copper pyramid concentrates this resonance to detoxify the bio-sphere.",
  "structureCards": [
    {
      "num": "प्रातः",
      "enNum": "Dawn",
      "title": "प्रातःकालीन मंत्र",
      "enTitle": "Sunrise Invocations",
      "desc": "सूर्याय स्वाहा, सूर्याय इदं न मम । प्रजापतये स्वाहा, प्रजापतये इदं न मम ॥"
    },
    {
      "num": "सायं",
      "enNum": "Dusk",
      "title": "सायंकालीन मंत्र",
      "enTitle": "Sunset Invocations",
      "desc": "अग्नये स्वाहा, अग्नये इदं न मम । प्रजापतये स्वाहा, प्रजापतये इदं न मम ॥"
    },
    {
      "num": "यंत्र",
      "enNum": "Pot",
      "title": "ताम्र पिरामिड ज्यामिति",
      "enTitle": "Copper Pyramid Geometry",
      "desc": "ऋणात्मक आयन उत्पादन एवं विकिरण-शमन हेतु ऊर्जा संकेंद्रक ताम्र कुण्ड।"
    }
  ],
  "availableTexts": [
    {
      "id": "agnihotra-vidhi-text",
      "title": "अग्निहोत्र दैनिक प्रयोग विधि",
      "desc": "कुण्ड सज्जा, समिधा प्रज्वलन एवं आहुति नियम।"
    }
  ],
  "rishis": [
    "महर्षि याज्ञवल्क्य",
    "कश्यप",
    "भारद्वाज"
  ],
  "devatas": [
    "अग्नि",
    "सूर्य",
    "प्रजापति"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "agnihotra-daily": {
  "categorySlug": "puja",
  "subjectSlug": "agnihotra",
  "name": "नित्य अग्निहोत्र एवं हविष्य विज्ञान",
  "enName": "Daily Agnihotra & Bio-energetic Homa",
  "eyebrow": "यज्ञ एवं संस्कार • सूर्योदय-सूर्यास्त कालसंधि उपासना",
  "enEyebrow": "YAGYA & SAMSKARA • SOLAR-DIURNAL BIORESONANCE FIRE RITUAL",
  "intro": "अग्निहोत्र वेदों का सर्वाधिक मूलभूत, नित्य और सार्वभौमिक अग्नि अनुष्ठान है। शतपथ ब्राह्मण और ऐतरेय ब्राह्मण के अनुसार सूर्योदय और सूर्यास्त के सटीक संधिकाल पर ताम्र कुण्ड में गाय के शुद्ध घृत और अक्षत से दी जाने वाली आहुति वायुमंडल को शुद्ध करती है और प्राण-ऊर्जा को सहस्र गुना बढ़ाती है।",
  "enIntro": "Agnihotra is the primordial daily Vedic fire ritual prescribed in the Shatapatha and Aitareya Brahmanas, performed exactly at local sunrise and sunset in an inverted pyramid copper pot with pure cow ghee and unbroken rice.",
  "quickInfo": {
    "type": "नित्य श्रौत-स्मार्त कर्म",
    "enType": "Diurnal Vedic Bio-Fire Rite",
    "pramanaText": "ऐतरेय ब्राह्मण (५.३१), शतपथ ब्राह्मण (२.३.१)",
    "timings": "सटीक स्थानीय सूर्योदय एवं सूर्यास्त कालसंधि",
    "samagri": "उल्टे पिरामिड का ताम्र पात्र, देशी गाय के उपले, शुद्ध गोघृत, अक्षत (अखंड चावल)",
    "canonicalCitation": "अग्निर्ज्योतिर्ज्योतिरग्निः स्वाहा । सूर्यो ज्योतिर्ज्योतिः सूर्यः स्वाहा ॥"
  },
  "overviewText": "अग्निहोत्र का विज्ञान काल-संधि पर आधारित है। सूर्योदय के समय सौर ऊर्जा की एक सूक्ष्म विद्युत-चुंबकीय तरंग पृथ्वी पर आती है, जो सभी जीवधारियों को नवजीवन देती है। ठीक इसी क्षण तांबे के पिरामिड में गोमय, गोघृत और अक्षत की आहुति देने से पिरामिड प्रभाव उत्पन्न होता है, जो वातावरण को प्रदूषणमुक्त और प्राणवान बनाता है।",
  "enOverviewText": "Modern physics and bio-energetics validate the ancient Shatapatha insights: at the sunrise transition, a flood of subtle photonic energy bathes the earth. The geometry of the copper pyramid concentrates this resonance to detoxify the bio-sphere.",
  "structureCards": [
    {
      "num": "प्रातः",
      "enNum": "Dawn",
      "title": "प्रातःकालीन मंत्र",
      "enTitle": "Sunrise Invocations",
      "desc": "सूर्याय स्वाहा, सूर्याय इदं न मम । प्रजापतये स्वाहा, प्रजापतये इदं न मम ॥"
    },
    {
      "num": "सायं",
      "enNum": "Dusk",
      "title": "सायंकालीन मंत्र",
      "enTitle": "Sunset Invocations",
      "desc": "अग्नये स्वाहा, अग्नये इदं न मम । प्रजापतये स्वाहा, प्रजापतये इदं न मम ॥"
    },
    {
      "num": "यंत्र",
      "enNum": "Pot",
      "title": "ताम्र पिरामिड ज्यामिति",
      "enTitle": "Copper Pyramid Geometry",
      "desc": "ऋणात्मक आयन उत्पादन एवं विकिरण-शमन हेतु ऊर्जा संकेंद्रक ताम्र कुण्ड।"
    }
  ],
  "availableTexts": [
    {
      "id": "agnihotra-vidhi-text",
      "title": "अग्निहोत्र दैनिक प्रयोग विधि",
      "desc": "कुण्ड सज्जा, समिधा प्रज्वलन एवं आहुति नियम।"
    }
  ],
  "rishis": [
    "महर्षि याज्ञवल्क्य",
    "कश्यप",
    "भारद्वाज"
  ],
  "devatas": [
    "अग्नि",
    "सूर्य",
    "प्रजापति"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "purushartha": {
  "categorySlug": "dharma",
  "subjectSlug": "purushartha",
  "name": "चतुर्विध पुरुषार्थ — धर्म, अर्थ, काम, मोक्ष",
  "enName": "Chaturvidha Purushartha (Four Universal Aims)",
  "eyebrow": "धर्म एवं जीवन • मानव जीवन के चार सार्वभौमिक लक्ष्य",
  "enEyebrow": "DHARMA & LIFE • THE FOUR INTEGRATED PILLARS OF HUMAN FULFILLMENT",
  "intro": "सनातन दर्शन में मानव जीवन का उद्देश्य एकांगी नहीं, अपितु चतुर्विध पुरुषार्थ — धर्म (नैतिक व्यवस्था), अर्थ (समृद्धि व संसाधन), काम (इच्छाओं व कलाओं का आनंद), और मोक्ष (परम मुक्ति) के संतुलित समन्वय में निहित है।",
  "enIntro": "The Four Purusharthas constitute the complete Vedic teleology of human existence, balancing moral order (Dharma), economic abundance (Artha), sensory and aesthetic fulfillment (Kama), and ultimate self-realization (Moksha).",
  "quickInfo": {
    "type": "जीवन दर्शन एवं चतुर्वर्ग",
    "enType": "Vedic Teleology & Ethics",
    "pramanaTexts": "महाभारत शान्तिपर्व, मनुस्मृति (२.२२४), कामसूत्र, वेदान्त दर्शन",
    "fourPillars": "१. धर्म (कर्तव्य), २. अर्थ (संसाधन), ३. काम (आनंद), ४. मोक्ष (मुक्ति)",
    "ashramaCoordination": "ब्रह्मचर्य (धर्मार्जन), गृहस्थ (अर्थ-काम), वानप्रस्थ (त्याग), संन्यास (मोक्ष)",
    "canonicalCitation": "धर्मे चार्थे च कामे च मोक्षे च भरतर्षभ । यदिहास्ति तदन्यत्र यन्नेहास्ति न तत्क्वचित् ॥"
  },
  "overviewText": "महाभारत के अनुसार जो कुछ इन चार पुरुषार्थों में है, वही संसार में है। धर्म अन्य तीनों का आधार स्तंभ है; धर्मरहित अर्थ विनाश लाता है और धर्मरहित काम वासना बन जाता है। जब धर्म के आधार पर अर्थ का उपार्जन और काम का उपभोग किया जाता है, तो अंततः मनुष्य का चित्त शुद्ध होकर मोक्ष का अधिकारी बनता है।",
  "enOverviewText": "In Sanatana jurisprudence, Dharma is the bedrock foundation. Wealth (Artha) accumulated without Dharma leads to societal collapse, and desire (Kama) unregulated by Dharma degenerates into self-destructive hedonism. When harmonized, they naturally mature into spiritual liberation (Moksha).",
  "structureCards": [
    {
      "num": "१",
      "enNum": "1",
      "title": "धर्म (Dharma)",
      "enTitle": "Righteous Duty & Moral Law",
      "desc": "विश्व-व्यवस्था, सत्य, अहिंसा, सदाचार एवं आश्रम धर्म का निष्ठापूर्वक पालन।"
    },
    {
      "num": "२",
      "enNum": "2",
      "title": "अर्थ (Artha)",
      "enTitle": "Ethical Wealth & Resources",
      "desc": "न्यायपूर्वक जीविकोपार्जन, संपत्ति सृजन एवं लोक-कल्याणकारी कार्यों हेतु धन संग्रह।"
    },
    {
      "num": "३-४",
      "enNum": "3-4",
      "title": "काम एवं मोक्ष",
      "enTitle": "Fulfillment & Liberation",
      "desc": "सदाचार सम्मत जीवन-रस तथा अंततः जन्म-मरण चक्र से आत्यंतिक कैवल्य मुक्ति।"
    }
  ],
  "availableTexts": [
    {
      "id": "purushartha-samuccaya",
      "title": "चतुर्वर्ग संग्रह एवं मीमांसा",
      "desc": "मनुस्मृति एवं महाभारत शान्तिपर्व से संकलित श्लोक।"
    }
  ],
  "rishis": [
    "महर्षि व्यास",
    "मनु",
    "कौटिल्य",
    "वात्स्यायन",
    "आदि शंकराचार्य"
  ],
  "devatas": [
    "परब्रह्म",
    "धर्मराज"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "dharmashastra": {
  "categorySlug": "dharma",
  "subjectSlug": "dharmashastra",
  "name": "धर्मशास्त्र एवं स्मृति संहिताएँ",
  "enName": "Classical Dharmashastras & Smriti Tradition",
  "eyebrow": "धर्म एवं जीवन • सनातन विधि, न्याय एवं आचार संहिता",
  "enEyebrow": "DHARMA & LIFE • CLASSICAL JURISPRUDENCE & ETHICAL CODES",
  "intro": "धर्मशास्त्र भारतीय विधि-विज्ञान (न्यायशास्त्र) और आचार संहिता की आधारशिला हैं। महर्षि मनु, याज्ञवल्क्य, पाराशर और नारद द्वारा प्रणीत स्मृतियों में आचार (सदाचार), व्यवहार (न्यायिक प्रक्रिया व नागरिक कानून) और प्रायश्चित्त (दोष निवारण) का कालजयी विधान है।",
  "enIntro": "Dharmashastras represent the bedrock of classical Indian jurisprudence and ethics. Codified by sages Manu, Yajnavalkya, Parashara, and Narada, they govern Achara (conduct), Vyavahara (civil/penal law), and Prayashchitta (restorative justice).",
  "quickInfo": {
    "type": "स्मृति साहित्य / विधि शास्त्र",
    "enType": "Smriti Literature & Jurisprudence",
    "chiefTexts": "मनुस्मृति (१२ अध्याय), याज्ञवल्क्य स्मृति (३ काण्ड), पाराशर स्मृति (१२ अध्याय), नारद स्मृति",
    "threeVibhagas": "१. आचार (सदाचार), २. व्यवहार (कानून व न्याय), ३. प्रायश्चित्त (प्रायश्चित्त व शुद्धि)",
    "eighteenPadas": "१८ व्यवहार पद (ऋणादान, निक्षेप, संभूयसमुत्थान, सीमाविवाद, दण्डपारुष्य आदि)",
    "canonicalCitation": "श्रुतिस्मृत्युदितं धर्ममनुतिष्ठन् हि मानवः । इह कीर्तिमवाप्नोति प्रेत्य चानुत्तमं सुखम् ॥"
  },
  "overviewText": "धर्मशास्त्र वेदों के कल्प वेदांग के अंतर्गत धर्मसूत्रों से विकसित हुए। याज्ञवल्क्य स्मृति विशेष रूप से अपनी विज्ञानेश्वर कृत मिताक्षरा टीका के कारण पूरे भारत में संपत्ति और उत्तराधिकार कानून का आधार बनी। इसमें राजा के कर्तव्य (राजधर्म), गवाहों की परीक्षा (साक्षी विधान), और न्याय निष्पक्षता के सार्वभौमिक सिद्धांत प्रतिपादित हैं।",
  "enOverviewText": "The Dharmashastras systematized Vedic social jurisprudence. The Yajnavalkya Smriti, notably via Vijnaneshvara is Mitakshara commentary, provided the legal precedent across India for inheritance, contract law, trial by evidence, and judicial impartiality.",
  "structureCards": [
    {
      "num": "१",
      "enNum": "1",
      "title": "आचार काण्ड",
      "enTitle": "Achara Kanda",
      "desc": "वर्णाश्रम धर्म, संस्कार, ब्रह्मचर्य, विवाह, पंचमहायज्ञ एवं दैनिक कर्त्तव्य।"
    },
    {
      "num": "२",
      "enNum": "2",
      "title": "व्यवहार काण्ड",
      "enTitle": "Vyavahara Kanda",
      "desc": "राजा की न्यायपीठ, १८ विवाद पद, साक्ष्य विधि, शपथ एवं दण्ड विधान।"
    },
    {
      "num": "३",
      "enNum": "3",
      "title": "प्रायश्चित्त काण्ड",
      "enTitle": "Prayashchitta Kanda",
      "desc": "पापों का वर्गीकरण, आत्म-शुद्धि, तपस्या एवं चांद्रायणादि व्रत।"
    }
  ],
  "availableTexts": [
    {
      "id": "yajnavalkya-smriti-mula",
      "title": "याज्ञवल्क्य स्मृति मूल पाठ",
      "desc": "आचार, व्यवहार एवं प्रायश्चित्त काण्ड के श्लोक।"
    }
  ],
  "rishis": [
    "मनु",
    "याज्ञवल्क्य",
    "पाराशर",
    "नारद",
    "विज्ञानेश्वर"
  ],
  "devatas": [
    "धर्मराज",
    "ब्रह्मा"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "ashtadhyayi": {
  "categorySlug": "sanskrit",
  "subjectSlug": "ashtadhyayi",
  "name": "पाणिनीय अष्टाध्यायी एवं माहेश्वर सूत्र",
  "enName": "Panini Ashtadhyayi & Generative Linguistics",
  "eyebrow": "वेदाङ्ग व्याकरण • विश्व की प्रथम परिपूर्ण भाषा-वैज्ञानिक संरचना",
  "enEyebrow": "VEDANGA VYAKARANA • WORLD FIRST ALGEBRAIC GENERATIVE GRAMMAR",
  "intro": "महर्षि पाणिनि प्रणीत अष्टाध्यायी (लगभग ५०० ई.पू.) मानव इतिहास की सर्वाधिक परिष्कृत भाषा-वैज्ञानिक कृति है। भगवान शिव के डमरू से निकले १४ माहेश्वर सूत्रों पर आधारित इसके ३,९९५ संक्षिप्त सूत्रों में संस्कृत भाषा के समस्त पदों, संधियों, समासों और धातु-प्रत्यय संरचना का पूर्ण बीजगणितीय विश्लेषण है।",
  "enIntro": "Panini Ashtadhyayi is revered by modern computational linguists as the world first formal generative grammar. Formulated in ~3,995 algebraic sutras based on the 14 Shiva Sutras, it generates the entirety of Sanskrit morphology and syntax.",
  "quickInfo": {
    "type": "वेदाङ्ग व्याकरण महाग्रंथ",
    "enType": "Vedanga Vyakarana & Generative Grammar",
    "author": "महर्षि पाणिनि (शलातुर, गंधार)",
    "enAuthor": "Maharshi Panini (Salatura)",
    "structure": "८ अध्याय • प्रत्येक में ४ पाद • कुल ३२ पाद • ~३,९९५ सूत्र",
    "foundation": "१४ माहेश्वर सूत्र (शिव ताण्डव डमरू नाद)",
    "muniTraya": "१. पाणिनि (सूत्रकार), २. कात्यायन (वार्तिककार), ३. पतंजलि (महाभाष्यकार)",
    "canonicalCitation": "नृत्तावसाने नटराजराजो ननाद ढक्कां नवपञ्चवारम् । उद्धर्तुकामः सनकादिसिद्धानेतद्विमर्शे शिवसूत्रजालम् ॥"
  },
  "overviewText": "अष्टाध्यायी केवल व्याकरण की पुस्तक नहीं, अपितु एक पूर्ण कंप्यूटर प्रोग्राम की भांति कार्य करने वाला भाषा का ऑपरेटिंग सिस्टम है। पाणिनि ने प्रत्याहार (संक्षेप), इत्-संज्ञा, अनुवृत्ति (संदर्भ संवहन) और कारक-सिद्धांत का ऐसा तार्किक ढांचा तैयार किया जिसकी तुलना नोआम चोम्स्की ने आधुनिक कंप्यूटर कम्पाइलर से की है।",
  "enOverviewText": "Modern computer scientists recognize the Ashtadhyayi as an axiomatic algorithmic engine. Using meta-rules, recursion, context-free grammar mechanisms, and inheritance trees, Panini compressed the vast complexities of Vedic and classical Sanskrit into under 4,000 compact formulas.",
  "structureCards": [
    {
      "num": "१४",
      "enNum": "14",
      "title": "माहेश्वर सूत्र",
      "enTitle": "Maheshwara Sutras",
      "desc": "१४ ध्वन्यात्मक सूत्र — अइउण् से लेकर हल् तक, जिनसे ४२ प्रत्याहार बनते हैं।"
    },
    {
      "num": "६",
      "enNum": "6",
      "title": "षड् कारक सिद्धांत",
      "enTitle": "Six Karaka Relations",
      "desc": "कर्ता, कर्म, करण, सम्प्रदान, अपादान और अधिकरण — क्रिया के साथ पदों का संबंध।"
    },
    {
      "num": "८",
      "enNum": "8",
      "title": "अष्ट अध्याय रचना",
      "enTitle": "Eight Chapter Matrix",
      "desc": "संज्ञा, परिभाषा, समास, कृदन्त, तद्धित, तिङन्त एवं स्वर प्रक्रिया।"
    }
  ],
  "availableTexts": [
    {
      "id": "maheshwara-sutrani",
      "title": "माहेश्वर सूत्राणि एवं प्रत्याहार",
      "desc": "१४ शिव सूत्र और प्रत्याहार निर्माण तालिका।"
    }
  ],
  "rishis": [
    "पाणिनि",
    "कात्यायन",
    "पतंजलि",
    "भट्टोजि दीक्षित"
  ],
  "devatas": [
    "नटराज शिव",
    "सरस्वती"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "sutra": {
  "categorySlug": "veda",
  "subjectSlug": "sutra",
  "name": "कल्प सूत्र साहित्य — श्रौत, गृह्य, धर्म व शुल्ब सूत्र",
  "enName": "Kalpa Sutra Literature (Vedic Canonical Manuals)",
  "eyebrow": "वेदाङ्ग कल्प • वेदोक्त कर्मकांड, संस्कार एवं ज्यामिति का सूत्रबद्ध कोष",
  "enEyebrow": "VEDANGA KALPA • SUTRA MANUALS OF RITUAL, DOMESTICITY & GEOMETRY",
  "intro": "कल्प वेदाङ्ग वेदों का हस्त (हाथ) कहलाता है। सूत्रों के रूप में निबद्ध यह साहित्य चार भागों में विभक्त है: १. श्रौत सूत्र (महा-यज्ञ), २. गृह्य सूत्र (षोडश संस्कार व पारिवारिक पूजा), ३. धर्म सूत्र (सामाजिक आचार व न्याय), और ४. शुल्ब सूत्र (वेदी निर्माण एवं प्राचीनतम भारतीय ज्यामिति)।",
  "enIntro": "Kalpa is the Vedanga representing the arms of the Veda Purusha—action and ritual execution. It is systematically classified into Shrauta (solemn state sacrifices), Grihya (domestic lifecycle rites), Dharma (societal ethics), and Sulba (altar geometry).",
  "quickInfo": {
    "type": "वेदाङ्ग कल्प सूत्र साहित्य",
    "enType": "Vedanga Kalpa Manuals",
    "fourDivisions": "१. श्रौत सूत्र, २. गृह्य सूत्र, ३. धर्म सूत्र, ४. शुल्ब सूत्र",
    "majorAuthors": "बौधायन, आपस्तम्ब, आश्वलायन, कात्यायन, पारस्कर, गोभिल, गौतम",
    "vedicBranches": "ऋग्वेद, यजुर्वेद, सामवेद, अथर्ववेद के पृथक्-पृथक् कल्प सूत्र",
    "canonicalCitation": "छन्दः पादौ तु वेदस्य हस्तौ कल्पोऽथ पठ्यते । ज्योतिषामयनं चक्षुर्निरुक्तं श्रोत्रमुच्यते ॥"
  },
  "overviewText": "कल्प सूत्रों ने वेदों के विशाल ब्राह्मण ग्रंथों में बिखरी हुई यज्ञ विधियों को संक्षिप्त, त्रुटिरहित और स्मरण करने योग्य सूत्रों में ढाला। बौधायन शुल्ब सूत्र में पाइथागोरस से सदियों पूर्व समकोण त्रिभुज का प्रमेय प्रतिपादित किया गया था। गृह्यसूत्रों में गर्भाधान से लेकर विवाह और अंत्येष्टि तक के १६ संस्कारों का वैज्ञानिक विधि-विधान सुरक्षित है।",
  "enOverviewText": "The Kalpa Sutras codified complex Vedic ceremonies into concise mnemonic axioms. Notably, the Baudhayana Sulba Sutra explicitly formulated the geometric theorem of diagonal cord tension centuries before Greek mathematics.",
  "structureCards": [
    {
      "num": "१",
      "enNum": "1",
      "title": "श्रौत सूत्र",
      "enTitle": "Shrauta Sutras",
      "desc": "दर्शपूर्णमास, सोमयाग, अग्निष्टोम, राजसूय एवं अश्वमेध जैसे सार्वजनिक महायज्ञ।"
    },
    {
      "num": "२",
      "enNum": "2",
      "title": "गृह्य सूत्र",
      "enTitle": "Grihya Sutras",
      "desc": "पारस्कर व आश्वलायन — दैनिक पंचमहायज्ञ, १६ संस्कार, गृहप्रवेश व विवाह विधि।"
    },
    {
      "num": "३",
      "enNum": "3",
      "title": "शुल्ब सूत्र",
      "enTitle": "Sulba Sutras",
      "desc": "बौधायन, आपस्तम्ब व कात्यायन — यज्ञवेदी ज्यामिति, वृत्त-वर्ग परिवर्तन व गणित।"
    }
  ],
  "availableTexts": [
    {
      "id": "baudhayana-sulba-mula",
      "title": "बौधायन शुल्ब सूत्र मूल पाठ",
      "desc": "यज्ञवेदी निर्माण, रज्जु माप एवं ज्यामितीय सूत्र।"
    }
  ],
  "rishis": [
    "बौधायन",
    "आपस्तम्ब",
    "आश्वलायन",
    "कात्यायन",
    "पारस्कर"
  ],
  "devatas": [
    "अग्नि",
    "प्रजापति"
  ],
  "articles": [],
  "relatedGranthas": []
},

  "vedic-knowledge/sutra": {
  "categorySlug": "veda",
  "subjectSlug": "sutra",
  "name": "कल्प सूत्र साहित्य — श्रौत, गृह्य, धर्म व शुल्ब सूत्र",
  "enName": "Kalpa Sutra Literature (Vedic Canonical Manuals)",
  "eyebrow": "वेदाङ्ग कल्प • वेदोक्त कर्मकांड, संस्कार एवं ज्यामिति का सूत्रबद्ध कोष",
  "enEyebrow": "VEDANGA KALPA • SUTRA MANUALS OF RITUAL, DOMESTICITY & GEOMETRY",
  "intro": "कल्प वेदाङ्ग वेदों का हस्त (हाथ) कहलाता है। सूत्रों के रूप में निबद्ध यह साहित्य चार भागों में विभक्त है: १. श्रौत सूत्र (महा-यज्ञ), २. गृह्य सूत्र (षोडश संस्कार व पारिवारिक पूजा), ३. धर्म सूत्र (सामाजिक आचार व न्याय), और ४. शुल्ब सूत्र (वेदी निर्माण एवं प्राचीनतम भारतीय ज्यामिति)।",
  "enIntro": "Kalpa is the Vedanga representing the arms of the Veda Purusha—action and ritual execution. It is systematically classified into Shrauta (solemn state sacrifices), Grihya (domestic lifecycle rites), Dharma (societal ethics), and Sulba (altar geometry).",
  "quickInfo": {
    "type": "वेदाङ्ग कल्प सूत्र साहित्य",
    "enType": "Vedanga Kalpa Manuals",
    "fourDivisions": "१. श्रौत सूत्र, २. गृह्य सूत्र, ३. धर्म सूत्र, ४. शुल्ब सूत्र",
    "majorAuthors": "बौधायन, आपस्तम्ब, आश्वलायन, कात्यायन, पारस्कर, गोभिल, गौतम",
    "vedicBranches": "ऋग्वेद, यजुर्वेद, सामवेद, अथर्ववेद के पृथक्-पृथक् कल्प सूत्र",
    "canonicalCitation": "छन्दः पादौ तु वेदस्य हस्तौ कल्पोऽथ पठ्यते । ज्योतिषामयनं चक्षुर्निरुक्तं श्रोत्रमुच्यते ॥"
  },
  "overviewText": "कल्प सूत्रों ने वेदों के विशाल ब्राह्मण ग्रंथों में बिखरी हुई यज्ञ विधियों को संक्षिप्त, त्रुटिरहित और स्मरण करने योग्य सूत्रों में ढाला। बौधायन शुल्ब सूत्र में पाइथागोरस से सदियों पूर्व समकोण त्रिभुज का प्रमेय प्रतिपादित किया गया था। गृह्यसूत्रों में गर्भाधान से लेकर विवाह और अंत्येष्टि तक के १६ संस्कारों का वैज्ञानिक विधि-विधान सुरक्षित है।",
  "enOverviewText": "The Kalpa Sutras codified complex Vedic ceremonies into concise mnemonic axioms. Notably, the Baudhayana Sulba Sutra explicitly formulated the geometric theorem of diagonal cord tension centuries before Greek mathematics.",
  "structureCards": [
    {
      "num": "१",
      "enNum": "1",
      "title": "श्रौत सूत्र",
      "enTitle": "Shrauta Sutras",
      "desc": "दर्शपूर्णमास, सोमयाग, अग्निष्टोम, राजसूय एवं अश्वमेध जैसे सार्वजनिक महायज्ञ।"
    },
    {
      "num": "२",
      "enNum": "2",
      "title": "गृह्य सूत्र",
      "enTitle": "Grihya Sutras",
      "desc": "पारस्कर व आश्वलायन — दैनिक पंचमहायज्ञ, १६ संस्कार, गृहप्रवेश व विवाह विधि।"
    },
    {
      "num": "३",
      "enNum": "3",
      "title": "शुल्ब सूत्र",
      "enTitle": "Sulba Sutras",
      "desc": "बौधायन, आपस्तम्ब व कात्यायन — यज्ञवेदी ज्यामिति, वृत्त-वर्ग परिवर्तन व गणित।"
    }
  ],
  "availableTexts": [
    {
      "id": "baudhayana-sulba-mula",
      "title": "बौधायन शुल्ब सूत्र मूल पाठ",
      "desc": "यज्ञवेदी निर्माण, रज्जु माप एवं ज्यामितीय सूत्र।"
    }
  ],
  "rishis": [
    "बौधायन",
    "आपस्तम्ब",
    "आश्वलायन",
    "कात्यायन",
    "पारस्कर"
  ],
  "devatas": [
    "अग्नि",
    "प्रजापति"
  ],
  "articles": [],
  "relatedGranthas": []
}
};
