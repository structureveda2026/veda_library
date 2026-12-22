/**
 * Core Jyotisha reference data (Parashari tradition).
 * Facts here are the standard textbook values used in classical Vedic astrology.
 * Where traditions differ (e.g. Rahu/Ketu exaltation) the field says so instead of picking one.
 */

export const GRAHAS = [
  {
    slug: "surya", glyph: "☉", color: "#C2410C",
    name: { en: "Surya", hi: "सूर्य" }, english: "Sun",
    weekday: { en: "Sunday", hi: "रविवार" },
    own: { en: "Simha (Leo)", hi: "सिंह" },
    exalted: { en: "Mesha (Aries)", hi: "मेष" },
    debilitated: { en: "Tula (Libra)", hi: "तुला" },
    dasha: 6,
    gem: { en: "Ruby (Manikya)", hi: "माणिक्य" },
    direction: { en: "East", hi: "पूर्व" },
    nature: { en: "Natural malefic (krura)", hi: "क्रूर ग्रह" },
    karaka: { en: "Soul, father, vitality, authority", hi: "आत्मा, पिता, तेज, अधिकार" },
    mantra: "ॐ सूर्याय नमः",
    about: {
      en: "Surya is the atma-karaka — the significator of the self. In a chart it shows vitality, confidence, the father and one's relationship with authority.",
      hi: "सूर्य आत्मकारक ग्रह है। कुंडली में यह आत्मबल, आरोग्य, पिता तथा शासन व अधिकार से संबंध को दर्शाता है।",
    },
  },
  {
    slug: "chandra", glyph: "☽", color: "#64748B",
    name: { en: "Chandra", hi: "चन्द्र" }, english: "Moon",
    weekday: { en: "Monday", hi: "सोमवार" },
    own: { en: "Karka (Cancer)", hi: "कर्क" },
    exalted: { en: "Vrishabha (Taurus)", hi: "वृषभ" },
    debilitated: { en: "Vrishchika (Scorpio)", hi: "वृश्चिक" },
    dasha: 10,
    gem: { en: "Pearl (Moti)", hi: "मोती" },
    direction: { en: "North-west", hi: "वायव्य" },
    nature: { en: "Benefic when waxing", hi: "शुक्ल पक्ष में शुभ" },
    karaka: { en: "Mind, mother, emotions, nourishment", hi: "मन, माता, भावनाएँ, पोषण" },
    mantra: "ॐ चन्द्राय नमः",
    about: {
      en: "Chandra governs the mind (manas). The Moon's sign and nakshatra at birth are the basis of the janma rashi and of the Vimshottari dasha sequence.",
      hi: "चन्द्र मन का कारक है। जन्म के समय चन्द्र की राशि जन्म राशि कहलाती है और उसके नक्षत्र से विंशोत्तरी दशा आरंभ होती है।",
    },
  },
  {
    slug: "mangala", glyph: "♂", color: "#B91C1C",
    name: { en: "Mangala", hi: "मंगल" }, english: "Mars",
    weekday: { en: "Tuesday", hi: "मंगलवार" },
    own: { en: "Mesha & Vrishchika", hi: "मेष व वृश्चिक" },
    exalted: { en: "Makara (Capricorn)", hi: "मकर" },
    debilitated: { en: "Karka (Cancer)", hi: "कर्क" },
    dasha: 7,
    gem: { en: "Red coral (Moonga)", hi: "मूँगा" },
    direction: { en: "South", hi: "दक्षिण" },
    nature: { en: "Natural malefic", hi: "क्रूर ग्रह" },
    karaka: { en: "Courage, energy, siblings, land", hi: "साहस, ऊर्जा, भाई-बहन, भूमि" },
    mantra: "ॐ भौमाय नमः",
    about: {
      en: "Mangala (also Bhauma, 'son of the Earth') represents drive, courage and the ability to act. It is the karaka of younger siblings and of land and property.",
      hi: "मंगल (भौम) पराक्रम, ऊर्जा और कर्मशक्ति का ग्रह है। यह छोटे भाई-बहन तथा भूमि-संपत्ति का कारक है।",
    },
  },
  {
    slug: "budha", glyph: "☿", color: "#15803D",
    name: { en: "Budha", hi: "बुध" }, english: "Mercury",
    weekday: { en: "Wednesday", hi: "बुधवार" },
    own: { en: "Mithuna & Kanya", hi: "मिथुन व कन्या" },
    exalted: { en: "Kanya (Virgo)", hi: "कन्या" },
    debilitated: { en: "Meena (Pisces)", hi: "मीन" },
    dasha: 17,
    gem: { en: "Emerald (Panna)", hi: "पन्ना" },
    direction: { en: "North", hi: "उत्तर" },
    nature: { en: "Takes the nature of its associations", hi: "संगति के अनुसार फल" },
    karaka: { en: "Intellect, speech, learning, trade", hi: "बुद्धि, वाणी, विद्या, व्यापार" },
    mantra: "ॐ बुधाय नमः",
    about: {
      en: "Budha rules intellect, communication and commerce. It is considered neutral: benefic with benefics and malefic with malefics.",
      hi: "बुध बुद्धि, वाणी और व्यापार का ग्रह है। इसे सम ग्रह माना जाता है — शुभ ग्रहों के साथ शुभ और क्रूर ग्रहों के साथ क्रूर फल देता है।",
    },
  },
  {
    slug: "guru", glyph: "♃", color: "#CA8A04",
    name: { en: "Guru (Brihaspati)", hi: "गुरु (बृहस्पति)" }, english: "Jupiter",
    weekday: { en: "Thursday", hi: "गुरुवार" },
    own: { en: "Dhanu & Meena", hi: "धनु व मीन" },
    exalted: { en: "Karka (Cancer)", hi: "कर्क" },
    debilitated: { en: "Makara (Capricorn)", hi: "मकर" },
    dasha: 16,
    gem: { en: "Yellow sapphire (Pukhraj)", hi: "पुखराज" },
    direction: { en: "North-east", hi: "ईशान" },
    nature: { en: "Greatest natural benefic", hi: "प्रमुख शुभ ग्रह" },
    karaka: { en: "Wisdom, teacher, children, dharma", hi: "ज्ञान, गुरु, संतान, धर्म" },
    mantra: "ॐ बृहस्पतये नमः",
    about: {
      en: "Guru, the preceptor of the devas, signifies wisdom, dharma, children and good fortune. Its aspect is traditionally regarded as protective.",
      hi: "देवगुरु बृहस्पति ज्ञान, धर्म, संतान और भाग्य के कारक हैं। परंपरा में गुरु की दृष्टि को रक्षक माना गया है।",
    },
  },
  {
    slug: "shukra", glyph: "♀", color: "#BE185D",
    name: { en: "Shukra", hi: "शुक्र" }, english: "Venus",
    weekday: { en: "Friday", hi: "शुक्रवार" },
    own: { en: "Vrishabha & Tula", hi: "वृषभ व तुला" },
    exalted: { en: "Meena (Pisces)", hi: "मीन" },
    debilitated: { en: "Kanya (Virgo)", hi: "कन्या" },
    dasha: 20,
    gem: { en: "Diamond (Heera)", hi: "हीरा" },
    direction: { en: "South-east", hi: "आग्नेय" },
    nature: { en: "Natural benefic", hi: "शुभ ग्रह" },
    karaka: { en: "Marriage, beauty, arts, comforts", hi: "विवाह, सौंदर्य, कला, सुख-साधन" },
    mantra: "ॐ शुक्राय नमः",
    about: {
      en: "Shukra, the preceptor of the asuras, governs relationships, beauty, the arts and material comfort. Its Vimshottari dasha is the longest, at 20 years.",
      hi: "दैत्यगुरु शुक्र विवाह, सौंदर्य, कला और भौतिक सुख के कारक हैं। विंशोत्तरी में शुक्र की महादशा सबसे लंबी — २० वर्ष — होती है।",
    },
  },
  {
    slug: "shani", glyph: "♄", color: "#1E3A8A",
    name: { en: "Shani", hi: "शनि" }, english: "Saturn",
    weekday: { en: "Saturday", hi: "शनिवार" },
    own: { en: "Makara & Kumbha", hi: "मकर व कुंभ" },
    exalted: { en: "Tula (Libra)", hi: "तुला" },
    debilitated: { en: "Mesha (Aries)", hi: "मेष" },
    dasha: 19,
    gem: { en: "Blue sapphire (Neelam)", hi: "नीलम" },
    direction: { en: "West", hi: "पश्चिम" },
    nature: { en: "Natural malefic", hi: "क्रूर ग्रह" },
    karaka: { en: "Discipline, longevity, labour, endurance", hi: "अनुशासन, आयु, परिश्रम, धैर्य" },
    mantra: "ॐ शनैश्चराय नमः",
    about: {
      en: "Shani is the slowest of the visible grahas, taking about 2½ years per sign. It represents time, discipline, hard work and the results of past actions.",
      hi: "शनि दृश्य ग्रहों में सबसे मंद गति वाला है और एक राशि में लगभग ढाई वर्ष रहता है। यह काल, अनुशासन, परिश्रम और कर्मफल का कारक है।",
    },
  },
  {
    slug: "rahu", glyph: "☊", color: "#4B5563",
    name: { en: "Rahu", hi: "राहु" }, english: "North lunar node",
    weekday: { en: "— (no weekday)", hi: "— (कोई वार नहीं)" },
    own: { en: "Varies by tradition", hi: "परंपरा अनुसार भिन्न" },
    exalted: { en: "Varies by tradition", hi: "परंपरा अनुसार भिन्न" },
    debilitated: { en: "Varies by tradition", hi: "परंपरा अनुसार भिन्न" },
    dasha: 18,
    gem: { en: "Hessonite (Gomed)", hi: "गोमेद" },
    direction: { en: "South-west", hi: "नैऋत्य" },
    nature: { en: "Shadow graha (chhaya), malefic", hi: "छाया ग्रह, क्रूर" },
    karaka: { en: "Ambition, the foreign, illusion, sudden events", hi: "महत्वाकांक्षा, विदेश, माया, आकस्मिक घटनाएँ" },
    mantra: "ॐ राहवे नमः",
    about: {
      en: "Rahu is not a physical planet but the Moon's ascending node — the point where eclipses occur. It always moves retrograde and stays exactly opposite Ketu.",
      hi: "राहु कोई भौतिक पिंड नहीं, बल्कि चन्द्रमा का आरोही पात (उत्तर पात) है — वह बिंदु जहाँ ग्रहण होते हैं। यह सदा वक्री रहता है और केतु से ठीक १८०° पर स्थित होता है।",
    },
  },
  {
    slug: "ketu", glyph: "☋", color: "#78350F",
    name: { en: "Ketu", hi: "केतु" }, english: "South lunar node",
    weekday: { en: "— (no weekday)", hi: "— (कोई वार नहीं)" },
    own: { en: "Varies by tradition", hi: "परंपरा अनुसार भिन्न" },
    exalted: { en: "Varies by tradition", hi: "परंपरा अनुसार भिन्न" },
    debilitated: { en: "Varies by tradition", hi: "परंपरा अनुसार भिन्न" },
    dasha: 7,
    gem: { en: "Cat's eye (Lahsuniya)", hi: "लहसुनिया" },
    direction: { en: "—", hi: "—" },
    nature: { en: "Shadow graha (chhaya), malefic", hi: "छाया ग्रह, क्रूर" },
    karaka: { en: "Detachment, moksha, intuition, past karma", hi: "वैराग्य, मोक्ष, अंतर्ज्ञान, पूर्व कर्म" },
    mantra: "ॐ केतवे नमः",
    about: {
      en: "Ketu is the Moon's descending node. It is linked with detachment, spiritual insight and moksha, and begins the Vimshottari sequence at Ashwini nakshatra.",
      hi: "केतु चन्द्रमा का अवरोही पात (दक्षिण पात) है। यह वैराग्य, आध्यात्मिक अंतर्दृष्टि और मोक्ष से जुड़ा है; विंशोत्तरी क्रम अश्विनी नक्षत्र में केतु से आरंभ होता है।",
    },
  },
];

