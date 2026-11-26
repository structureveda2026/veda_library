import {
  resolveMediaUrl,
  normalizeCategorySlugInput,
} from "../services/vedicLibraryService.js";

// Banners
import bannerVedasHeritage from "../assets/images/library/banners/banner-vedas-heritage.jpg";
import bannerSanctum from "../assets/images/library/banners/banner-sanctum.png";
import bannerFireRitual from "../assets/images/library/banners/banner-fire-ritual.png";
import bannerKashiGhat from "../assets/images/library/banners/banner-kashi-ghat.png";
import bannerSacredDetails from "../assets/images/library/banners/banner-sacred-details.png";
import bannerTempleGhat from "../assets/images/library/banners/banner-temple-ghat.jpg";
import bannerAltar from "../assets/images/library/banners/banner-altar.png";
import bannerTempleHero from "../assets/images/library/banners/banner-temple-hero.jpg";
import bannerRigveda from "../assets/images/library/banners/banner-rigveda.jpg";
import bannerYajurveda from "../assets/images/library/banners/banner-yajurveda.jpg";
import bannerSamaveda from "../assets/images/library/banners/banner-samaveda.jpg";
import bannerAtharvaveda from "../assets/images/library/banners/banner-atharvaveda.jpg";

// Cards
import rigvedaImg from "../assets/images/library/cards/card-rigveda.jpg";
import yajurvedaImg from "../assets/images/library/cards/card-yajurveda.jpg";
import samavedaImg from "../assets/images/library/cards/card-samaveda.jpg";
import atharvavedaImg from "../assets/images/library/cards/card-atharvaveda.jpg";
import cardSamhitaImg from "../assets/images/library/cards/card-samhita.jpg";
import cardShrautaImg from "../assets/images/library/cards/card-shrautasutra.jpg";
import cardGrihyaImg from "../assets/images/library/cards/card-grihyasutra.jpg";
import cardDharmasutraImg from "../assets/images/library/cards/card-dharmasutra.jpg";
import cardPratiImg from "../assets/images/library/cards/card-pratishakhya.jpg";
import cardBrahmanaImg from "../assets/images/library/cards/card-brahmana.jpg";
import cardAranyakaImg from "../assets/images/library/cards/card-aranyaka.jpg";
import cardUpanishadImg from "../assets/images/library/cards/card-upanishad.jpg";
import cardPujaImg from "../assets/images/library/cards/card-puja.jpg";
import cardYagyaImg from "../assets/images/library/cards/card-yagya-fire.jpg";
import cardGitaImg from "../assets/images/library/cards/card-gita.jpg";
import cardRamayanaImg from "../assets/images/library/cards/card-ramayana.jpg";
import cardMahabharataImg from "../assets/images/library/cards/card-mahabharata.jpg";
import cardPuranaImg from "../assets/images/library/cards/card-purana.jpg";
import cardAstrologyImg from "../assets/images/library/cards/card-astrology.jpg";
import cardVastuImg from "../assets/images/library/cards/card-vastu.jpg";
import cardSamskaraImg from "../assets/images/library/cards/card-samskara.jpg";

// Deities
import deityShivaImg from "../assets/images/library/deities/deity-shiva.jpg";
import deitySaraswatiImg from "../assets/images/library/deities/deity-saraswati.jpg";
import deityBrahmaImg from "../assets/images/library/deities/deity-brahma.jpg";
import deityVishnuImg from "../assets/images/library/deities/deity-vishnu.jpg";
import deityTrimurtiImg from "../assets/images/library/deities/deity-trimurti.jpg";
import deity33DevasImg from "../assets/images/library/deities/deity-33-devas.jpg";
import deityLakshmiImg from "../assets/images/library/deities/deity-lakshmi.jpg";
import deityGaneshImg from "../assets/images/library/deities/deity-ganesh.jpg";
import deityDurgaImg from "../assets/images/library/deities/deity-durga.jpg";
import deityNavagrahaImg from "../assets/images/library/deities/deity-navagraha.jpg";
import deityDashavataraImg from "../assets/images/library/deities/deity-dashavatara.jpg";
import deityPanchayatanaImg from "../assets/images/library/deities/deity-panchayatana.jpg";

