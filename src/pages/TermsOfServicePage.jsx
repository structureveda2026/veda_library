import React, { useState } from "react";
import { AlertTriangle, Award, BookOpen, Check, Copy, FileText, Scale, ShieldAlert, GraduationCap, Quote } from "lucide-react";
import bannerAltarImg from "../assets/images/library/banners/banner-altar.jpg";
import SEO from "../components/common/SEO.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import PolicyLayout, { Bullets, Callout, InfoGrid, P } from "../components/legal/PolicyLayout.jsx";

const CITATION =
  'Veda Library Editorial Board. "[Text/Mantra Title]". Veda Structure Digital Archive. Retrieved from https://library.vedastructure.com/texts/[text-slug] (Accessed: [Date]).';

function CitationBox({ label, copyLabel, copiedLabel }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CITATION);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <div className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-ink-900)] text-[#FDEFD2] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[12px] font-bold uppercase tracking-wide text-[#8A5A00]">{label}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full bg-[var(--veda-gold-500)] text-[var(--veda-ink-900)] text-[13px] font-bold cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
      <code className="mt-3 block font-mono text-[13.5px] leading-relaxed break-words whitespace-pre-wrap">{CITATION}</code>
      <span className="sr-only" aria-live="polite">{copied ? copiedLabel : ""}</span>
    </div>
  );
}

