import React from "react";
import { AlertCircle, CheckCircle2, Languages, ListChecks, Lock, ShieldCheck, Workflow, BadgeCheck, BookOpenCheck, Eye, HeartHandshake, ArrowRight, Flag } from "lucide-react";
import { Link } from "react-router-dom";
import { SectionTitle } from "../components/legal/PolicyLayout.jsx";
import bannerHeritageImg from "../assets/images/library/banners/banner-vedas-heritage.jpg";
import SEO from "../components/common/SEO.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import PolicyLayout, { Callout, InfoGrid, P } from "../components/legal/PolicyLayout.jsx";

const STAGES = [
  {
    step: "Draft",
    stepHi: "प्रारूप",
    roleEn: "Contributor / Volunteer",
    roleHi: "योगदानकर्ता / स्वयंसेवक",
    descHi: "स्वयंसेवक या अनुवादक द्वारा प्रारंभिक पाठ व विवरण तैयार करना। यह सार्वजनिक रूप से अदृश्य रहता है।",
    descEn: "A volunteer or translator prepares the first text and notes. It is not visible to the public.",
  },
  {
    step: "In Review",
    stepHi: "समीक्षाधीन",
    roleEn: "Vedic Reviewer",
    roleHi: "वैदिक समीक्षक",
    descHi: "शास्त्रीय समीक्षक द्वारा मूल संस्कृत पाठ, पदच्छेद, छंद, ऋषि और देवता की प्रामाणिकता की जांच।",
    descEn: "A classical reviewer checks the Sanskrit text, word division, metre, Rishi and Devata.",
  },
  {
    step: "Approved",
    stepHi: "अनुमोदित",
    roleEn: "Senior Scholar",
    roleHi: "वरिष्ठ विद्वान",
    descHi: "वरिष्ठ संस्कृत विद्वान द्वारा भाषाई भावार्थ और सायण/शंकर भाष्य संदर्भ की पुष्टि।",
    descEn: "A senior Sanskrit scholar confirms the meaning and the Sayana / Shankara commentary references.",
  },
  {
    step: "Published",
    stepHi: "प्रकाशित",
    roleEn: "Authorized Editor / Admin",
    roleHi: "अधिकृत संपादक / एडमिन",
    descHi: "अंतिम स्रोत मेटाडेटा, SEO टैग्स व कैनोनिकल यूआरएल के साथ डिजिटल लाइब्रेरी में लाइव।",
    descEn: "Goes live in the library with final source metadata, SEO tags and a permanent URL.",
  },
  {
    step: "Archived",
    stepHi: "अभिलेखागार",
    roleEn: "Archivist",
    roleHi: "अभिलेखपाल",
    descHi: "ऐतिहासिक संस्करण व पांडुलिपि तुलना हेतु पुराने पाठ को बिना ब्रोकन लिंक के सुरक्षित रखना।",
    descEn: "Older versions are kept for comparison with manuscripts, without breaking existing links.",
  },
];

const FIELDS = [
  { hi: "मूल ग्रंथ का नाम", en: "Original scripture title", ex: "ऋग्वेद शाकल संहिता" },
  { hi: "शाखा व सम्प्रदाय", en: "Shakha & tradition", ex: "माध्यन्दिन / तैत्तिरीय / शौनक" },
  { hi: "विभाजन संदर्भ", en: "Division reference", ex: "Mandala / Kanda / Sukta / Adhyaya / Verse" },
  { hi: "ऋषि, देवता एवं छंद", en: "Rishi, Devata & Chandas", ex: "Seer, presiding deity, metre" },
  { hi: "पारंपरिक भाष्य", en: "Traditional commentary", ex: "Sayana, Shankara, Uvata, Mahidhara" },
  { hi: "प्रकाशक व संस्करण", en: "Publisher & edition", ex: "Publisher, edition year, critical apparatus" },
  { hi: "पांडुलिपि संदर्भ", en: "Manuscript reference", ex: "Manuscript ID & digital archive (where available)" },
  { hi: "सत्यापनकर्ता विद्वान", en: "Verifying scholar", ex: "Reviewer / editor sign-off" },
  { hi: "कॉपीराइट व लाइसेंस", en: "Copyright & licence", ex: "Open heritage digital commons licence" },
];

