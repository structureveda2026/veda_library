import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Sparkles, Scroll, Layers } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

import rigvedaImg from "../../assets/images/library/cards/card-rigveda.jpg";
import yajurvedaImg from "../../assets/images/library/cards/card-yajurveda.jpg";
import samavedaImg from "../../assets/images/library/cards/card-samaveda.jpg";
import atharvavedaImg from "../../assets/images/library/cards/card-atharvaveda.jpg";
import upanishadImg from "../../assets/images/library/cards/card-upanishad.jpg";
import gitaImg from "../../assets/images/library/cards/card-gita.jpg";
import puranaImg from "../../assets/images/library/cards/card-purana.jpg";
import ramayanaImg from "../../assets/images/library/cards/card-ramayana.jpg";
import mahabharataImg from "../../assets/images/library/cards/card-mahabharata.jpg";
import brahmanaImg from "../../assets/images/library/cards/card-brahmana.jpg";
import mantraCatImg from "../../assets/images/library/cards/cat-mantra-stotrams.jpg";
import pujaImg from "../../assets/images/library/cards/card-puja.jpg";

const EXPLORER_TABS = [
  {
    id: "vedas",
    labelHi: "चारों वेद",
    labelEn: "Four Vedas",
    icon: BookOpen,
    cards: [
      {
        id: "rigveda",
        titleHi: "ऋग्वेद संहिता",
        titleEn: "Rigveda Samhita",
        countHi: "१० मण्डल • १०२८ सूक्त • १०,५५२ मंत्र",
        countEn: "10 Mandalas • 1,028 Suktas • 10,552 Mantras",
        descHi: "हौत्र परंपरा का आदिम वेद; शाकल संहिता एवं देव-आवाहन की ऋचाएँ।",
        descEn: "The primeval Veda of sacred hymns and cosmic invocations.",
        route: "/library/veda?veda=rigveda",
        image: rigvedaImg,
      },
      {
        id: "yajurveda",
        titleHi: "यजुर्वेद संहिता",
        titleEn: "Yajurveda Samhita",
        countHi: "शुक्ल एवं कृष्ण • ४० अध्याय • १९७५ मंत्र",
        countEn: "Shukla & Krishna • 40 Adhyayas • 1,975 Mantras",
        descHi: "यज्ञ एवं वैदिक कर्म परंपरा, शतपथ ब्राह्मण और रुद्राध्याय।",
        descEn: "Canonical ritual liturgy, Shatapatha Brahmana, and Sri Rudram.",
        route: "/library/veda?veda=yajurveda",
        image: yajurvedaImg,
      },
      {
        id: "samaveda",
        titleHi: "सामवेद संहिता",
        titleEn: "Samaveda Samhita",
        countHi: "१८७५ साम • कौथुम व राणायनीय शाखा",
        countEn: "1,875 Samas • Kauthuma & Ranayaniya",
        descHi: "सामगान और वैदिक संगीत परंपरा, छान्दोग्य एवं केनोपनिषद् का मूल।",
        descEn: "The celestial matrix of Vedic melody and sacred chants.",
        route: "/library/veda?veda=samaveda",
        image: samavedaImg,
      },
      {
        id: "atharvaveda",
        titleHi: "अथर्ववेद संहिता",
        titleEn: "Atharvaveda Samhita",
        countHi: "२० काण्ड • ७३० सूक्त • ५,९७७ मंत्र",
        countEn: "20 Kandas • 730 Suktas • 5,977 Mantras",
        descHi: "राष्ट्र, आयुर्वेद, भैषज्य एवं ब्रह्मविद्या (मुण्डक-माण्डूक्य) का महावेद।",
        descEn: "Wisdom of statecraft, Ayurveda, and supreme Brahman.",
        route: "/library/veda?veda=atharvaveda",
        image: atharvavedaImg,
      },
    ],
  },
  {
    id: "upanishad-darshana",
    labelHi: "उपनिषद एवं षड्दर्शन",
    labelEn: "Upanishads & Darshana",
    icon: Sparkles,
    cards: [
      {
        id: "dashopanishad",
        titleHi: "दशोपनिषद् संग्रह",
        titleEn: "Principal Upanishads",
        countHi: "१० प्रमुख उपनिषद् • ब्रह्मविद्या",
        countEn: "10 Principal Upanishads • Brahmavidya",
        descHi: "ईश, केन, कठ, प्रश्न, मुण्डक, माण्डूक्य, तैत्तिरीय, ऐतरेय, छान्दोग्य व बृहदारण्यक।",
        descEn: "Foundational texts of Vedanta exploring Atman and Brahman.",
        route: "/library/upanishads",
        image: upanishadImg,
      },
      {
        id: "vedanta-darshana",
        titleHi: "वेदांत एवं ब्रह्मसूत्र",
        titleEn: "Vedanta & Brahma Sutras",
        countHi: "४ अध्याय • ५५५ सूत्र",
        countEn: "4 Chapters • 555 Sutras",
        descHi: "महर्षि बादरायण कृत वेदांत दर्शन एवं प्रस्थानत्रयी की दार्शनिक मीमांसा।",
        descEn: "Badarayana's synthesis of Upanishadic non-dual philosophy.",
        route: "/library/darshanas",
        image: brahmanaImg,
      },
      {
        id: "yoga-samkhya",
        titleHi: "योग एवं सांख्य दर्शन",
        titleEn: "Yoga & Samkhya Darshana",
        countHi: "१९५ योगसूत्र • ४ पाद",
        countEn: "195 Yoga Sutras • 4 Padas",
        descHi: "पातञ्जल योगसूत्र एवं कपिल मुनि के सांख्य तत्वज्ञान का प्रामाणिक पाठ।",
        descEn: "Patanjali's eightfold Yoga and Kapila's Samkhya metaphysics.",
        route: "/library/darshanas",
        image: gitaImg,
      },
      {
        id: "nyaya-vaisheshika",
        titleHi: "न्याय, वैशेषिक एवं मीमांसा",
        titleEn: "Nyaya, Vaisheshika & Mimamsa",
        countHi: "प्रमाणशास्त्र • धर्म मीमांसा",
        countEn: "Epistemology • Dharma Inquiry",
        descHi: "तर्कशास्त्र, पदार्थ विज्ञान एवं वैदिक कर्म-मीमांसा के मूल सूत्र ग्रंथ।",
        descEn: "Classical Indian logic, atomism, and Vedic hermeneutics.",
        route: "/library/darshanas",
        image: upanishadImg,
      },
    ],
  },
  {
    id: "mantra-stotra",
    labelHi: "मंत्र व स्तोत्र",
    labelEn: "Mantra & Stotra",
    icon: Scroll,
    cards: [
      {
        id: "mahamrityunjaya",
        titleHi: "महामृत्युंजय महामंत्र",
        titleEn: "Maha Mrityunjaya Mantra",
        countHi: "ऋग्वेद ७.५९.१२ • संजीवनी मंत्र",
        countEn: "Rigveda 7.59.12 • Healing Hymn",
        descHi: "षडंग न्यास, जप विधि एवं महर्षि वसिष्ठ द्वारा दृष्ट संजीवनी महामंत्र।",
        descEn: "The death-conquering Vedic hymn to Tryambaka Rudra.",
        route: "/library/mantra-stotra/maha-mrityunjaya-mantra",
        image: mantraCatImg,
      },
      {
        id: "gayatri",
        titleHi: "गायत्री महामंत्र",
        titleEn: "Gayatri Mahamantra",
        countHi: "ऋग्वेद ३.६२.१० • वेदमाता",
        countEn: "Rigveda 3.62.10 • Vedamata",
        descHi: "सविता देव की उपासना एवं प्रज्ञा जागरण हेतु २४ अक्षरीय दिव्य मंत्र।",
        descEn: "The supreme 24-syllable Vedic invocation for inner illumination.",
        route: "/library/mantra-stotra/gayatri-maha-mantra",
        image: mantraCatImg,
      },
      {
        id: "purusha-suktam",
        titleHi: "पुरुष सूक्त",
        titleEn: "Purusha Suktam",
        countHi: "ऋग्वेद १०.९० • १६ ऋचाएँ",
        countEn: "Rigveda 10.90 • 16 Verses",
        descHi: "विराट् पुरुष एवं ब्रह्माण्डीय एकात्मता का मूल वैदिक सूक्त पाठ।",
        descEn: "Cosmic hymn celebrating the all-pervading Supreme Being.",
        route: "/library/mantra-stotra/purusha-suktam",
        image: pujaImg,
      },
      {
        id: "shiva-tandava",
        titleHi: "शिव ताण्डव स्तोत्रम्",
        titleEn: "Shiva Tandava Stotram",
        countHi: "१६ श्लोक • पञ्चचामर छंद",
        countEn: "16 Verses • Panchachamara Metre",
        descHi: "शिव के ताण्डव स्वरूप की ओजस्वी स्तुति, पदच्छेद व भावार्थ सहित।",
        descEn: "Dynamic hymn celebrating the cosmic dance of Lord Shiva.",
        route: "/library/mantra-stotra/shiva-tandava-stotram",
        image: pujaImg,
      },
      {
        id: "aditya-hridaya",
        titleHi: "आदित्य हृदय स्तोत्रम्",
        titleEn: "Aditya Hridaya Stotram",
        countHi: "३१ श्लोक • वाल्मीकि रामायण",
        countEn: "31 Verses • Valmiki Ramayana",
        descHi: "अगस्त्य मुनि द्वारा प्रदत्त सूर्य उपासना एवं विजय प्राप्ति स्तोत्र।",
        descEn: "Sacred solar hymn bestowed by Sage Agastya for strength and clarity.",
        route: "/library/mantra-stotra/aditya-hridaya-stotram",
        image: mantraCatImg,
      },
    ],
  },
  {
    id: "major-granthas",
    labelHi: "प्रमुख ग्रंथ",
    labelEn: "Major Granthas",
    icon: Layers,
    cards: [
      {
        id: "bhagavad-gita",
        titleHi: "श्रीमद्भगवद्गीता",
        titleEn: "Shrimad Bhagavad Gita",
        countHi: "१८ अध्याय • ७०० श्लोक",
        countEn: "18 Chapters • 700 Verses",
        descHi: "कर्म, ज्ञान और भक्ति योग का सार्वभौम उपनिषद-सार ग्रंथ।",
        descEn: "Universal scripture of Karma, Jnana, and Bhakti Yoga.",
        route: "/library/collections",
        image: gitaImg,
      },
      {
        id: "mahapuranas",
        titleHi: "अष्टादश महापुराण",
        titleEn: "18 Mahapuranas",
        countHi: "१८ महापुराण • ४ लाख श्लोक",
        countEn: "18 Mahapuranas • 400,000 Verses",
        descHi: "श्रीमद्भागवत, विष्णु, शिव एवं मार्कण्डेय पुराणों का व्यवस्थित संकलन।",
        descEn: "Structured archive of Bhagavata, Vishnu, Shiva & Devi Puranas.",
        route: "/library/puranas",
        image: puranaImg,
      },
      {
        id: "valmiki-ramayana",
        titleHi: "वाल्मीकि रामायण",
        titleEn: "Valmiki Ramayana",
        countHi: "७ काण्ड • २४,००० श्लोक",
        countEn: "7 Kandas • 24,000 Verses",
        descHi: "आदिकवि वाल्मीकि रचित मर्यादा, धर्म एवं आदर्श चरित्र का आदिकाव्य।",
        descEn: "The Adi-Kavya depicting Dharma, devotion, and ideal conduct.",
        route: "/library/puranas",
        image: ramayanaImg,
      },
      {
        id: "mahabharata",
        titleHi: "महाभारत (जय संहिता)",
        titleEn: "Mahabharata",
        countHi: "१८ पर्व • १,००,००० श्लोक",
        countEn: "18 Parvas • 100,000 Verses",
        descHi: "महर्षि वेदव्यास रचित इतिहास, राजनीति एवं धर्मशास्त्र का विश्वकोश।",
        descEn: "Vyasa's monumental epic of Dharma, statecraft, and human destiny.",
        route: "/library/puranas",
        image: mahabharataImg,
      },
      {
        id: "shodasha-samskara",
        titleHi: "षोडश संस्कार एवं कल्पसूत्र",
        titleEn: "Shodasha Samskara & Kalpasutras",
        countHi: "१६ संस्कार • गृह्य एवं श्रौत सूत्र",
        countEn: "16 Samskaras • Grihya & Shrauta",
        descHi: "वैदिक जीवन पद्धति के १६ पावन संस्कार एवं यज्ञ विधान।",
        descEn: "The sixteen sacred Vedic life-rites and ritual manuals.",
        route: "/library/yagya-sanskar",
        image: brahmanaImg,
      },
    ],
  },
];

