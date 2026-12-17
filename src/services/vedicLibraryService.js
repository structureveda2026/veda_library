const loadVedaTree = () => import("../data/vedaHierarchyTree.js");
const loadCategoryTemplates = () => import("../data/categoryTemplatesData.js");

const loadVedicMantras = () => import("../data/vedicMantrasData.js");
const loadMantraStotra = () => import("../data/mantraStotraData.js");

const RESOLVED_ENV_API_URL =
  (typeof import.meta !== "undefined" &&
    import.meta.env &&
    import.meta.env.VITE_API_URL) ||
  (typeof process !== "undefined" &&
    process.env &&
    process.env.VITE_API_URL) ||
  "";

export const API_BASE_URL = String(
  RESOLVED_ENV_API_URL || "https://api.vedastructure.com/api"
)
  .trim()
  .replace(/\/+$/, "");

export function resolveMediaUrl(urlOrKey, baseUrl = API_BASE_URL) {
  if (!urlOrKey || typeof urlOrKey !== "string") return "";
  const trimmed = urlOrKey.trim().replace(/\\/g, "/");
  if (!trimmed) return "";
  if (/^(https?:\/\/|\/\/|data:|blob:)/i.test(trimmed)) {
    return trimmed;
  }
  if (/^\/?uploads\//i.test(trimmed)) {
    const origin = String(baseUrl || API_BASE_URL)
      .trim()
      .replace(/\/+$/, "")
      .replace(/\/api$/i, "");
    return `${origin}/${trimmed.replace(/^\/+/, "")}`;
  }
  return trimmed;
}

function toBiText(value, fallbackEn = "", fallbackHi = "") {
  if (value && typeof value === "object") {
    const en = value.en ?? value.textEn ?? value.hi ?? value.textHi ?? fallbackEn;
    const hi = value.hi ?? value.textHi ?? value.en ?? value.textEn ?? fallbackHi;
    return {
      en: en != null ? String(en) : fallbackEn,
      hi: hi != null ? String(hi) : fallbackHi,
    };
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    return {
      en: trimmed || fallbackEn,
      hi: trimmed || fallbackHi,
    };
  }
  return {
    en: fallbackEn,
    hi: fallbackHi,
  };
}

export function normalizeCategorySlugInput(categorySlug = "mantra-stotra") {
  if (!categorySlug) return "mantra-stotra";
  const s = String(categorySlug).trim().toLowerCase();
  if (!s) return "mantra-stotra";

  // Known plural and variant aliases mapped to canonical slugs
  if (s === "mantras") return "mantra";
  if (s === "stotram" || s === "stotras") return "stotra";
  if (s === "sukti" || s === "suktis" || s === "suktas" || s === "sukta") return "sukti";
  if (s === "mantra-stotra" || s === "mantra-stotras" || s === "mantras-stotras") return "mantra-stotra";
  if (s === "vedas") return "veda";
  if (s === "samhitas") return "samhita";
  if (s === "upanishads") return "upanishad";
  if (s === "puranas") return "purana";
  if (s === "darshanas" || s === "darshan") return "darshana";
  if (s === "samskaras" || s === "16-samskaras") return "samskara";
  if (s === "aartis") return "aarti";
  if (s === "chalisas") return "chalisa";
  if (s === "kavachs" || s === "kavacha" || s === "kavachas") return "kavach";
  if (s === "stutis") return "stuti";

  // Return the string as-is if it's not a known alias (e.g. "stuti", "kavach", "aarti")
  return s;
}

export function normalizeLibraryBranch(branch) {
  if (!branch || typeof branch !== "object") return null;
  const imageKey = branch.imageKey || branch.featuredImage || "";
  const stats =
    branch.stats ||
    (typeof branch.itemCount === "number" ? `${branch.itemCount} Items` : "");
  const categorySlug = branch.categorySlug || "mantra-stotra";
  return {
    ...branch,
    id: branch.id || branch.slug,
    slug: branch.slug || branch.id,
    categorySlug,
    name: branch.name || branch.enName || branch.slug || "",
    enName: branch.enName || branch.name || branch.slug || "",
    desc: branch.desc || branch.enDesc || "",
    enDesc: branch.enDesc || branch.desc || "",
    stats,
    enStats: branch.enStats || translateStatsToEn(stats) || stats,
    badge:
      branch.badge ||
      (categorySlug === "stotra"
        ? "स्तोत्र"
        : categorySlug === "mantra"
          ? "मंत्र"
          : categorySlug === "sukti"
            ? "सूक्त"
            : "मंत्र व स्तोत्र"),
    deity: branch.deity || branch.enName || branch.name || "",
    imageKey,
    resolvedImageUrl: resolveMediaUrl(imageKey),
  };
}

