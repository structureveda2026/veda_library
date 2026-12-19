import React, { useState } from "react";
import { Link } from "react-router-dom";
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
    <div className="min-h-screen bg-[#FEF7E7] text-[#2A1A12]">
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

      {/* Standardized Breadcrumbs Bar */}
      <div className="bg-[#FFF9EF] border-b border-[#E3D3B3] py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-[#6B5A4A]">
          <Link to="/library" className="hover:text-[#2A1A12] flex items-center gap-1 font-medium transition-colors">
            <Home className="w-3.5 h-3.5 text-[#D9A441]" />
            <span>{isHindi ? "पुस्तकालय" : "Library"}</span>
          </Link>
          <span className="text-[#D9A441]">›</span>
          <span className="text-[#2A1A12] font-bold">
            {isHindi ? "संपर्क" : "Contact Us"}
          </span>
        </div>
      </div>

      {/* Warm Editorial Parchment Hero */}
      <section className="relative overflow-hidden bg-[#FEF7E7] text-[#2A1A12] py-6 sm:py-9 border-b border-[#E3D3B3]">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={bannerKashiGhat}
            alt="Kashi Ghat Background"
            className="w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2A0A08]/85 via-[#3A0E0B]/60 to-[#3A0E0B]/20 max-sm:bg-[#2A0A08]/65" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE9B0] border border-[#D9A441] text-[#7E0F15] text-[13px] font-semibold uppercase tracking-wider mb-4">
            <MessageSquare className="w-4 h-4 text-[#7E0F15]" />
            <span>{isHindi ? "विद्वत संवाद एवं सहायता" : "Get in touch"}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight drop-shadow-md leading-tight">
            {isHindi ? "संपर्क करें — वेद पुस्तकालय" : "Contact Veda Library"}
          </h1>

          <p className="mt-3 text-[14px] sm:text-base text-[#FEF7E7]/95 max-w-2xl leading-relaxed">
            {isHindi
              ? "पाठ शुद्धि, पांडुलिपि संदर्भ, शोध साझेदारी अथवा सामान्य पूछताछ हेतु हमारी संपादकीय टीम और विद्वत परिषद से जुड़ें।"
              : "Found a mistake in a verse, have a research question, or want to work with us? Write to us and we will get back to you."}
          </p>
        </div>
      </section>

      {/* Main Grid: Form + Contact Cards */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">

          {/* Left Column: Interactive Contact Form (lg:col-span-7) */}
          <div className="lg:col-span-7">
            <div className="bg-[#FEF7E7] border border-[#E3D3B3] rounded-xl sm:rounded-2xl px-3.5 sm:px-8 py-5 sm:py-8 shadow-xs">
              <h2 className="text-xl font-serif font-bold text-[#2A1A12] mb-2">
                {isHindi ? "संदेश भेजें" : "Send an Inquiry"}
              </h2>
              <p className="text-xs text-[#666666] mb-6">
                {isHindi
                  ? "कृपया नीचे दिए गए प्रपत्र में अपना विवरण भरें। हम २४ से ४८ घंटों में उत्तर देंगे।"
                  : "Please fill out the form below. We typically respond within 24–48 hours."}
              </p>

              {submitted ? (
                <div className="p-8 rounded-xl bg-[#FAF7F2] border border-[#D9A441] text-center space-y-3 shadow-xs">
                  <div className="w-12 h-12 rounded-full bg-[#7E0F15] text-white flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#2A1A12]">
                    {isHindi ? "आपका ईमेल ऐप खुल गया है" : "Your email app is ready"}
                  </h3>
                  <p className="text-xs text-[#6B5A4A] max-w-md mx-auto">
                    {isHindi
                      ? "हमने आपका संदेश ईमेल में भर दिया है। कृपया उसे वहाँ से भेजें — हम सामान्यतः 24–48 घंटे में उत्तर देते हैं। ऐप न खुले तो ऊपर दिए पते पर सीधे लिखें।"
                      : "We filled your message into a new email. Please send it from there — we usually reply within 24–48 hours. If nothing opened, write to the address on the right."}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={getMailtoHref()}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFF6E0] text-[#7E0F15] border border-[#E3D3B3] hover:border-[#7E0F15] text-xs font-bold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{isHindi ? "ईमेल ऐप में खोलें" : "Open in Email App"}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setErrors({});
                        setFormData({ name: "", email: "", inquiryType: "general", subject: "", message: "" });
                      }}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7E0F15] text-white text-xs font-bold hover:bg-[#5A0A0F] transition-colors cursor-pointer"
                    >
                      <span>{isHindi ? "दूसरा संदेश भेजें" : "Send Another Message"}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {Object.keys(errors).length > 0 && (
                    <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-[#7E0F15] font-medium space-y-1">
                      {Object.values(errors).map((err, i) => (
                        <p key={i}>• {err}</p>
                      ))}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#333333] mb-1">
                        {isHindi ? "आपका नाम *" : "Your Full Name *"}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder={isHindi ? "उदा. आचार्य रमेश शर्मा" : "e.g. Dr. Ramesh Sharma"}
                        className={`w-full px-3.5 py-2.5 rounded-xl border ${errors.name ? "border-red-500" : "border-[#E3D3B3]"} focus:border-[#7E0F15] focus:ring-1 focus:ring-[#7E0F15] text-sm outline-none transition-all`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#333333] mb-1">
                        {isHindi ? "ईमेल पता *" : "Email Address *"}
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="yourname@domain.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3D3B3] focus:border-[#D9A441] focus:ring-1 focus:ring-[#D9A441] text-sm outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#333333] mb-1">
                        {isHindi ? "पूछताछ का प्रकार" : "Inquiry Category"}
                      </label>
                      <select
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3D3B3] focus:border-[#D9A441] focus:ring-1 focus:ring-[#D9A441] text-sm outline-none bg-[#FFF9EF] transition-all"
                      >
                        <option value="general">{isHindi ? "सामान्य पूछताछ (General)" : "General Inquiry"}</option>
                        <option value="correction">{isHindi ? "पाठ शुद्धि व त्रुटि (Typo/Correction)" : "Text / Shloka Correction"}</option>
                        <option value="scholar">{isHindi ? "विद्वत सहयोग व शोध (Scholarly Collab)" : "Scholar & Research Collab"}</option>
                        <option value="manuscript">{isHindi ? "पांडुलिपि अभिलेखागार (Manuscripts)" : "Manuscript Archive Request"}</option>
                        <option value="technical">{isHindi ? "तकनीकी समस्या (Technical Issue)" : "Technical / Bug Report"}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#333333] mb-1">
                        {isHindi ? "विषय" : "Subject"}
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder={isHindi ? "उदा. ऋग्वेद सूक्त १.१ संदर्भ" : "e.g. Rigveda 1.1 Citation"}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3D3B3] focus:border-[#D9A441] focus:ring-1 focus:ring-[#D9A441] text-sm outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#333333] mb-1">
                      {isHindi ? "संदेश / विवरण *" : "Message / Text Details *"}
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        isHindi
                          ? "कृपया अपना प्रश्न अथवा शुद्धि का विवरण यहाँ लिखें..."
                          : "Please elaborate your inquiry, citation query, or correction details..."
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3D3B3] focus:border-[#D9A441] focus:ring-1 focus:ring-[#D9A441] text-sm outline-none transition-all resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[44px] px-7 py-3 rounded-xl bg-[#7E0F15] hover:bg-[#5A0A0F] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-all active:scale-98"
                  >
                    <Send className="w-4 h-4 text-[#2A1A12]" />
                    <span>{isHindi ? "ईमेल से भेजें" : "Send via email"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Direct Channels & Sanctum (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">

            {/* Email Channels Card */}
            <div className="bg-[#FEF7E7] border border-[#E3D3B3] rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="font-serif font-bold text-base text-[#2A1A12] flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D9A441]" />
                <span>{isHindi ? "सीधे संपर्क सूत्र (Direct Channels)" : "Direct Email Channels"}</span>
              </h3>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E3D3B3]">
                  <span className="block text-[13px] font-bold uppercase tracking-wider text-[#2A1A12]">
                    {isHindi ? "सामान्य पूछताछ व सहयोग" : "General & Archival Inquiries"}
                  </span>
                  <a
                    href="mailto:support@vedastructure.com"
                    className="text-sm font-semibold break-all text-[#2A1A12] hover:text-[#D9A441] transition-colors"
                  >
                    support@vedastructure.com
                  </a>
                </div>

                <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E3D3B3]">
                  <span className="block text-[13px] font-bold uppercase tracking-wider text-[#D9A441]">
                    {isHindi ? "संपादकीय मंडल व विद्वत परिषद" : "Editorial Board & Scholars"}
                  </span>
                  <a
                    href="mailto:editor@vedastructure.com"
                    className="text-sm font-semibold break-all text-[#2A1A12] hover:text-[#D9A441] transition-colors"
                  >
                    editor@vedastructure.com
                  </a>
                </div>

                <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E3D3B3]">
                  <span className="block text-[13px] font-bold uppercase tracking-wider text-[#2A1A12]">
                    {isHindi ? "पांडुलिपि व अकादमिक शोध" : "Academic Research & Manuscripts"}
                  </span>
                  <a
                    href="mailto:scholars@vedastructure.com"
                    className="text-sm font-semibold break-all text-[#2A1A12] hover:text-[#D9A441] transition-colors"
                  >
                    scholars@vedastructure.com
                  </a>
                </div>
              </div>
            </div>

            {/* Research Sanctum Location */}
            <div className="bg-[#FEF7E7] border border-[#E3D3B3] rounded-2xl p-6 shadow-xs space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFF6E0] flex items-center justify-center text-[#2A1A12] flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#D9A441]" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#2A1A12]">
                    {isHindi ? "वैदिक शोध पीठ" : "Vedic Research Hub"}
                  </h4>
                  <p className="text-xs text-[#6B5A4A] mt-1 leading-relaxed">
                    {isHindi
                      ? "वेद स्ट्रक्चर डिजिटल आर्काइव, काशी (वाराणसी), उत्तर प्रदेश, भारत। फोन: +91 96213 40116"
                      : "Veda Structure Digital Initiative, Kashi (Varanasi), Uttar Pradesh, India. Phone: +91 96213 40116"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 text-xs text-[#777777] border-t border-[#E3D3B3]">
                <Clock className="w-3.5 h-3.5 text-[#D9A441]" />
                <span>{isHindi ? "समीक्षा समय: सोमवार से शनिवार (10:00 - 18:00 IST)" : "Hours: Mon–Sat, 10:00–18:00 IST"}</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="p-5 rounded-2xl bg-[#7E0F15] text-[#FEF7E7] border border-[#333333] space-y-2">
              <span className="text-[13px] font-bold uppercase tracking-wider text-[#D9A441] block">
                {isHindi ? "महत्वपूर्ण कड़ियां" : "Related Resources"}
              </span>
              <div className="flex flex-col gap-1.5 text-xs">
                <Link to="/editorial-policy" className="hover:text-[#D9A441] transition-colors flex items-center gap-1.5">
                  <span className="text-[#D9A441]">›</span>
                  <span>{isHindi ? "संपादकीय नीति (Editorial Policy)" : "Editorial Policy"}</span>
                </Link>
                <Link to="/contribute" className="hover:text-[#D9A441] transition-colors flex items-center gap-1.5">
                  <span className="text-[#D9A441]">›</span>
                  <span>{isHindi ? "विद्वान योगदान (Contribute Guidelines)" : "Contribute Guidelines"}</span>
                </Link>
                <Link to="/scholars" className="hover:text-[#D9A441] transition-colors flex items-center gap-1.5">
                  <span className="text-[#D9A441]">›</span>
                  <span>{isHindi ? "भाष्यकार व विद्वान (Scholars Directory)" : "Scholars Directory"}</span>
                </Link>
              </div>
            </div>

          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF6E0] text-[#2A1A12] border border-[#D9A441]/40 text-xs font-semibold uppercase tracking-wider mb-2">
              <HelpCircle className="w-3.5 h-3.5 text-[#D9A441]" />
              <span>{isHindi ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently Asked Questions"}</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-[#2A1A12]">
              {isHindi ? "विद्वत एवं शोध प्रश्नोत्तर" : "Scholarly Inquiries FAQ"}
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#FEF7E7] border border-[#E3D3B3] rounded-xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full min-h-[48px] px-5 py-3.5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF7F2] transition-colors"
                  >
                    <span className="font-serif font-bold text-sm text-[#2A1A12]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#999999] transition-transform duration-200 flex-shrink-0 ${
                        isOpen ? "rotate-180 text-[#D9A441]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#6B5A4A] leading-relaxed border-t border-[#E3D3B3] bg-[#FAF7F2]/60">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