const g = (slug) => GRAHAS.find((x) => x.slug === slug);

export const RASHIS = [
  { n: 1, glyph: "♈", name: { en: "Mesha", hi: "मेष" }, english: "Aries", lord: "mangala", element: "fire" },
  { n: 2, glyph: "♉", name: { en: "Vrishabha", hi: "वृषभ" }, english: "Taurus", lord: "shukra", element: "earth" },
  { n: 3, glyph: "♊", name: { en: "Mithuna", hi: "मिथुन" }, english: "Gemini", lord: "budha", element: "air" },
  { n: 4, glyph: "♋", name: { en: "Karka", hi: "कर्क" }, english: "Cancer", lord: "chandra", element: "water" },
  { n: 5, glyph: "♌", name: { en: "Simha", hi: "सिंह" }, english: "Leo", lord: "surya", element: "fire" },
  { n: 6, glyph: "♍", name: { en: "Kanya", hi: "कन्या" }, english: "Virgo", lord: "budha", element: "earth" },
  { n: 7, glyph: "♎", name: { en: "Tula", hi: "तुला" }, english: "Libra", lord: "shukra", element: "air" },
  { n: 8, glyph: "♏", name: { en: "Vrishchika", hi: "वृश्चिक" }, english: "Scorpio", lord: "mangala", element: "water" },
  { n: 9, glyph: "♐", name: { en: "Dhanu", hi: "धनु" }, english: "Sagittarius", lord: "guru", element: "fire" },
  { n: 10, glyph: "♑", name: { en: "Makara", hi: "मकर" }, english: "Capricorn", lord: "shani", element: "earth" },
  { n: 11, glyph: "♒", name: { en: "Kumbha", hi: "कुंभ" }, english: "Aquarius", lord: "shani", element: "air" },
  { n: 12, glyph: "♓", name: { en: "Meena", hi: "मीन" }, english: "Pisces", lord: "guru", element: "water" },
];

