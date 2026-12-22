import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PageHero } from "../components/legal/PolicyLayout.jsx";
import SEO from "../components/common/SEO.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import {
  HeartHandshake,
  CheckCircle2,
  FileText,
  Upload,
  Send,
  Sparkles,
  BookOpen,
  ShieldCheck,
  HelpCircle,
  AlertCircle,
  Home
} from "lucide-react";
import bannerFireRitual from "../assets/images/library/banners/banner-fire-ritual.jpg";

export default function ContributePage() {
  const { isHindi } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    institution: "",
    contributionType: "translation",
    scripture: "",
    shakhaReference: "",
    textData: "",
    sourceCitation: "",
  });

  const contributeSchema = [
    {
      "@type": "WebPage",
      name: "Contribution Guidelines — वेद पुस्तकालय योगदान निर्देशिका",
      url: "https://library.vedastructure.com/contribute",
      description:
        "वेद लाइब्रेरी में विद्वान, शोधार्थी व स्वयंसेवक के रूप में योगदान देने के नियम: पांडुलिपि प्रतिलेखन, अनुवाद, भाष्य संदर्भ एवं समीक्षा।",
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
        {
          "@type": "ListItem",
          position: 1,
          name: "होम (Home)",
          item: "https://library.vedastructure.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "योगदान (Contribute)",
          item: "https://library.vedastructure.com/contribute",
        },
      ],
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = isHindi ? "कृपया अपना नाम लिखें।" : "Please enter your name.";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = isHindi ? "कृपया मान्य ईमेल पता लिखें।" : "Please enter a valid email address.";
    }
    if (!formData.scripture.trim()) nextErrors.scripture = isHindi ? "कृपया ग्रंथ का नाम लिखें।" : "Please enter the scripture name.";
    if (!formData.sourceCitation.trim()) nextErrors.sourceCitation = isHindi ? "कृपया संदर्भ लिखें।" : "Please enter the source reference.";
    if (!formData.textData.trim()) nextErrors.textData = isHindi ? "कृपया योगदान सामग्री लिखें।" : "Please enter the contribution content.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="bg-[var(--veda-cream-100)] min-h-screen text-[var(--veda-ink-900)] selection:bg-[var(--veda-red-800)] selection:text-white">
      <SEO
        title="Contribution Guidelines — वेद लाइब्रेरी में योगदान एवं पांडुलिपि सहयोग"
        description="वेद लाइब्रेरी में वैदिक विद्वानों, अनुवादकों और शोधार्थियों हेतु योगदान दिशानिर्देश: शुद्ध देवनागरी पाठ, सायण भाष्य संदर्भ, और संपादकीय समीक्षा प्रक्रिया।"
        canonical="/contribute"
        schema={contributeSchema}
      />

      <PageHero
        image={bannerFireRitual}
        imagePosition="center"
        crumbs={[
          { label: isHindi ? "होम" : "Home", path: "/" },
          { label: isHindi ? "परिचय" : "About", path: "/about" },
          { label: isHindi ? "योगदान निर्देशिका" : "Contribution Guidelines" },
        ]}
        title={isHindi ? "योगदान निर्देशिका" : "Contribution Guidelines"}
        tagline={isHindi ? "अपना ज्ञान वेद पुस्तकालय के साथ साझा करें" : "Share your knowledge with Veda Library"}
        subtitle={
          isHindi
            ? "वैदिक पंडित, संस्कृत शोधार्थी, अनुवादक और स्वयंसेवक — आलेख, अनुवाद और दुर्लभ पांडुलिपियाँ जोड़ने में हमारी मदद करें।"
            : "Scholars, translators and volunteers are welcome to contribute articles, translations and rare manuscripts."
        }
      />

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-6 sm:space-y-8">
        {/* How to contribute */}
        <section aria-labelledby="how-to-contribute">
          <h2 id="how-to-contribute" className="font-serif text-[22px] sm:text-2xl font-bold text-[var(--veda-red-800)] mb-3">
            {isHindi ? "योगदान कैसे करें?" : "How to contribute"}
          </h2>
          <ol className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              isHindi ? "अपनी सामग्री तैयार करें" : "Prepare your content",
              isHindi ? "ईमेल से भेजें" : "Send by email",
              isHindi ? "विद्वत समीक्षा" : "Scholar review",
              isHindi ? "प्रकाशन का निर्णय" : "Publication decision",
            ].map((label, i) => (
              <li key={label} className="rounded-2xl border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 text-center shadow-xs">
                <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[var(--veda-red-800)] text-sm font-bold text-white">{i + 1}</span>
                <span className="mt-2 block font-serif text-[15px] font-bold text-[var(--veda-ink-900)]">{label}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Guidelines + submit */}
        <section className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-4">
          <div className="rounded-2xl border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 sm:p-6 shadow-xs">
            <h2 className="font-serif text-xl font-bold text-[var(--veda-red-800)]">{isHindi ? "दिशानिर्देश" : "Guidelines"}</h2>
            <ul className="mt-3 space-y-3">
              {[
                { icon: BookOpen, title: isHindi ? "शुद्ध देवनागरी अनिवार्य" : "Pure Devanagari only", text: isHindi ? "मूल संस्कृत मंत्र एवं श्लोक केवल शुद्ध देवनागरी में हों। मूल पाठ में रोमन/IAST स्वीकृत नहीं।" : "Sanskrit mantras and shlokas must be in pure Devanagari. Roman/IAST is not accepted for the original text." },
                { icon: ShieldCheck, title: isHindi ? "प्रामाणिक भाष्य प्रमाण" : "Cite an authentic source", text: isHindi ? "सायण, शंकराचार्य, उव्वट, महीधर या प्रतिष्ठित टीकाकार के संस्करण व अध्याय का संदर्भ दें।" : "Give the edition and chapter of Sayana, Shankaracharya, Uvata, Mahidhara or another recognised commentator." },
                { icon: CheckCircle2, title: isHindi ? "सहकर्मी समीक्षा" : "Peer review", text: isHindi ? "हर प्रविष्टि प्रकाशन से पहले वेद विद्वान मंडल द्वारा जाँची जाती है।" : "Every entry is checked by our scholar panel before it is published." },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--veda-red-800)]" aria-hidden="true" />
                  <div>
                    <p className="text-[15px] font-semibold text-[var(--veda-ink-900)]">{title}</p>
                    <p className="text-sm text-[#6B5A4A] leading-relaxed">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden md:flex flex-col items-center justify-center rounded-2xl border border-[#E3D3B3] bg-gradient-to-br from-[var(--veda-cream-150)] to-[var(--veda-surface)] p-5 text-center">
            <h2 className="font-serif text-xl font-bold text-[var(--veda-red-800)]">{isHindi ? "अपना योगदान भेजें" : "Submit Your Contribution"}</h2>
            <p className="mt-1 text-sm text-[#6B5A4A]">{isHindi ? "कोई विचार है? हमें बताइए।" : "Have an idea? We'd love to hear from you."}</p>
            <a href="#contribution-form" className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--veda-red-800)] px-5 text-sm font-semibold text-white hover:bg-[var(--veda-red-900)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-gold-500)]">
              {isHindi ? "अभी भेजें" : "Submit Now"} <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        {/* Submission Form */}
        <section id="contribution-form" className="scroll-mt-24 bg-[var(--veda-surface)] border border-[#E3D3B3] px-3.5 sm:px-8 py-5 sm:py-8 rounded-2xl space-y-6 shadow-xs">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--veda-ink-900)] bg-[var(--veda-red-800)] text-white px-2.5 py-0.5 rounded border border-[var(--veda-gold-500)]">
              {isHindi ? "प्रस्ताव प्रपत्र" : "Proposal Form"}
            </span>
            <h2 className="font-serif text-2xl font-bold text-[var(--veda-ink-900)]">
              {isHindi ? "सामग्री प्रस्ताव या योगदान सबमिट करें" : "Submit a Contribution Proposal"}
            </h2>
            <p className="text-xs sm:text-sm text-[#6B5A4A] font-devanagari">
              {isHindi ? "प्रस्ताव प्राप्त होने के उपरांत हमारी संपादकीय टीम ३ कार्यदिवसों में आपसे संपर्क करेगी।" : "Our editorial council will review your proposal and respond within 3 business days."}
            </p>
          </div>

          {submitted ? (
            <div className="p-8 rounded-xl bg-[#FAF7F2] border border-[var(--veda-gold-500)] text-center space-y-3 shadow-xs">
              <div className="w-12 h-12 rounded-full bg-[var(--veda-red-800)] text-white flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-6 h-6 text-[var(--veda-ink-900)]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[var(--veda-ink-900)]">
                {isHindi ? "आपका ईमेल मसौदा तैयार है।" : "Your email draft is ready."}
              </h3>
              <p className="text-xs sm:text-sm text-[#6B5A4A] font-devanagari max-w-md mx-auto">
                {isHindi
                  ? "मसौदे की समीक्षा करें और उसे अपने ईमेल ऐप से भेजें।"
                  : "Open your email app to review and send the draft."}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:scholars@vedastructure.com?subject=${encodeURIComponent(`Contribution: ${formData.scripture}`)}&body=${encodeURIComponent(`${formData.textData}\n\nReference: ${formData.sourceCitation}\nContribution role: ${formData.contributionType}\n— ${formData.name} (${formData.email})`)}`}
                  className="min-h-[44px] inline-flex items-center px-4 py-2.5 rounded-lg bg-[var(--veda-cream-150)] text-[var(--veda-red-800)] border border-[#E3D3B3] hover:border-[var(--veda-red-800)] text-xs font-bold transition-colors"
                >
                  {isHindi ? "ईमेल ऐप में जारी रखें" : "Continue in your email app"}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setErrors({});
                  }}
                  className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[var(--veda-red-800)] text-white text-xs font-bold cursor-pointer hover:bg-[var(--veda-red-900)] transition-colors"
                >
                  {isHindi ? "प्रस्ताव संपादित करें" : "Edit proposal"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {Object.keys(errors).length > 0 && (
                <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-[var(--veda-red-800)] font-medium space-y-1">
                  {Object.values(errors).map((err, i) => (
                    <p key={i}>• {err}</p>
                  ))}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contribution-name" className="block text-xs font-bold text-[var(--veda-ink-900)] mb-1">
                    {isHindi ? "आपका नाम (Full Name) *" : "Full Name *"}
                  </label>
                  <input
                    type="text"
                    id="contribution-name"
                    aria-invalid={Boolean(errors.name)}
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="उदा. डॉ. विद्याधर शर्मा"
                    className="w-full px-3.5 py-2 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3] text-base sm:text-xs text-[var(--veda-ink-900)] focus:outline-none focus:border-[var(--veda-gold-500)] focus:ring-1 focus:ring-[var(--veda-gold-500)]"
                  />
                </div>
                <div>
                  <label htmlFor="contribution-email" className="block text-xs font-bold text-[var(--veda-ink-900)] mb-1">
                    {isHindi ? "ईमेल पता (Email Address) *" : "Email Address *"}
                  </label>
                  <input
                    type="email"
                    id="contribution-email"
                    aria-invalid={Boolean(errors.email)}
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="vidyadhar@gurukul.org"
                    className="w-full px-3.5 py-2 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3] text-base sm:text-xs text-[var(--veda-ink-900)] focus:outline-none focus:border-[var(--veda-gold-500)] focus:ring-1 focus:ring-[var(--veda-gold-500)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contribution-role" className="block text-xs font-bold text-[var(--veda-ink-900)] mb-1">
                    {isHindi ? "योगदान का प्रकार (Contribution Role)" : "Contribution Role"}
                  </label>
                  <select
                    id="contribution-role"
                    value={formData.contributionType}
                    onChange={(e) => setFormData({ ...formData, contributionType: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3] text-base sm:text-xs text-[var(--veda-ink-900)] focus:outline-none focus:border-[var(--veda-gold-500)] focus:ring-1 focus:ring-[var(--veda-gold-500)]"
                  >
                    <option value="translation">संस्कृत से हिन्दी/अंग्रेजी अनुवाद</option>
                    <option value="manuscript">दुर्लभ पांडुलिपि प्रतिलेखन</option>
                    <option value="commentary">सायण/शंकर भाष्य संदर्भ</option>
                    <option value="editorial">समीक्षक / प्रूफरीडर</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contribution-scripture" className="block text-xs font-bold text-[var(--veda-ink-900)] mb-1">
                    {isHindi ? "ग्रंथ एवं शाखा (Scripture & Shakha) *" : "Scripture & Shakha *"}
                  </label>
                  <input
                    type="text"
                    id="contribution-scripture"
                    aria-invalid={Boolean(errors.scripture)}
                    required
                    value={formData.scripture}
                    onChange={(e) => setFormData({ ...formData, scripture: e.target.value })}
                    placeholder="उदा. ऋग्वेद शाकल संहिता (मण्डल ७)"
                    className="w-full px-3.5 py-2 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3] text-base sm:text-xs text-[var(--veda-ink-900)] focus:outline-none focus:border-[var(--veda-gold-500)] focus:ring-1 focus:ring-[var(--veda-gold-500)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contribution-textData" className="block text-xs font-bold text-[var(--veda-ink-900)] mb-1">
                  {isHindi ? "मूल पाठ एवं विवरण (Original Devanagari Text & Translation) *" : "Original Devanagari Text & Translation *"}
                </label>
                <textarea
                  id="contribution-textData"
                  aria-invalid={Boolean(errors.textData)}
                  rows={4}
                  required
                  value={formData.textData}
                  onChange={(e) => setFormData({ ...formData, textData: e.target.value })}
                  placeholder={isHindi ? "यहाँ देवनागरी पाठ, पदच्छेद अथवा भावार्थ लिखें..." : "Enter Devanagari verse, pada-patha, or commentary..."}
                  className="w-full px-3.5 py-2 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3] text-base sm:text-xs text-[var(--veda-ink-900)] focus:outline-none focus:border-[var(--veda-gold-500)] focus:ring-1 focus:ring-[var(--veda-gold-500)]"
                />
              </div>

              <div>
                <label htmlFor="contribution-sourceCitation" className="block text-xs font-bold text-[var(--veda-ink-900)] mb-1">
                  {isHindi ? "स्रोत संदर्भ एवं संस्करण (Publisher, Year, Volume reference) *" : "Publisher, Year & Volume Reference *"}
                </label>
                <input
                  type="text"
                  id="contribution-sourceCitation"
                  aria-invalid={Boolean(errors.sourceCitation)}
                  required
                  value={formData.sourceCitation}
                  onChange={(e) => setFormData({ ...formData, sourceCitation: e.target.value })}
                  placeholder="उदा. वैदिक संशोधन मण्डल, पुणे (१९३३), खण्ड ३, पृष्ठ ४१२"
                  className="w-full px-3.5 py-2 rounded-xl bg-[var(--veda-surface)] border border-[#E3D3B3] text-base sm:text-xs text-[var(--veda-ink-900)] focus:outline-none focus:border-[var(--veda-gold-500)] focus:ring-1 focus:ring-[var(--veda-gold-500)]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[var(--veda-red-800)] text-white font-bold text-xs hover:bg-[var(--veda-gold-500)] transition-[color,background-color,border-color,box-shadow,transform] shadow-xs cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-[var(--veda-ink-900)]" />
                <span>{isHindi ? "ईमेल मसौदा तैयार करें" : "Prepare email draft"}</span>
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