export default function TermsOfServicePage() {
  const { isHindi } = useLanguage();
  const t = (hi, en) => (isHindi ? hi : en);

  const termsSchema = [
    {
      "@type": "WebPage",
      name: "Terms of Service — वेद पुस्तकालय नियम एवं शर्तें",
      url: "https://library.vedastructure.com/terms",
      description:
        "वेद लाइब्रेरी की सेवा शर्तें: वैदिक ग्रंथों का शैक्षणिक उपयोग, बौद्धिक संपदा अधिकार, अकादमिक उद्धरण नीति और आचार संहिता।",
      inLanguage: ["hi", "en", "sa"],
      publisher: {
        "@type": "Organization",
        name: "Veda Library",
        url: "https://library.vedastructure.com/",
        logo: "https://library.vedastructure.com/veda-structure-icon.jpeg",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "होम (Home)", item: "https://library.vedastructure.com/" },
        { "@type": "ListItem", position: 2, name: "नियम एवं शर्तें (Terms of Service)", item: "https://library.vedastructure.com/terms" },
      ],
    },
  ];

  const sections = [
    {
      id: "acceptance",
      icon: BookOpen,
      title: t("स्वीकृति एवं उपयोग का उद्देश्य", "Acceptance & permitted use"),
      content: (
        <P>
          {t(
            "वेद पुस्तकालय (Veda Library) पर उपलब्ध समस्त सामग्री—वेद संहिताएं, ब्राह्मण, आरण्यक, उपनिषद, वेदांग, पुराण, रामायण, महाभारत, सूत्र, स्तोत्र एवं मंत्र—का उपयोग केवल व्यक्तिगत स्वाध्याय, शोध, अध्यापन एवं ज्ञान संवर्धन हेतु अनुमत है।",
            "By accessing Veda Library, you agree to comply with these terms. All scriptures—Samhitas, Brahmanas, Aranyakas, Upanishads, Vedangas, Puranas, Itihasas, and Mantras—are provided for personal study, spiritual practice, academic research, and non-commercial educational enrichment.",
          )}
        </P>
      ),
    },
    {
      id: "intellectual-property",
      icon: Award,
      title: t("बौद्धिक संपदा एवं सार्वजनिक धरोहर", "Intellectual property & public domain"),
      content: (
        <InfoGrid
          cols={2}
          items={[
            {
              kicker: t("क. मूल संस्कृत", "A. Original Sanskrit"),
              title: t("मूल संस्कृत श्लोक एवं मंत्र — सार्वजनिक धरोहर", "Original Sanskrit texts — public domain"),
              text: t(
                "समस्त प्राचीन वैदिक एवं शास्त्रीय संस्कृत मूल पाठ सार्वभौमिक मानव धरोहर (Public Domain) हैं। इन पर किसी भी व्यक्ति या संस्था का अनन्य कॉपीराइट नहीं है।",
                "The original Sanskrit verses, mantras and scriptures belong to everyone. They are in the public domain and no one owns them.",
              ),
            },
            {
              kicker: t("ख. आधुनिक कार्य", "B. Modern work"),
              title: t("अनुवाद, भाष्य एवं आलेख — CC BY-NC 4.0", "Translations, annotations & articles — CC BY-NC 4.0"),
              text: t(
                "वेद पुस्तकालय के विद्वानों, संपादकों एवं योगदानकर्ताओं द्वारा तैयार किए गए आधुनिक हिंदी/अंग्रेजी अनुवाद, पद-पाठ विश्लेषण, विषय वर्गीकरण और आलेख 'Creative Commons Attribution-NonCommercial (CC BY-NC 4.0)' के अंतर्गत संरक्षित हैं।",
                "Contemporary translations, Pada-patha breakdowns, editorial commentaries, knowledge graphs, and thematic articles prepared by Veda Library scholars are governed by CC BY-NC 4.0 (Attribution-NonCommercial).",
              ),
            },
          ]}
        />
      ),
    },
    {
      id: "citation",
      icon: FileText,
      title: t("अकादमिक शोध एवं उद्धरण नीति", "Scholarly citation guidelines"),
      content: (
        <>
          <P>
            {t(
              "यदि आप अपने शोध पत्र, पुस्तक अथवा व्याख्यान में वेद पुस्तकालय के पाठ अथवा भाष्य का उपयोग करते हैं, तो निम्नलिखित प्रारूप में उद्धरण (Citation) देना अनिवार्य है:",
              "Scholars, university researchers, and authors quoting from Veda Library should cite using this format:",
            )}
          </P>
          <CitationBox
            label={t("अनुशंसित उद्धरण प्रारूप", "Recommended citation format")}
            copyLabel={t("कॉपी करें", "Copy")}
            copiedLabel={t("कॉपी हो गया", "Copied")}
          />
        </>
      ),
    },
    {
      id: "prohibited",
      icon: ShieldAlert,
      title: t("निषिद्ध गतिविधियां", "Prohibited activities"),
      content: (
        <Bullets
          items={[
            t(
              "सर्वर पर अनुचित भार डालने वाली स्वचालित भारी स्क्रैपिंग (Aggressive automated scraping or DoS) पूर्णतः निषिद्ध है।",
              "Aggressive automated scraping, bulk data harvesting, or denial-of-service attempts that degrade public availability.",
            ),
            t(
              "वैदिक मंत्रों या श्लोकों के अर्थों को जानबूझकर विकृत करना, पाठ में अनधिकृत मिलावट करना या भ्रामक संदर्भ प्रस्तुत करना।",
              "Deliberate distortion of Vedic verses, malicious falsification of source commentaries, or misrepresenting traditional attributions.",
            ),
            t(
              "पुस्तकालय की सामग्री को बिना अनुमति किसी व्यावसायिक उत्पाद, सशुल्क पेवॉल अथवा विज्ञापन-युक्त ऐप में पैकेज करना।",
              "Repackaging free public Vedic heritage into paid proprietary paywalls without explicit authorization.",
            ),
          ]}
        />
      ),
    },
    {
      id: "disclaimer",
      icon: AlertTriangle,
      title: t("शास्त्रीय एवं ज्योतिषीय अध्ययन अस्वीकरण", "Scholarly & astrological disclaimer"),
      content: (
        <P>
          {t(
            "ज्योतिष, वास्तु, आयुर्वेद, हस्तरेखा एवं कर्मकांड से संबंधित ग्रंथ पारंपरिक भारतीय ज्ञान के शोध एवं ऐतिहासिक अध्ययन हेतु प्रस्तुत किए गए हैं। इन्हें आधुनिक चिकित्सा, कानूनी अथवा वित्तीय परामर्श का विकल्प नहीं माना जाना चाहिए।",
            "Texts and articles regarding Jyotisha, Vastu, Ayurveda, and ritual practices reflect traditional cultural heritage and philosophy. They are intended for academic inquiry and spiritual study, and should not be construed as medical, legal, or licensed financial advice.",
          )}
        </P>
      ),
    },
  ];

  return (
    <>
      <SEO
        title={t("नियम एवं शर्तें (Terms of Service) | वेद पुस्तकालय • Veda Library", "Terms of Service | Veda Library • Digital Vedic Archive")}
        description={t(
          "वेद पुस्तकालय के उपयोग के नियम, बौद्धिक संपदा, शोध उद्धरण दिशा-निर्देश एवं सेवा शर्तें।",
          "Terms of service, intellectual property, citation guidelines, and academic use of Veda Library digital corpus.",
        )}
        canonical="/terms"
        schema={termsSchema}
      />
      <PolicyLayout
        current="terms"
        hero={{
          crumbs: [{ label: t("होम", "Home"), path: "/" }, { label: t("नियम एवं शर्तें", "Terms of Service") }],
          tagline: t("वेद पुस्तकालय का उपयोग करते हुए आप इन नियमों से सहमत होते हैं", "By using Veda Library, you agree to these terms"),
          shloka: "सत्यं वद धर्मं चर",
          image: bannerAltarImg,
          imagePosition: "right center",
          title: t("नियम एवं शर्तें", "Terms of Service"),
          subtitle: t(
            "सनातन वैदिक ज्ञान की प्रामाणिकता, निष्पक्षता एवं मर्यादा की रक्षा हेतु निर्धारित उपयोग नियम। कृपया पुस्तकालय का उपयोग करने से पूर्व इन्हें ध्यानपूर्वक पढ़ें।",
            "Guidelines governing the respectful scholarly use, academic citation, and digital preservation of Veda Library.",
          ),
          meta: [t("प्रभावी तिथि: अक्टूबर २०२६", "Effective date: October 2026"), t("सार्वजनिक वैदिक धरोहर हेतु समर्पित", "Dedicated to open Vedic heritage")],
        }}
        intro={
          <Callout icon={Scale} title={t("सरल शब्दों में", "In plain words")}>
            {t(
              "स्वाध्याय, शोध और अध्यापन के लिए सामग्री का स्वतंत्र उपयोग करें, उद्धरण दें, और इसे बिना अनुमति बेचें या विकृत न करें।",
              "Use the library freely for study, research and teaching, cite it when you quote it, and don't sell or distort it without permission.",
            )}
          </Callout>
        }
        highlights={[
          { icon: GraduationCap, title: t("अध्ययन व शोध हेतु निःशुल्क", "Free for study & research"), text: t("व्यक्तिगत, शैक्षणिक और गैर-व्यावसायिक उपयोग।", "Personal, academic and non-commercial use.") },
          { icon: Quote, title: t("उद्धरण अनिवार्य", "Cite when you quote"), text: t("नीचे दिया प्रारूप कॉपी करें।", "Copy the ready-made format below.") },
          { icon: ShieldAlert, title: t("व्यावसायिक पुनर्प्रकाशन वर्जित", "No commercial repackaging"), text: t("बिना अनुमति पेवॉल या विज्ञापन ऐप में नहीं।", "Not behind paywalls or in ad apps without permission.") },
        ]}
        sections={sections}
        contact={{
          title: t("नियमों से संबंधित प्रश्न अथवा कॉपीराइट अनुमति", "Questions about these terms or copyright permissions"),
          note: t("संपादकीय मंडल से सीधा संपर्क करें:", "Contact the Editorial Board directly:"),
          email: "legal@vedastructure.com",
          action: { to: "/editorial-policy", label: t("संपादकीय नीति पढ़ें", "Read Editorial Policy") },
        }}
      />
    </>
  );
}