export const ELEMENTS = {
  fire: { en: "Fire (Agni)", hi: "अग्नि तत्व" },
  earth: { en: "Earth (Prithvi)", hi: "पृथ्वी तत्व" },
  air: { en: "Air (Vayu)", hi: "वायु तत्व" },
  water: { en: "Water (Jala)", hi: "जल तत्व" },
};

const NAK = [
  ["Ashwini", "अश्विनी"], ["Bharani", "भरणी"], ["Krittika", "कृत्तिका"], ["Rohini", "रोहिणी"],
  ["Mrigashira", "मृगशिरा"], ["Ardra", "आर्द्रा"], ["Punarvasu", "पुनर्वसु"], ["Pushya", "पुष्य"],
  ["Ashlesha", "आश्लेषा"], ["Magha", "मघा"], ["Purva Phalguni", "पूर्व फाल्गुनी"], ["Uttara Phalguni", "उत्तर फाल्गुनी"],
  ["Hasta", "हस्त"], ["Chitra", "चित्रा"], ["Swati", "स्वाती"], ["Vishakha", "विशाखा"],
  ["Anuradha", "अनुराधा"], ["Jyeshtha", "ज्येष्ठा"], ["Mula", "मूल"], ["Purva Ashadha", "पूर्वाषाढ़ा"],
  ["Uttara Ashadha", "उत्तराषाढ़ा"], ["Shravana", "श्रवण"], ["Dhanishtha", "धनिष्ठा"], ["Shatabhisha", "शतभिषा"],
  ["Purva Bhadrapada", "पूर्व भाद्रपद"], ["Uttara Bhadrapada", "उत्तर भाद्रपद"], ["Revati", "रेवती"],
];
const DASHA_ORDER = ["ketu", "shukra", "surya", "chandra", "mangala", "rahu", "guru", "shani", "budha"];

/** 27 nakshatras of 13°20′ each; lords follow the Vimshottari order from Ashwini. */
export const NAKSHATRAS = NAK.map(([en, hi], i) => {
  const startMin = i * 800; // 13°20' = 800 arc-minutes
  const endMin = startMin + 800;
  const fmt = (m) => {
    const signIdx = Math.floor(m / 1800) % 12;
    const within = m - Math.floor(m / 1800) * 1800;
    const d = Math.floor(within / 60);
    const mm = within % 60;
    return { sign: signIdx, deg: `${d}°${mm ? `${String(mm).padStart(2, "0")}′` : ""}` };
  };
  const s = fmt(startMin);
  const e = fmt(endMin - 1);
  const eExact = fmt(endMin);
  return {
    n: i + 1,
    name: { en, hi },
    lord: DASHA_ORDER[i % 9],
    startSign: s.sign,
    startDeg: s.deg,
    endSign: e.sign,
    endDeg: eExact.sign === e.sign ? eExact.deg : "30°",
  };
});

export const BHAVAS = [
  { n: 1, name: { en: "Tanu (Lagna)", hi: "तनु (लग्न)" }, about: { en: "Self, body, personality", hi: "स्वयं, शरीर, व्यक्तित्व" } },
  { n: 2, name: { en: "Dhana", hi: "धन" }, about: { en: "Wealth, family, speech", hi: "धन, कुटुंब, वाणी" } },
  { n: 3, name: { en: "Sahaja", hi: "सहज" }, about: { en: "Courage, younger siblings, effort", hi: "पराक्रम, छोटे भाई-बहन, प्रयास" } },
  { n: 4, name: { en: "Sukha (Bandhu)", hi: "सुख (बन्धु)" }, about: { en: "Home, mother, inner peace, vehicles", hi: "गृह, माता, मनःशांति, वाहन" } },
  { n: 5, name: { en: "Putra", hi: "पुत्र" }, about: { en: "Children, intelligence, past merit", hi: "संतान, बुद्धि, पूर्व पुण्य" } },
  { n: 6, name: { en: "Ari (Shatru)", hi: "अरि (शत्रु)" }, about: { en: "Obstacles, disease, debts, service", hi: "बाधाएँ, रोग, ऋण, सेवा" } },
  { n: 7, name: { en: "Kalatra (Yuvati)", hi: "कलत्र (युवती)" }, about: { en: "Spouse, partnership, public dealings", hi: "जीवनसाथी, साझेदारी, सार्वजनिक संबंध" } },
  { n: 8, name: { en: "Ayu (Randhra)", hi: "आयु (रन्ध्र)" }, about: { en: "Longevity, transformation, the hidden", hi: "आयु, परिवर्तन, गूढ़ विषय" } },
  { n: 9, name: { en: "Dharma (Bhagya)", hi: "धर्म (भाग्य)" }, about: { en: "Fortune, father, guru, higher learning", hi: "भाग्य, पिता, गुरु, उच्च शिक्षा" } },
  { n: 10, name: { en: "Karma", hi: "कर्म" }, about: { en: "Career, status, action in the world", hi: "कर्म, व्यवसाय, प्रतिष्ठा" } },
  { n: 11, name: { en: "Labha", hi: "लाभ" }, about: { en: "Gains, income, elder siblings, wishes", hi: "लाभ, आय, बड़े भाई-बहन, इच्छापूर्ति" } },
  { n: 12, name: { en: "Vyaya", hi: "व्यय" }, about: { en: "Loss, expenditure, foreign lands, moksha", hi: "व्यय, हानि, विदेश, मोक्ष" } },
];