export default function TabbedLibraryExplorer() {
  const [activeTab, setActiveTab] = useState("vedas");
  const navigate = useNavigate();
  const { isHindi } = useLanguage();

  const currentTab =
    EXPLORER_TABS.find((t) => t.id === activeTab) || EXPLORER_TABS[0];

  return (
    <section
      id="library-explorer"
      className="py-10 sm:py-12 bg-[#FBF6EB] border-t border-[#E6D3A3]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-7">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#6D1B18] bg-[#F7E5B7] px-3 py-1 rounded-full border border-[#DFC48C]">
              {isHindi ? "शास्त्र अन्वेषण केंद्र" : "CURATED LIBRARY EXPLORER"}
            </span>
            <h2
              className={`font-serif text-2xl sm:text-3xl font-bold text-[#5C1412] mt-2 leading-relaxed ${
                isHindi ? "font-devanagari" : ""
              }`}
            >
              {isHindi
                ? "वैदिक एवं शास्त्रीय वाङ्मय"
                : "Explore the Vedic Canon"}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigate("/library/knowledge")}
            className="min-h-[42px] px-4 py-2 rounded-full border border-[#DFC48C] bg-[#FFFDF7] hover:bg-[#6D1B18] hover:text-white text-[#5C1412] font-semibold text-xs sm:text-sm inline-flex items-center gap-2 self-start md:self-auto transition-colors cursor-pointer"
          >
            <span>{isHindi ? "समस्त श्रेणियाँ देखें" : "View All Categories"}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>

        {/* Category Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none"
          role="tablist"
          aria-label={isHindi ? "पुस्तकालय श्रेणियाँ" : "Library categories"}
        >
          {EXPLORER_TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[42px] px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap inline-flex items-center gap-2 transition-all cursor-pointer shrink-0 font-devanagari leading-relaxed ${
                  isSelected
                    ? "bg-gradient-to-b from-[#8A221E] to-[#5C1412] text-white shadow-sm border border-[#5C1412]"
                    : "bg-[#FFFDF7] text-[#3D2516] border border-[#E2C894] hover:border-[#C89B3C] hover:bg-[#FAF0D6]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{isHindi ? tab.labelHi : tab.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Cards: Mobile Horizontal Scroll-Snap, Desktop Grid */}
        <div
          role="tabpanel"
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 sm:overflow-visible sm:pb-0"
        >
          {currentTab.cards.map((card) => (
            <article
              key={card.id}
              className="min-w-[80%] xs:min-w-[72%] sm:min-w-0 snap-start bg-[#FFFDF7] rounded-2xl border border-[#E2C894] overflow-hidden shadow-[0_3px_12px_-4px_rgba(92,20,18,0.12)] hover:shadow-[0_10px_24px_-8px_rgba(92,20,18,0.22)] hover:border-[#C89B3C] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-36 sm:h-40 overflow-hidden bg-[#3D2516]">
                  <img
                    src={card.image}
                    alt={isHindi ? card.titleHi : card.titleEn}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D110F]/80 via-black/15 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 right-3 text-[11px] font-semibold text-[#F9DE96] font-devanagari leading-relaxed truncate">
                    {isHindi ? card.countHi : card.countEn}
                  </span>
                </div>

                <div className="p-4">
                  <h3
                    className={`font-serif text-base sm:text-lg font-bold text-[#5C1412] group-hover:text-[#7A1F1B] transition-colors leading-relaxed ${
                      isHindi ? "font-devanagari" : ""
                    }`}
                  >
                    {isHindi ? card.titleHi : card.titleEn}
                  </h3>
                  <p
                    className={`text-xs sm:text-[13px] text-[#4A3423] mt-1.5 line-clamp-2 leading-relaxed ${
                      isHindi ? "font-devanagari" : ""
                    }`}
                  >
                    {isHindi ? card.descHi : card.descEn}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-1">
                <button
                  type="button"
                  onClick={() => navigate(card.route)}
                  className="w-full min-h-[40px] px-4 py-2 rounded-full bg-[#FAF0D6] hover:bg-gradient-to-b hover:from-[#8A221E] hover:to-[#5C1412] text-[#5C1412] hover:text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer border border-[#DFC48C]"
                >
                  <span>{isHindi ? "अन्वेषण करें →" : "Explore →"}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
