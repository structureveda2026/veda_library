import React from "react";
import { BookOpen, CheckCircle2, Database, GitBranch, ShieldCheck, Library, BadgeCheck } from "lucide-react";
import bannerSacredImg from "../assets/images/library/banners/banner-sacred-details.jpg";
import SEO from "../components/common/SEO.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import PolicyLayout, { Callout, InfoGrid, P } from "../components/legal/PolicyLayout.jsx";

export default function SourceAttributionPage() {
  const { isHindi } = useLanguage();
  const t = (hi, en) => (isHindi ? hi : en);

  const sourceSchema = [
    {
      "@type": "WebPage",
      name: "Source & Attribution Policy — स्रोत एवं उद्धरण नीति",
      url: "https://library.vedastructure.com/source-attribution",
      description:
        "वेद पुस्तकालय की स्रोत एवं उद्धरण नीति: वैदिक पांडुलिपियों, प्रामाणिक मुद्रित संस्करणों, शाखा भेदों और ग्रंथ संदर्भों का मानक प्रलेखीकरण।",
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
        { "@type": "ListItem", position: 2, name: "स्रोत एवं उद्धरण नीति", item: "https://library.vedastructure.com/source-attribution" },
      ],
    },
  ];

  const sourceFields = [
    {
      field: t("ग्रंथ / स्रोत शीर्षक", "Source title"),
      desc: t(
        "मूल ग्रंथ का पूर्ण शास्त्रीय नाम (जैसे: 'ऋग्वेद संहिता सायण-भाष्योपेत', 'तैत्तिरीय आरण्यक', 'श्रीमद्भागवत महापुराण')।",
        "Full name of the text, with the edition (recension) and commentary used.",
      ),
    },
    {
      field: t("ऋषि / रचयिता / संकलनकर्ता", "Attributed Rishi / compiler"),
      desc: t(
        "वैदिक दृष्टा ऋषि, संकलनकर्ता महर्षि कृष्ण द्वैपायन व्यास अथवा शास्त्रीय रचयिता का प्रामाणिक नाम।",
        "Traditional Rishi seer (Drashta), Maharshi Veda Vyasa, or historic commentator.",
      ),
    },
    {
      field: t("शाखा एवं परंपरा", "Vedic shakha & recension"),
      desc: t(
        "शाखा भेद (जैसे: ऋग्वेद शाकल शाखा, शुक्लयजुर्वेद माध्यन्दिन वाजसनेयी अथवा काण्व शाखा, कृष्णयजुर्वेद तैत्तिरीय शाखा)।",
        "Exact shakha specification. Variants are never merged silently without explicit notation.",
      ),
    },
    {
      field: t("संस्करण एवं प्रकाशक", "Publisher & critical edition"),
      desc: t(
        "चौखम्बा संस्कृत संस्थान, मोतीलाल बनारसीदास, वैदिक संशोधन मण्डल (पुणे), गीता प्रेस गोरखपुर, अथवा भंडारकर ओरिएंटल रिसर्च इंस्टीट्यूट (BORI)।",
        "Recognized academic and traditional Indological publishers and critical editions.",
      ),
    },
    {
      field: t("विस्तृत संदर्भ सूत्र (खंड, सूक्त, श्लोक, पृष्ठ)", "Locator (volume, sukta, verse, page)"),
      desc: t(
        "काण्ड, मण्डल, सूक्त, अध्याय, वर्ग, श्लोक/ऋचा संख्या तथा पृष्ठ संख्या का अचूक संदर्भ।",
        "Precise locator indexing: Mandala.Sukta.Rik or Skandha.Adhyaya.Shloka.",
      ),
    },
    {
      field: t("भाष्यकार एवं अनुवादक", "Commentator & translator"),
      desc: t(
        "माधवाचार्य-सायण, यास्क (निरुक्त), शंकराचार्य, रामानुजाचार्य, वल्लभाचार्य, अथवा आधुनिक प्रामाणिक वैदिक विद्वान।",
        "Ancient and classical commentators credited alongside modern verified translators.",
      ),
    },
    {
      field: t("सत्यापन स्तर", "Verification status"),
      desc: t(
        "विद्वत परिषद द्वारा तीन-स्तरीय सत्यापन: 'पांडुलिपि सत्यापित', 'मुद्रित संस्करण प्रमाणित', अथवा 'संपादकीय समीक्षा पूर्ण'।",
        "Three-level scholarly verification: manuscript verified, printed edition certified, or editorial review complete.",
      ),
    },
  ];

  const editions = [
    {
      name: "वैदिक संशोधन मण्डल (पुणे)",
      nameEn: "Vaidika Samshodhana Mandala (Pune)",
      desc: t("ऋग्वेद संहिता सायण-भाष्य critical edition एवं वैदिक पदानुक्रम कोष।", "Rigveda Samhita with Sayana Bhashya critical edition & Pada concordance."),
    },
    {
      name: "चौखम्बा संस्कृत संस्थान (वाराणसी)",
      nameEn: "Chaukhamba Sanskrit Sansthan (Varanasi)",
      desc: t("यजुर्वेद, सामवेद, वेदांग, धर्मसूत्र, गृह्यसूत्र एवं व्याकरण महाभाष्य।", "Yajurveda, Samaveda, Vedanga Sutras, and classical Sanskrit grammar."),
    },
    {
      name: "गीता प्रेस (गोरखपुर)",
      nameEn: "Gita Press (Gorakhpur)",
      desc: t("श्रीमद्भगवद्गीता, १८ महापुराण, वाल्मीकि रामायण एवं मुख्य उपनिषद।", "Shrimad Bhagavad Gita, 18 Mahapuranas, Valmiki Ramayana & Principal Upanishads."),
    },
    {
      name: "भंडारकर ओरिएंटल रिसर्च इंस्टीट्यूट (BORI)",
      nameEn: "Bhandarkar Oriental Research Institute (BORI)",
      desc: t("महाभारत क्रिटिकल एडिशन एवं प्राचीन प्राच्यविद्या पांडुलिपि संदर्भ।", "Mahabharata Critical Edition and classical Indological manuscript concordances."),
    },
  ];

  const sections = [
    {
      id: "metadata-fields",
      icon: Database,
      title: t("अनिवार्य स्रोत मेटाडेटा", "Standard source metadata fields"),
      content: (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {sourceFields.map((item) => (
            <li key={item.field} className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-cream-100)] p-4">
              <span className="flex items-center gap-2 font-semibold text-[var(--veda-red-800)]">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#2E7D32] shrink-0" aria-hidden="true" />
                {item.field}
              </span>
              <p className="mt-1.5 text-[14px] text-[var(--veda-ink-700)] leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "recensions",
      icon: GitBranch,
      title: t("शाखा भेद एवं पाठान्तर नीति", "Recensions & textual variants"),
      content: (
        <P>
          {t(
            "जहाँ किसी वेद अथवा सूक्त के एकाधिक शाखा संस्करण उपलब्ध हैं (उदा. शुक्लयजुर्वेद की माध्यन्दिन शाखा बनाम काण्व शाखा; अथर्ववेद की शौनक शाखा बनाम पैप्पलाद शाखा), वहाँ दोनों को बिना मिलाए अलग-अलग स्पष्ट शाखा टैग के साथ प्रलेखित किया जाता है।",
            "Where multiple recensions exist (e.g. the Madhyandina vs Kanva shakhas of the Shukla Yajurveda, or the Shaunaka vs Paippalada shakhas of the Atharvaveda), Veda Library documents each separately with a clear shakha tag rather than silently merging them. Each shakha keeps its own catalogue entry, pada-patha and accentuation.",
          )}
        </P>
      ),
    },
    {
      id: "editions",
      icon: BookOpen,
      title: t("मान्यता प्राप्त आधार ग्रंथ एवं प्रकाशन", "Recognized authoritative editions"),
      content: (
        <InfoGrid
          cols={2}
          items={editions.map((e) => ({ title: isHindi ? e.name : e.nameEn, text: e.desc }))}
        />
      ),
    },
  ];

  return (
    <>
      <SEO
        title={t("स्रोत एवं उद्धरण नीति (Source & Attribution) | वेद पुस्तकालय • Veda Library", "Source & Attribution Policy | Veda Library • Digital Vedic Archive")}
        description={t(
          "वेद पुस्तकालय की स्रोत नीति: वैदिक ग्रंथों, संहिताओं व मंत्रों के प्रामाणिक संदर्भ, मुद्रित संस्करण व शाखा प्रलेखन।",
          "Source and attribution policy of Veda Library. Rigorous bibliographical standards for Vedic texts and mantras.",
        )}
        canonical="/source-attribution"
        schema={sourceSchema}
      />
      <PolicyLayout
        current="sources"
        hero={{
          crumbs: [
            { label: t("पुस्तकालय", "Library"), path: "/library" },
            { label: t("संपादकीय नीति", "Editorial"), path: "/editorial-policy" },
            { label: t("स्रोत एवं उद्धरण नीति", "Source & Attribution") },
          ],
          tagline: t("हर पाठ का स्पष्ट स्रोत", "Every text, traced to its source"),
          shloka: "प्रमाणं शास्त्रम्",
          image: bannerSacredImg,
          imagePosition: "right center",
          title: t("स्रोत एवं उद्धरण नीति", "Source & Attribution Policy"),
          subtitle: t(
            "प्रत्येक श्लोक, मंत्र व आलेख के पीछे प्रामाणिक ग्रंथ, मुद्रित संस्करण और पाण्डुलिपि का स्पष्ट संदर्भ। वेद पुस्तकालय में अप्रमाणित अथवा बनावटी सामग्री पूर्णतः वर्जित है।",
            "Every verse, mantra, and article is anchored to verified printed editions, manuscripts, and traditional commentaries. AI-fabricated or unsourced quotations are strictly prohibited.",
          ),
          meta: [t("१००% स्रोत-सत्यापित वैदिक संग्रह", "100% source-verified corpus")],
        }}
        intro={
          <Callout icon={ShieldCheck} title={t("सर्वोच्च नियम: बिना स्रोत संदर्भ कोई उद्धरण नहीं", "Golden rule: no quotation without attribution")}>
            {t(
              "किसी भी वैदिक या शास्त्रीय वचन को तब तक आधिकारिक रूप से प्रदर्शित नहीं किया जाता जब तक कि उसके मूल स्रोत, शाखा, ग्रंथांक तथा मान्यता-प्राप्त भाष्य का मिलान न हो जाए।",
              "No text or mantra is published as authoritative until it has been cross-referenced against accepted printed editions, shakha recensions and commentary traditions.",
            )}
          </Callout>
        }
        highlights={[
          { icon: BadgeCheck, title: t("७ अनिवार्य स्रोत विवरण", "7 required source fields"), text: t("हर मंत्र व श्लोक के साथ।", "Attached to every mantra and verse.") },
          { icon: GitBranch, title: t("शाखाएँ अलग-अलग", "Shakhas kept separate"), text: t("पाठान्तर कभी चुपचाप नहीं मिलाए जाते।", "Variants are never silently merged.") },
          { icon: Library, title: t("४ प्रमुख आधार संस्करण", "4 core reference publishers"), text: t("पुणे, वाराणसी, गोरखपुर, BORI।", "Pune, Varanasi, Gorakhpur, BORI.") },
        ]}
        sections={sections}
        contact={{
          title: t("संपादकीय नीति व समीक्षा प्रक्रिया देखें", "See the editorial workflow"),
          note: t("५-चरणीय विद्वत समीक्षा प्रक्रिया की विस्तृत जानकारी।", "Details of the 5-stage scholarly review process."),
          action: { to: "/editorial-policy", label: t("संपादकीय नीति पढ़ें", "Read Editorial Policy") },
        }}
      />
    </>
  );
}