export const SKANDHAS = [
  {
    key: "siddhanta",
    name: { en: "Siddhanta", hi: "सिद्धान्त" },
    about: { en: "Mathematical astronomy: planetary positions, time and eclipses.", hi: "गणित ज्योतिष — ग्रह-स्थिति, काल-गणना और ग्रहण।" },
    text: { en: "Surya Siddhanta", hi: "सूर्य सिद्धान्त" },
  },
  {
    key: "samhita",
    name: { en: "Samhita", hi: "संहिता" },
    about: { en: "Mundane astrology: omens, weather, nations and muhurta.", hi: "लोक व प्रकृति के शकुन, वर्षा, राष्ट्र व मुहूर्त विचार।" },
    text: { en: "Brihat Samhita (Varahamihira)", hi: "बृहत्संहिता (वराहमिहिर)" },
  },
  {
    key: "hora",
    name: { en: "Hora", hi: "होरा" },
    about: { en: "Natal astrology: reading the birth chart (kundali).", hi: "जातक ज्योतिष — जन्म कुंडली का फलादेश।" },
    text: { en: "Brihat Parashara Hora Shastra", hi: "बृहत्पाराशर होरा शास्त्र" },
  },
];

export const JYOTISHA_TOPICS = [
  { slug: "graha", glyph: "☉", count: 9, name: { en: "Navagraha", hi: "नवग्रह" }, sub: { en: "The nine grahas", hi: "नौ ग्रह" } },
  { slug: "rashi", glyph: "♈", count: 12, name: { en: "Rashi", hi: "राशि" }, sub: { en: "The twelve signs", hi: "बारह राशियाँ" } },
  { slug: "nakshatra", glyph: "✦", count: 27, name: { en: "Nakshatra", hi: "नक्षत्र" }, sub: { en: "The 27 lunar mansions", hi: "सत्ताईस नक्षत्र" } },
  { slug: "bhava", glyph: "⌂", count: 12, name: { en: "Kundli Basics", hi: "कुंडली भाव" }, sub: { en: "The twelve bhavas", hi: "बारह भाव" } },
  { slug: "panchang", glyph: "☾", count: 5, name: { en: "Panchang", hi: "पञ्चांग" }, sub: { en: "Five limbs of time", hi: "काल के पाँच अंग" } },
  { slug: "yoga-dosha", glyph: "⊕", count: 10, name: { en: "Yoga & Dosha", hi: "योग व दोष" }, sub: { en: "Chart combinations", hi: "कुंडली के योग" } },
  { slug: "muhurta", glyph: "◷", count: 8, name: { en: "Muhurta", hi: "मुहूर्त" }, sub: { en: "Auspicious timing", hi: "शुभ समय" } },
];

export const JYOTISHA_FAQS = [
  {
    q: { en: "What is the main purpose of Vedanga Jyotisha?", hi: "वेदाङ्ग ज्योतिष का मुख्य प्रयोजन क्या है?" },
    a: { en: "Its original purpose was to fix the correct time for yajnas, festivals and samskaras.", hi: "वेदाङ्ग ज्योतिष का मूल उद्देश्य यज्ञ, पर्व एवं संस्कारों के लिए सटीक काल व मुहूर्त का निर्धारण करना है।" },
  },
  {
    q: { en: "Which zodiac does Vedic astrology use?", hi: "वैदिक ज्योतिष किस राशिचक्र का उपयोग करता है?" },
    a: { en: "The sidereal (nirayana) zodiac, which is measured against the fixed stars. It currently differs from the Western tropical zodiac by about 24°, the ayanamsha.", hi: "निरयण (नक्षत्र-आधारित) राशिचक्र, जो स्थिर तारों के सापेक्ष मापा जाता है। यह पाश्चात्य सायन राशिचक्र से इस समय लगभग २४° (अयनांश) भिन्न है।" },
  },
  {
    q: { en: "What is the Vimshottari dasha?", hi: "विंशोत्तरी दशा क्या है?" },
    a: { en: "A 120-year cycle of planetary periods. The starting period is set by the nakshatra the Moon occupies at birth.", hi: "ग्रहों की महादशाओं का १२० वर्षीय चक्र। जन्म के समय चन्द्रमा जिस नक्षत्र में हो, उसी के स्वामी की दशा से क्रम आरंभ होता है।" },
  },
];

export function findGraha(slug = "") {
  const s = String(slug).toLowerCase();
  const alias = { sun: "surya", moon: "chandra", soma: "chandra", mars: "mangala", mangal: "mangala", bhauma: "mangala", mercury: "budha", budh: "budha", jupiter: "guru", brihaspati: "guru", venus: "shukra", saturn: "shani" };
  return g(alias[s] || s) || null;
}

export function grahaName(slug, lang) {
  const x = g(slug);
  if (!x) return slug;
  return lang === "hi" ? x.name.hi : x.name.en;
}

