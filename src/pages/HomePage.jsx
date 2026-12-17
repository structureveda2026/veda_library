import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import SEO from "../components/common/SEO.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import HeroSection from "../components/home/HeroSection.jsx";
import FourVedasSection from "../components/home/FourVedasSection.jsx";
import DailyShlokaSection from "../components/home/DailyShlokaSection.jsx";
import PopularMantrasSection from "../components/home/PopularMantrasSection.jsx";
import BrowseLibrarySection from "../components/home/BrowseLibrarySection.jsx";
import RishiDevataSection from "../components/home/RishiDevataSection.jsx";
import WhyTrustUsSection from "../components/home/WhyTrustUsSection.jsx";
import BottomFeatureGrid from "../components/home/BottomFeatureGrid.jsx";
import StickyMobileCta from "../components/home/StickyMobileCta.jsx";

export default function HomePage({ onOpenSearch }) {
  const location = useLocation();
  const { isHindi } = useLanguage();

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
        title={
          isHindi
            ? "वेद लाइब्रेरी — वैदिक ज्ञान एवं मंत्रों का डिजिटल संग्रह | Veda Structure"
            : "Veda Library — Digital Vedic Knowledge | Veda Structure"
        }
        description={
          isHindi
            ? "ऋग्वेद, यजुर्वेद, सामवेद, अथर्ववेद, उपनिषद, वैदिक मंत्र एवं स्तोत्रों का प्रामाणिक डिजिटल संग्रह।"
            : "Explore the timeless wisdom of the Vedas, mantras and ancient knowledge. Rigveda, Yajurveda, Samaveda, Atharvaveda, Upanishads & Vedic Literature."
        }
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

      {/* a. Hero Banner, Search, Quick Chips & Primary CTA */}
      <HeroSection onOpenSearch={onOpenSearch} />

      {/* b. Explore Four Vedas */}
      <FourVedasSection />

      {/* c. Featured Mantra / Mantra of the Day */}
      <DailyShlokaSection />

      {/* d. Popular Mantras & Stotras (6 cards -> individual detail pages) */}
      <PopularMantrasSection />

      {/* e. Browse Library (Tabbed: Vedic Literature | Granth | Topics) */}
      <BrowseLibrarySection />

      {/* f. Explore by Rishi & Devata */}
      <RishiDevataSection />

      {/* g. Why Trust Veda Library */}
      <WhyTrustUsSection />

      {/* h. Newsletter + Recently Added (side by side on desktop) */}
      <BottomFeatureGrid />

      {/* Mobile Sticky Bottom Search / Start Reading Bar */}
      <StickyMobileCta onOpenSearch={onOpenSearch} />
    </div>
  );
}
