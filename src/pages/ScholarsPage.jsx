import { ReadingIntro } from "../components/common/ResponsiveReading.jsx";
import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import SEO from "../components/common/SEO.jsx";
import Breadcrumb from "../components/library/Breadcrumb.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import {
  Users,
  Award,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  ChevronLeft,
  Home,
  Clock,
  Milestone,
  Check,
  Layers
} from "lucide-react";
import bannerSacredScroll from "../assets/images/library/banners/banner-sacred-scroll.jpg";

const SCHOLARS_DIRECTORY = [
  {
    slug: "sayana",
    name: "सायणाचार्य (Sayana)",
    title: "समस्त चतुर्वेद प्रधान भाष्यकार (Prime Vedic Commentator)",
    period: "१४वीं शताब्दी (विजयनगर साम्राज्य)",
    tradition: "माधवीय वेदार्थप्रकाश",
    monogram: "सा",
    avatar: null,
    bio: "विजयनगर साम्राज्य के प्रधान अमात्य एवं वेदविद् जिन्होंने चारों वेदों—ऋग्वेद, यजुर्वेद, सामवेद एवं अथर्ववेद—की संहिताओं तथा ब्राह्मणों पर सांगोपांग प्रामाणिक भाष्य 'वेदार्थप्रकाश' रचा। आधुनिक वैदिक शोध का यह सर्वप्रमुख आधार स्तंभ है।",
    disciplines: ["चतुर्वेद संहिता भाष्य", "ब्राह्मण-आरण्यक मीमांसा", "माधवीय वेदार्थप्रकाश", "वैदिक स्वर प्रक्रिया"],
    works: [
      "ऋग्वेद संहिता सायण भाष्य (पदपाठ सहित)",
      "तैत्तिरीय संहिता भाष्य (कृष्ण यजुर्वेद)",
      "सामवेद संहिता भाष्य (कौथुम शाखा)",
      "अथर्ववेद संहिता सायण भाष्य",
      "ऐतरेय ब्राह्मण व आरण्यक भाष्य",
      "शतपथ ब्राह्मण भाष्य (माध्यन्दिन)"
    ],
    badge: "प्रधान वेद भाष्यकार",
    timeline: [
      { era: "१३१५ ई.", title: "विजयनगर साम्राज्य में आगमन", desc: "सम्राट हरिहर एवं बुक्क राय के प्रमुख राज्यामात्य व वेदविद् के रूप में प्रतिष्ठा।" },
      { era: "१३६० ई.", title: "वेदार्थप्रकाश महापरियोजना", desc: "विद्वत परिषद के साथ चारों वेदों की संहिताओं पर सांगोपांग भाष्य निर्माण का शुभारंभ।" },
      { era: "१३७५ ई.", title: "ऋग्वेद एवं यजुर्वेद सायण भाष्य", desc: "पदपाठ, स्वर-प्रक्रिया एवं याज्ञिक-आध्यात्मिक विनियोगों का प्रामाणिक समन्वय।" },
      { era: "१३८५ ई.", title: "ब्राह्मण व आरण्यक टीका सम्पूर्ति", desc: "ऐतरेय, तैत्तिरीय व शतपथ ब्राह्मणों पर आधिकारिक व्याख्याओं की पूर्णता।" },
      { era: "१३८७ ई.", title: "अथर्ववेद भाष्य सम्पूर्ति", desc: "चतुर्वेद भाष्य परंपरा को विश्व इतिहास में अमर बनाकर वैदिक ज्योति प्रज्वलित की।" }
    ]
  },
  {
    slug: "adi-shankara",
    name: "आदि शंकराचार्य (Adi Shankara)",
    title: "अद्वैत वेदान्त प्रस्थानत्रयी भाष्यकार",
    period: "८वीं शताब्दी (७८८–८२० ई.)",
    tradition: "अद्वैत वेदान्त संन्यास परंपरा",
    monogram: "शं",
    avatar: null,
    bio: "प्रस्थानत्रयी (दश मुख्य उपनिषद, ब्रह्मसूत्र, और श्रीमद्भगवद्गीता) के अप्रतिम भाष्यकार। उन्होंने वैदिक अद्वैत दर्शन को पुनर्स्थापित किया और चारों दिशाओं में आम्नाय पीठों की स्थापना की।",
    disciplines: ["प्रस्थानत्रयी भाष्य", "शुद्ध अद्वैत दर्शन", "दशनामी संन्यास", "आम्नाय पीठ संस्थापन"],
    works: [
      "दशोपनिषद् भाष्य (ईश, केन, कठ, प्रश्न, मुण्डक, माण्डूक्य, आदि)",
      "ब्रह्मसूत्र शांकरभाष्य (चतुःसूत्री समन्वय)",
      "श्रीमद्भगवद्गीता शांकरभाष्य",
      "विवेकचूड़ामणि व उपदेशसाहस्री",
      "अपरोक्षानुभूति व आत्मबोध"
    ],
    badge: "प्रस्थानत्रयी भाष्यकार",
    timeline: [
      { era: "७८८ ई.", title: "कालटी (केरल) में प्राकट्य", desc: "बाल्यकाल में ही चतुर्वेद, व्याकरण एवं षड्दर्शनों में अद्वितीय प्रवीणता।" },
      { era: "८०० ई.", title: "गोविन्द भगवत्पाद से संन्यास", desc: "नर्मदा तट पर संन्यास दीक्षा एवं अद्वैत वेदान्त का गहन अनुसंधान।" },
      { era: "८०५-८१२ ई.", title: "प्रस्थानत्रयी भाष्य रचना", desc: "काशी एवं बद्रिकाश्रम में उपनिषद्, ब्रह्मसूत्र व गीता पर अमर शांकरभाष्यों का प्रणयन।" },
      { era: "८१५ ई.", title: "चतुराम्नाय पीठ स्थापना", desc: "श्रृंगेरी, पुरी, द्वारका एवं बद्रिकाश्रम में सनातन धर्म के चार आधारभूत पीठों की प्रतिष्ठा।" },
      { era: "८२० ई.", title: "केदारनाथ महासमाधि", desc: "३२ वर्ष की अल्पायु में वैदिक सनातन धर्म की अखण्ड पुनर्प्रतिष्ठा कर ब्रह्मलीन।" }
    ]
  },
  {
    slug: "veda-vyasa",
    name: "महर्षि कृष्ण द्वैपायन वेदव्यास (Maharshi Vyasa)",
    title: "वेदों के संकलनकर्ता एवं अष्टादश पुराण रचयिता",
    period: "द्वापर युग (वैदिक काल)",
    tradition: "वैदिक संकलन व पुराण परंपरा",
    monogram: "व्या",
    avatar: null,
    bio: "जिन्होंने एक ही वेद के चार विभाग—ऋक्, यजुष्, साम, अथर्व—किए तथा अपने शिष्यों पैल, वैशम्पायन, जैमिनि एवं सुमन्तु को इनकी शिक्षा दी। महाभारत एवं १८ महापुराणों के प्रणेता।",
    disciplines: ["चतुर्वेद विभाजन", "अष्टादश महापुराण", "ब्रह्मसूत्र", "महाभारत इतिहास"],
    works: [
      "चतुर्वेद संहिता विभाजन (ऋक्, यजुष्, साम, अथर्व)",
      "महाभारत (जय-भारत-महाभारत १,००,००० श्लोक)",
      "श्रीमद्भागवत महापुराण (१८,००० श्लोक)",
      "ब्रह्मसूत्र (वेदान्त दर्शन के ५५५ सूत्र)"
    ],
    badge: "वेद विभाजक",
    timeline: [
      { era: "द्वापर युग", title: "ऋषि पराशर व सत्यवती सुपुत्र", desc: "यमुना तट पर द्वैपायन ऋषि के रूप में प्राकट्य, कठोर तपश्चर्या।" },
      { era: "वैदिक काल", title: "एकमंत्र वेद का चतुर्धा विभाजन", desc: "मानव कल्याण हेतु ऋक्, यजुष्, साम और अथर्व चार शाखाओं में वर्गीकरण।" },
      { era: "परंपरा स्थापन", title: "शिष्य परंपरा को वेद वितरण", desc: "पैल (ऋग्वेद), वैशम्पायन (यजुर्वेद), जैमिनि (सामवेद), सुमन्तु (अथर्ववेद) को समर्पण।" },
      { era: "इतिहास प्रणयन", title: "महाभारत एवं ब्रह्मसूत्र रचना", desc: "१,००,००० श्लोकों वाले महाकाव्य एवं ५५५ ब्रह्मसूत्रों का प्रणयन।" },
      { era: "चरम समाधि", title: "श्रीमद्भागवत महापुराण रचना", desc: "नारद जी की प्रेरणा से बद्रिकाश्रम में १८,००० श्लोकी भागवत का प्राकट्य।" }
    ]
  },
  {
    slug: "shaunaka",
    name: "महर्षि शौनक (Acharya Shaunaka)",
    title: "ऋग्वेद एवं अथर्ववेद अनुक्रमणी प्रणेता",
    period: "वैदिक उत्तर काल",
    tradition: "शौनक शाखा एवं सर्वानुक्रमणी",
    monogram: "शौ",
    avatar: null,
    bio: "ऋग्वेद की ऋगविधा एवं अनुक्रमणियों (ऋषि, देवता, छंद सूचकांक) के महान संकलनकर्ता तथा अथर्ववेद की शौनक शाखा के प्रमुख आचार्य। नैमिषारण्य के द्वादशवर्षीय सत्र के कुलपति।",
    disciplines: ["ऋग्वेद प्रातिशाख्य", "सर्वानुक्रमणी विज्ञान", "बृहद्देवता", "शौनक शाखा"],
    works: [
      "ऋग्वेद प्रातिशाख्य (वैदिक स्वर व संधि शास्त्र)",
      "बृहद्देवता (ऋग्वेद के देवताओं की विस्तृत मीमांसा)",
      "चरणव्यूह (वैदिक शाखाओं का अधिकृत विवरण)",
      "अथर्ववेद शौनक संहिता संपादन"
    ],
    badge: "अनुक्रमणी आचार्य",
    timeline: [
      { era: "वैदिक उत्तर काल", title: "नैमिषारण्य के कुलपति", desc: "१०,००० मुनियों के द्वादशवर्षीय ज्ञान सत्र के प्रधान आचार्य।" },
      { era: "स्वर व छंद अनुक्रमणी", title: "सर्वानुक्रमणी रचना", desc: "ऋग्वेद के प्रत्येक मंत्र के ऋषि, देवता, छंद एवं विनियोग की वैज्ञानिक अनुक्रमणिका।" },
      { era: "ध्वनि विज्ञान", title: "ऋग्वेद प्रातिशाख्य", desc: "वैदिक संस्कृत के वर्णोच्चार, उदात्त-अनुदात्त-स्वरित तथा संधि नियमों का संहिताकरण।" },
      { era: "संहिता विस्तार", title: "अथर्ववेद शौनक शाखा", desc: "अथर्ववेद की सर्वाधिक प्रचलित शौनक संहिता का संरक्षण एवं भाष्य।" }
    ]
  },
  {
    slug: "yaska",
    name: "महर्षि यास्क (Maharshi Yaska)",
    title: "निरुक्त एवं वैदिक शब्दार्थ विज्ञान प्रणेता",
    period: "ई.पू. ७वीं शताब्दी",
    tradition: "वेदांग निरुक्त",
    monogram: "या",
    avatar: null,
    bio: "वेदों के अर्थ-बोध के लिए अनिवार्य वेदांग 'निरुक्त' के रचयिता। इन्होंने वैदिक शब्दों की व्युत्पत्ति, देवता-विभाजन और ऋचाओं के दार्शनिक अर्थों की वैज्ञानिक मीमांसा प्रस्तुत की।",
    disciplines: ["वेदांग निरुक्त", "निघण्टु व्याख्या", "धातुज-सिद्धांत", "दैवत मीमांसा"],
    works: [
      "निरुक्त (१२ अध्याय — नैघण्टुक, नैगम एवं दैवत काण्ड)",
      "निघण्टु व्याख्या (वैदिक पर्याय एवं दुर्बोध पद कोष)",
      "वैदिक देवता त्रिविध वर्गीकरण मीमांसा"
    ],
    badge: "वेदांग निरुक्त प्रणेता",
    timeline: [
      { era: "ई.पू. ७वीं शताब्दी", title: "नैघण्टुक काण्ड संकलन", desc: "वैदिक शब्दों के प्राचीनतम पर्याय कोष 'निघण्टु' का संपादन।" },
      { era: "वेदांग निरुक्त", title: "निरुक्त शास्त्र प्रणयन", desc: "वर्णागम, वर्णविपर्यय, वर्णविकार, वर्णनाश और धात्वर्थ के ५ नियमों से शब्दार्थ मीमांसा।" },
      { era: "दैवत काण्ड", title: "देवता मीमांसा", desc: "पृथ्वीस्थानीय, अंतरिक्षस्थानीय एवं द्युस्थानीय देवताओं का तात्विक एकत्व प्रतिपादन।" }
    ]
  },
  {
    slug: "vidyadhar-sharma",
    name: "डॉ. आचार्य विद्याधर शर्मा (Dr. Acharya Vidyadhar)",
    title: "वरिष्ठ वैदिक शोधकर्ता एवं मुख्य संपादक",
    period: "समकालीन (Modern Fellow)",
    tradition: "शुक्ल यजुर्वेद माध्यन्दिन शाखा",
    monogram: "वि",
    avatar: null,
    bio: "संपूर्णानंद संस्कृत विश्वविद्यालय एवं काशी हिन्दू विश्वविद्यालय के पूर्व शोधार्थी। Veda Library के संपादन बोर्ड के अध्यक्ष तथा श्रीरुद्रम् व यजुर्वेद संहिताओं के भाष्यकार।",
    disciplines: ["शुक्ल यजुर्वेद संहिता", "रुद्राष्टाध्यायी", "वैदिक स्वर विज्ञान", "डिजिटल पांडुलिपि शोध"],
    works: [
      "यजुर्वेद मन्त्र रहस्य एवं शास्त्रीय विनियोग",
      "रुद्राष्टाध्यायी शास्त्रीय समीक्षा एवं पदपाठ",
      "वैदिक स्वर प्रक्रिया एवं उच्चारण निर्देशिका"
    ],
    badge: "मुख्य संपादक",
    timeline: [
      { era: "१९८२ ई.", title: "पारंपरिक गुरुकुल व विश्वविद्यालय दीक्षा", desc: "शुक्ल यजुर्वेद वाजसनेयी शाखा में सांगोपांग वेदाध्ययन एवं आचार्य पदवी।" },
      { era: "१९९८ ई.", title: "संपूर्णानंद संस्कृत विश्वविद्यालय शोध", desc: "वैदिक स्वर विज्ञान एवं याज्ञिक पद्धतियों पर डॉक्टरेट उपाधि।" },
      { era: "२०१२ ई.", title: "ग्रन्थ संपादन एवं भाष्य प्रकाशन", desc: "रुद्राष्टाध्यायी एवं यजुर्वेद मंत्र रहस्य का विस्तृत शास्त्रीय संपादन।" },
      { era: "२०२२-वर्तमान", title: "Veda Library विद्वत परिषद अध्यक्ष", desc: "प्राचीन वैदिक पांडुलिपियों का शुद्ध देवनागरी में डिजिटल संरक्षण एवं समीक्षा।" }
    ]
  },
  {
    slug: "vishwamitra",
    name: "महर्षि विश्वामित्र (Maharishi Vishwamitra)",
    title: "गायत्री महामंत्र के द्रष्टा एवं ऋग्वेद मण्डल ३ के ऋषि",
    period: "वैदिक काल",
    tradition: "ऋग्वेद मण्डल ३",
    avatar: null,
    bio: "ब्रह्मर्षि विश्वामित्र ऋग्वेद के तृतीय मण्डल के प्रमुख द्रष्टा ऋषि हैं, जिन्होंने मानवता को सविता देव की उपासना का सर्वोत्कृष्ट गायत्री महामंत्र प्रदान किया।",
    disciplines: ["ऋग्वेद मण्डल ३", "गायत्री महामंत्र", "सविता उपासना", "नदी संवाद सूक्त"],
    works: ["ऋग्वेद मण्डल ३ (६२ सूक्त)", "गायत्री महामंत्र (ऋग्वेद ३.६२.१०)", "विश्वामित्र-नदी संवाद (३.३३)"],
    badge: "मण्डल ३ ऋषि",
    timeline: [
      { era: "वैदिक काल", title: "गायत्री महामंत्र का साक्षात्कार", desc: "तपोबल से सविता देव की वरेण्य ज्योति का मंत्र-दर्शन।" }
    ]
  },
  {
    slug: "vasishtha",
    name: "महर्षि वसिष्ठ (Maharishi Vasishtha)",
    title: "ऋग्वेद मण्डल ७ के द्रष्टा एवं महामृत्युंजय मंत्र ऋषि",
    period: "वैदिक काल",
    tradition: "ऋग्वेद मण्डल ७",
    avatar: null,
    bio: "सप्तर्षियों में प्रमुख महर्षि वसिष्ठ ऋग्वेद के सप्तम मण्डल के द्रष्टा हैं। वरुण सूक्त एवं महामृत्युंजय मंत्र (७.५९.१२) उनकी आध्यात्मिक परंपरा की अमूल्य धरोहर हैं।",
    disciplines: ["ऋग्वेद मण्डल ७", "महामृत्युंजय मंत्र", "वरुण सूक्त", "सूर्य उपासना"],
    works: ["ऋग्वेद मण्डल ७ (१०४ सूक्त)", "महामृत्युंजय मंत्र (७.५९.१२)", "वसिष्ठ धर्मसूत्र"],
    badge: "मण्डल ७ ऋषि",
    timeline: [
      { era: "वैदिक काल", title: "सप्तम मण्डल दर्शन", desc: "वरुण देव की भक्ति और मृत्युंजय रुद्र उपासना के सूक्तों का प्रणयन।" }
    ]
  },
  {
    slug: "atri",
    name: "महर्षि अत्रि (Maharishi Atri)",
    title: "ऋग्वेद मण्डल ५ के प्रमुख द्रष्टा ऋषि",
    period: "वैदिक काल",
    tradition: "ऋग्वेद मण्डल ५",
    avatar: null,
    bio: "सप्तर्षियों में अन्यतम महर्षि अत्रि एवं आत्रेय वंश ने ऋग्वेद के पञ्चम मण्डल में अग्नि, इन्द्र, मरुत् एवं सूर्य विषयक गहन सूक्तों का साक्षात्कार किया।",
    disciplines: ["ऋग्वेद मण्डल ५", "अग्नि व सूर्य सूक्त", "आयुर्वेद परंपरा"],
    works: ["ऋग्वेद मण्डल ५ (८७ सूक्त)", "अत्रि संहिता"],
    badge: "मण्डल ५ ऋषि",
    timeline: [
      { era: "वैदिक काल", title: "आत्रेय मंत्र परंपरा", desc: "अग्नि एवं सूर्य सूक्तों का वैदिक संरक्षण।" }
    ]
  },
  {
    slug: "bharadwaja",
    name: "महर्षि भारद्वाज (Maharishi Bharadwaja)",
    title: "ऋग्वेद मण्डल ६ के द्रष्टा एवं आयुर्वेद प्रवर्तक",
    period: "वैदिक काल",
    tradition: "ऋग्वेद मण्डल ६",
    avatar: null,
    bio: "महर्षि भारद्वाज ऋग्वेद के षष्ठ मण्डल के द्रष्टा ऋषि हैं। चरक संहिता के अनुसार आयुर्वेद ज्ञान को पृथ्वी पर लाने वाले आद्य आचार्यों में उनकी गणना होती है।",
    disciplines: ["ऋग्वेद मण्डल ६", "इन्द्र व अग्नि सूक्त", "आयुर्वेद परंपरा"],
    works: ["ऋग्वेद मण्डल ६ (७५ सूक्त)", "भारद्वाज श्रौतसूत्र"],
    badge: "मण्डल ६ ऋषि",
    timeline: [
      { era: "वैदिक काल", title: "षष्ठ मण्डल एवं आयुर्वेद", desc: "वैदिक मंत्र-दृष्टि के साथ आरोग्य विज्ञान का संवर्धन।" }
    ]
  },
  {
    slug: "gautama",
    name: "महर्षि गौतम (Maharishi Gautama)",
    title: "ऋग्वेद मण्डल ४ व न्याय दर्शन परंपरा के ऋषि",
    period: "वैदिक काल",
    tradition: "ऋग्वेद मण्डल ४ / न्याय",
    avatar: null,
    bio: "वैदिक ऋषि गौतम (गौतम-वामदेव परंपरा) ने अग्नि, इन्द्र व ऋभु विषयक सूक्तों का दर्शन किया और भारतीय धर्मसूत्र एवं न्याय परंपरा को आधार प्रदान किया।",
    disciplines: ["ऋग्वेद मण्डल १ व ४", "गौतम धर्मसूत्र", "न्याय प्रमाण मीमांसा"],
    works: ["गौतम धर्मसूत्र", "वैदिक सूक्त संग्रह"],
    badge: "वैदिक ऋषि",
    timeline: [
      { era: "वैदिक काल", title: "धर्मसूत्र एवं मंत्र परंपरा", desc: "सदाचार, प्रमाण और वैदिक अनुष्ठान का समन्वय।" }
    ]
  },
  {
    slug: "kashyapa",
    name: "महर्षि कश्यप (Maharishi Kashyapa)",
    title: "ऋग्वेद मण्डल ९ (पवमान सोम) व सृष्टि परंपरा के ऋषि",
    period: "वैदिक काल",
    tradition: "ऋग्वेद मण्डल ९",
    avatar: null,
    bio: "महर्षि कश्यप सप्तर्षियों में प्रमुख हैं तथा ऋग्वेद के नवम मण्डल (पवमान सोम) में उनके प्रसिद्ध सूक्त संकलित हैं। वे कौमारभृत्य एवं नीति परंपरा से भी जुड़े हैं।",
    disciplines: ["ऋग्वेद मण्डल ९", "पवमान सोम सूक्त", "कश्यप संहिता"],
    works: ["पवमान सोम सूक्त (ऋग्वेद ९)", "काश्यप संहिता"],
    badge: "मण्डल ९ ऋषि",
    timeline: [
      { era: "वैदिक काल", title: "पवमान सोम सूक्त दर्शन", desc: "आत्मशुद्धि व सोम उपासना के मंत्रों का प्रणयन।" }
    ]
  }
];