/* ---------------------------------------------------------------------------
 * Extra reference data for Rashi detail, Panchang and Muhurta / Yoga-Dosha pages.
 * Standard Parashari textbook values; where traditions differ the text says so.
 * ------------------------------------------------------------------------- */

export const RASHI_SLUGS = ["mesha", "vrishabha", "mithuna", "karka", "simha", "kanya", "tula", "vrishchika", "dhanu", "makara", "kumbha", "meena"];

const MODALITY = [
  { en: "Chara (movable)", hi: "चर" },
  { en: "Sthira (fixed)", hi: "स्थिर" },
  { en: "Dvisvabhava (dual)", hi: "द्विस्वभाव" },
];
const DIRECTION = [
  { en: "East", hi: "पूर्व" },
  { en: "South", hi: "दक्षिण" },
  { en: "West", hi: "पश्चिम" },
  { en: "North", hi: "उत्तर" },
];
const BODY = [
  { en: "Head", hi: "सिर" }, { en: "Face & throat", hi: "मुख व कण्ठ" }, { en: "Arms & shoulders", hi: "भुजाएँ व कंधे" },
  { en: "Chest & heart", hi: "वक्ष व हृदय" }, { en: "Upper abdomen", hi: "उदर" }, { en: "Waist & intestines", hi: "कटि व आँतें" },
  { en: "Lower abdomen", hi: "बस्ति (नाभि के नीचे)" }, { en: "Reproductive organs", hi: "गुह्य अंग" }, { en: "Thighs", hi: "जंघाएँ" },
  { en: "Knees", hi: "घुटने" }, { en: "Calves & ankles", hi: "पिंडलियाँ" }, { en: "Feet", hi: "पैर" },
];
/** Approximate dates the Sun transits each sidereal sign (varies by a day year to year). */
const SUN_TRANSIT = [
  { en: "14 Apr – 14 May", hi: "१४ अप्रैल – १४ मई" }, { en: "15 May – 14 Jun", hi: "१५ मई – १४ जून" },
  { en: "15 Jun – 16 Jul", hi: "१५ जून – १६ जुलाई" }, { en: "17 Jul – 16 Aug", hi: "१७ जुलाई – १६ अगस्त" },
  { en: "17 Aug – 16 Sep", hi: "१७ अगस्त – १६ सितम्बर" }, { en: "17 Sep – 16 Oct", hi: "१७ सितम्बर – १६ अक्टूबर" },
  { en: "17 Oct – 15 Nov", hi: "१७ अक्टूबर – १५ नवम्बर" }, { en: "16 Nov – 15 Dec", hi: "१६ नवम्बर – १५ दिसम्बर" },
  { en: "16 Dec – 13 Jan", hi: "१६ दिसम्बर – १३ जनवरी" }, { en: "14 Jan – 12 Feb", hi: "१४ जनवरी – १२ फ़रवरी" },
  { en: "13 Feb – 13 Mar", hi: "१३ फ़रवरी – १३ मार्च" }, { en: "14 Mar – 13 Apr", hi: "१४ मार्च – १३ अप्रैल" },
];
const EXALTED_HERE = { 1: "surya", 2: "chandra", 4: "guru", 6: "budha", 7: "shani", 10: "mangala", 12: "shukra" };
const DEBILITATED_HERE = { 1: "shani", 4: "mangala", 6: "shukra", 7: "surya", 8: "chandra", 10: "guru", 12: "budha" };
const SYMBOL = [
  { en: "Ram", hi: "मेढ़ा" }, { en: "Bull", hi: "वृषभ (बैल)" }, { en: "Couple", hi: "युगल" }, { en: "Crab", hi: "केकड़ा" },
  { en: "Lion", hi: "सिंह" }, { en: "Maiden in a boat", hi: "नौका में कन्या" }, { en: "Balance", hi: "तराजू" }, { en: "Scorpion", hi: "बिच्छू" },
  { en: "Archer (half-horse)", hi: "धनुर्धारी" }, { en: "Sea-creature (makara)", hi: "मकर" }, { en: "Water-pot bearer", hi: "घटधारी" }, { en: "Two fish", hi: "दो मछलियाँ" },
];
const NATURE = [
  { en: "Pioneering, direct and quick to act; Mars gives courage and a competitive drive.", hi: "अग्रणी, स्पष्ट और शीघ्र कर्म करने वाली; मंगल साहस और प्रतिस्पर्धा देता है।" },
  { en: "Steady, patient and sensual; Venus brings love of comfort, art and security.", hi: "स्थिर, धैर्यवान और सौंदर्यप्रिय; शुक्र सुख, कला और सुरक्षा की चाह देता है।" },
  { en: "Curious, communicative and adaptable; Mercury favours learning, trade and speech.", hi: "जिज्ञासु, वाक्पटु और लचीली; बुध विद्या, व्यापार और वाणी का पोषण करता है।" },
  { en: "Caring, protective and emotional; the Moon ties it to home, mother and memory.", hi: "स्नेही, रक्षक और भावुक; चन्द्र इसे घर, माता और स्मृति से जोड़ता है।" },
  { en: "Dignified, generous and confident; the Sun gives leadership and a need for respect.", hi: "गरिमामय, उदार और आत्मविश्वासी; सूर्य नेतृत्व और सम्मान की चाह देता है।" },
  { en: "Analytical, precise and service-minded; Mercury here is both ruler and exalted.", hi: "विश्लेषक, सटीक और सेवाभावी; यहाँ बुध स्वामी भी है और उच्च भी।" },
  { en: "Balanced, diplomatic and fair; Venus seeks harmony, partnership and beauty.", hi: "संतुलित, कूटनीतिक और न्यायप्रिय; शुक्र सामंजस्य, साझेदारी और सौंदर्य चाहता है।" },
  { en: "Intense, private and determined; Mars here works inward, towards depth and research.", hi: "तीव्र, गोपनीय और दृढ़; यहाँ मंगल भीतर की ओर — गहराई और शोध की ओर काम करता है।" },
  { en: "Optimistic, principled and philosophical; Jupiter draws it to dharma, teaching and travel.", hi: "आशावादी, सिद्धांतवादी और दार्शनिक; गुरु इसे धर्म, शिक्षण और यात्रा की ओर ले जाता है।" },
  { en: "Disciplined, practical and ambitious; Saturn rewards patient, structured effort.", hi: "अनुशासित, व्यावहारिक और महत्वाकांक्षी; शनि धैर्यपूर्ण, व्यवस्थित प्रयास का फल देता है।" },
  { en: "Independent, humanitarian and inventive; Saturn here favours groups and long-term ideals.", hi: "स्वतंत्र, लोकहितैषी और नवोन्मेषी; यहाँ शनि समूह और दीर्घकालिक आदर्शों को बल देता है।" },
  { en: "Compassionate, imaginative and spiritual; Jupiter gives devotion and a wide inner life.", hi: "करुणामय, कल्पनाशील और आध्यात्मिक; गुरु भक्ति और गहरा अंतर्मन देता है।" },
];

