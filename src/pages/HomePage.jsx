import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import SEO from "../components/common/SEO.jsx";
import HeroSection from "../components/home/HeroSection.jsx";
import FourVedasSection from "../components/home/FourVedasSection.jsx";
import VedicLiteratureSection from "../components/home/VedicLiteratureSection.jsx";
import DailyShlokaSection from "../components/home/DailyShlokaSection.jsx";
import RishiDevataSection from "../components/home/RishiDevataSection.jsx";
import BottomFeatureGrid from "../components/home/BottomFeatureGrid.jsx";
import ExtendedLibrarySections from "../components/home/ExtendedLibrarySections.jsx";

export default function HomePage({ onOpenSearch }) {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/about") {
      const el = document.getElementById("about");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    }
  }, [location.pathname]);

  const homeSchema = [
    {
      "@type": "WebSite",
      name: "Veda Library",
      alternateName: "वेद लाइब्रेरी — वैदिक ज्ञान परंपरा",
      url: "https://library.vedastructure.com/",
      description:
        "वैदिक एवं भारतीय ज्ञान परंपरा का प्रामाणिक डिजिटल संग्रह। चार वेद, उपनिषद्, पुराण, मंत्र एवं स्तोत्र।",
      inLanguage: ["hi", "en", "sa"],
      potentialAction: {
        "@type": "SearchAction",
        target: "https://library.vedastructure.com/search?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      name: "Veda Library",
      url: "https://library.vedastructure.com/",
      logo: "https://library.vedastructure.com/veda-structure-icon.jpeg",
      description: "वैदिक एवं भारतीय ज्ञान परंपरा का प्रामाणिक डिजिटल संग्रह",
    },
  ];

  return (
    <div className="bg-[#FEF7E7] min-h-screen text-[#3A2A1E]">
      <SEO
        title="Veda Library — Digital Vedic Knowledge | Veda Structure"
        description="Explore the timeless wisdom of the Vedas, mantras and ancient knowledge. Rigveda, Yajurveda, Samaveda, Atharvaveda, Upanishads & Vedic Literature."
        canonical="/"
        schema={homeSchema}
        keywords={[
          "Veda Library",
          "वेद",
          "ऋग्वेद",
          "यजुर्वेद",
          "सामवेद",
          "अथर्ववेद",
          "उपनिषद",
          "वैदिक मंत्र",
          "स्तोत्र",
          "भारतीय ज्ञान परंपरा",
        ]}
      />

      {/* 1. Hero Banner & Search */}
      <HeroSection onOpenSearch={onOpenSearch} />

      {/* 2. Explore Four Vedas */}
      <FourVedasSection />

      {/* 3. Browse by Vedic Literature */}
      <VedicLiteratureSection />

      {/* 4. Featured Mantra */}
      <DailyShlokaSection />

      {/* 5. Explore by Rishi & Devata */}
      <RishiDevataSection />

      {/* 6. Recently Added | Join Veda Library | Quick Links */}
      <BottomFeatureGrid />

      {/* 7. Merged & Restyled Existing Library Sections */}
      <ExtendedLibrarySections />
    </div>
  );
}