function scholarName(scholar, isHindi) {
  if (isHindi) return scholar.name;
  return scholar.name.match(/\(([^)]+)\)$/)?.[1] || scholar.name;
}

export default function ScholarsPage() {
  const { scholarSlug } = useParams();
  const navigate = useNavigate();
  const { isHindi } = useLanguage();

  const selectedScholar = scholarSlug
    ? SCHOLARS_DIRECTORY.find((s) => s.slug === scholarSlug)
    : null;

  const scholarsSchema = [
    {
      "@type": "ProfilePage",
      name: selectedScholar ? selectedScholar.name : "Veda Scholars & Commentators Directory",
      url: `https://library.vedastructure.com/scholars${scholarSlug ? `/${scholarSlug}` : ""}`,
      description: selectedScholar
        ? `${selectedScholar.name} — ${selectedScholar.title}`
        : "वेद लाइब्रेरी के प्रमाणित प्राचीन भाष्यकार एवं समकालीन विद्वान मंडल।",
      inLanguage: ["hi", "en", "sa"]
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
          name: "विद्वान मंडल (Scholars)",
          item: "https://library.vedastructure.com/scholars"
        }
      ]
    }
  ];

  return (
    <div className="bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)] selection:bg-[var(--veda-gold-500)]/30 selection:text-[var(--veda-ink-900)]">
      <SEO
        title={
          selectedScholar
            ? `${selectedScholar.name} — वैदिक विद्वान प्रोफाइल | Veda Library`
            : "Vedic Scholars & Commentators — वेद विद्वान एवं भाष्यकार मंडल"
        }
        description={
          selectedScholar
            ? selectedScholar.bio
            : "सायणाचार्य, आदि शंकराचार्य, महर्षि यास्क, शौनक एवं समकालीन वेदविदों की शास्त्रीय ग्रंथ-सूची एवं प्रामाणिक भाष्य।"
        }
        canonical={selectedScholar ? `/scholars/${selectedScholar.slug}` : "/scholars"}
        schema={scholarsSchema}
      />

      <Breadcrumb
        items={[
          { label: isHindi ? "पुस्तकालय" : "Library", path: "/library" },
          {
            label: isHindi ? "विद्वान मंडल" : "Scholars Dossier",
            path: selectedScholar ? "/scholars" : undefined,
          },
          ...(selectedScholar ? [{ label: scholarName(selectedScholar, isHindi) }] : []),
        ]}
      />

      {/* Hero */}
      <section className="reading-hero relative overflow-hidden bg-[#FBEFD5] border-b border-[#E3D3B3]">
        <div className="absolute inset-y-0 right-0 w-full md:w-[58%]" aria-hidden="true">
          <img
            src={bannerSacredScroll}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,#FBEFD5_0%,rgba(251,239,213,0.85)_18%,rgba(251,239,213,0)_42%)]" />
          <div className="md:hidden absolute inset-0 bg-gradient-to-b from-black/52 via-black/42 to-black/58" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-6 md:py-14 min-h-[195px] md:min-h-0 flex flex-col justify-center">
          <div className="max-w-[640px] space-y-2 md:space-y-3">
            <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE9B0] border border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[12.5px] font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>{isHindi ? "विद्वान, भाष्यकार एवं शोध मंडल" : "Scholars & Contributors"}</span>
            </div>

            <h1 className="font-serif text-[26px] sm:text-[40px] font-bold tracking-tight text-[var(--veda-cream-50)] md:text-[var(--veda-red-800)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] md:drop-shadow-none leading-[1.2] md:leading-[1.1]">
              {selectedScholar
                ? scholarName(selectedScholar, isHindi)
                : isHindi
                ? "वैदिक विद्वान, टीकाकार एवं संपादक मंडल"
                : "Scholars and commentators"}
            </h1>

            <ReadingIntro className="font-devanagari text-[13.5px] sm:text-[16.5px] text-white/95 md:text-[var(--veda-ink-700)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] md:drop-shadow-none leading-snug md:leading-relaxed">
              {selectedScholar
                ? <>{!isHindi && <span className="block" lang="hi">{selectedScholar.name.split(" (")[0]}</span>}{selectedScholar.title}</>
                : isHindi
                ? "सायणाचार्य से शंकराचार्य तक, सनातन ज्ञान परंपरा के आधिकारिक संरक्षकों और भाष्यकारों की प्रामाणिक जीवनी व ग्रंथ-सम्पदा।"
                : "The rishis, acharyas and commentators whose work this library draws on — who they were and what they wrote."}
            </ReadingIntro>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        {selectedScholar ? (
          /* Single Scholar Detail View */
          <div className="space-y-8">
            <Link
              to="/scholars"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--veda-ink-900)] hover:text-[var(--veda-red-800)] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-[var(--veda-gold-500)]" />
              <span>समस्त विद्वान मंडल सूची पर लौटें</span>
            </Link>

            <div className="px-3.5 sm:px-8 py-5 sm:py-8 rounded-xl sm:rounded-3xl bg-[var(--veda-surface)] border border-[#E3D3B3] shadow-xs grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Scholar Side Column */}
              <div className="space-y-5">
                <div className="relative">
                  <div className="w-full aspect-square rounded-2xl border border-[#E3D3B3] shadow-sm ring-2 ring-[var(--veda-gold-500)] bg-gradient-to-br from-[var(--veda-red-800)] via-[var(--veda-red-900)] to-[#2A0A08] flex flex-col items-center justify-center p-6 text-center select-none">
                    <span className="font-devanagari text-6xl sm:text-7xl font-bold text-[#FFE9B0] drop-shadow-sm leading-none">
                      {selectedScholar.monogram || selectedScholar.name.charAt(0)}
                    </span>
                    <span className="mt-3 text-xs font-devanagari text-[var(--veda-cream-100)]/85 max-w-[14rem] leading-snug">
                      {selectedScholar.tradition}
                    </span>
                  </div>
                  <span className="absolute bottom-2 right-2 text-xs font-bold bg-[var(--veda-red-800)] text-white px-3 py-1 rounded-full shadow-2xs border border-[var(--veda-gold-500)]">
                    {selectedScholar.badge}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[var(--veda-cream-150)] border border-[#E3D3B3] space-y-2 text-xs">
                  <p className="text-[#6B5A4A]">
                    <strong className="text-[var(--veda-ink-900)]">कालखंड:</strong> {selectedScholar.period}
                  </p>
                  <p className="text-[#6B5A4A]">
                    <strong className="text-[var(--veda-ink-900)]">परंपरा:</strong> {selectedScholar.tradition}
                  </p>
                  <p className="text-[#6B5A4A]">
                    <strong className="text-[var(--veda-ink-900)]">प्रमाणन:</strong> Veda Library विद्वत समीक्षा परिषद
                  </p>
                </div>

                {/* Traditional Discipline Badges */}
                <div className="space-y-2">
                  <span className="text-[13px] font-bold text-[#6B5A4A] uppercase tracking-wider block">
                    शास्त्रीय विद्याएँ एवं अधिकार:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedScholar.disciplines.map((d, didx) => (
                      <span
                        key={didx}
                        className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--veda-cream-150)] text-[var(--veda-ink-900)] border border-[var(--veda-gold-500)]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Scholar Main Details & Timeline */}
              <div className="md:col-span-2 space-y-6">
                {/* Bio */}
                <div className="space-y-2">
                  <h3 className="font-serif text-base font-bold text-[var(--veda-ink-900)]">
                    जीवन परिचय एवं वैदिक योगदान
                  </h3>
                  <p className="text-sm font-devanagari text-[#6B5A4A] leading-relaxed">
                    {selectedScholar.bio}
                  </p>
                </div>

                {/* Accredited Works List */}
                <div className="space-y-3 pt-2">
                  <h3 className="font-serif text-base font-bold text-[var(--veda-ink-900)] flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[var(--veda-gold-500)]" />
                    <span>प्रमुख ग्रन्थ, संहिता भाष्य एवं अनुक्रमणी (Accredited Works)</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedScholar.works.map((w, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-2xs text-xs font-semibold text-[var(--veda-ink-900)] flex items-center gap-2.5 transition-colors"
                      >
                        <span className="w-2 h-2 rounded-full bg-[var(--veda-gold-500)] shrink-0" />
                        <span>{w}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Biographical Timeline */}
                {selectedScholar.timeline && (
                  <div className="space-y-4 pt-4 border-t border-[#E3D3B3]">
                    <h3 className="font-serif text-lg font-bold text-[var(--veda-ink-900)] flex items-center gap-2">
                      <Milestone className="w-4 h-4 text-[var(--veda-gold-500)]" />
                      <span>ऐतिहासिक जीवन यात्रा एवं कालक्रम (Biographical Timeline)</span>
                    </h3>
                    <div className="relative pl-6 border-l-2 border-[var(--veda-gold-500)]/40 space-y-5">
                      {selectedScholar.timeline.map((item, tidx) => (
                        <div key={tidx} className="relative group">
                          <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[var(--veda-red-800)] text-white border-2 border-white shadow-2xs group-hover:scale-125 transition-transform" />
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[13px] font-mono font-bold px-2 py-0.5 rounded bg-stone-100 text-[var(--veda-ink-900)] border border-[#E3D3B3]">
                              {item.era}
                            </span>
                            <h4 className="font-serif text-sm font-bold text-[var(--veda-ink-900)]">
                              {item.title}
                            </h4>
                          </div>
                          <p className="text-xs text-[#6B5A4A] font-devanagari mt-1 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Scholars Directory Grid + About Veda Library Sidebar (matching Reference Image 4 Bottom-Left) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SCHOLARS_DIRECTORY.map((s) => (
                <div
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
                  key={s.slug}
                  onClick={() => navigate(`/scholars/${s.slug}`)}
                  className="group p-5 rounded-[16px] bg-[var(--veda-surface)] border border-[#E3D3B3] hover:border-[var(--veda-gold-500)] shadow-[0_2px_8px_rgba(120,60,10,0.06)] hover:-translate-y-0.5 transition-[color,background-color,border-color,box-shadow,transform] cursor-pointer flex flex-col items-center text-center justify-between"
                >
                  <div className="flex flex-col items-center">
                    <div
                      aria-hidden="true"
                      className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--veda-red-800)] to-[#4A080C] text-[#FFE9B0] font-devanagari text-2xl font-bold flex items-center justify-center ring-2 ring-[var(--veda-gold-500)] ring-offset-2 ring-offset-[#FFF9EF] shadow-xs select-none"
                    >
                      {s.monogram || s.name.charAt(0)}
                    </div>
                    <h3 className="mt-3 font-serif text-[18px] font-bold text-[var(--veda-red-800)] leading-snug">
                      {scholarName(s, isHindi)}
                    </h3>
                    {!isHindi && <span lang="hi">{s.name.split(" (")[0]}</span>}
                    <p className="mt-1 text-[13px] font-medium text-[#6B5A4A] line-clamp-2">
                      {s.badge}
                    </p>
                    <p className="mt-2 text-[12.5px] text-[var(--veda-ink-700)] font-devanagari line-clamp-3 leading-relaxed">
                      {s.bio}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-[8px] border border-[#E3D3B3] bg-[var(--veda-cream-150)] group-hover:bg-[var(--veda-red-800)] group-hover:border-[var(--veda-red-800)] group-hover:text-white text-[13px] font-semibold text-[var(--veda-red-800)] transition-colors">
                    {isHindi ? "और पढ़ें" : "Read more"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-3 rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-cream-150)] p-5 shadow-[0_2px_8px_rgba(120,60,10,0.06)] space-y-3">
              <h2 className="font-serif text-[19px] font-bold text-[var(--veda-red-800)]">
                {isHindi ? "वेद लाइब्रेरी के बारे में" : "About Veda Library"}
              </h2>
              <p className="text-[13.5px] text-[var(--veda-ink-700)] leading-relaxed">
                {isHindi
                  ? "वैदिक ज्ञान, संहिताओं और प्रामाणिक भाष्यों को सहज रूप में संरक्षित और प्रस्तुत करने वाला डिजिटल मंच।"
                  : "A dedicated platform to preserve and share the wisdom of the Vedas, supporting spiritual and intellectual growth for all."}
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-5 rounded-[8px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[13.5px] font-semibold transition-colors"
              >
                {isHindi ? "और जानें" : "Learn More"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