/** Full profile for one rashi, built from RASHIS plus the tables above. */
export function rashiProfile(n) {
  const r = RASHIS[n - 1];
  if (!r) return null;
  const i = n - 1;
  return {
    ...r,
    slug: RASHI_SLUGS[i],
    gender: n % 2 ? { en: "Masculine (odd)", hi: "पुरुष (विषम)" } : { en: "Feminine (even)", hi: "स्त्री (सम)" },
    modality: MODALITY[i % 3],
    direction: DIRECTION[i % 4],
    body: BODY[i],
    sunTransit: SUN_TRANSIT[i],
    symbol: SYMBOL[i],
    nature: NATURE[i],
    exaltedHere: EXALTED_HERE[n] || null,
    debilitatedHere: DEBILITATED_HERE[n] || null,
    degrees: `${i * 30}°–${n * 30}°`,
  };
}

export function findRashi(slug = "") {
  const s = String(slug).toLowerCase();
  const alias = { aries: 1, taurus: 2, gemini: 3, cancer: 4, karkata: 4, leo: 5, virgo: 6, libra: 7, scorpio: 8, sagittarius: 9, capricorn: 10, aquarius: 11, kumbh: 11, pisces: 12, meen: 12, mithun: 3, vrishabh: 2, vrish: 2, dhanus: 9, makar: 10, singh: 5 };
  const idx = RASHI_SLUGS.indexOf(s);
  if (idx >= 0) return rashiProfile(idx + 1);
  if (alias[s]) return rashiProfile(alias[s]);
  if (/^\d+$/.test(s) && +s >= 1 && +s <= 12) return rashiProfile(+s);
  return null;
}

export const PANCHANGA_ANGAS = [
  { key: "tithi", glyph: "☾", name: { en: "Tithi", hi: "तिथि" }, count: 30,
    about: { en: "The lunar day: each 12° the Moon gains on the Sun. Fifteen in the waxing (Shukla) and fifteen in the waning (Krishna) fortnight.", hi: "चान्द्र दिवस — सूर्य से चन्द्रमा की हर १२° की दूरी एक तिथि है। शुक्ल पक्ष में पन्द्रह और कृष्ण पक्ष में पन्द्रह।" } },
  { key: "vara", glyph: "☉", name: { en: "Vara", hi: "वार" }, count: 7,
    about: { en: "The weekday, counted from one sunrise to the next and ruled by one of the seven visible grahas.", hi: "सप्ताह का दिन — एक सूर्योदय से अगले सूर्योदय तक, सात दृश्य ग्रहों में से एक इसका स्वामी।" } },
  { key: "nakshatra", glyph: "✦", name: { en: "Nakshatra", hi: "नक्षत्र" }, count: 27,
    about: { en: "The lunar mansion the Moon is passing through — 27 segments of 13°20′.", hi: "वह नक्षत्र जिसमें चन्द्रमा स्थित है — १३°२०′ के सत्ताईस भाग।" } },
  { key: "yoga", glyph: "⊕", name: { en: "Yoga", hi: "योग" }, count: 27,
    about: { en: "Found from the sum of the Sun's and Moon's longitudes; each 13°20′ of the total is one of 27 yogas.", hi: "सूर्य और चन्द्र के भोगांशों के योग से — हर १३°२०′ एक योग, कुल सत्ताईस।" } },
  { key: "karana", glyph: "◐", name: { en: "Karana", hi: "करण" }, count: 11,
    about: { en: "Half a tithi. Seven movable karanas repeat through the month; four fixed ones fall around the new moon.", hi: "तिथि का आधा भाग। सात चर करण मास भर दोहराते हैं, चार स्थिर करण अमावस्या के आसपास आते हैं।" } },
];

export const TITHIS = [
  ["Pratipada", "प्रतिपदा"], ["Dvitiya", "द्वितीया"], ["Tritiya", "तृतीया"], ["Chaturthi", "चतुर्थी"], ["Panchami", "पञ्चमी"],
  ["Shashthi", "षष्ठी"], ["Saptami", "सप्तमी"], ["Ashtami", "अष्टमी"], ["Navami", "नवमी"], ["Dashami", "दशमी"],
  ["Ekadashi", "एकादशी"], ["Dvadashi", "द्वादशी"], ["Trayodashi", "त्रयोदशी"], ["Chaturdashi", "चतुर्दशी"],
].map(([en, hi], i) => ({ n: i + 1, name: { en, hi } }));

export const VARAS = [
  { name: { en: "Ravivara", hi: "रविवार" }, english: "Sunday", lord: "surya" },
  { name: { en: "Somavara", hi: "सोमवार" }, english: "Monday", lord: "chandra" },
  { name: { en: "Mangalavara", hi: "मंगलवार" }, english: "Tuesday", lord: "mangala" },
  { name: { en: "Budhavara", hi: "बुधवार" }, english: "Wednesday", lord: "budha" },
  { name: { en: "Guruvara", hi: "गुरुवार" }, english: "Thursday", lord: "guru" },
  { name: { en: "Shukravara", hi: "शुक्रवार" }, english: "Friday", lord: "shukra" },
  { name: { en: "Shanivara", hi: "शनिवार" }, english: "Saturday", lord: "shani" },
];

