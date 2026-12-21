import React from "react";
import { Database, EyeOff, HardDrive, Lock, Scale, ShieldCheck, Ban } from "lucide-react";
import bannerTempleHero from "../assets/images/library/banners/banner-temple-hero.jpg";
import SEO from "../components/common/SEO.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import PolicyLayout, { Bullets, Callout, InfoGrid, P } from "../components/legal/PolicyLayout.jsx";

export default function PrivacyPolicyPage() {
  const { isHindi } = useLanguage();
  const t = (hi, en) => (isHindi ? hi : en);

  const privacySchema = [
    {
      "@type": "WebPage",
      name: "Privacy Policy — वेद पुस्तकालय गोपनीयता नीति",
      url: "https://library.vedastructure.com/privacy-policy",
      description:
        "वेद लाइब्रेरी की गोपनीयता नीति: उपयोगकर्ता डेटा संरक्षण, डिजिटल अधिकार, शून्य-विज्ञापन नीति और वैदिक ज्ञान की खुली सुलभता।",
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
        { "@type": "ListItem", position: 2, name: "गोपनीयता नीति (Privacy Policy)", item: "https://library.vedastructure.com/privacy-policy" },
      ],
    },
  ];

  const sections = [
    {
      id: "information-we-collect",
      icon: Database,
      title: t("हम कौन सी जानकारी एकत्र करते हैं", "Information we collect"),
      content: (
        <>
          <P>
            {t(
              "हम केवल वही न्यूनतम तकनीकी डेटा एकत्र करते हैं जो डिजिटल लाइब्रेरी के सुचारू संचालन और अध्ययन अनुभव को सहज बनाने के लिए आवश्यक है:",
              "We collect only the minimal data necessary to deliver a fast, scholarly, and reliable reading experience:",
            )}
          </P>
          <Bullets
            items={[
              <>
                <strong>{t("पठन प्राथमिकताएं (Local Preferences):", "Reading preferences (local storage):")}</strong>{" "}
                {t(
                  "आपकी चुनी हुई भाषा (हिंदी / English / Hinglish), फ़ॉन्ट आकार, और डार्क/लाइट रीडिंग मोड। यह डेटा आपके स्वयं के ब्राउज़र में ही सुरक्षित रहता है।",
                  "Your chosen language (Hindi / English / Hinglish), font sizing, and display preferences, saved strictly in your local browser storage.",
                )}
              </>,
              <>
                <strong>{t("सर्च क्वेरी विश्लेषण (Search Telemetry):", "Search telemetry (anonymized):")}</strong>{" "}
                {t(
                  "पुस्तकालय में खोजे गए संस्कृत पद व विषय, ताकि हम सर्च इंडेक्स और शब्दकोश सुझावों को समृद्ध कर सकें। यह डेटा पूरी तरह अनामित (Anonymous) होता है।",
                  "Sanskrit terms and subject keywords searched, used strictly to optimize fuzzy search indexing and Pada-patha lookups.",
                )}
              </>,
              <>
                <strong>{t("स्वैच्छिक प्रपत्र (Voluntary Forms):", "Voluntary contact & contribution submissions:")}</strong>{" "}
                {t(
                  "जब आप योगदान (Contribute) या संपर्क (Contact) प्रपत्र भरते हैं, तो आपका नाम, ईमेल, संस्थान और पांडुलिपि विवरण संपादकीय समीक्षा हेतु संग्रहीत होता है।",
                  "When you submit a contact inquiry or contribution form, your name, email, institution, and submitted text are stored for editorial evaluation.",
                )}
              </>,
            ]}
          />
        </>
      ),
    },
    {
      id: "cookies-local-storage",
      icon: HardDrive,
      title: t("कुकीज़ एवं लोकल स्टोरेज नीति", "Cookies & local storage"),
      content: (
        <>
          <P>
            {t(
              "वेद लाइब्रेरी किसी भी प्रकार की ट्रैकिंग कुकीज़ या क्रॉस-साइट विज्ञापन कुकीज़ का उपयोग नहीं करती है। हम केवल कार्यात्मक (Functional) लोकल स्टोरेज का उपयोग करते हैं:",
              "Veda Library employs no cross-site tracking cookies, behavioral ad pixels, or third-party marketing tags. We use only essential functional local storage for:",
            )}
          </P>
          <InfoGrid
            items={[
              { title: t("भाषा चयन", "Language choice"), text: t("हिंदी अथवा अंग्रेज़ी भाषा का स्मरण।", "Remembering your preferred reading language.") },
              { title: t("रीडर सेटिंग्स", "Reader layout"), text: t("देवनागरी टाइपोग्राफी व स्वर-चिह्न दृश्यता।", "Preserving font scaling & accents.") },
              { title: t("अध्याय बुकमार्क", "Active chapter"), text: t("अंतिम पढ़े गए सूक्त या श्लोक की स्थिति।", "Restoring your active reading position.") },
            ]}
          />
          <P>
            {t(
              "आप अपने ब्राउज़र की सेटिंग्स से यह लोकल स्टोरेज कभी भी साफ़ कर सकते हैं; ऐसा करने पर केवल आपकी प्राथमिकताएँ रीसेट होंगी।",
              "You can clear this local storage from your browser settings at any time; doing so only resets your preferences.",
            )}
          </P>
        </>
      ),
    },
    {
      id: "security",
      icon: EyeOff,
      title: t("डेटा सुरक्षा एवं एन्क्रिप्शन", "Security & encryption"),
      content: (
        <P>
          {t(
            "सभी नेटवर्क संप्रेषण आधुनिक TLS 1.3 एन्क्रिप्शन के अंतर्गत सुरक्षित हैं। आपके डिवाइस और वेद लाइब्रेरी सर्वर के बीच का डेटा मार्ग पूर्णतः सुरक्षित रहता है, जिससे किसी भी अनधिकृत हस्तक्षेप की संभावना शून्य हो जाती है।",
            "All client-server transmissions are encrypted via TLS 1.3 over HTTPS. We maintain strict server access logs with automatic IP anonymization after standard security retention windows.",
          )}
        </P>
      ),
    },
    {
      id: "your-rights",
      icon: Scale,
      title: t("उपयोगकर्ता अधिकार एवं शिकायत निवारण", "Your rights & grievance redressal"),
      content: (
        <>
          <P>
            {t(
              "डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम (DPDP) और वैश्विक मानकों के अनुसार, आपको अपनी किसी भी सबमिट की गई जानकारी की समीक्षा करने, संशोधित करने अथवा पूर्णतः हटाने का अधिकार है।",
              "Under digital data protection frameworks, you have the right to inspect, correct, or request deletion of any contact or contribution data submitted to Veda Library.",
            )}
          </P>
          <InfoGrid
            items={[
              { title: t("देखने का अधिकार", "Inspect"), text: t("हमारे पास आपकी कौन-सी जानकारी है, यह जानें।", "Ask what information we hold about you.") },
              { title: t("सुधार का अधिकार", "Correct"), text: t("गलत या पुरानी जानकारी ठीक करवाएँ।", "Have inaccurate details corrected.") },
              { title: t("हटाने का अधिकार", "Delete"), text: t("अपनी सबमिट की गई जानकारी हटवाएँ।", "Request deletion of what you submitted.") },
            ]}
          />
        </>
      ),
    },
  ];

  return (
    <>
      <SEO
        title={t("गोपनीयता नीति (Privacy Policy) | वेद पुस्तकालय • Veda Library", "Privacy Policy | Veda Library • Digital Vedic Archive")}
        description={t(
          "वेद पुस्तकालय की गोपनीयता नीति, डेटा सुरक्षा, शून्य-विज्ञापन नीति एवं डिजिटल अधिकार संरक्षण।",
          "Privacy policy, data protection, zero-ads policy, and digital rights of Veda Library users and scholars.",
        )}
        canonical="/privacy-policy"
        schema={privacySchema}
      />
      <PolicyLayout
        current="privacy"
        hero={{
          crumbs: [{ label: t("होम", "Home"), path: "/" }, { label: t("गोपनीयता नीति", "Privacy Policy") }],
          tagline: t("आपकी गोपनीयता, हमारी प्राथमिकता", "Your privacy, our priority"),
          shloka: "सर्वे भवन्तु सुखिनः",
          image: bannerTempleHero,
          imagePosition: "right center",
          title: t("गोपनीयता नीति", "Privacy Policy"),
          subtitle: t(
            "वेद पुस्तकालय आपकी डिजिटल गोपनीयता और शोध अधिकारों का पूर्ण आदर करता है। जानिए हम डेटा का संग्रहण, संरक्षण और उपयोग किस प्रकार करते हैं।",
            "Veda Library is committed to protecting your privacy, reading habits, and digital rights while preserving open access to sacred Vedic wisdom.",
          ),
          meta: [t("अंतिम अद्यतन: अक्टूबर २०२६", "Last updated: October 2026"), t("१००% विज्ञापन-मुक्त एवं गैर-व्यावसायिक", "100% ad-free & non-commercial")],
        }}
        intro={
          <Callout icon={Lock} title={t("हमारा मूल सिद्धांत: शून्य व्यावसायिक डेटा विक्रय", "Our core pledge: zero commercial data monetization")}>
            {t(
              "वेद पुस्तकालय एक सार्वजनिक शैक्षणिक एवं शोध-उन्मुख डिजिटल ज्ञानपीठ है। हम अपने उपयोगकर्ताओं का कोई भी व्यक्तिगत डेटा, शोध इतिहास, या संपर्क विवरण किसी भी तृतीय पक्ष को न तो बेचते हैं, न ही विज्ञापनों के लिए लक्षित करते हैं।",
              "Veda Library operates as a scholarly, public-interest digital archive. We do not sell, rent, or trade your personal information, reading queries, or browsing history to third-party data brokers or advertising networks.",
            )}
          </Callout>
        }
        highlights={[
          { icon: Ban, title: t("कोई ट्रैकिंग कुकी नहीं", "No tracking cookies"), text: t("न विज्ञापन पिक्सेल, न तृतीय-पक्ष मार्केटिंग टैग।", "No ad pixels or third-party marketing tags.") },
          { icon: HardDrive, title: t("प्राथमिकताएँ आपके ब्राउज़र में", "Preferences stay in your browser"), text: t("भाषा, फ़ॉन्ट और पठन स्थिति स्थानीय रूप से।", "Language, font and reading position are stored locally.") },
          { icon: ShieldCheck, title: t("आपका डेटा, आपका नियंत्रण", "Your data, your control"), text: t("देखने, सुधारने या हटाने का अनुरोध करें।", "Ask to see, correct or delete it any time.") },
        ]}
        sections={sections}
        contact={{
          title: t("गोपनीयता अधिकारी संपर्क", "Data protection contact"),
          note: t("गोपनीयता से जुड़े किसी भी प्रश्न या डेटा अनुरोध के लिए लिखें।", "Write to us for any privacy question or data request."),
          email: "privacy@vedastructure.com",
          action: { to: "/contact", label: t("संपर्क प्रपत्र खोलें", "Open contact form") },
        }}
      />
    </>
  );
}