export const DEFAULT_CARD_FALLBACK = cardSamhitaImg;
export const DEFAULT_BANNER_FALLBACK = bannerVedasHeritage;
export const DEFAULT_SANCTUM_FALLBACK = bannerSanctum;
export const DEFAULT_ALTAR_FALLBACK = bannerAltar;

export {
  bannerVedasHeritage,
  bannerSanctum,
  bannerFireRitual,
  bannerKashiGhat,
  bannerSacredDetails,
  bannerTempleGhat,
  bannerAltar,
  bannerTempleHero,
  cardShrautaImg,
  cardUpanishadImg,
  cardGitaImg,
  cardPuranaImg,
};

export const CARD_IMAGES = {
  "card-rigveda.jpg": rigvedaImg,
  "card-yajurveda.jpg": yajurvedaImg,
  "card-samaveda.jpg": samavedaImg,
  "card-atharvaveda.jpg": atharvavedaImg,
  "card-samhita.jpg": cardSamhitaImg,
  "card-shrautasutra.jpg": cardShrautaImg,
  "card-grihyasutra.jpg": cardGrihyaImg,
  "card-dharmasutra.jpg": cardDharmasutraImg,
  "card-pratishakhya.jpg": cardPratiImg,
  "card-brahmana.jpg": cardBrahmanaImg,
  "card-aranyaka.jpg": cardAranyakaImg,
  "card-upanishad.jpg": cardUpanishadImg,
  "card-puja.jpg": cardPujaImg,
  "card-yagya-fire.jpg": cardYagyaImg,
  "card-gita.jpg": cardGitaImg,
  "card-ramayana.jpg": cardRamayanaImg,
  "card-mahabharata.jpg": cardMahabharataImg,
  "card-purana.jpg": cardPuranaImg,
  "card-astrology.jpg": cardAstrologyImg,
  "card-vastu.jpg": cardVastuImg,
  "card-samskara.jpg": cardSamskaraImg,
  "banner-altar.png": bannerAltar,
  // Deities
  "deity-shiva.jpg": deityShivaImg,
  "deity-saraswati.jpg": deitySaraswatiImg,
  "deity-brahma.jpg": deityBrahmaImg,
  "deity-vishnu.jpg": deityVishnuImg,
  "deity-trimurti.jpg": deityTrimurtiImg,
  "deity-33-devas.jpg": deity33DevasImg,
  "deity-lakshmi.jpg": deityLakshmiImg,
  "deity-ganesh.jpg": deityGaneshImg,
  "deity-durga.jpg": deityDurgaImg,
  "deity-navagraha.jpg": deityNavagrahaImg,
  "deity-dashavatara.jpg": deityDashavataraImg,
  "deity-panchayatana.jpg": deityPanchayatanaImg,
  // Granular Aliases for specific Shakhas, Granthas & Suktas
  "card-sukta-agni.jpg": cardYagyaImg,
  "card-sukta-gayatri.jpg": deitySaraswatiImg,
  "card-sukta-purusha.jpg": deityVishnuImg,
  "card-sukta-nasadiya.jpg": deityTrimurtiImg,
  "card-sukta-sangathan.jpg": cardSamhitaImg,
  "card-sukta-samgathan.jpg": cardSamhitaImg,
  "card-sukta-mrityunjaya.jpg": deityShivaImg,
  "card-sukta-rudra.jpg": deityShivaImg,
  "card-sukta-vak.jpg": deitySaraswatiImg,
  "card-sukta-hiranyagarbha.jpg": deityBrahmaImg,
  "card-sukta-prithvi.jpg": cardSamhitaImg,
  "card-sukta-soma.jpg": cardSamhitaImg,
  "card-sukta-shanti.jpg": bannerSacredDetails,
  "card-shakala-shakha.jpg": rigvedaImg,
  "card-madhyandina-shakha.jpg": yajurvedaImg,
  "card-kanva-shakha.jpg": yajurvedaImg,
  "card-taittiriya-shakha.jpg": yajurvedaImg,
  "card-kauthuma-shakha.jpg": samavedaImg,
  "card-jaiminiya-shakha.jpg": samavedaImg,
  "card-shaunaka-shakha.jpg": atharvavedaImg,
  "card-paippalada-shakha.jpg": atharvavedaImg,
  "card-grantha-shatapatha.jpg": cardBrahmanaImg,
  "card-grantha-aitareya.jpg": cardBrahmanaImg,
  "card-grantha-chandogya.jpg": cardUpanishadImg,
  "card-grantha-brihadaranyaka.jpg": cardUpanishadImg,
  "card-grantha-isha.jpg": cardUpanishadImg,
  "card-grantha-katha.jpg": cardUpanishadImg,
  "card-grantha-mundaka.jpg": cardUpanishadImg,
  "card-grantha-mandukya.jpg": cardUpanishadImg,
  "card-sulbasutra.jpg": cardShrautaImg,
  "card-shiksha.jpg": cardPratiImg,
  "card-kalpa.jpg": cardShrautaImg,
  "card-vyakarana.jpg": cardSamhitaImg,
  "card-nirukta.jpg": cardSamhitaImg,
  "card-chhanda.jpg": cardPratiImg,
  "card-jyotisha.jpg": cardAstrologyImg,
};