export function normalizeMantraStotraItem(raw) {
  if (!raw || typeof raw !== "object") return null;

  const rawType = String(raw.type || raw.categorySlug || raw.category || "mantra").trim().toLowerCase();
  const type = normalizeCategorySlugInput(rawType || "mantra");
  const categorySlug = raw.categorySlug || type;
  const category = raw.category || (type === "stotra" ? "stotra" : type === "sukti" ? "sukti" : "vedic-mantra");

  const categoryLabel = raw.categoryLabel
    ? toBiText(raw.categoryLabel)
    : type === "stotra"
      ? { en: "Stotra Sangrah", hi: "स्तोत्र संग्रह" }
      : type === "sukti"
        ? { en: "Vedic Sukti", hi: "वैदिक सूक्त" }
        : { en: "Vedic Mantra", hi: "वैदिक महामंत्र" };

  const deity =
    raw.deity && typeof raw.deity === "object"
      ? toBiText(raw.deity, "Vedic Deity", "वैदिक देवता")
      : {
          en: raw.deity || raw.deityHi || "Vedic Deity",
          hi: raw.deityHi || raw.deity || "वैदिक देवता",
        };

  const title =
    raw.title && typeof raw.title === "object"
      ? toBiText(raw.title, raw.slug || "", raw.slug || "")
      : {
          en: raw.title || raw.titleHi || raw.slug || "",
          hi: raw.titleHi || raw.title || raw.slug || "",
        };

  const subtitle =
    raw.subtitle && typeof raw.subtitle === "object"
      ? toBiText(raw.subtitle, raw.sourceRef || "", raw.sourceRef || "")
      : {
          en: raw.subtitle || raw.subtitleHi || raw.sourceRef || "",
          hi: raw.subtitleHi || raw.subtitle || raw.sourceRef || "",
        };

  const excerpt =
    raw.excerpt && typeof raw.excerpt === "object"
      ? toBiText(raw.excerpt)
      : {
          en: raw.englishTranslation || subtitle.en || "",
          hi: raw.hindiTranslation || subtitle.hi || "",
        };

  const rawFeaturedImage =
    raw.featuredImage || raw.imageKey || raw.branch?.imageKey || "";
  const resolvedFeaturedImage = resolveMediaUrl(rawFeaturedImage);

  const verses = Array.isArray(raw.verses)
    ? raw.verses.map((v, idx) => ({
        verseNo: v?.verseNo ?? idx + 1,
        sanskrit: v?.sanskrit || "",
        transliteration: v?.transliteration || "",
        meaningHi: v?.meaningHi || v?.hindiTranslation || "",
        meaningEn: v?.meaningEn || v?.englishTranslation || "",
        meaningHinglish: v?.meaningHinglish || v?.hinglishTranslation || "",
      }))
    : [];

  const keyVerse = {
    sanskrit: raw.keyVerse?.sanskrit || raw.sanskrit || verses[0]?.sanskrit || "",
    transliteration:
      raw.keyVerse?.transliteration ||
      raw.transliteration ||
      verses[0]?.transliteration ||
      "",
    meaningHi:
      raw.keyVerse?.meaningHi ||
      raw.hindiTranslation ||
      verses[0]?.meaningHi ||
      "",
    meaningEn:
      raw.keyVerse?.meaningEn ||
      raw.englishTranslation ||
      verses[0]?.meaningEn ||
      "",
  };

  const hinglishTranslation =
    raw.hinglishTranslation ||
    raw.keyVerse?.meaningHinglish ||
    verses[0]?.meaningHinglish ||
    "";

  const rawCanon = raw.canonAnga || {};
  const canonAnga = {
    rishi: toBiText(rawCanon.rishi ?? raw.rishi),
    chhandas: toBiText(rawCanon.chhandas ?? raw.chhandas),
    devata: toBiText(
      rawCanon.devata ?? (typeof raw.deity === "string" ? raw.deity : raw.deity?.en),
      deity.en,
      deity.hi
    ),
    beejam: toBiText(rawCanon.beejam),
    shakti: toBiText(rawCanon.shakti),
    keelakam: toBiText(rawCanon.keelakam),
  };

  const rawVidhi = raw.vidhi || {};
  const hasVidhiValues =
    raw.vidhi &&
    typeof raw.vidhi === "object" &&
    Object.values(raw.vidhi).some((val) => {
      if (val == null) return false;
      if (typeof val === "object") {
        return Object.values(val).some(
          (inner) => inner != null && String(inner).trim() !== ""
        );
      }
      return String(val).trim() !== "";
    });
  const hasVidhi = Boolean(
    hasVidhiValues || (raw.count != null && String(raw.count).trim() !== "")
  );
  const vidhi = hasVidhi
    ? {
        bestDay: toBiText(rawVidhi.bestDay),
        muhurat: toBiText(rawVidhi.muhurat),
        direction: toBiText(rawVidhi.direction),
        asana: toBiText(rawVidhi.asana),
        mala: toBiText(rawVidhi.mala),
        sankhya: toBiText(rawVidhi.sankhya ?? raw.count),
        samagri: toBiText(rawVidhi.samagri),
      }
    : null;

  const benefits = Array.isArray(raw.benefits)
    ? raw.benefits.map((b) => ({
        category: toBiText(b?.category, "Spiritual", "आध्यात्मिक"),
        text:
          b?.text && typeof b.text === "object"
            ? toBiText(b.text)
            : {
                hi: b?.textHi || b?.text || b?.textEn || "",
                en: b?.textEn || b?.text || b?.textHi || "",
              },
      }))
    : [];

  const normalizedBranch = raw.branch ? normalizeLibraryBranch(raw.branch) : null;

  return {
    ...raw,
    id: raw.id || raw.slug,
    slug: raw.slug || raw.id,
    type,
    categorySlug,
    category,
    categoryLabel,
    deity,
    title,
    subtitle,
    excerpt,
    sourceRef: raw.sourceRef || "",
    count:
      raw.count ||
      (typeof rawVidhi.sankhya === "string"
        ? rawVidhi.sankhya
        : rawVidhi.sankhya?.en || rawVidhi.sankhya?.hi || ""),
    featuredImage: rawFeaturedImage,
    resolvedFeaturedImage,
    sanskrit: keyVerse.sanskrit,
    transliteration: keyVerse.transliteration,
    hindiTranslation: keyVerse.meaningHi,
    englishTranslation: keyVerse.meaningEn,
    hinglishTranslation,
    keyVerse,
    verses,
    canonAnga,
    vidhi,
    benefits,
    astrologicalRemedy: raw.astrologicalRemedy || "",
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    readTime: raw.readTime || (verses.length > 5 ? "8 min read" : "5 min read"),
    viewsCount: typeof raw.viewsCount === "number" ? raw.viewsCount : 0,
    branchId: raw.branchId || normalizedBranch?.id || null,
    branchSlug: raw.branchSlug || normalizedBranch?.slug || null,
    branch: normalizedBranch,
    audioUrl: raw.audioUrl ? resolveMediaUrl(raw.audioUrl) : "",
    isFeatured: Boolean(raw.isFeatured),
    orderIndex: raw.orderIndex ?? 0,
    status: raw.status || "ACTIVE",
    isLibraryMantraStotra: true,
  };
}

/**
 * Helper to fetch with timeout and JSON parsing
 */