export const YOGAS_27 = [
  ["Vishkambha", "विष्कम्भ"], ["Priti", "प्रीति"], ["Ayushman", "आयुष्मान"], ["Saubhagya", "सौभाग्य"], ["Shobhana", "शोभन"],
  ["Atiganda", "अतिगण्ड"], ["Sukarma", "सुकर्मा"], ["Dhriti", "धृति"], ["Shula", "शूल"], ["Ganda", "गण्ड"],
  ["Vriddhi", "वृद्धि"], ["Dhruva", "ध्रुव"], ["Vyaghata", "व्याघात"], ["Harshana", "हर्षण"], ["Vajra", "वज्र"],
  ["Siddhi", "सिद्धि"], ["Vyatipata", "व्यतीपात"], ["Variyan", "वरीयान"], ["Parigha", "परिघ"], ["Shiva", "शिव"],
  ["Siddha", "सिद्ध"], ["Sadhya", "साध्य"], ["Shubha", "शुभ"], ["Shukla", "शुक्ल"], ["Brahma", "ब्रह्म"],
  ["Indra", "ऐन्द्र"], ["Vaidhriti", "वैधृति"],
].map(([en, hi], i) => ({ n: i + 1, name: { en, hi } }));

export const KARANAS = {
  movable: [["Bava", "बव"], ["Balava", "बालव"], ["Kaulava", "कौलव"], ["Taitila", "तैतिल"], ["Gara", "गर"], ["Vanija", "वणिज"], ["Vishti (Bhadra)", "विष्टि (भद्रा)"]],
  fixed: [["Shakuni", "शकुनि"], ["Chatushpada", "चतुष्पद"], ["Naga", "नाग"], ["Kimstughna", "किंस्तुघ्न"]],
};

/**
 * Inauspicious day periods by weekday (Sunday = 0), as the 1-based eighth of daytime.
 * With a 6:00 sunrise and 18:00 sunset each part is 1½ hours.
 */
export const DAY_PERIODS = {
  rahu: [8, 2, 7, 5, 6, 4, 3],
  yamaganda: [5, 4, 3, 2, 1, 7, 6],
  gulika: [7, 6, 5, 4, 3, 2, 1],
};

export const MUHURTAS = [
  { key: "brahma", name: { en: "Brahma Muhurta", hi: "ब्रह्म मुहूर्त" },
    when: { en: "About 1 h 36 min to 48 min before sunrise (the 14th muhurta of the night).", hi: "सूर्योदय से लगभग १ घंटा ३६ मिनट से ४८ मिनट पहले (रात्रि का चौदहवाँ मुहूर्त)।" },
    use: { en: "Meditation, japa, study and sandhya.", hi: "ध्यान, जप, स्वाध्याय और सन्ध्या।" } },
  { key: "abhijit", name: { en: "Abhijit Muhurta", hi: "अभिजित मुहूर्त" },
    when: { en: "The 8th of 15 daytime muhurtas — about 24 minutes either side of local noon.", hi: "दिन के पन्द्रह मुहूर्तों में आठवाँ — स्थानीय मध्याह्न के लगभग २४ मिनट आगे-पीछे।" },
    use: { en: "Widely used for starting work when no other muhurta is available; many traditions avoid it on Wednesdays.", hi: "जब अन्य मुहूर्त उपलब्ध न हो तब शुभ कार्य आरम्भ के लिए; कई परम्पराएँ बुधवार को इसे नहीं लेतीं।" } },
  { key: "godhuli", name: { en: "Godhuli Bela", hi: "गोधूलि बेला" },
    when: { en: "Around sunset, when cattle return home.", hi: "सूर्यास्त के आसपास, जब गायें घर लौटती हैं।" },
    use: { en: "Traditionally favoured for vivaha in several regions.", hi: "कई क्षेत्रों में विवाह के लिए परम्परागत रूप से शुभ।" } },
  { key: "pradosh", name: { en: "Pradosha Kaal", hi: "प्रदोष काल" },
    when: { en: "About 1½ hours after sunset, especially on Trayodashi.", hi: "सूर्यास्त के बाद लगभग डेढ़ घंटा, विशेषकर त्रयोदशी को।" },
    use: { en: "Shiva puja and Pradosha vrata.", hi: "शिव पूजा और प्रदोष व्रत।" } },
];

export const EVENT_MUHURTA = [
  { key: "vivaha", name: { en: "Vivaha (marriage)", hi: "विवाह" },
    checks: { en: "Favourable nakshatra (e.g. Rohini, Mrigashira, Magha, Uttara Phalguni, Hasta, Swati, Anuradha, Mula, Uttara Ashadha, Uttara Bhadrapada, Revati), auspicious tithi, no Vishti karana, strong Jupiter and Venus, and kundali matching.", hi: "शुभ नक्षत्र (जैसे रोहिणी, मृगशिरा, मघा, उत्तरा फाल्गुनी, हस्त, स्वाती, अनुराधा, मूल, उत्तराषाढ़ा, उत्तर भाद्रपद, रेवती), शुभ तिथि, भद्रा का त्याग, गुरु-शुक्र का बल और गुण मिलान।" } },
  { key: "griha", name: { en: "Griha Pravesha (housewarming)", hi: "गृह प्रवेश" },
    checks: { en: "Fixed or soft nakshatras, a waxing Moon, avoiding Rikta tithis (4th, 9th, 14th) and Amavasya, with the lagna free of malefics.", hi: "स्थिर या मृदु नक्षत्र, शुक्ल पक्ष, रिक्ता तिथियों (४, ९, १४) व अमावस्या का त्याग, और लग्न पाप ग्रहों से मुक्त।" } },
  { key: "namakarana", name: { en: "Namakarana (naming)", hi: "नामकरण" },
    checks: { en: "Usually on the 11th or 12th day after birth, avoiding Rikta tithis, with a soft or movable nakshatra.", hi: "प्रायः जन्म के ग्यारहवें या बारहवें दिन, रिक्ता तिथि का त्याग, मृदु या चर नक्षत्र में।" } },
  { key: "vyapara", name: { en: "Starting a business", hi: "व्यापार आरम्भ" },
    checks: { en: "Strong Mercury and Jupiter, a waxing Moon, nakshatras such as Ashwini, Pushya, Hasta, Chitra, Anuradha or Revati, and avoiding Rahu Kaal.", hi: "बुध और गुरु बलवान, शुक्ल पक्ष, अश्विनी, पुष्य, हस्त, चित्रा, अनुराधा या रेवती जैसे नक्षत्र, और राहुकाल का त्याग।" } },
];