export const CATEGORY_BANNERS = {
  veda: bannerVedasHeritage,
  vedas: bannerVedasHeritage,
  "mantra-stotra": bannerAltar,
  "mantra-stotras": bannerAltar,
  mantra: bannerAltar,
  mantras: bannerAltar,
  stotra: bannerAltar,
  stotram: bannerAltar,
  stotras: bannerAltar,
  puja: bannerFireRitual,
  "puja-vidhi": bannerFireRitual,
  "yagya-sanskar": bannerFireRitual,
  yagya: bannerFireRitual,
  jyotisha: deityNavagrahaImg,
  jyotish: deityNavagrahaImg,
  vedanga: bannerSacredDetails,
  vedangas: bannerSacredDetails,
  upanishad: cardUpanishadImg,
  upanishads: cardUpanishadImg,
  darshana: cardUpanishadImg,
  darshan: cardUpanishadImg,
  purana: cardPuranaImg,
  puranas: cardPuranaImg,
  itihasa: bannerTempleGhat,
  dharma: bannerTempleGhat,
  samskara: bannerFireRitual,
  devata: deityTrimurtiImg,
};

export const SUBJECT_BANNERS = {
  // Vedas
  rigveda: bannerRigveda,
  yajurveda: bannerYajurveda,
  samaveda: bannerSamaveda,
  atharvaveda: bannerAtharvaveda,
  "shukla-yajurveda": bannerYajurveda,
  "krishna-yajurveda": bannerYajurveda,

  // Deities & Mantra-Stotra subcategories
  shiva: deityShivaImg,
  shaiva: deityShivaImg,
  rudrabhisheka: deityShivaImg,
  vishnu: deityVishnuImg,
  devi: deityDurgaImg,
  durga: deityDurgaImg,
  lakshmi: deityLakshmiImg,
  gayatri: deitySaraswatiImg,
  saraswati: deitySaraswatiImg,
  ganesh: deityGaneshImg,
  surya: bannerTempleHero,
  hanuman: cardPujaImg,
  navagraha: deityNavagrahaImg,
  graha: deityNavagrahaImg,
  panchayatana: deityPanchayatanaImg,
  "33-devas": deity33DevasImg,
  brahma: deityBrahmaImg,
  dashavatara: deityDashavataraImg,
  trimurti: deityTrimurtiImg,

  // Puja & Rituals
  shodashopachara: bannerFireRitual,
  agnihotra: bannerFireRitual,
  samskaras: cardSamskaraImg,
  upanayana: cardSamskaraImg,

  // Vedangas
  shiksha: cardPratiImg,
  vyakarana: cardSamhitaImg,
  kalpa: cardShrautaImg,
  chandas: cardPratiImg,
  jyotisha: cardAstrologyImg,

  // All 18 Mahapuranas
  "vishnu-purana": deityVishnuImg,
  "shrimad-bhagavata": deityVishnuImg,
  "bhagavata-purana": deityVishnuImg,
  "shiva-purana": deityShivaImg,
  "markandeya-purana": bannerFireRitual,
  "skanda-purana": bannerKashiGhat,
  "garuda-purana": bannerSacredDetails,
  "brahma-purana": deityBrahmaImg,
  "padma-purana": bannerVedasHeritage,
  "brahmanda-purana": bannerSacredDetails,
  "brahmavaivarta-purana": deityVishnuImg,
  "agni-purana": bannerFireRitual,
  "bhavishya-purana": bannerTempleHero,
  "varaha-purana": deityDashavataraImg,
  "vamana-purana": deityDashavataraImg,
  "kurma-purana": deityDashavataraImg,
  "matsya-purana": deityDashavataraImg,
  "linga-purana": deityShivaImg,
  "narada-purana": bannerSacredDetails,

  // Itihasa
  "valmiki-ramayana": cardRamayanaImg,
  mahabharata: cardMahabharataImg,
  "bhagavad-gita": cardGitaImg,

  // All 11 Principal Upanishads
  "isha-upanishad": cardUpanishadImg,
  "kena-upanishad": cardUpanishadImg,
  "katha-upanishad": cardUpanishadImg,
  "prashna-upanishad": cardUpanishadImg,
  "mundaka-upanishad": cardUpanishadImg,
  "mandukya-upanishad": cardUpanishadImg,
  "taittiriya-upanishad": cardUpanishadImg,
  "aitareya-upanishad": cardUpanishadImg,
  "chandogya-upanishad": cardUpanishadImg,
  "brihadaranyaka-upanishad": cardUpanishadImg,
  "shvetashvatara-upanishad": cardUpanishadImg,
  // Other Upanishads
  "kaushitaki-upanishad": cardUpanishadImg,
  "maitrayaniya-upanishad": cardUpanishadImg,
  "kaivalya-upanishad": cardUpanishadImg,
  "jabala-upanishad": cardUpanishadImg,
  "mahanarayana-upanishad": cardUpanishadImg,

  // Darshana
  yoga: cardUpanishadImg,
  samkhya: cardUpanishadImg,
  nyaya: cardUpanishadImg,
  vaisheshika: bannerSacredDetails,
  mimamsa: bannerFireRitual,
  vedanta: cardUpanishadImg,
};