async function fetchWithTimeout(url, options = {}, timeoutMs = 4000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

const PRIEST_MAP = {
  "होतृ (Hotri)": "Hotri (Invoking Priest)",
  "होतृ": "Hotri (Invoking Priest)",
  "अध्वर्यु (Adhvaryu)": "Adhvaryu (Officiating Priest)",
  "अध्वर्यु": "Adhvaryu (Officiating Priest)",
  "उद्गातृ (Udgatri)": "Udgatri (Chanting Priest)",
  "उद्गातृ": "Udgatri (Chanting Priest)",
  "ब्रह्मा (Brahma)": "Brahma (Supreme Overseer Priest)",
  "ब्रह्मा": "Brahma (Supreme Overseer Priest)",
};

const AUTHOR_TRANSLATIONS = {
  "महर्षि याज्ञवल्क्य": "Maharshi Yajnavalkya",
  "याज्ञवल्क्य परंपरा": "Yajnavalkya Tradition",
  "तित्तिरि ऋषि": "Rishi Tittiri",
  "तित्तिरि परंपरा": "Tittiri Tradition",
  "ऋषि तित्तिरि": "Rishi Tittiri",
  "कृष्ण यजुर्वेद": "Krishna Yajurveda Tradition",
  "शुक्ल यजुर्वेद": "Shukla Yajurveda Tradition",
  "कठ ऋषि": "Rishi Katha",
  "महीदास ऐतरेय": "Mahidasa Aitareya",
  "कौषीतकि ऋषि": "Kaushitaki Rishi",
  "ऋषि गोपथ": "Rishi Gopatha",
  "महर्षि शाकल्य": "Maharshi Shakalya",
  "प्रस्थानत्रयी": "Prasthanatrayi",
  "यम-नचिकेता संवाद": "Yama-Nachiketa Dialogue",
  "महर्षि श्वेताश्वतर": "Maharshi Shvetashvatara",
  "महर्षि बौधायन": "Maharshi Baudhayana",
  "वैदिक परंपरा": "Vedic Tradition",
  "अंगिरा-शौनक": "Angiras-Shaunaka Tradition",
  "महर्षि पिप्पलाद": "Maharshi Pippalada",
};

const GRANTHA_NAME_TRANSLATIONS = {
  "ऐतरेय ब्राह्मण": "Aitareya Brahmana",
  "कौषीतकि ब्राह्मण (शांखायन)": "Kaushitaki Brahmana (Shankhayana)",
  "कौषीतकि ब्राह्मण": "Kaushitaki Brahmana",
  "ऐतरेय आरण्यक": "Aitareya Aranyaka",
  "ऐतरेयोपनिषद": "Aitareya Upanishad",
  "शतपथ ब्राह्मण": "Shatapatha Brahmana",
  "तैत्तिरीय ब्राह्मण": "Taittiriya Brahmana",
  "तैत्तिरीय आरण्यक": "Taittiriya Aranyaka",
  "बृहदारण्यक उपनिषद": "Brihadaranyaka Upanishad",
  "ईशावास्योपनिषद": "Isha Upanishad",
  "कठोपनिषद": "Katha Upanishad",
  "ताण्ड्य महाब्राह्मण (पंचविंश)": "Tandya Mahabrahmana (Panchavimsha)",
  "षड्विंश ब्राह्मण": "Shadvimsha Brahmana",
  "सामविधान ब्राह्मण": "Samavidhana Brahmana",
  "छान्दोग्य उपनिषद": "Chandogya Upanishad",
  "केनोपनिषद": "Kena Upanishad",
  "गोपथ ब्राह्मण": "Gopatha Brahmana",
  "मुण्डक उपनिषद": "Mundaka Upanishad",
  "माण्डूक्य उपनिषद": "Mandukya Upanishad",
  "प्रश्नोपनिषद": "Prashna Upanishad",
};

const GRANTHA_DESC_TRANSLATIONS = {
  "सोमयाग, राज्याभिषेक एवं अग्निहोत्र विधान।": "Soma sacrifice, royal consecration (Rajasuya), and Agnihotra rituals.",
  "यज्ञ-विधान एवं वैदिक कर्मकांड।": "Ritual ordinances and Vedic ceremonial procedures.",
  "महाव्रत एवं प्राणविद्या का दार्शनिक निरूपण।": "Philosophical exposition of the Mahavrata rite and Prana-vidya.",
  "महावाक्य 'प्रज्ञानं ब्रह्म' (चेतना ही ब्रह्म है)।": "Source of the Mahavakya 'Prajnanam Brahma' (Consciousness is Brahman).",
  "१४ काण्ड, १०० प्रपाठक — सबसे विशाल ब्राह्मण ग्रंथ।": "14 Kandas, 100 Prapathakas — The most monumental of all Vedic Brahmanas.",
  "नक्षत्रेष्टि, सौत्रामणी एवं अश्वमेध विधान।": "Nakshatreshti, Sautramani and Ashvamedha sacrificial procedures.",
  "१० प्रपाठक — ब्रह्मयज्ञ एवं प्राणोपासना।": "10 Prapathakas — Brahma-yajna meditation and sacred inward worship.",
  "महावाक्य 'अहं ब्रह्मास्मि' (मैं ही ब्रह्म हूँ)।": "Source of the profound Mahavakya 'Aham Brahmasmi' (I am Brahman).",
  "त्यागपूर्वक भोग का सनातन सिद्धांत।": "The eternal principle of joyful renunciation ('Tena tyaktena bhunjitha').",
  "यम और नचिकेता का आत्मविद्या संवाद।": "Dialogue on the immortality of the Self between Yama and Nachiketa.",
  "विशाल साम वैदिक याग विधान।": "Comprehensive ritual exposition of Saman chants in solemn sacrifices.",
  "अद्भुत शांति कर्म एवं अनुष्ठान।": "Extraordinary expiatory rites, omens, and auspicious peace rituals.",
  "सामगानों के प्रायश्चित्त व फल।": "Spiritual merits, fruits, and penances associated with Saman melodies.",
  "महावाक्य 'तत्त्वमसि' एवं ओंकार उद्गीथ उपासना।": "The Mahavakya 'Tat Tvam Asi' and profound meditation on Omkara Udgitha.",
  "परम ब्रह्म एवं आत्मज्ञान का उपदेश।": "Instruction on the unconditioned nature of the Supreme Brahman.",
  "अथर्ववेद का एकमात्र उपलब्ध प्रामाणिक ब्राह्मण ग्रंथ।": "The sole surviving authoritative Brahmana scripture of Atharvaveda.",
  "राष्ट्रीय आदर्श वाक्य 'सत्यमेव जयते' का मूल स्रोत।": "Primordial source of India's national motto 'Satyameva Jayate'.",
  "महावाक्य 'अयमात्मा ब्रह्म' एवं ओंकार की चार अवस्थाएँ।": "The Mahavakya 'Ayam Atma Brahma' and the 4 states of consciousness in AUM.",
  "महर्षि पिप्पलाद से ६ मुनियों के दार्शनिक प्रश्न।": "Six profound existential questions answered by Sage Pippalada.",
};

const TEXT_TITLE_TRANSLATIONS = {
  "१. अग्नि सूक्त (मण्डल १, सूक्त १)": "Agni Sukta (Mandala 1, Sukta 1)",
  "२. गायत्री महामंत्र (मण्डल ३, सूक्त ६२)": "Gayatri Mantra (Mandala 3, Sukta 62)",
  "२. गायत्री महामंत्र (मण्डल ३, सूक्त ६२.१०)": "Gayatri Mantra (Mandala 3, Sukta 62.10)",
  "३. महामृत्युंजय मंत्र (मण्डल ७, सूक्त ५९)": "Mahamrityunjaya Mantra (Mandala 7, Sukta 59)",
  "३. महामृत्युंजय मंत्र (मण्डल ७, सूक्त ५९.१२)": "Mahamrityunjaya Mantra (Mandala 7, Sukta 59.12)",
  "४. पुरुष सूक्त (मण्डल १०, सूक्त ९०)": "Purusha Sukta (Mandala 10, Sukta 90)",
  "५. नासदीय सूक्त (मण्डल १०, सूक्त १२९)": "Nasadiya Sukta (Mandala 10, Sukta 129)",
  "६. संगठन सूक्त (मण्डल १०, सूक्त १९१)": "Sangathan Sukta (Mandala 10, Sukta 191)",
  "१. दर्शपूर्णमास याग (अध्याय १ - इषे त्वोर्जे त्वा...)": "Adhyaya 1: Darshapurnamasa Yagya",
  "२. रुद्राध्याय / शतरुद्रिय (अध्याय १६ - नमस्ते रुद्र मन्यव...)": "Adhyaya 16: Sri Rudram / Shatarudriya",
  "३. शिवसंकल्प सूक्त (अध्याय ३४ - तन्मे मनः शिवसंकल्पमस्तु)": "Adhyaya 34: Shiva Sankalpa Sukta",
  "४. ईशावास्योपनिषद (अध्याय ४० - ईशा वास्यमिदं सर्वं...)": "Adhyaya 40: Isha Upanishad",
  "५. तैत्तिरीय संहिता (कृष्ण यजुर्वेद काण्ड १)": "Taittiriya Samhita (Kanda 1)",
  "१. आग्नेय काण्ड (अग्न आ याहि वीतये...)": "Purvarchika: Agneya Parva",
  "२. ऐन्द्र पर्व (त्वमग्ने यज्ञानां...)": "Purvarchika: Aindra Parva",
  "३. पवमान काण्ड (उच्चा ते जातमन्धसो...)": "Uttararchika: Pavamana Kanda",
  "१. मेधा जनन सूक्त (काण्ड १, सूक्त १ - ये त्रिषप्ताः परियन्ति...)": "Kanda 1: Medhajanana / Trisapta Sukta",
  "२. भूमि सूक्त / पृथ्वी सूक्त (काण्ड १२, सूक्त १ - माता भूमिः पुत्रोऽहं...)": "Kanda 12: Bhumi Sukta (Earth Anthem)",
  "३. विश्व शांति सूक्त (काण्ड १९, सूक्त ९ - द्यौः शान्तिरन्तरिक्षं...)": "Kanda 19: Vishva Shanti Sukta",
};

const TEXT_DESC_TRANSLATIONS = {
  "ऋग्वेद का प्रथम मंगलाचरण सूक्त (९ ऋचाएँ)": "Opening invocation of the Rigveda (9 verses in Gayatri metre).",
  "वेदमाता गायत्री — सविता देव के परम तेज की उपासना": "Vedamata Gayatri — Meditation on the solar splendor of Savitr.",
  "वेदमाता गायत्री — बुद्धि व तेज की प्रार्थना": "Vedamata Gayatri — Meditation on the solar splendor of Savitr.",
  "संजीवनी महामंत्र — मृत्युंजय शिव की उपासना": "Sanjeevani Mahamantra — Revering Shiva to transcend mortality.",
  "संजीवनी महामंत्र — अकाल मृत्यु व भवभय नाशक": "Sanjeevani Mahamantra — Revering Shiva to transcend mortality.",
  "ब्रह्माण्ड के विराट् पुरुष का स्वरूप व सृष्टि रचना": "Cosmic vision of the Universal Being and creation.",
  "विराट् पुरुष व सृष्टि का ब्रह्माण्डीय विज्ञान (१६ ऋचाएँ)": "Cosmic vision of the Universal Being and creation (16 verses).",
  "सृष्टि उत्पत्ति का ब्रह्माण्डीय चिंतन": "Profound cosmological contemplation on the origin of existence.",
  "सृष्टि उत्पत्ति का दार्शनिक चिंतन (७ ऋचाएँ)": "Profound cosmological contemplation on the origin of existence (7 verses).",
  "विश्व बंधुत्व एवं सामाजिक समरसता का अमर संदेश": "Immortal hymn of universal unity, concord, and collective purpose.",
  "सामूहिक सद्भाव व विश्व बंधुत्व का सूक्त (४ ऋचाएँ)": "Immortal hymn of universal unity, concord, and collective purpose (4 verses).",
  "यजुर्वेद का प्रथम अध्याय व मंगलाचरण": "First chapter of Yajurveda — Rites for new and full moon oblations.",
  "रुद्राभिषेक का मूल आधार (६६ मंत्र)": "The fountainhead of Rudrabhisheka revering the cosmic form of Rudra (66 mantras).",
  "रुद्राध्याय का मूल आधार (६६ मंत्र)": "The fountainhead of Rudrabhisheka revering the cosmic form of Rudra (66 mantras).",
  "मन की पवित्रता और दिव्य संकल्प (६ मंत्र)": "Hymn on pristine mental resolve and auspicious consciousness (6 mantras).",
  "कर्मयोग एवं आत्मज्ञान का शिरोमणि ग्रंथ (१८ मंत्र)": "Supreme revelation of Karma Yoga and Self-knowledge (18 mantras).",
  "दर्शपूर्णमास एवं सोमयाग विधि": "Foundational ceremonies and Soma rituals of Krishna Yajurveda.",
  "सामवेद का प्रथम सामगान मंगलाचरण": "Opening musical chant of Samaveda invoking Lord Agni.",
  "इन्द्र व अग्नि स्तुति सामगान": "Musical chants of Indra and Agni for spiritual vigor.",
  "पवमान सोम का दिव्य सामगान": "Sacred melodies celebrating spiritual bliss and immortality.",
  "वाचस्पति देव द्वारा बुद्धि व मेधा संवर्धन": "Invocation to the Lord of Speech for wisdom and intellect.",
  "विश्व का प्रथम पर्यावरण व मातृभूमि राष्ट्रगान": "The world's earliest ecological anthem celebrating Mother Earth.",
  "समस्त लोकों एवं प्रकृति में शांति की वैश्विक प्रार्थना": "Global prayer for cosmic, terrestrial, and spiritual peace.",
};

function translateStatsToEn(statsStr) {
  if (!statsStr || typeof statsStr !== "string") return statsStr;
  const devanagariNums = {
    "०": "0", "१": "1", "२": "2", "३": "3", "४": "4",
    "५": "5", "६": "6", "७": "7", "८": "8", "९": "9",
  };
  let en = statsStr.replace(/[०-९]/g, (d) => devanagariNums[d] || d);
  return en
    .replace(/मण्डल/g, "Mandalas")
    .replace(/सूक्त/g, "Suktas")
    .replace(/ऋचाएँ|ऋचा/g, "Verses")
    .replace(/मंत्र|मन्त्र/g, "Verses")
    .replace(/काण्ड/g, "Kandas")
    .replace(/अध्याय/g, "Chapters")
    .replace(/अनुवाक/g, "Anuvakas")
    .replace(/प्रपाठक/g, "Prapathakas")
    .replace(/ब्राह्मण ग्रंथ|ब्राह्मण/g, "Brahmanas")
    .replace(/आरण्यक ग्रंथ|आरण्यक/g, "Aranyakas")
    .replace(/उपनिषद ग्रंथ|उपनिषद/g, "Upanishads")
    .replace(/शाखाएँ|शाखा/g, "Recensions")
    .replace(/मुख्य/g, "Major")
    .replace(/अक्षर/g, "Syllables")
    .replace(/छंद/g, "Metre");
}

let _treeModCache = null;
const localNodesList = [];
function ensureLocalNodes(treeMod) {
  if (_treeModCache) return _treeModCache;
  _treeModCache = treeMod;
  const collectNodes = (n) => {
    if (!n) return;
    localNodesList.push(n);
    if (n.children) n.children.forEach(collectNodes);
  };
  collectNodes(treeMod.VEDA_HIERARCHY_TREE);
  return treeMod;
}

function findMatchingLocalTreeNode(remoteNode) {
  if (!remoteNode) return null;
  if (remoteNode.id) {
    const res = _treeModCache?.findNodeById(remoteNode.id);
    if (res && res.node) return res.node;
  }
  if (remoteNode.slug) {
    const res = _treeModCache?.findNodeById(remoteNode.slug);
    if (res && res.node) return res.node;
  }
  if (remoteNode.mantraId) {
    const res = _treeModCache?.findNodeById(remoteNode.mantraId);
    if (res && res.node) return res.node;
  }
  if (remoteNode.enName) {
    const byEn = localNodesList.find(
      (n) => n.enName && n.enName.trim().toLowerCase() === remoteNode.enName.trim().toLowerCase()
    );
    if (byEn) return byEn;
  }
  if (remoteNode.name) {
    const byName = localNodesList.find((n) => n.name && n.name.trim() === remoteNode.name.trim());
    if (byName) return byName;
  }
  const rNorm = (remoteNode.name || "")
    .replace(/^[०-९0-9a-zA-Z\.\s\-\–\—\(\)ivx\.]+/i, "")
    .replace(/[\(\)\—\–\-\:\,\.\s]/g, "");
  if (rNorm.length >= 3) {
    const bySub = localNodesList.find((n) => {
      if (n.id === "root") return false;
      const lNorm = (n.name || "")
        .replace(/^[०-९0-9a-zA-Z\.\s\-\–\—\(\)ivx\.]+/i, "")
        .replace(/[\(\)\—\–\-\:\,\.\s]/g, "");
      return lNorm.length >= 3 && (rNorm.includes(lNorm) || lNorm.includes(rNorm));
    });
    if (bySub) return bySub;
  }
  return null;
}

function mergeTreeNode(remoteNode) {
  if (!remoteNode) return remoteNode;
  const localMatch = findMatchingLocalTreeNode(remoteNode);

  const merged = {
    ...remoteNode,
    enName: remoteNode.enName || localMatch?.enName,
    enDesc: remoteNode.enDesc || localMatch?.enDesc || TEXT_DESC_TRANSLATIONS[remoteNode.desc],
    enStats:
      remoteNode.enStats ||
      (remoteNode.nodeType === "MANDALA"
        ? translateStatsToEn(remoteNode.stats)
        : localMatch?.enStats || translateStatsToEn(remoteNode.stats)),
    enPriest: remoteNode.enPriest || localMatch?.enPriest || PRIEST_MAP[remoteNode.priest],
    priest: remoteNode.priest || localMatch?.priest,
    badge: remoteNode.badge || localMatch?.badge,
  };

  const remoteChildren = Array.isArray(remoteNode.children)
    ? remoteNode.children
    : [];
  merged.children = remoteChildren.map((child) => mergeTreeNode(child));

  return merged;
}

function mergeAvailableTexts(remoteTexts, fallbackTexts) {
  return remoteTexts.map((remote, idx) => {
    let match = fallbackTexts.find(
      (f) =>
        (remote.mantraId && f.mantraId === remote.mantraId) ||
        (remote.slug && f.slug === remote.slug)
    );

    let treeMatch = null;
    if (remote.mantraId) {
      const res = _treeModCache?.findNodeById(remote.mantraId);
      if (res && res.node) treeMatch = res.node;
    }

    const enTitle =
      remote.enTitle ||
      TEXT_TITLE_TRANSLATIONS[remote.title] ||
      treeMatch?.enName ||
      match?.enTitle ||
      fallbackTexts[idx]?.enTitle;

    const enDesc =
      remote.enDesc ||
      TEXT_DESC_TRANSLATIONS[remote.desc] ||
      treeMatch?.enDesc ||
      match?.enDesc ||
      fallbackTexts[idx]?.enDesc;

    return {
      ...remote,
      enTitle,
      enDesc,
    };
  });
}

function mergeRelatedGranthas(remoteGranthas, fallbackGranthas) {
  return remoteGranthas.map((remote, idx) => {
    const match =
      fallbackGranthas.find(
        (f) =>
          (remote.slug && f.slug === remote.slug) ||
          (remote.name &&
            f.name &&
            (remote.name === f.name ||
              remote.name.includes(f.name) ||
              f.name.includes(remote.name)))
      ) || fallbackGranthas[idx];

    const enName =
      remote.enName ||
      GRANTHA_NAME_TRANSLATIONS[remote.name] ||
      match?.enName ||
      remote.name;

    const enAuthor =
      remote.enAuthor ||
      AUTHOR_TRANSLATIONS[remote.author] ||
      match?.enAuthor ||
      (remote.author ? remote.author : undefined);

    const enDesc =
      remote.enDesc ||
      GRANTHA_DESC_TRANSLATIONS[remote.desc] ||
      match?.enDesc ||
      (match?.desc ? match.enDesc : undefined);

    const enType = remote.enType || match?.enType;

    return {
      ...remote,
      enName,
      enAuthor,
      enDesc,
      enType,
    };
  });
}

export const VedicLibraryService = {
  async getLibrarySections() {
    const fallbackSections = [
      { id: "section-mantra", slug: "mantra", label: "Mantras", labelHi: "मंत्र", path: "/mantras" },
      { id: "section-stotra", slug: "stotra", label: "Stotras", labelHi: "स्तोत्र", path: "/stotras" },
    ];
    try {
      const result = await fetchWithTimeout(`${API_BASE_URL}/library/sections`);
      if (result?.success && Array.isArray(result?.data) && result.data.length > 0) {
        return result.data;
      }
    } catch {
      // Keep built-in navigation available when the API is offline.
    }
    return fallbackSections;
  },

  async getMantraStotraTypes() {
    try {
      const result = await fetchWithTimeout(`${API_BASE_URL}/library/mantra-stotras/types`);
      const types = result?.data?.types;
      if (result?.success && Array.isArray(types)) {
        return [...new Set(types.map(normalizeCategorySlugInput))];
      }
    } catch {
      // Keep built-in navigation available when the API is offline.
    }
    return ["mantra", "stotra", "sukti"];
  },
  /** Fetch Veda records from the backend; Veda pages do not use frontend seed data. */
  async getVedas() {
    const endpoints = [
      `${API_BASE_URL}/library/vedas`,
      `${API_BASE_URL}/vedas`,
    ];

    for (const url of endpoints) {
      try {
        const result = await fetchWithTimeout(url);
        if (result?.success && Array.isArray(result.data)) {
          return {
            vedas: result.data,
            isLive: true,
          };
        }
      } catch (err) {
        // Fallback
      }
    }

    return { vedas: [], isLive: false };
  },

  /**
   * Fetch Veda by Slug with its complete tree & metadata from backend (with offline fallback)
   */
  async getVedaBySlug(slug = "rigveda") {
    if (!slug) return null;

    const endpoints = [
      `${API_BASE_URL}/library/vedas/${slug}`,
      `${API_BASE_URL}/vedas/${slug}`,
    ];

    for (const url of endpoints) {
      try {
        const result = await fetchWithTimeout(url);
        if (result && result.success && result.data) {
          const vedaData = result.data;
          const isCoreVeda = ["rigveda", "yajurveda", "samaveda", "atharvaveda"].includes(slug);
          let SUBJECTS_DATA = {};
          if (!isCoreVeda) {
            const [tplMod, treeMod] = await Promise.all([loadCategoryTemplates(), loadVedaTree()]);
            SUBJECTS_DATA = tplMod.SUBJECTS_DATA || {};
            ensureLocalNodes(treeMod);
          }
          const key = `veda/${slug}`;
          const fallbackSubject = isCoreVeda
            ? {}
            : SUBJECTS_DATA[key] || SUBJECTS_DATA[slug] || SUBJECTS_DATA["veda/rigveda"];
          const resolveList = (value, fallback = []) =>
            isCoreVeda
              ? Array.isArray(value) ? value : []
              : Array.isArray(value) && value.length > 0 ? value : fallback || [];

          // Merge availableTexts
          const remoteTexts = resolveList(vedaData.availableTexts, fallbackSubject.availableTexts);
          const mergedTexts = isCoreVeda
            ? remoteTexts
            : mergeAvailableTexts(remoteTexts, fallbackSubject.availableTexts || []);

          // Merge relatedGranthas
          const remoteGranthas = resolveList(vedaData.relatedGranthas, fallbackSubject.relatedGranthas);
          const mergedGranthas = isCoreVeda
            ? remoteGranthas
            : mergeRelatedGranthas(remoteGranthas, fallbackSubject.relatedGranthas || []);

          // Merge backend data with any missing UI fields from fallback
          const mergedSubject = {
            ...fallbackSubject,
            name: vedaData.name || fallbackSubject.name,
            enName: vedaData.enName || fallbackSubject.enName,
            eyebrow: vedaData.eyebrow || fallbackSubject.eyebrow,
            intro: vedaData.intro || fallbackSubject.intro,
            overviewText: vedaData.overviewText || fallbackSubject.overviewText,
            desc: vedaData.desc || fallbackSubject.desc,
            stats: vedaData.stats || (isCoreVeda ? "" : fallbackSubject.stats),
            priest: vedaData.priest || fallbackSubject.priest,
            badge: vedaData.badge || fallbackSubject.badge,
            quickInfo: vedaData.quickInfo || fallbackSubject.quickInfo,
            rishis: resolveList(vedaData.rishis, fallbackSubject.rishis),
            deities: resolveList(vedaData.deities, fallbackSubject.deities),
            devatas: resolveList(
              isCoreVeda
                ? Array.isArray(vedaData.devatas) && vedaData.devatas.length > 0
                  ? vedaData.devatas
                  : vedaData.deities
                : vedaData.deities?.length
                  ? vedaData.deities
                  : vedaData.devatas,
              fallbackSubject.devatas,
            ),
            availableTexts: mergedTexts,
            relatedGranthas: mergedGranthas,
          };

          const rawTree = Array.isArray(vedaData.tree) ? vedaData.tree : [];
          const localRootMatch = isCoreVeda ? null : findMatchingLocalTreeNode({
            id: vedaData.id || slug,
            slug,
          });
          const mergedChildren = rawTree.map((node) => isCoreVeda ? node : mergeTreeNode(node));

          // Hierarchical tree
          const treeNode = {
            id: vedaData.id || slug,
            slug: vedaData.slug || slug,
            name: vedaData.name || localRootMatch?.name,
            enName: vedaData.enName || localRootMatch?.enName,
            desc: vedaData.desc || localRootMatch?.desc,
            enDesc: vedaData.enDesc || localRootMatch?.enDesc,
            stats: vedaData.stats || (isCoreVeda ? "" : localRootMatch?.stats),
            enStats: isCoreVeda ? vedaData.enStats : vedaData.enStats || localRootMatch?.enStats || translateStatsToEn(vedaData.stats),
            priest: vedaData.priest || localRootMatch?.priest,
            enPriest: isCoreVeda ? vedaData.enPriest : vedaData.enPriest || localRootMatch?.enPriest || PRIEST_MAP[vedaData.priest],
            badge: vedaData.badge || localRootMatch?.badge,
            children: mergedChildren,
          };

          return {
            subjectData: mergedSubject,
            treeNode,
            isLive: true,
          };
        }
      } catch (err) {
        // Fallback
      }
    }

    if (["rigveda", "yajurveda", "samaveda", "atharvaveda"].includes(slug)) return null;

    // Keep local fallback for non-Veda scripture categories.
    const [tplMod, treeMod] = await Promise.all([loadCategoryTemplates(), loadVedaTree()]);
    const SUBJECTS_DATA = tplMod.SUBJECTS_DATA || {};
    const { VEDA_HIERARCHY_TREE } = ensureLocalNodes(treeMod);
    const key = `veda/${slug}`;
    const subjectData =
      SUBJECTS_DATA[key] ||
      SUBJECTS_DATA[slug] ||
      (slug === "rigveda" ? SUBJECTS_DATA["veda/rigveda"] : null);
    const treeNode =
      VEDA_HIERARCHY_TREE.children.find((v) => v.id === slug || v.slug === slug) ||
      (slug === "rigveda" ? VEDA_HIERARCHY_TREE.children[0] : null);

    if (!subjectData && !treeNode) {
      return null;
    }

    return {
      subjectData,
      treeNode,
      isLive: false,
    };
  },

  /** Fetch a Veda section and its live mantra records. */
  async getNodeById(nodeId) {
    if (!nodeId) return null;

    const encodedId = encodeURIComponent(nodeId);
    for (const url of [
      `${API_BASE_URL}/library/nodes/${encodedId}`,
      `${API_BASE_URL}/nodes/${encodedId}`,
    ]) {
      try {
        const result = await fetchWithTimeout(url);
        if (result?.success && result.data) return result.data;
      } catch {
        // Try the legacy endpoint path.
      }
    }
    return null;
  },

  /**
   * Fetch single Mantra by ID from backend (with offline fallback)
   */
  async getMantraById(mantraId = "rv-1-1-1", { apiOnly = false } = {}) {
    if (!mantraId) return null;

    const endpoints = [
      `${API_BASE_URL}/library/mantras/${mantraId}`,
      `${API_BASE_URL}/mantras/${mantraId}`,
    ];

    for (const url of endpoints) {
      try {
        const result = await fetchWithTimeout(url);
        if (result && result.success && result.data) {
          const liveMantra = result.data;
          return {
            mantra: {
              ...liveMantra,
              padapatha: liveMantra.padapatha || [],
              chapterMantraIds: liveMantra.chapterMantraIds || [],
              siblings: liveMantra.siblings || [],
            },
            isLive: true,
          };
        }
      } catch (err) {
        // Fallback
      }
    }

    // Legacy Veda URLs are verse references, while complete Suktas are stored
    // as grouped records whose ID is based on the hierarchy node.
    const legacyId = String(mantraId).match(/^(rv|yv|sv|av)-(\d+(?:-\d+){1,3})$/i);
    if (apiOnly && legacyId) {
      const vedaId = ({ rv: "rigveda", yv: "yajurveda", sv: "samaveda", av: "atharvaveda" })[legacyId[1].toLowerCase()];
      const reference = legacyId[2].replace(/-/g, ".");
      const result = await this.searchMantras({ query: reference, vedaId, limit: 100, apiOnly: true });
      const grouped = result.mantras?.find((item) =>
        item.mantraNumber === reference || item.verses?.some((verse) => verse.mantraNumber === reference),
      );
      if (grouped) {
        return {
          mantra: { ...grouped, padapatha: grouped.padapatha || [], chapterMantraIds: grouped.chapterMantraIds || [], siblings: grouped.siblings || [] },
          isLive: true,
        };
      }
    }

    if (apiOnly) return { mantra: null, isLive: false };

    // Local fallback for non-Veda reader routes.
    const { getMantraById, ALL_VEDIC_MANTRAS } = await loadVedicMantras();
    const localMantra = getMantraById(mantraId) || ALL_VEDIC_MANTRAS[0];
    return {
      mantra: localMantra,
      isLive: false,
    };
  },

  /**
   * Search Mantras (with offline fallback)
   */
  async searchMantras(params = {}) {
    const { query = "", vedaId = "all", page = 1, limit = 50, apiOnly = false } = params;

    const queryParams = new URLSearchParams();
    if (query) queryParams.append("search", query);
    if (vedaId && vedaId !== "all") queryParams.append("vedaId", vedaId);
    if (page) queryParams.append("page", String(page));
    if (limit) queryParams.append("limit", String(limit));

    const endpoints = [
      `${API_BASE_URL}/library/mantras?${queryParams.toString()}`,
      `${API_BASE_URL}/mantras?${queryParams.toString()}`,
    ];

    for (const url of endpoints) {
      try {
        const result = await fetchWithTimeout(url);
        if (result && result.success && result.data && Array.isArray(result.data.mantras)) {
          return {
            mantras: result.data.mantras,
            pagination: result.data.pagination,
            isLive: true,
          };
        }
      } catch (err) {
        // Fallback
      }
    }

    if (apiOnly) {
      return { mantras: [], pagination: { total: 0, page, limit, totalPages: 0 }, isLive: false };
    }

    // Local fallback search for non-Veda search flows.
    const { ALL_VEDIC_MANTRAS } = await loadVedicMantras();
    const filtered = ALL_VEDIC_MANTRAS.filter((m) => {
      if (vedaId !== "all" && m.vedaId !== vedaId) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase().trim();
      return (
        (m.id && m.id.toLowerCase().includes(q)) ||
        (m.textName && m.textName.toLowerCase().includes(q)) ||
        (m.sectionRef && m.sectionRef.toLowerCase().includes(q)) ||
        (m.sanskrit && m.sanskrit.toLowerCase().includes(q)) ||
        (m.hindiTranslation && m.hindiTranslation.toLowerCase().includes(q)) ||
        (m.englishTranslation && m.englishTranslation.toLowerCase().includes(q)) ||
        (m.hinglishTranslation && m.hinglishTranslation.toLowerCase().includes(q)) ||
        (m.rishi && m.rishi.toLowerCase().includes(q)) ||
        (m.devata && m.devata.toLowerCase().includes(q))
      );
    });

    return {
      mantras: filtered,
      pagination: {
        total: filtered.length,
        page: 1,
        limit: filtered.length,
        totalPages: 1,
      },
      isLive: false,
    };
  },

  API_BASE_URL,
  resolveMediaUrl,
  normalizeCategorySlugInput,
  normalizeLibraryBranch,
  normalizeMantraStotraItem,

  /**
   * Fetch library subcategory branches for mantra / stotra / mantra-stotra (with offline fallback)
   */
  async getLibraryBranches(categorySlug = "mantra-stotra", params = {}) {
    const normalizedCat = normalizeCategorySlugInput(categorySlug);
    const queryParams = new URLSearchParams();
    if (params.type && params.type !== "all") {
      queryParams.append("type", params.type);
    }
    const qs = queryParams.toString();
    const url = `${API_BASE_URL}/library/categories/${encodeURIComponent(normalizedCat)}/subcategories${qs ? `?${qs}` : ""}`;

    try {
      const result = await fetchWithTimeout(url);
      if (result && result.success && Array.isArray(result.data)) {
        return {
          branches: result.data.map(normalizeLibraryBranch).filter(Boolean),
          isLive: true,
        };
      }
    } catch {
      // Fallback to local static data when API is unreachable
    }

    const { CATEGORIES_DATA } = await loadCategoryTemplates();
    const isMantraStotra = ["mantra", "stotra", "mantra-stotra"].includes(normalizedCat);
    const fallbackList =
      CATEGORIES_DATA[normalizedCat]?.subCategories ||
      (isMantraStotra ? CATEGORIES_DATA["mantra-stotra"]?.subCategories : []) ||
      [];
    const filteredFallback = params.type && params.type !== "all"
      ? fallbackList.filter(
          (b) => !b.categorySlug || b.categorySlug === params.type || normalizedCat === params.type
        )
      : fallbackList;

    return {
      branches: filteredFallback.map(normalizeLibraryBranch).filter(Boolean),
      isLive: false,
    };
  },

  /**
   * Fetch single branch with its active LibraryMantraStotra items (with offline fallback)
   */
  async getBranchWithItems(categorySlug = "mantra-stotra", slug) {
    if (!slug) {
      return { branch: null, items: [], isLive: false };
    }
    const normalizedCat = normalizeCategorySlugInput(categorySlug);
    const url = `${API_BASE_URL}/library/categories/${encodeURIComponent(normalizedCat)}/subcategories/${encodeURIComponent(slug)}`;

    try {
      const result = await fetchWithTimeout(url);
      if (result && result.success && result.data) {
        const rawBranch = result.data.branch || (result.data.slug ? result.data : null);
        const rawItems = Array.isArray(result.data.items) ? result.data.items : [];
        return {
          branch: normalizeLibraryBranch(rawBranch),
          items: rawItems.map(normalizeMantraStotraItem).filter(Boolean),
          isLive: true,
        };
      }
    } catch {
      // Fallback to local static data when API is unreachable
    }

    const { CATEGORIES_DATA } = await loadCategoryTemplates();
    const isMantraStotra = ["mantra", "stotra", "mantra-stotra"].includes(normalizedCat);
    const catSubs =
      CATEGORIES_DATA[normalizedCat]?.subCategories ||
      (isMantraStotra ? CATEGORIES_DATA["mantra-stotra"]?.subCategories : []) ||
      [];
    const matchedSub =
      catSubs.find(
        (b) => (b.slug || b.id || "").toLowerCase() === String(slug).toLowerCase()
      ) || null;

    const { MANTRAS_STOTRAS_LIST } = await loadMantraStotra();
    const normalizedSlug = String(slug).toLowerCase();
    const normalizedItems = MANTRAS_STOTRAS_LIST.map(normalizeMantraStotraItem)
      .filter(Boolean)
      .filter((item) => {
        if (
          (normalizedCat === "mantra" || normalizedCat === "stotra") &&
          item.type !== normalizedCat
        ) {
          return false;
        }
        const haystack = `${item.slug} ${item.deity?.en || ""} ${item.deity?.hi || ""} ${(item.tags || []).join(" ")}`.toLowerCase();
        if (haystack.includes(normalizedSlug)) return true;
        if (
          normalizedSlug === "devi" &&
          (haystack.includes("lakshmi") || haystack.includes("durga") || haystack.includes("saraswati"))
        ) {
          return true;
        }
        if (normalizedSlug === "surya" && haystack.includes("aditya")) {
          return true;
        }
        if (normalizedSlug === "shiva" && haystack.includes("tryambaka")) {
          return true;
        }
        return false;
      });

    return {
      branch: matchedSub ? normalizeLibraryBranch(matchedSub) : null,
      items: normalizedItems,
      isLive: false,
    };
  },

  /**
   * Fetch filtered Mantra & Stotra items from backend (with offline fallback)
   */
  async getMantraStotras(params = {}) {
    const {
      type,
      branchId,
      branchSlug,
      deity,
      featured,
      search,
      page,
      limit,
    } = params;

    const queryParams = new URLSearchParams();
    if (type && type !== "all") queryParams.append("type", type);
    if (branchId && branchId !== "all") queryParams.append("branchId", String(branchId));
    if (branchSlug && branchSlug !== "all") queryParams.append("branchSlug", String(branchSlug));
    if (deity && deity !== "all") queryParams.append("deity", String(deity));
    if (featured === true || featured === "true") queryParams.append("featured", "true");
    if (search && String(search).trim()) queryParams.append("search", String(search).trim());
    if (page) queryParams.append("page", String(page));
    if (limit) queryParams.append("limit", String(limit));

    const qs = queryParams.toString();
    const url = `${API_BASE_URL}/library/mantra-stotras${qs ? `?${qs}` : ""}`;

    try {
      const result = await fetchWithTimeout(url);
      if (result && result.success && result.data) {
        const rawItems = Array.isArray(result.data.items)
          ? result.data.items
          : Array.isArray(result.data)
            ? result.data
            : [];
        const normalizedItems = rawItems
          .map(normalizeMantraStotraItem)
          .filter(Boolean);
        const pagination = result.data.pagination || {
          total: normalizedItems.length,
          page: Number(page || 1),
          limit: Number(limit || normalizedItems.length || 20),
          pages: 1,
        };
        return {
          items: normalizedItems,
          pagination,
          isLive: true,
        };
      }
    } catch {
      // Fallback to local static data when API is unreachable
    }

    const { MANTRAS_STOTRAS_LIST } = await loadMantraStotra();
    let filtered = MANTRAS_STOTRAS_LIST.map(normalizeMantraStotraItem).filter(Boolean);
    if (type && type !== "all") {
      filtered = filtered.filter((item) => item.type === type);
    }
    if (branchId && branchId !== "all") {
      const bid = String(branchId).toLowerCase();
      filtered = filtered.filter(
        (item) => String(item.branchId || "").toLowerCase() === bid
      );
    }
    if (branchSlug && branchSlug !== "all") {
      const bs = String(branchSlug).toLowerCase();
      filtered = filtered.filter((item) => {
        const haystack = `${item.branchSlug || ""} ${item.slug} ${item.deity?.en || ""} ${item.deity?.hi || ""} ${(item.tags || []).join(" ")}`.toLowerCase();
        return haystack.includes(bs);
      });
    }
    if (deity && deity !== "all") {
      const dq = String(deity).toLowerCase();
      filtered = filtered.filter((item) => {
        const dText = `${item.deity?.en || ""} ${item.deity?.hi || ""}`.toLowerCase();
        return dText.includes(dq);
      });
    }
    if (featured === true || featured === "true") {
      filtered = filtered.filter((item) => Boolean(item.isFeatured));
    }
    if (search && String(search).trim()) {
      const sq = String(search).trim().toLowerCase();
      filtered = filtered.filter((item) => {
        const combined = `${item.title?.en || ""} ${item.title?.hi || ""} ${item.subtitle?.en || ""} ${item.subtitle?.hi || ""} ${item.deity?.en || ""} ${item.deity?.hi || ""} ${(item.tags || []).join(" ")} ${item.keyVerse?.sanskrit || ""} ${item.keyVerse?.meaningHi || ""} ${item.keyVerse?.meaningEn || ""} ${item.hinglishTranslation || ""} ${item.keyVerse?.transliteration || ""}`.toLowerCase();
        return combined.includes(sq);
      });
    }

    const total = filtered.length;
    const pageNum = Math.max(1, Number(page || 1));
    const limitNum = Math.max(1, Number(limit || total || 20));
    const sliced = filtered.slice((pageNum - 1) * limitNum, pageNum * limitNum);

    return {
      items: sliced,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.max(1, Math.ceil(total / limitNum)),
      },
      isLive: false,
    };
  },

  /**
   * Fetch single Mantra / Stotra detail item by id or slug (with offline fallback)
   */
  async getMantraStotraBySlug(idOrSlug) {
    if (!idOrSlug) return { item: null, isLive: false };

    const url = `${API_BASE_URL}/library/mantra-stotras/${encodeURIComponent(idOrSlug)}`;
    try {
      const result = await fetchWithTimeout(url);
      if (result && result.success && result.data) {
        const rawItem = result.data.item || result.data;
        return {
          item: normalizeMantraStotraItem(rawItem),
          isLive: true,
        };
      }
    } catch {
      // Fallback to local static data when API is unreachable
    }

    const { getMantraBySlug: getStaticMantraBySlug } = await loadMantraStotra();
    const local = getStaticMantraBySlug(idOrSlug);
    return {
      item: local ? normalizeMantraStotraItem(local) : null,
      isLive: false,
    };
  },
};

export default VedicLibraryService;