export const YOGAS_CHART = [
  { key: "gajakesari", name: { en: "Gajakesari Yoga", hi: "गजकेसरी योग" }, tone: "good",
    rule: { en: "Jupiter in a kendra (1st, 4th, 7th or 10th) from the Moon.", hi: "चन्द्रमा से केन्द्र (१, ४, ७, १०) में गुरु।" },
    effect: { en: "Respect, wisdom and lasting reputation.", hi: "मान-सम्मान, बुद्धि और स्थायी यश।" } },
  { key: "budhaditya", name: { en: "Budhaditya Yoga", hi: "बुधादित्य योग" }, tone: "good",
    rule: { en: "Sun and Mercury together in one sign.", hi: "सूर्य और बुध एक ही राशि में।" },
    effect: { en: "Sharp intellect and skill in speech. Very common, since Mercury stays close to the Sun.", hi: "तीक्ष्ण बुद्धि और वाक्-कौशल। बहुत सामान्य योग, क्योंकि बुध सूर्य के निकट ही रहता है।" } },
  { key: "mahapurusha", name: { en: "Pancha Mahapurusha Yogas", hi: "पञ्च महापुरुष योग" }, tone: "good",
    rule: { en: "Mars, Mercury, Jupiter, Venus or Saturn in its own or exaltation sign in a kendra — Ruchaka, Bhadra, Hamsa, Malavya and Shasha.", hi: "मंगल, बुध, गुरु, शुक्र या शनि अपनी स्वराशि या उच्च राशि में केन्द्र में — रुचक, भद्र, हंस, मालव्य और शश।" },
    effect: { en: "Strength of the planet's qualities in the person's life.", hi: "जीवन में उस ग्रह के गुणों की प्रबलता।" } },
  { key: "rajayoga", name: { en: "Raja Yoga", hi: "राजयोग" }, tone: "good",
    rule: { en: "A link between the lords of a kendra and a trikona (5th or 9th).", hi: "केन्द्र और त्रिकोण (५, ९) के स्वामियों का संबंध।" },
    effect: { en: "Rise in status and authority.", hi: "पद और अधिकार में वृद्धि।" } },
  { key: "neechabhanga", name: { en: "Neecha Bhanga Raja Yoga", hi: "नीचभंग राजयोग" }, tone: "good",
    rule: { en: "A debilitated planet whose weakness is cancelled, for example by its dispositor in a kendra.", hi: "नीच ग्रह की नीचता का भंग, जैसे उसका राशि-स्वामी केन्द्र में हो।" },
    effect: { en: "Success after early struggle.", hi: "प्रारम्भिक संघर्ष के बाद सफलता।" } },
];

export const DOSHAS = [
  { key: "mangal", name: { en: "Mangal (Kuja) Dosha", hi: "मंगल दोष" },
    rule: { en: "Mars in the 1st, 4th, 7th, 8th or 12th house (some add the 2nd), counted from the lagna, Moon or Venus.", hi: "लग्न, चन्द्र या शुक्र से मंगल पहले, चौथे, सातवें, आठवें या बारहवें भाव में (कुछ मत दूसरा भी जोड़ते हैं)।" },
    note: { en: "Considered in marriage matching. Classical texts list many exceptions, so a chart should be read as a whole.", hi: "विवाह मिलान में विचारणीय। शास्त्रों में अनेक परिहार बताए गए हैं, इसलिए पूरी कुंडली देखनी चाहिए।" } },
  { key: "sadesati", name: { en: "Sade Sati", hi: "साढ़ेसाती" },
    rule: { en: "Saturn's transit through the 12th, 1st and 2nd signs from the natal Moon — about 7½ years.", hi: "जन्म चन्द्र से बारहवीं, पहली और दूसरी राशि में शनि का गोचर — लगभग साढ़े सात वर्ष।" },
    note: { en: "A period of discipline and responsibility; its effect depends on Saturn's strength in the chart.", hi: "अनुशासन और उत्तरदायित्व का समय; प्रभाव कुंडली में शनि के बल पर निर्भर करता है।" } },
  { key: "kaalsarp", name: { en: "Kaal Sarp Dosha", hi: "कालसर्प दोष" },
    rule: { en: "All seven planets on one side of the Rahu–Ketu axis.", hi: "सातों ग्रह राहु–केतु अक्ष के एक ही ओर।" },
    note: { en: "A later concept — it is not described in Brihat Parashara Hora Shastra.", hi: "यह परवर्ती अवधारणा है — बृहत्पाराशर होरा शास्त्र में इसका वर्णन नहीं है।" } },
  { key: "nadi", name: { en: "Nadi Dosha", hi: "नाड़ी दोष" },
    rule: { en: "Bride and groom born in nakshatras of the same nadi (Adi, Madhya or Antya) in Ashtakoota matching.", hi: "अष्टकूट मिलान में वर-वधू दोनों के नक्षत्र एक ही नाड़ी (आदि, मध्य या अन्त्य) के हों।" },
    note: { en: "Scores 0 of 8 points in that koota; exceptions apply when the rashi or nakshatra lords agree.", hi: "उस कूट में ८ में से ० अंक; राशि या नक्षत्र स्वामियों के मेल पर परिहार माना गया है।" } },
  { key: "pitru", name: { en: "Pitru Dosha", hi: "पितृ दोष" },
    rule: { en: "Commonly read from affliction of the Sun or the 9th house, for example by Rahu or Saturn.", hi: "प्रायः सूर्य या नवम भाव की पीड़ा से देखा जाता है, जैसे राहु या शनि द्वारा।" },
    note: { en: "Traditionally addressed through shraddha, tarpana and charity.", hi: "परम्परागत रूप से श्राद्ध, तर्पण और दान से उपाय।" } },
];
