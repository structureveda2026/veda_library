import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { OrnamentalSectionHeading } from "../common/VedaOrnaments.jsx";

const CONNECTION_NODES = [
  {
    id: "rigveda-agni",
    label: "ऋग्वेद (Rigveda १.१)",
    englishLabel: "Rigveda First Hymn",
    rootText: "ऋग्वेद संहिता (शाकल शाखा)",
    rootTextEn: "Rigveda Samhita (Shakala Shakha)",
    mantra: "अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम्",
    rishi: "मधुच्छन्दा वैश्वामित्र",
    rishiEn: "Madhuchhanda Vaishvamitra",
    devata: "अग्नि देव",
    devataEn: "Agni Deva (Divine Priest)",
    chandas: "गायत्री छंद",
    chandasEn: "Gayatri Metre",
    subject: "यज्ञ पुरोहित, प्रकाश एवं ऊर्जा तत्व",
    subjectEn: "Sacrificial Priest, Illumination & Vital Energy",
    targetRoute: "/library/veda/rigveda/agnisukta",
    insight: "ऋग्वेद का प्रथम मंत्र भौतिक अग्नि एवं अंतःचेतना के प्रकाशक दोनों स्वरूपों को एक सूत्र में जोड़ता है।",
    insightEn: "The inaugural verse of Rigveda bridges elemental fire and transcendent consciousness into unified spiritual awareness."
  },
  {
    id: "gayatri-savitur",
    label: "गायत्री महामंत्र (३.६२.१०)",
    englishLabel: "Gayatri Mahamantra",
    rootText: "ऋग्वेद मण्डल ३ • सूक्त ६२",
    rootTextEn: "Rigveda Mandala 3 • Sukta 62",
    mantra: "तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि",
    rishi: "महर्षि विश्वामित्र",
    rishiEn: "Maharishi Vishvamitra",
    devata: "सवितृ देव",
    devataEn: "Savitur Deva (Supreme Divine Light)",
    chandas: "निचृद् गायत्री",
    chandasEn: "Nicrit Gayatri Metre",
    subject: "प्रज्ञा जागरण, बुद्धि शुद्धि एवं आत्मज्ञान",
    subjectEn: "Awakening of Intellect, Purity of Mind & Self-Knowledge",
    targetRoute: "/library/veda/rigveda/agnisukta",
    insight: "सूर्य की प्राणमयी ऊर्जा और मानव प्रज्ञा के बीच का सनातन संबंध, जो समस्त वैदिक ज्ञान का बीज है।",
    insightEn: "The eternal communion between life-giving solar consciousness and human intellect, forming the root of Vedic wisdom."
  },
  {
    id: "rudra-yajurveda",
    label: "रुद्राध्याय (यजुर्वेद १६)",
    englishLabel: "Sri Rudram Chamakam",
    rootText: "कृष्ण यजुर्वेद तैत्तिरीय संहिता",
    rootTextEn: "Krishna Yajurveda Taittiriya Samhita",
    mantra: "नमस्ते रुद्र मन्यव उतो त इषवे नमः",
    rishi: "महर्षि परमेष्ठी प्रजापति",
    rishiEn: "Maharishi Parameshthi Prajapati",
    devata: "शंभु महादेव",
    devataEn: "Lord Shiva (Rudra)",
    chandas: "अनुष्टुप् एवं जगती",
    chandasEn: "Anushtup & Jagati Metres",
    subject: "रुद्राभिषेक, प्रकृति संरक्षण एवं शांति",
    subjectEn: "Rudrabhisheka, Cosmic Harmony & Universal Peace",
    targetRoute: "/library/puja/shaiva/rudrabhisheka",
    insight: "यजुर्वेद का प्रसिद्ध शतरुद्रीय पाठ जिसमें चराचर जगत के कण-कण में शिव तत्व की व्यापकता वर्णित है।",
    insightEn: "The celebrated Satarudriya hymn celebrating the all-pervading immanence of Shiva in every aspect of the cosmos."
  },
  {
    id: "gita-krishna",
    label: "श्रीमद्भगवद्गीता (भीष्मपर्व)",
    englishLabel: "Bhagavad Gita",
    rootText: "महाभारत भीष्मपर्व",
    rootTextEn: "Mahabharata Bhishma Parva",
    mantra: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन",
    rishi: "महर्षि कृष्ण द्वैपायन वेदव्यास",
    rishiEn: "Maharishi Veda Vyasa",
    devata: "भगवान श्रीकृष्ण",
    devataEn: "Lord Sri Krishna (Parabrahma)",
    chandas: "अनुष्टुप् छंद",
    chandasEn: "Anushtup Metre",
    subject: "निष्काम कर्मयोग, सांख्य एवं भक्तियोग",
    subjectEn: "Selfless Action (Nishkama Karma), Samkhya & Bhakti Yoga",
    targetRoute: "/library/collections/vedic-collection",
    insight: "उपनिषदों का सार रूपी अमर उपदेश, जो धर्म-अधर्म के द्वंद्व में जीवन जीने की संपूर्ण कला सिखाता है।",
    insightEn: "The essence of the Upanishads, revealing the profound art of living and acting with equanimity amid moral conflict."
  },
  {
    id: "daily-agnihotra",
    label: "दैनिक अग्निहोत्र (श्रौत-स्मार्त)",
    englishLabel: "Daily Agnihotra",
    rootText: "यजुर्वेद एवं शतपथ ब्राह्मण",
    rootTextEn: "Yajurveda & Shatapatha Brahmana",
    mantra: "सूर्याय स्वाहा सूर्याय इदं न मम",
    rishi: "वैदिक गृहस्थ परंपरा",
    rishiEn: "Vedic Grihastha Lineage",
    devata: "सूर्य एवं प्रजापति",
    devataEn: "Surya & Prajapati",
    chandas: "वैदिक स्वाहाकार",
    chandasEn: "Vedic Svahakara Liturgy",
    subject: "पर्यावरण शुद्धि, प्राण ऊर्जा एवं नित्य कर्म",
    subjectEn: "Environmental Purification, Pranic Vitality & Daily Duty",
    targetRoute: "/library/yagya-sanskar",
    insight: "सूर्योदय और सूर्यास्त के समय ताम्र कुण्ड में दी जाने वाली आहुतियाँ जो वायुमंडल और अंतःकरण को शुद्ध करती हैं।",
    insightEn: "Dawn and dusk copper-pyre solar oblations that sanctify both the atmospheric environment and inner consciousness."
  }
];

