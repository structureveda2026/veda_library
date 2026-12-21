import React from "react";
import { AlertCircle, CheckCircle2, Languages, ListChecks, Lock, ShieldCheck, Workflow, BadgeCheck } from "lucide-react";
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
      id: "review-workflow",
      icon: Workflow,
      title: t("सामग्री समीक्षा एवं अनुमोदन चक्र (५ चरण)", "Content review & approval (5 stages)"),
      content: (
        <>
          <P>{t("प्रत्येक पाठ, मंत्र और आलेख प्रकाशित होने से पहले इन पाँच चरणों से गुजरता है:", "Every text, mantra and article passes through these five stages before and after it goes live:")}</P>
          <ol className="relative space-y-3">
            {STAGES.map((s, i) => (
              <li key={s.step} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="w-9 h-9 rounded-full bg-[#7E0F15] text-white font-bold inline-flex items-center justify-center shrink-0">{i + 1}</span>
                  {i < STAGES.length - 1 && <span className="flex-1 w-px bg-[#D9A441] my-1" aria-hidden="true" />}
                </div>
                <div className="flex-1 rounded-[14px] border border-[#E3D3B3] bg-[#FEF7E7] p-4 mb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#7E0F15] text-[16px]">{isHindi ? s.stepHi : s.step}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#FFE9B0] text-[#7E0F15] text-[12px] font-semibold">{isHindi ? s.roleHi : s.roleEn}</span>
                  </div>
                  <p className="mt-1.5 text-[14.5px] text-[#3A2A1E] leading-relaxed">{isHindi ? s.descHi : s.descEn}</p>
                </div>
              </li>
            ))}
          </ol>
        </>
      ),
    },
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
          <div className="rounded-[14px] border border-[#E3D3B3] bg-[#FEF7E7] p-4">
            <p className="flex items-center gap-2 font-semibold text-[#7E0F15]">
              <AlertCircle className="w-4.5 h-4.5" aria-hidden="true" />
              {t("मूल संस्कृत केवल देवनागरी में", "Sacred Sanskrit: Devanagari only")}
            </p>
            <p className="mt-2 text-[14.5px] text-[#3A2A1E] leading-relaxed">
              {t(
                "वेदमंत्र, सूक्त, स्तोत्र और उपनिषद केवल विशुद्ध देवनागरी लिपि में प्रस्तुत किए जाते हैं। पवित्र संस्कृत मंत्रों के लिए रोमन/IAST लिप्यंतरण का उपयोग नहीं किया जाता ताकि मंत्रों की ध्वनि-शुचिता और उच्चारण-परंपरा सुरक्षित रहे।",
                "Sacred mantras, suktas, and stotras are rendered in pure Devanagari script. Roman/IAST transliteration is omitted in sacred verses to preserve traditional phonetics and chanting sanctity.",
              )}
            </p>
          </div>
          <div className="rounded-[14px] border border-[#E3D3B3] bg-[#FEF7E7] p-4">
            <p className="flex items-center gap-2 font-semibold text-[#7E0F15]">
              <CheckCircle2 className="w-4.5 h-4.5" aria-hidden="true" />
              {t("त्रिविध भाषा भावार्थ", "Three translation formats")}
            </p>
            <ul className="mt-2 space-y-1.5 text-[14.5px] text-[#3A2A1E] leading-relaxed">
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
            <thead className="bg-[#FFF1D6] text-[#7E0F15]">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold w-[160px]">{t("भूमिका", "Role")}</th>
                <th scope="col" className="px-4 py-3 font-semibold">{t("अधिकार", "What they can do")}</th>
              </tr>
            </thead>
            <tbody>
              {ROLES.map((r) => (
                <tr key={r.role} className="border-t border-[#EFE2C6] bg-[#FFFBF3]">
                  <th scope="row" className="px-4 py-3 font-semibold text-[#2A1A12] align-top">{r.role}</th>
                  <td className="px-4 py-3 text-[#3A2A1E] leading-relaxed">{isHindi ? r.hi : r.en}</td>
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
        intro={
          <Callout icon={ShieldCheck} title={t("मूल नियम", "The core rule")}>
            {t(
              "कोई भी असत्यापित सामग्री सीधे प्रकाशित नहीं होती — हर प्रविष्टि की समीक्षा, स्रोत-मिलान और विद्वत अनुमोदन आवश्यक है।",
              "Nothing unverified is published directly — every entry is reviewed, matched to its sources and approved by a scholar.",
            )}
          </Callout>
        }
        highlights={[
          { icon: Workflow, title: t("५ चरणों में समीक्षा", "Reviewed in 5 stages"), text: t("प्रारूप से प्रकाशन और संग्रहण तक।", "From draft to publication and archive.") },
          { icon: BadgeCheck, title: t("९ अनिवार्य स्रोत विवरण", "9 required source details"), text: t("तभी 'Source Verified' बैज।", "Before any 'Source Verified' badge.") },
          { icon: Languages, title: t("देवनागरी + ३ भाषाएँ", "Devanagari + 3 languages"), text: t("हिन्दी, English और हिंग्लिश भावार्थ।", "Hindi, English and Hinglish meaning.") },
        ]}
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
