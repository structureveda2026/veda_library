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
  { slug: "bhava", glyph: "⌂", count: 12, name: { en: "Bhava", hi: "भाव" }, sub: { en: "The twelve houses", hi: "बारह भाव" } },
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