export default function KnowledgeConnectionSection() {
  const [selectedNodeId, setSelectedNodeId] = useState("rigveda-agni");
  const navigate = useNavigate();
  const { isHindi } = useLanguage();

  const activeNode = CONNECTION_NODES.find((n) => n.id === selectedNodeId) || CONNECTION_NODES[0];

  const nodeLabel = isHindi ? activeNode.label : activeNode.englishLabel;
  const rootText = isHindi ? activeNode.rootText : activeNode.rootTextEn;
  const rishiText = isHindi ? activeNode.rishi : activeNode.rishiEn;
  const devataText = isHindi ? activeNode.devata : activeNode.devataEn;
  const chandasText = isHindi ? activeNode.chandas : activeNode.chandasEn;
  const subjectText = isHindi ? activeNode.subject : activeNode.subjectEn;
  const insightText = isHindi ? activeNode.insight : activeNode.insightEn;

  return (
    <section id="connections" className="mt-12 px-4 sm:px-6 max-w-[1200px] mx-auto">
      <OrnamentalSectionHeading
        title={isHindi ? "ज्ञान अंतर्संबंध रेखाचित्र" : "Discover Knowledge Connections"}
      />

      {/* 5 Interactive Selectable Canonical Nodes */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
        {CONNECTION_NODES.map((node) => {
          const isSelected = node.id === selectedNodeId;
          const btnLabel = isHindi ? node.label : node.englishLabel;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNodeId(node.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#7E0F15] text-white border border-[#7E0F15] shadow-xs"
                  : "bg-[#FFF9EF] text-[#3A2A1E] border border-[#F1DDBB] hover:border-[#D9A441] hover:bg-[#FFF6E0]"
              }`}
            >
              {btnLabel}
            </button>
          );
        })}
      </div>

      {/* Dynamic Connected Node Visualization Card */}
      <div className="bg-[#FFF9EF] rounded-[10px] border border-[#D9A441]/75 shadow-[0_2px_8px_rgba(120,60,10,0.08)] p-4 sm:p-5 text-left">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 border-b border-[#F1DDBB] gap-2.5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#D9A441] block">
              {isHindi ? "प्रधान ग्रंथ संदर्भ" : "PRIMARY CORPUS ROOT"}
            </span>
            <h3 className="font-serif text-lg font-bold text-[#7E0F15] mt-0.5">
              {rootText}
            </h3>
            <p className="text-xs text-[#6B5A48] font-medium mt-0.5">{nodeLabel}</p>
          </div>

          <button
            type="button"
            onClick={() => navigate(activeNode.targetRoute)}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white font-semibold text-xs transition-colors cursor-pointer"
          >
            <span>{isHindi ? "सम्बद्ध ग्रंथ पढ़ें" : "Read Connected Text"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Central Connecting Grid: 4 Pillars */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-3.5">
          <div className="p-3 rounded-[10px] bg-gradient-to-b from-[#FFF6E0] to-[#F9E3C0] border border-[#F1DDBB] border-t-2 border-t-[#7E0F15]">
            <span className="text-[10px] font-bold uppercase text-[#7E0F15] block mb-1">
              {isHindi ? "मंत्र / ऋचा" : "Vedic Mantra"}
            </span>
            <p className="font-devanagari text-xs sm:text-sm font-bold text-[#7E0F15] leading-snug line-clamp-2">
              "{activeNode.mantra}"
            </p>
          </div>

          <div className="p-3 rounded-[10px] bg-gradient-to-b from-[#FFF6E0] to-[#F9E3C0] border border-[#F1DDBB] border-t-2 border-t-[#D9A441]">
            <span className="text-[10px] font-bold uppercase text-[#6B5A48] block mb-1">
              {isHindi ? "ऋषि / द्रष्टा" : "Vedic Seer (Rishi)"}
            </span>
            <p className="text-xs sm:text-sm font-bold text-[#3A2A1E] leading-snug truncate">
              {rishiText}
            </p>
          </div>

          <div className="p-3 rounded-[10px] bg-gradient-to-b from-[#FFF6E0] to-[#F9E3C0] border border-[#F1DDBB] border-t-2 border-t-[#7E0F15]">
            <span className="text-[10px] font-bold uppercase text-[#7E0F15] block mb-1">
              {isHindi ? "उपास्य देवता" : "Presiding Deity"}
            </span>
            <p className="text-xs sm:text-sm font-bold text-[#3A2A1E] leading-snug truncate">
              {devataText}
            </p>
          </div>

          <div className="p-3 rounded-[10px] bg-gradient-to-b from-[#FFF6E0] to-[#F9E3C0] border border-[#F1DDBB] border-t-2 border-t-[#D9A441]">
            <span className="text-[10px] font-bold uppercase text-[#6B5A48] block mb-1">
              {isHindi ? "वैदिक छंद" : "Vedic Metre"}
            </span>
            <p className="text-xs sm:text-sm font-bold text-[#3A2A1E] leading-snug truncate">
              {chandasText}
            </p>
          </div>
        </div>

        {/* Bottom Subject & Philosophical Synthesis */}
        <div className="p-3.5 rounded-[10px] bg-[#FEF7E7] border border-[#F1DDBB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h4 className="font-serif text-base font-bold text-[#7E0F15]">{subjectText}</h4>
            <p className="text-xs text-[#6B5A48] mt-0.5 max-w-2xl line-clamp-2">{insightText}</p>
          </div>

          <button
            type="button"
            onClick={() => navigate(activeNode.targetRoute)}
            className="shrink-0 text-xs font-bold text-[#7E0F15] hover:text-[#5A0A0F] flex items-center gap-1 cursor-pointer transition-colors"
          >
            <span>{isHindi ? "अध्याय देखें" : "Explore Chapter"}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
