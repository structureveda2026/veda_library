import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PageHero } from "../components/legal/PolicyLayout.jsx";
import SEO from "../components/common/SEO.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import {
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
  ChevronRight,
  BookOpen,
  MessageSquare,
  ShieldCheck,
  ChevronDown,
  Home
} from "lucide-react";
import bannerSanctum from "../assets/images/library/banners/banner-sanctum.jpg";
import bannerKashiGhat from "../assets/images/library/banners/banner-kashi-ghat.jpg";

export default function ContactPage() {
  const { isHindi } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "general",
    subject: "",
    message: ""
  });
  const [openFaq, setOpenFaq] = useState(null);

  const getMailtoHref = () => {
    const to =
      formData.inquiryType === "correction"
        ? "editor@vedastructure.com"
        : formData.inquiryType === "scholar" || formData.inquiryType === "manuscript"
        ? "scholars@vedastructure.com"
        : "support@vedastructure.com";
    const subject = formData.subject || (isHindi ? "वेद पुस्तकालय पूछताछ" : "Veda Library inquiry");
    const body = `${formData.message}\n\n— ${formData.name}\n${formData.email}`;
    return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = isHindi ? "कृपया अपना नाम लिखें।" : "Please enter your name.";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = isHindi ? "कृपया मान्य ईमेल पता लिखें।" : "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      nextErrors.message = isHindi ? "कृपया अपना संदेश लिखें।" : "Please enter your message.";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      e.currentTarget.elements.namedItem(Object.keys(nextErrors)[0])?.focus();
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const contactSchema = [
    {
      "@type": "ContactPage",
      name: "Contact Veda Library — वेद पुस्तकालय संपर्क",
      url: "https://library.vedastructure.com/contact",
      description:
        "वेद लाइब्रेरी संपर्क सूत्र: विद्वत परामर्श, पाठ शुद्धि, पांडुलिपि शोध और सामान्य पूछताछ।",
      inLanguage: ["hi", "en", "sa"],
      publisher: {
        "@type": "Organization",
        name: "Veda Library",
        url: "https://library.vedastructure.com/",
        logo: "https://library.vedastructure.com/veda-structure-icon.jpeg"
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "होम (Home)",
          item: "https://library.vedastructure.com/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "संपर्क (Contact Us)",
          item: "https://library.vedastructure.com/contact"
        }
      ]
    }
  ];

  const faqs = [
    {
      q: isHindi
        ? "यदि मुझे किसी श्लोक या मंत्र में कोई मुद्रण त्रुटि (Typo) दिखे, तो क्या करूं?"
        : "How do I report a typographical error or variant in a Sanskrit shloka?",
      a: isHindi
        ? "आप नीचे दिए गए फॉर्म में 'पाठ शुद्धि व त्रुटि (Typo/Correction)' विषय चुनकर संबंधित वेद, मण्डल, सूक्त अथवा श्लोक संख्या तथा शुद्ध पाठ का संदर्भ भेज सकते हैं। हमारी विद्वत परिषद २४-४८ घंटों में इसका सत्यापन करती है।"
        : "Select 'Typo / Verse Correction' in the inquiry form below, providing the Scripture, Kanda/Mandala, Sukta, and Verse number along with your cited edition. Our editorial board verifies and corrects within 24–48 hours."
    },
    {
      q: isHindi
        ? "क्या विश्वविद्यालय के शोधार्थी व प्रोफेसर लेख या भाष्य प्रकाशित कर सकते हैं?"
        : "Can university researchers and Vedic scholars publish articles or commentaries?",
      a: isHindi
        ? "हाँ! वेद लाइब्रेरी शोधार्थियों और प्राच्यविद्याविदों का स्वागत करती है। आप हमारे योगदान पृष्ठ (/contribute) पर जाकर सीधे पांडुलिपि अथवा लेख समीक्षा हेतु प्रस्तुत कर सकते हैं।"
        : "Yes! We welcome peer-reviewed contributions, critical editions, and research monographs. Please visit our Contribute page (/contribute) to submit manuscripts directly."
    },
    {
      q: isHindi
        ? "क्या वेद लाइब्रेरी का उपयोग शोध व अध्ययन हेतु पूर्णतः निःशुल्क है?"
        : "Is Veda Library completely free for academic researchers and spiritual seekers?",
      a: isHindi
        ? "हाँ, वेद पुस्तकालय पूर्णतः खुला एवं निःशुल्क डिजिटल ज्ञानपीठ है। हमारा लक्ष्य सनातन वैदिक धरोहर को बिना किसी पेवॉल अथवा व्यावसायिक रुकावट के जन-जन तक पहुँचाना है।"
        : "Yes, Veda Library is 100% free and open access. Our mission is universal digital preservation of sacred Vedic knowledge without paywalls."
    },
    {
      q: isHindi
        ? "क्या आप दुर्लभ हस्तलिखित पांडुलिपियों के डिजिटलीकरण में सहायता करते हैं?"
        : "Do you assist in digitizing rare palm-leaf or paper manuscripts?",
      a: isHindi
        ? "अवश्य। यदि आपके पास या आपके संस्थान में दुर्लभ वैदिक या शास्त्रीय पांडुलिपियां हैं, तो हमें 'scholars@vedastructure.com' पर संपर्क करें। हम उच्च-गुणवत्ता डिजिटलीकरण में तकनीकी सहयोग प्रदान करते हैं।"
        : "Absolutely. If you or your institution holds rare Vedic or Shastra manuscripts, please contact scholars@vedastructure.com for collaborative archival scanning."
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)]">
      <SEO
        title={
          isHindi
            ? "संपर्क करें (Contact Us) | वेद पुस्तकालय • Veda Library"
            : "Contact Us | Veda Library • Digital Vedic Archive"
        }
        description={
          isHindi
            ? "वेद पुस्तकालय संपादकीय मंडल, विद्वत परिषद एवं तकनीकी सहयोग से संपर्क करें। काशी अनुसंधान केंद्र।"
            : "Contact Veda Library editorial board, scholar council, and technical team. Varanasi Research Center."
        }
        canonicalUrl="https://library.vedastructure.com/contact"
        schema={contactSchema}
      />

      <PageHero
        image={bannerKashiGhat}
        imagePosition="right center"
        crumbs={[{ label: isHindi ? "होम" : "Home", path: "/" }, { label: isHindi ? "संपर्क" : "Contact" }]}
        title={isHindi ? "संपर्क करें" : "Contact Us"}
        tagline={isHindi ? "वेद पुस्तकालय से जुड़े रहें" : "Let's stay connected with Veda Library"}
        subtitle={
          isHindi
            ? "कोई प्रश्न, सुझाव, पाठ में त्रुटि या सहायता चाहिए? हमें लिखें — हम आपकी वैदिक ज्ञान यात्रा में साथ हैं।"
            : "Have a question, found a mistake in a verse, or need help? Write to us and we will get back to you."
        }
      >
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href="#contact-form"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-[10px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold shadow-xs transition-colors"
          >
            <span>{isHindi ? "संपर्क फ़ॉर्म पर जाएँ" : "Go to contact form"}</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="mailto:support@vedastructure.com"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] border border-[#E3D3B3] bg-[var(--veda-surface)]/95 hover:border-[var(--veda-gold-500)] text-[var(--veda-red-800)] text-[13.5px] font-semibold transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>support@vedastructure.com</span>
          </a>
        </div>
      </PageHero>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Get in touch */}
        <section aria-labelledby="get-in-touch">
          <h2 id="get-in-touch" className="font-serif text-[22px] sm:text-2xl font-bold text-[var(--veda-red-800)] mb-3">
            {isHindi ? "संपर्क सूत्र" : "Get in Touch"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {[
              { icon: Mail, label: isHindi ? "ईमेल" : "Email Us", value: "support@vedastructure.com", href: "mailto:support@vedastructure.com" },
              { icon: MessageSquare, label: isHindi ? "सहायता" : "Support", value: "+91 96213 40116", href: "tel:+919621340116" },
              { icon: MapPin, label: isHindi ? "हमारा स्थान" : "Our Location", value: isHindi ? "काशी (वाराणसी), भारत" : "Kashi (Varanasi), India" },
            ].map(({ icon: Icon, label, value, href }) => {
              const body = (
                <>
                  <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[var(--veda-cream-150)] text-[var(--veda-red-800)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="mt-2 block font-serif text-base font-bold text-[var(--veda-ink-900)]">{label}</span>
                  <span className="mt-0.5 block break-all text-sm text-[#6B5A4A]">{value}</span>
                </>
              );
              const cls = "block rounded-2xl border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 text-center shadow-xs transition-colors";
              return href ? (
                <a key={label} href={href} className={`${cls} hover:border-[var(--veda-gold-500)] hover:bg-[var(--veda-cream-150)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-gold-500)]`}>{body}</a>
              ) : (
                <div key={label} className={cls}>{body}</div>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-7">
            <div id="contact-form" className="bg-[var(--veda-surface)] border border-[#E3D3B3] rounded-2xl p-4 sm:p-6 shadow-xs scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-[var(--veda-red-800)] mb-1">
                {isHindi ? "संदेश भेजें" : "Send Us a Message"}
              </h2>
              <p className="text-sm text-[#6B5A4A] mb-4">
                {isHindi
                  ? "कृपया नीचे दिए गए प्रपत्र में अपना विवरण भरें। हम २४ से ४८ घंटों में उत्तर देंगे।"
                  : "Please fill out the form below. We typically respond within 24–48 hours."}
              </p>

              {submitted ? (
                <div className="p-8 rounded-xl bg-[#FAF7F2] border border-[var(--veda-gold-500)] text-center space-y-3 shadow-xs">
                  <div className="w-12 h-12 rounded-full bg-[var(--veda-red-800)] text-white flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[var(--veda-ink-900)]">
                    {isHindi ? "आपका ईमेल मसौदा तैयार है" : "Your email draft is ready"}
                  </h3>
                  <p className="text-xs text-[#6B5A4A] max-w-md mx-auto">
                    {isHindi
                      ? "अपने ईमेल ऐप में मसौदा खोलें, उसकी समीक्षा करें और भेजें। ऐप न खुले तो ऊपर दिए पते पर सीधे लिखें।"
                      : "Review and send the draft in your email app. If the app doesn't open, email the address in the contact section."}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={getMailtoHref()}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--veda-cream-150)] text-[var(--veda-red-800)] border border-[#E3D3B3] hover:border-[var(--veda-red-800)] text-xs font-bold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{isHindi ? "ईमेल ऐप में जारी रखें" : "Continue in your email app"}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setErrors({});
                        setFormData({ name: "", email: "", inquiryType: "general", subject: "", message: "" });
                      }}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--veda-red-800)] text-white text-xs font-bold hover:bg-[var(--veda-red-900)] transition-colors cursor-pointer"
                    >
                      <span>{isHindi ? "नया संदेश लिखें" : "Write another message"}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {Object.keys(errors).length > 0 && (
                    <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-[var(--veda-red-800)] font-medium space-y-1">
                      {Object.entries(errors).filter(([, message]) => message).map(([field, message]) => (
                        <p key={field} id={`contact-${field}-error`}>{message}</p>
                      ))}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#333333] mb-1">
                        {isHindi ? "आपका नाम *" : "Your Full Name *"}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={isHindi ? "उदा. आचार्य रमेश शर्मा" : "e.g. Dr. Ramesh Sharma"}
                        className={`w-full px-3.5 py-2.5 rounded-xl border ${errors.name ? "border-red-500" : "border-[#E3D3B3]"} focus:border-[var(--veda-red-800)] focus:ring-1 focus:ring-[var(--veda-red-800)] text-base sm:text-sm outline-none transition-[color,background-color,border-color,box-shadow,transform]`}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#333333] mb-1">
                        {isHindi ? "ईमेल पता *" : "Email Address *"}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="yourname@domain.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3D3B3] focus:border-[var(--veda-gold-500)] focus:ring-1 focus:ring-[var(--veda-gold-500)] text-base sm:text-sm outline-none transition-[color,background-color,border-color,box-shadow,transform]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-inquiry-type" className="block text-xs font-semibold text-[#333333] mb-1">
                        {isHindi ? "पूछताछ का प्रकार" : "Inquiry Category"}
                      </label>
                      <select
                        id="contact-inquiry-type"
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3D3B3] focus:border-[var(--veda-gold-500)] focus:ring-1 focus:ring-[var(--veda-gold-500)] text-base sm:text-sm outline-none bg-[var(--veda-surface)] transition-[color,background-color,border-color,box-shadow,transform]"
                      >
                        <option value="general">{isHindi ? "सामान्य पूछताछ (General)" : "General Inquiry"}</option>
                        <option value="correction">{isHindi ? "पाठ शुद्धि व त्रुटि (Typo/Correction)" : "Text / Shloka Correction"}</option>
                        <option value="scholar">{isHindi ? "विद्वत सहयोग व शोध (Scholarly Collab)" : "Scholar & Research Collab"}</option>
                        <option value="manuscript">{isHindi ? "पांडुलिपि अभिलेखागार (Manuscripts)" : "Manuscript Archive Request"}</option>
                        <option value="technical">{isHindi ? "तकनीकी समस्या (Technical Issue)" : "Technical / Bug Report"}</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#333333] mb-1">
                        {isHindi ? "विषय" : "Subject"}
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder={isHindi ? "उदा. ऋग्वेद सूक्त १.१ संदर्भ" : "e.g. Rigveda 1.1 Citation"}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3D3B3] focus:border-[var(--veda-gold-500)] focus:ring-1 focus:ring-[var(--veda-gold-500)] text-base sm:text-sm outline-none transition-[color,background-color,border-color,box-shadow,transform]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#333333] mb-1">
                      {isHindi ? "संदेश / विवरण *" : "Message / Text Details *"}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        isHindi
                          ? "कृपया अपना प्रश्न अथवा शुद्धि का विवरण यहाँ लिखें..."
                          : "Please elaborate your inquiry, citation query, or correction details..."
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3D3B3] focus:border-[var(--veda-gold-500)] focus:ring-1 focus:ring-[var(--veda-gold-500)] text-base sm:text-sm outline-none transition-[color,background-color,border-color,box-shadow,transform] resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[44px] px-7 py-3 rounded-xl bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-[color,background-color,border-color,box-shadow,transform] active:scale-98"
                  >
                    <Send className="w-4 h-4 text-[var(--veda-ink-900)]" />
                    <span>{isHindi ? "ईमेल मसौदा तैयार करें" : "Prepare email draft"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* FAQ + response time */}
          <div className="lg:col-span-5 space-y-4">
            <section aria-labelledby="contact-faq" className="rounded-2xl border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 sm:p-5 shadow-xs">
              <h2 id="contact-faq" className="font-serif text-xl font-bold text-[var(--veda-red-800)] mb-3">
                {isHindi ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently Asked Questions"}
              </h2>
              <div className="divide-y divide-[#E3D3B3] border-y border-[#E3D3B3]">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`contact-faq-${idx}`}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full min-h-[48px] py-3 text-left flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--veda-gold-500)] rounded"
                      >
                        <span className="flex items-start gap-2.5 text-sm font-semibold text-[var(--veda-ink-900)]">
                          <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--veda-gold-500)]" aria-hidden="true" />
                          {faq.q}
                        </span>
                        <ChevronRight className={`h-4 w-4 shrink-0 text-[var(--veda-red-800)] transition-transform ${isOpen ? "rotate-90" : ""}`} aria-hidden="true" />
                      </button>
                      {isOpen && (
                        <p id={`contact-faq-${idx}`} className="pb-3 pl-[26px] text-sm leading-relaxed text-[#6B5A4A]">{faq.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="flex items-start gap-3 rounded-2xl border border-[#E3D3B3] bg-gradient-to-br from-[var(--veda-cream-150)] to-[var(--veda-surface)] p-4 sm:p-5">
              <Clock className="h-9 w-9 shrink-0 text-[var(--veda-gold-500)]" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-base font-bold text-[var(--veda-red-800)]">{isHindi ? "उत्तर का समय" : "Our Response Time"}</h3>
                <p className="mt-1 text-sm text-[#6B5A4A]">
                  {isHindi ? "हम सामान्यतः 24–48 घंटों में उत्तर देते हैं (सोम–शनि, 10:00–18:00 IST)।" : "We usually respond within 24–48 hours (Mon–Sat, 10:00–18:00 IST)."}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 sm:p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#8A5A00]">{isHindi ? "विशेष विभाग" : "Write to a specific team"}</h3>
              <ul className="mt-2 space-y-2 text-sm">
                <li><span className="text-[#6B5A4A]">{isHindi ? "संपादकीय मंडल: " : "Editorial board: "}</span><a href="mailto:editor@vedastructure.com" className="font-semibold text-[var(--veda-red-800)] underline-offset-2 hover:underline break-all">editor@vedastructure.com</a></li>
                <li><span className="text-[#6B5A4A]">{isHindi ? "पांडुलिपि व शोध: " : "Manuscripts & research: "}</span><a href="mailto:scholars@vedastructure.com" className="font-semibold text-[var(--veda-red-800)] underline-offset-2 hover:underline break-all">scholars@vedastructure.com</a></li>
              </ul>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                <Link to="/editorial-policy" className="inline-flex min-h-9 items-center rounded-full border border-[#E3D3B3] px-3 font-semibold text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]">{isHindi ? "संपादकीय नीति" : "Editorial Policy"}</Link>
                <Link to="/contribute" className="inline-flex min-h-9 items-center rounded-full border border-[#E3D3B3] px-3 font-semibold text-[var(--veda-red-800)] hover:border-[var(--veda-gold-500)]">{isHindi ? "योगदान करें" : "Contribute"}</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