function resolveSingleImageCandidate(raw) {
  if (!raw || typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (CARD_IMAGES[trimmed]) return CARD_IMAGES[trimmed];
  if (SUBJECT_BANNERS[trimmed.toLowerCase()]) {
    return SUBJECT_BANNERS[trimmed.toLowerCase()];
  }
  const resolved = resolveMediaUrl(trimmed);
  if (/^(https?:\/\/|\/\/|data:|blob:|\/)/i.test(resolved)) {
    return resolved;
  }
  return "";
}

function matchKeywordImage(combinedText = "") {
  const combined = String(combinedText || "").toLowerCase();
  if (!combined.trim()) return "";

  if (combined.includes("संहिता") || combined.includes("samhita")) return cardSamhitaImg;
  if (combined.includes("ब्राह्मण") || combined.includes("brahmana")) return cardBrahmanaImg;
  if (combined.includes("आरण्यक") || combined.includes("aranyaka")) return cardAranyakaImg;
  if (combined.includes("उपनिषद") || combined.includes("upanishad")) return cardUpanishadImg;
  if (combined.includes("श्रौत") || combined.includes("shrauta")) return cardShrautaImg;
  if (combined.includes("गृह्य") || combined.includes("grihya")) return cardGrihyaImg;
  if (combined.includes("धर्म") || combined.includes("dharma") || combined.includes("स्मृति")) {
    return cardDharmasutraImg;
  }
  if (combined.includes("प्रातिशाख्य") || combined.includes("pratishakhya") || combined.includes("शिक्षा")) {
    return cardPratiImg;
  }
  if (
    combined.includes("रुद्र") ||
    combined.includes("शिव") ||
    combined.includes("मृत्युंजय") ||
    combined.includes("shiva") ||
    combined.includes("mrityunjaya") ||
    combined.includes("tryambak") ||
    combined.includes("tandava")
  ) {
    return deityShivaImg;
  }
  if (
    combined.includes("गायत्री") ||
    combined.includes("सरस्वती") ||
    combined.includes("वाक्") ||
    combined.includes("gayatri") ||
    combined.includes("saraswati")
  ) {
    return deitySaraswatiImg;
  }
  if (
    combined.includes("लक्ष्मी") ||
    combined.includes("lakshmi") ||
    combined.includes("kanakadhara") ||
    combined.includes("sri sukta")
  ) {
    return deityLakshmiImg;
  }
  if (
    combined.includes("दुर्गा") ||
    combined.includes("देवी") ||
    combined.includes("शक्ति") ||
    combined.includes("durga") ||
    combined.includes("devi")
  ) {
    return deityDurgaImg;
  }
  if (
    combined.includes("गणेश") ||
    combined.includes("गणपति") ||
    combined.includes("ganesh") ||
    combined.includes("ganapati") ||
    combined.includes("vinayaka")
  ) {
    return deityGaneshImg;
  }
  if (
    combined.includes("पुरुष") ||
    combined.includes("विष्णु") ||
    combined.includes("vishnu") ||
    combined.includes("narayan") ||
    combined.includes("purusha")
  ) {
    return deityVishnuImg;
  }
  if (
    combined.includes("नवग्रह") ||
    combined.includes("navagraha") ||
    combined.includes("सूर्य") ||
    combined.includes("surya") ||
    combined.includes("aditya") ||
    combined.includes("आदित्य")
  ) {
    return deityNavagrahaImg;
  }
  if (
    combined.includes("अग्नि") ||
    combined.includes("हवन") ||
    combined.includes("यज्ञ") ||
    combined.includes("agni") ||
    combined.includes("yagya")
  ) {
    return cardYagyaImg;
  }
  if (
    combined.includes("पूजा") ||
    combined.includes("उपचार") ||
    combined.includes("हनुमान") ||
    combined.includes("hanuman")
  ) {
    return cardPujaImg;
  }
  if (combined.includes("ज्योतिष") || combined.includes("ग्रह")) return cardAstrologyImg;
  if (combined.includes("संस्कार")) return cardSamskaraImg;
  return "";
}

/**
 * Resolve either a single imageKey/URL or an ordered array of candidates.
 * Priority: CARD_IMAGES/SUBJECT_BANNERS -> resolveMediaUrl (/uploads, https://, data:, blob:) -> keyword fallback -> safe fallback.
 */
export function resolveLibraryImage(
  candidateOrList,
  textName = "",
  badge = "",
  fallback = DEFAULT_CARD_FALLBACK
) {
  const candidates = Array.isArray(candidateOrList)
    ? candidateOrList
    : [candidateOrList];

  for (const item of candidates) {
    const resolved = resolveSingleImageCandidate(item);
    if (resolved) return resolved;
  }

  const keywordMatch = matchKeywordImage(`${textName} ${badge}`);
  if (keywordMatch) return keywordMatch;

  return fallback;
}

export function resolveCategoryBannerImage(category = "") {
  const rawLower = String(category || "").trim().toLowerCase();
  const norm = normalizeCategorySlugInput(rawLower);
  return (
    CATEGORY_BANNERS[norm] ||
    CATEGORY_BANNERS[rawLower] ||
    DEFAULT_BANNER_FALLBACK
  );
}

export function resolveSubjectBannerImage(
  subject = "",
  category = "",
  subjectData = null
) {
  // 1. Uploaded or explicit image on subjectData / branch first
  const explicitCandidates = [
    subjectData?.resolvedImageUrl,
    subjectData?.imageKey,
    subjectData?.featuredImage,
  ];
  for (const cand of explicitCandidates) {
    const resolved = resolveSingleImageCandidate(cand);
    if (resolved) return resolved;
  }

  const s = String(subject || "").trim().toLowerCase();
  const c = normalizeCategorySlugInput(category || "");
  const name = `${subjectData?.name || ""} ${subjectData?.enName || ""} ${subjectData?.eyebrow || ""}`.toLowerCase();
  const combined = `${s} ${c} ${name}`;

  // 2. Direct key match in SUBJECT_BANNERS
  if (SUBJECT_BANNERS[s]) {
    return SUBJECT_BANNERS[s];
  }

  // 3. Deity & scripture keyword detection
  if (
    combined.includes("shiva") ||
    combined.includes("शिव") ||
    combined.includes("rudra") ||
    combined.includes("रुद्र") ||
    combined.includes("linga") ||
    combined.includes("लिङ्ग") ||
    combined.includes("mahakaal") ||
    combined.includes("tryambak") ||
    combined.includes("shaiva") ||
    combined.includes("शैव")
  ) {
    return deityShivaImg;
  }

  if (
    combined.includes("vishnu") ||
    combined.includes("विष्णु") ||
    combined.includes("narayan") ||
    combined.includes("नारायण") ||
    combined.includes("bhagavata") ||
    combined.includes("भागवत") ||
    combined.includes("purusha") ||
    combined.includes("पुरुष") ||
    combined.includes("krishna") ||
    combined.includes("कृष्ण")
  ) {
    return deityVishnuImg;
  }

  if (
    combined.includes("durga") ||
    combined.includes("दुर्गा") ||
    combined.includes("devi") ||
    combined.includes("देवी") ||
    combined.includes("shakti") ||
    combined.includes("शक्ति") ||
    combined.includes("saptashati")
  ) {
    return deityDurgaImg;
  }

  if (
    combined.includes("lakshmi") ||
    combined.includes("लक्ष्मी") ||
    combined.includes("sri sukta") ||
    combined.includes("kanakadhara")
  ) {
    return deityLakshmiImg;
  }

  if (
    combined.includes("gayatri") ||
    combined.includes("गायत्री") ||
    combined.includes("saraswati") ||
    combined.includes("सरस्वती") ||
    combined.includes("vak") ||
    combined.includes("वाक्")
  ) {
    return deitySaraswatiImg;
  }

  if (
    combined.includes("ganesh") ||
    combined.includes("गणेश") ||
    combined.includes("vinayaka") ||
    combined.includes("विनायक")
  ) {
    return deityGaneshImg;
  }

  if (
    combined.includes("surya") ||
    combined.includes("सूर्य") ||
    combined.includes("aditya") ||
    combined.includes("आदित्य") ||
    combined.includes("bhaskar") ||
    combined.includes("रवि")
  ) {
    return bannerTempleHero;
  }

  if (
    combined.includes("hanuman") ||
    combined.includes("हनुमान")
  ) {
    return cardPujaImg;
  }

  if (
    combined.includes("navagraha") ||
    combined.includes("नवग्रह") ||
    combined.includes("graha") ||
    combined.includes("ज्योतिष") ||
    combined.includes("jyotisha")
  ) {
    return deityNavagrahaImg;
  }

  if (combined.includes("ramayana") || combined.includes("रामायण") || combined.includes("rama")) {
    return cardRamayanaImg;
  }
  if (combined.includes("gita") || combined.includes("गीता")) {
    return cardGitaImg;
  }
  if (combined.includes("mahabharata") || combined.includes("महाभारत")) {
    return cardMahabharataImg;
  }
  if (combined.includes("upanishad") || combined.includes("उपनिषद") || combined.includes("vedanta")) {
    return cardUpanishadImg;
  }
  if (combined.includes("purana") || combined.includes("पुराण")) {
    return cardPuranaImg;
  }

  // 4. Category fallbacks
  if (["mantra", "stotra", "mantra-stotra"].includes(c)) return bannerAltar;
  if (c === "veda") return bannerVedasHeritage;
  if (c === "puja" || c === "yagya-sanskar" || c === "samskara") return bannerFireRitual;
  if (c === "upanishad" || c === "darshana") return cardUpanishadImg;
  if (c === "jyotisha") return cardAstrologyImg;
  if (c === "vastu") return cardVastuImg;

  return bannerSanctum;
}

/**
 * Loop-safe onError fallback handler for <img> elements.
 */
export function handleImageError(fallback = DEFAULT_CARD_FALLBACK) {
  return (e) => {
    const img = e?.currentTarget;
    if (!img || img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "1";
    img.onerror = null;
    img.src = fallback;
  };
}