const ROLES = [
  { role: "Contributor", hi: "केवल ड्राफ्ट बना सकते हैं और सबमिट कर सकते हैं। सीधे प्रकाशन का अधिकार नहीं है।", en: "Can create and submit drafts only. Cannot publish directly." },
  { role: "Reviewer", hi: "मूल पाठ, छंद, ऋषि और स्रोत की प्रामाणिकता की जांच और समीक्षा टिप्पणियां जोड़ते हैं।", en: "Verifies text, metre, Rishi and source, and adds review comments." },
  { role: "Editor", hi: "अनुमोदित सामग्री का अंतिम संपादन, एसईओ मेटाडेटा सेट करना और लाइव पब्लिश करना।", en: "Final edits on approved content, sets SEO metadata and publishes." },
  { role: "Administrator", hi: "श्रेणी प्रबंधन, ग्रंथ पदानुक्रम, रिडायरेक्ट्स, आर्काइवल और उपयोगकर्ता अनुमतियां।", en: "Manages categories, text hierarchy, redirects, archiving and user permissions." },
];

export default function EditorialPolicyPage() {
  const { isHindi } = useLanguage();
  const t = (hi, en) => (isHindi ? hi : en);

  const editorialSchema = [
    {
      "@type": "WebPage",
      name: "Editorial Policy & Sources — वेद लाइब्रेरी संपादकीय नीति",
      url: "https://library.vedastructure.com/editorial-policy",
      description:
        "वेद लाइब्रेरी की संपादकीय एवं स्रोत नीति: ५-चरणीय समीक्षा वर्कफ़्लो, शुद्ध देवनागरी पाठ, सायण-भाष्य प्रमाण, त्रिभाषी अनुवाद और स्रोत उद्धरण नियम।",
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
        { "@type": "ListItem", position: 2, name: "संपादकीय नीति (Editorial Policy)", item: "https://library.vedastructure.com/editorial-policy" },
      ],
    },
  ];

  const sections = [
    {
      id: "source-metadata",
      icon: ListChecks,
      title: t("अनिवार्य स्रोत मेटाडेटा", "Mandatory source metadata"),
      content: (
        <>
          <P>
            {t(
              "बिना प्रमाणित स्रोत संदर्भ के किसी भी पाठ को 'Source Verified' बैज नहीं दिया जाता। प्रत्येक प्रविष्टि में निम्न विवरण दर्ज होना अनिवार्य है:",
              "No content is certified as 'Source Verified' without complete provenance metadata. Every authoritative entry must include:",
            )}
          </P>
          <InfoGrid items={FIELDS.map((f) => ({ title: isHindi ? f.hi : f.en, text: f.ex }))} />
        </>
      ),
    },
    {
      id: "script-language",
      icon: Languages,
      title: t("विशुद्ध देवनागरी एवं त्रिविध भाषा नीति", "Devanagari script & three-language policy"),
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-cream-100)] p-4">
            <p className="flex items-center gap-2 font-semibold text-[var(--veda-red-800)]">
              <AlertCircle className="w-4.5 h-4.5" aria-hidden="true" />
              {t("मूल संस्कृत केवल देवनागरी में", "Sacred Sanskrit: Devanagari only")}
            </p>
            <p className="mt-2 text-[14.5px] text-[var(--veda-ink-700)] leading-relaxed">
              {t(
                "वेदमंत्र, सूक्त, स्तोत्र और उपनिषद केवल विशुद्ध देवनागरी लिपि में प्रस्तुत किए जाते हैं। पवित्र संस्कृत मंत्रों के लिए रोमन/IAST लिप्यंतरण का उपयोग नहीं किया जाता ताकि मंत्रों की ध्वनि-शुचिता और उच्चारण-परंपरा सुरक्षित रहे।",
                "Sacred mantras, suktas, and stotras are rendered in pure Devanagari script. Roman/IAST transliteration is omitted in sacred verses to preserve traditional phonetics and chanting sanctity.",
              )}
            </p>
          </div>
          <div className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-cream-100)] p-4">
            <p className="flex items-center gap-2 font-semibold text-[var(--veda-red-800)]">
              <CheckCircle2 className="w-4.5 h-4.5" aria-hidden="true" />
              {t("त्रिविध भाषा भावार्थ", "Three translation formats")}
            </p>
            <ul className="mt-2 space-y-1.5 text-[14.5px] text-[var(--veda-ink-700)] leading-relaxed">
              <li><strong>हिन्दी (Hindi):</strong> {t("पद-पाठ, अन्वय और आध्यात्मिक भावार्थ।", "word division, prose order and spiritual meaning.")}</li>
              <li><strong>English:</strong> {t("स्पष्ट और अकादमिक दृष्टि से सटीक अंग्रेजी अनुवाद।", "a clear, academically accurate translation.")}</li>
              <li><strong>{t("सरल हिंग्लिश (Hinglish):", "Simple Hinglish:")}</strong> {t("युवाओं व वैश्विक जिज्ञासुओं हेतु सहज रोमन-हिन्दी व्याख्या।", "an easy Roman-Hindi explanation for young and global readers.")}</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: "roles",
      icon: Lock,
      title: t("भूमिका एवं अधिकार", "Roles & permissions"),
      content: (
        <div className="overflow-x-auto rounded-[14px] border border-[#E3D3B3]">
          <table className="w-full text-left text-[14.5px]">
            <thead className="bg-[#FFF1D6] text-[var(--veda-red-800)]">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold w-[160px]">{t("भूमिका", "Role")}</th>
                <th scope="col" className="px-4 py-3 font-semibold">{t("अधिकार", "What they can do")}</th>
              </tr>
            </thead>
            <tbody>
              {ROLES.map((r) => (
                <tr key={r.role} className="border-t border-[#EFE2C6] bg-[#FFFBF3]">
                  <th scope="row" className="px-4 py-3 font-semibold text-[var(--veda-ink-900)] align-top">{r.role}</th>
                  <td className="px-4 py-3 text-[var(--veda-ink-700)] leading-relaxed">{isHindi ? r.hi : r.en}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ),
    },
  ];

  return (
    <>
      <SEO
        title={t("संपादकीय नीति एवं स्रोत प्रमाण | वेद पुस्तकालय", "Editorial Policy & Classical Standards | Veda Library")}
        description="वेद लाइब्रेरी पर सामग्री प्रकाशन के कड़े मानक: शुद्ध देवनागरी पाठ, सायण एवं शंकराचार्य भाष्य संदर्भ, ५-स्तरीय संपादकीय समीक्षा और त्रिभाषी व्याख्या नीति।"
        canonical="/editorial-policy"
        schema={editorialSchema}
      />
      <PolicyLayout
        current="editorial"
        hero={{
          crumbs: [
            { label: t("पुस्तकालय", "Library"), path: "/library" },
            { label: t("परिचय", "About"), path: "/about" },
            { label: t("संपादकीय नीति", "Editorial Policy") },
          ],
          tagline: t("प्रामाणिकता और शुद्धता के प्रति हमारा संकल्प", "Our commitment to authenticity and accuracy"),
          shloka: "सत्यमेव जयते",
          image: bannerHeritageImg,
          imagePosition: "right center",
          title: t("संपादकीय नीति", "Editorial Policy"),
          subtitle: t(
            "सनातन ज्ञान परंपरा की शुचिता, प्रामाणिकता और विशुद्धता को अक्षुण्ण रखने हेतु Veda Library द्वारा निर्धारित आचार संहिता।",
            "How Veda Library checks every text: correct wording, clear sources and careful review.",
          ),
          meta: [t("५-चरणीय समीक्षा", "5-stage review"), t("स्रोत-सत्यापित प्रकाशन", "Source-verified publishing")],
        }}
        highlightsTitle={t("हमारे सिद्धांत", "Our Principles")}
        highlights={[
          { icon: BookOpenCheck, title: t("प्रामाणिक स्रोत", "Authentic Sources"), text: t("विश्वसनीय शास्त्रीय व विद्वत संस्करणों पर आधारित।", "Based on trusted scriptural and scholarly sources.") },
          { icon: BadgeCheck, title: t("शुद्धता", "Accuracy"), text: t("पाठ और अनुवाद की सावधानीपूर्वक समीक्षा।", "Careful review of texts and translations.") },
          { icon: Eye, title: t("पारदर्शिता", "Transparency"), text: t("स्पष्ट संदर्भ और स्रोत विवरण।", "Clear references and source details.") },
          { icon: HeartHandshake, title: t("सम्मान", "Respect"), text: t("सभी परंपराओं और दृष्टिकोणों के प्रति।", "For all traditions and perspectives.") },
        ]}
        afterHighlights={
          <div className="space-y-4">
            <section aria-labelledby="review-process">
              <SectionTitle className="mb-3"><span id="review-process">{t("सामग्री समीक्षा प्रक्रिया", "Content Review Process")}</span></SectionTitle>
              <ol className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {STAGES.map((st, i) => (
                  <li key={st.step} className="relative rounded-[14px] border border-[#E8D4A8] bg-[var(--veda-surface)] p-3 text-center">
                    <span className="mx-auto w-8 h-8 rounded-full bg-[var(--veda-red-800)] text-white text-sm font-bold inline-flex items-center justify-center">{i + 1}</span>
                    <p className="mt-1.5 font-serif text-[15px] font-bold text-[var(--veda-ink-900)]">{isHindi ? st.stepHi : st.step}</p>
                    <p className="mt-0.5 text-[12.5px] text-[#8A5A00] font-semibold">{isHindi ? st.roleHi : st.roleEn}</p>
                    <p className="mt-1 text-[13px] text-[#5A4636] leading-snug">{isHindi ? st.descHi : st.descEn}</p>
                  </li>
                ))}
              </ol>
            </section>
            <aside className="rounded-[14px] border border-[#E8D4A8] bg-[#FFF1D6]/60 p-4 sm:p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div>
              <p className="flex items-center gap-2 font-serif text-[18px] font-bold text-[var(--veda-red-800)]">
                <Flag className="w-4.5 h-4.5" aria-hidden="true" />
                {t("त्रुटि की सूचना दें", "Reporting Errors")}
              </p>
              <p className="mt-1.5 text-[14px] text-[var(--veda-ink-700)] leading-relaxed">
                {t("किसी पाठ, अनुवाद या स्रोत में त्रुटि दिखे तो हमें बताएँ। हमारी टीम 24–48 घंटों में जाँच करती है।", "Found an error in a text, translation or source? Tell us and our team will check it within 24–48 hours.")}
              </p>
              </div>
              <Link to="/contact" className="mt-3 sm:mt-0 shrink-0 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--veda-red-800)] px-4 text-[14px] font-semibold text-white hover:bg-[var(--veda-red-900)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-gold-500)]">
                {t("त्रुटि रिपोर्ट करें", "Report an Issue")} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        }
        sections={sections}
        contact={{
          title: t("क्या आप वैदिक शोधकर्ता या अनुवादक हैं?", "Are you a Vedic scholar, translator or researcher?"),
          note: t(
            "हमारी संपादकीय समिति में स्वयंसेवक या समीक्षक के रूप में योगदान दें।",
            "Join our editorial review board or volunteer for manuscript digitization.",
          ),
          action: { to: "/contribute", label: t("योगदान निर्देशिका देखें", "View contribution guidelines") },
        }}
      />
    </>
  );
}
