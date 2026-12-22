import React, { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

export const TRANSLATIONS = {
  nav: {
    home: { en: "Home", hi: "होम", hinglish: "Home" },
    explore: { en: "Explore", hi: "वेद ज्ञान", hinglish: "Ved Gyan" },
    grantha: { en: "Grantha", hi: "ग्रंथ संग्रह", hinglish: "Granth Sangrah" },
    mantraStotra: { en: "Mantra & Stotra", hi: "मंत्र एवं स्तोत्र", hinglish: "Mantra aur Stotra" },
    articles: { en: "Blogs & Articles", hi: "शास्त्रीय आलेख", hinglish: "Blogs aur Alekh" },
    topics: { en: "Topics", hi: "प्रमुख विषय", hinglish: "Pramukh Vishay" },
    research: { en: "Research", hi: "अनुसंधान", hinglish: "Research" },
    searchPrompt: { en: "Search library...", hi: "पुस्तकालय में खोजें...", hinglish: "Library mein khojen..." }
  },
  actions: {
    previous: { en: "Previous", hi: "पिछला", hinglish: "Pichhla" },
    next: { en: "Next", hi: "अगला", hinglish: "Agla" },
    page: { en: "Page", hi: "पृष्ठ", hinglish: "Page" },
    of: { en: "/", hi: "/", hinglish: "/" },
    jumpToVerse: { en: "Jump to verse", hi: "श्लोक या पृष्ठ", hinglish: "Shloka ya Page" },
    go: { en: "Go", hi: "जाएँ", hinglish: "Jao" },
    back: { en: "Back", hi: "पीछे जाएं", hinglish: "Peeche Jao" },
    search: { en: "Search", hi: "खोजें", hinglish: "Khojen" },
    clearTag: { en: "Clear Tag", hi: "टैग हटाएं", hinglish: "Tag Hatayen" },
    showAll: { en: "Show All", hi: "समस्त देखें", hinglish: "Sab Dikhao" },
    resetFilter: { en: "Reset Filter", hi: "फ़िल्टर रीसेट करें", hinglish: "Filter Reset Karo" },
    save: { en: "Bookmark", hi: "सहेजें", hinglish: "Save Karo" },
    saved: { en: "Saved", hi: "सहेजा गया", hinglish: "Save Ho Gaya" },
    focusMode: { en: "Focus Mode", hi: "ध्यान मोड", hinglish: "Focus Mode" },
    normalMode: { en: "Normal View", hi: "सामान्य दृश्य", hinglish: "Normal View" }
  },
  footer: {
    exploreHeading: { en: "Explore", hi: "ज्ञान शाखाएँ", hinglish: "Gyan Shakhaen" },
    quickLinks: { en: "Quick Links", hi: "महत्वपूर्ण कड़ियाँ", hinglish: "Quick Links" },
    categories: { en: "Featured Disciplines", hi: "प्रमुख विषय", hinglish: "Pramukh Vishay" },
    rights: { en: "All rights reserved.", hi: "सर्वाधिकार सुरक्षित।", hinglish: "All Rights Reserved" },
    subtitle: {
      en: "Digital preservation and presentation of Vedic & traditional knowledge.",
      hi: "भारतीय वैदिक एवं शास्त्रीय ज्ञान परंपरा का प्रामाणिक डिजिटल संग्रह।",
      hinglish: "Bhartiya Vedic aur Shastriya Gyan Parampara ka Digital Sangrah."
    },
    quickSearch: { en: "Quick Search Library", hi: "पुस्तकालय खोजें", hinglish: "Library Khojen" },
    verifiedCorpus: { en: "100% Source-Verified Sanskrit Corpus", hi: "१००% प्रामाणिक संस्कृत एवं वैदिक मूल स्रोत", hinglish: "Source-Verified Sanskrit Corpus" },
    canonicalStructure: { en: "Original text first, with pada-patha", hi: "पद-पाठ एवं शास्त्रीय संरचना आधारित", hinglish: "Original text pehle, pada-patha ke saath" },
    digitalHeritage: { en: "Open Digital Heritage for Practitioners & Scholars", hi: "साधकों व शोधार्थियों हेतु मुक्त डिजिटल धरोहर", hinglish: "Open Digital Heritage" }
  },
  home: {
    bannerPrompt: {
      hi: "Read in English?",
      en: "हिन्दी में पढ़ें?",
    },
    bannerSwitch: {
      hi: "Switch to English",
      en: "हिन्दी चुनें",
    },
    bannerDismiss: {
      hi: "बंद करें",
      en: "Dismiss",
    },
    startReading: {
      hi: "पढ़ना शुरू करें",
      en: "Start Reading",
    },
    contact: {
      hi: "संपर्क",
      en: "Contact",
    },
    heroTitle: {
      hi: "वेद लाइब्रेरी",
      en: "Veda Library",
    },
    heroSubtitle: {
      hi: "डिजिटल वैदिक ज्ञान संग्रह",
      en: "Digital Vedic Knowledge",
    },
    heroMotto: {
      hi: "वेदाः सर्वज्ञानस्य आधारः ॥",
      en: "वेदाः सर्वज्ञानस्य आधारः ॥",
    },
    heroDesc: {
      hi: "वेद और उपनिषद् पढ़ें या मंत्र और लेख खोजें।",
      en: "Read the Vedas and Upanishads, or browse mantras and articles.",
    },
    heroSearchPlaceholder: {
      hi: "मंत्र, सूक्त, ऋषि खोजें (जैसे गायत्री, ऋग्वेद, अग्नि)…",
      en: "Search mantra, sukta, rishi (e.g. Gayatri, Rigveda, Agni)…",
    },
    searchBtn: {
      hi: "खोजें",
      en: "Search",
    },
    popularSearches: {
      hi: "लोकप्रिय खोज",
      en: "Popular Searches",
    },
    instantMatches: {
      hi: "त्वरित परिणाम",
      en: "Instant Matches",
    },
    searching: {
      hi: "खोज रहे हैं…",
      en: "Searching…",
    },
    viewAllResults: {
      hi: "सभी परिणाम देखें",
      en: "View all results",
    },
    noInstantMatches: {
      hi: "कोई त्वरित परिणाम नहीं मिला। सभी ग्रंथों में खोजने के लिए Enter दबाएँ।",
      en: "No instant matches found. Press Enter or Search to browse all scriptures.",
    },
    fourVedasHeading: {
      hi: "चतुर्वेद अन्वेषण",
      en: "Explore Four Vedas",
    },
    exploreBtn: {
      hi: "पढ़ें",
      en: "Explore",
    },
    readMoreBtn: {
      hi: "अधिक पढ़ें",
      en: "Read More",
    },
    viewAllBtn: {
      hi: "सभी देखें",
      en: "View All",
    },
    featuredMantraHeading: {
      hi: "आज का प्रमुख मंत्र",
      en: "Mantra of the Day",
    },
    featuredMantraBadge: {
      hi: "दैनिक स्वाध्याय",
      en: "Daily Study",
    },
    audioLabel: {
      hi: "श्रवण करें",
      en: "Listen",
    },
    pauseLabel: {
      hi: "रोकें",
      en: "Pause",
    },
    copyLabel: {
      hi: "कॉपी",
      en: "Copy",
    },
    copiedLabel: {
      hi: "कॉपी हुआ",
      en: "Copied",
    },
    shareLabel: {
      hi: "साझा करें",
      en: "Share",
    },
    popularMantrasHeading: {
      hi: "प्रमुख मंत्र एवं स्तोत्र",
      en: "Popular Mantras & Stotras",
    },
    browseLibraryHeading: {
      hi: "पुस्तकालय अन्वेषण",
      en: "Browse Library",
    },
    tabVedicLit: {
      hi: "वैदिक वाङ्मय",
      en: "Vedic Literature",
    },
    tabGranth: {
      hi: "प्रमुख ग्रंथ",
      en: "Granth",
    },
    tabTopics: {
      hi: "प्रमुख विषय",
      en: "Topics",
    },
    rishiDevataHeading: {
      hi: "ऋषि एवं देवता के अनुसार खोजें",
      en: "Explore by Rishi & Devata",
    },
    whyTrustHeading: {
      hi: "हमारी प्रामाणिकता",
      en: "Why Trust Veda Library",
    },
    newsletterHeading: {
      hi: "वेद लाइब्रेरी से जुड़ें",
      en: "Join Veda Library",
    },
    newsletterPromise: {
      hi: "हर सप्ताह एक मंत्र, अर्थ सहित: सीधे आपके इनबॉक्स में।",
      en: "One mantra every week, with meaning: straight to your inbox.",
    },
    newsletterPlaceholder: {
      hi: "अपना ईमेल लिखें…",
      en: "Enter your email…",
    },
    subscribeBtn: {
      hi: "सदस्य बनें",
      en: "Subscribe Now",
    },
    subscribeSuccess: {
      hi: "धन्यवाद! साप्ताहिक मंत्र के लिए पंजीकरण सफल हुआ।",
      en: "Subscribed! You will receive weekly mantras with meaning.",
    },
    subscribeError: {
      hi: "कृपया सही ईमेल पता दर्ज करें।",
      en: "Please enter a valid email address.",
    },
    recentlyAddedHeading: {
      hi: "नवीनतम संकलन",
      en: "Recently Added",
    },
  },
};

const LANG_PREF_KEY = "veda_lang_pref";
const LANG_BANNER_DISMISSED_KEY = "veda_lang_banner_dismissed";
const LANG_BANNER_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

function detectInitialLanguage() {
  try {
    const saved =
      localStorage.getItem(LANG_PREF_KEY) ||
      localStorage.getItem("veda_language");
    if (saved === "hi" || saved === "en") return saved;
    if (typeof navigator !== "undefined" && navigator.language) {
      return navigator.language.toLowerCase().startsWith("hi") ? "hi" : "en";
    }
  } catch {}
  return "hi";
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(detectInitialLanguage);
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [showLanguageBanner, setShowLanguageBanner] = useState(() => {
    try {
      const raw = localStorage.getItem(LANG_BANNER_DISMISSED_KEY);
      if (!raw) return true;
      const ts = Number(raw);
      if (!Number.isFinite(ts) || Date.now() - ts > LANG_BANNER_TTL_MS) {
        return true;
      }
      return false;
    } catch {
      return true;
    }
  });

  const persistLanguage = (lang) => {
    const valid = lang === "en" ? "en" : "hi";
    setLanguageState(valid);
    try {
      localStorage.setItem(LANG_PREF_KEY, valid);
      localStorage.setItem("veda_language", valid);
      localStorage.setItem("veda_language_chosen", "true");
    } catch {}
    return valid;
  };

  const setLanguage = (nextLang) => {
    persistLanguage(nextLang);
  };

  const dismissLanguageBanner = () => {
    setShowLanguageBanner(false);
    try {
      localStorage.setItem(LANG_BANNER_DISMISSED_KEY, String(Date.now()));
      if (!localStorage.getItem(LANG_PREF_KEY)) {
        localStorage.setItem(LANG_PREF_KEY, language);
      }
    } catch {}
  };

  const selectLanguage = (selectedLang) => {
    persistLanguage(selectedLang);
    setIsLanguageModalOpen(false);
  };

  const skipLanguageSelection = () => {
    persistLanguage("hi");
    setIsLanguageModalOpen(false);
  };

  useEffect(() => {
    try {
      if (typeof document !== "undefined") {
        document.documentElement.lang = language === "hi" ? "hi" : "en";
      }
    } catch {}
  }, [language]);

  useEffect(() => {
    const handleStorage = (e) => {
      if (
        (e.key === LANG_PREF_KEY || e.key === "veda_language") &&
        (e.newValue === "hi" || e.newValue === "en")
      ) {
        setLanguageState(e.newValue);
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const toggleLanguage = () => {
    setLanguageState((prev) => {
      const next = prev === "hi" ? "en" : "hi";
      try {
        localStorage.setItem(LANG_PREF_KEY, next);
        localStorage.setItem("veda_language", next);
      } catch {}
      return next;
    });
  };

  /**
   * Helper translation lookup:
   * t("nav.home") or t("actions.next", "Next")
   */
  const t = (path, fallback = "") => {
    if (!path) return fallback;
    const parts = path.split(".");
    let current = TRANSLATIONS;
    for (const part of parts) {
      if (current && typeof current === "object" && part in current) {
        current = current[part];
      } else {
        return fallback || path;
      }
    }
    if (current && typeof current === "object" && language in current) {
      return current[language];
    }
    return fallback || (typeof current === "string" ? current : path);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        isLanguageModalOpen,
        setIsLanguageModalOpen,
        showLanguageBanner,
        dismissLanguageBanner,
        selectLanguage,
        skipLanguageSelection,
        isHindi: language === "hi",
        isEnglish: language === "en",
        isHinglish: language === "hinglish",
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    // Graceful fallback if used outside Provider
    return {
      language: "hi",
      setLanguage: () => {},
      toggleLanguage: () => {},
      isLanguageModalOpen: false,
      setIsLanguageModalOpen: () => {},
      showLanguageBanner: false,
      dismissLanguageBanner: () => {},
      selectLanguage: () => {},
      isHindi: true,
      isEnglish: false,
      isHinglish: false,
      t: (path, fallback = "") => fallback || path,
    };
  }
  return context;
}

export default LanguageContext;
