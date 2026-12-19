import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpenCheck,
  ChevronDown,
  FileText,
  Info,
  Mail,
  Printer,
  ScrollText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Breadcrumb from "../library/Breadcrumb.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import bannerSanctum from "../../assets/images/library/banners/banner-sanctum.jpg";

/* ------------------------------------------------------------------ */
/* Shared building blocks for About / policy pages                     */
/* ------------------------------------------------------------------ */

export function PageHero({ crumbs, eyebrow, title, subtitle, meta = [], image = bannerSanctum, children }) {
  return (
    <section className="relative overflow-hidden border-b border-[#E3D3B3]">
      <div className="absolute inset-0" aria-hidden="true">
        <img src={image} alt="" className="w-full h-full object-cover object-right" />
        <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,rgba(254,247,231,0.96)_0%,rgba(254,247,231,0.86)_40%,rgba(254,247,231,0.35)_62%,rgba(254,247,231,0)_80%)]" />
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-[#FEF7E7]/92 via-[#FEF7E7]/82 to-[#FEF7E7]/70" />
      </div>
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-5 pb-10 sm:pb-14">
        <Breadcrumb items={crumbs} />
        <div className="mt-6 max-w-[660px]">
          {eyebrow && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE9B0] border border-[#D9A441] text-[#7E0F15] text-[12.5px] font-bold">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          <h1 className="mt-3 font-serif text-[32px] sm:text-[46px] font-bold text-[#7E0F15] leading-[1.12]!">{title}</h1>
          <div className="mt-3 flex items-center gap-3 text-[#B8893A]" aria-hidden="true">
            <span className="h-px w-12 bg-[#D9A441]" />
            <span>❦</span>
            <span className="h-px w-12 bg-[#D9A441]" />
          </div>
          {subtitle && <p className="mt-3 text-[15px] sm:text-[16.5px] text-[#3A2A1E] leading-relaxed">{subtitle}</p>}
          {meta.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {meta.map((m) => (
                <li
                  key={m}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-[#FFF9EF]/90 border border-[#E3D3B3] text-[12.5px] font-semibold text-[#5A4636]"
                >
                  {m}
                </li>
              ))}
            </ul>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

export function P({ children }) {
  return <p className="text-[15px] sm:text-[15.5px] text-[#3A2A1E] leading-[1.75]">{children}</p>;
}

export function Bullets({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3 text-[15px] text-[#3A2A1E] leading-relaxed">
          <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[#D9A441] shrink-0" aria-hidden="true" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function InfoGrid({ items, cols = 3 }) {
  const grid = cols === 2 ? "sm:grid-cols-2" : cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`grid grid-cols-1 ${grid} gap-3`}>
      {items.map((it, i) => (
        <div key={i} className="rounded-[14px] border border-[#E3D3B3] bg-[#FEF7E7] p-4">
          {it.kicker && <span className="block text-[12px] font-bold uppercase tracking-wide text-[#B8893A]">{it.kicker}</span>}
          <span className="block font-semibold text-[#7E0F15] text-[15px] leading-snug">{it.title}</span>
          {it.text && <p className="mt-1 text-[13.5px] text-[#5A4636] leading-relaxed">{it.text}</p>}
        </div>
      ))}
    </div>
  );
}

export function Callout({ icon: Icon = Info, title, children }) {
  return (
    <div className="rounded-[16px] border border-[#D9A441] bg-[#FFF3D6] p-5 sm:p-6 flex gap-4">
      <span className="w-11 h-11 rounded-full bg-[#7E0F15] text-[#FFE9B0] inline-flex items-center justify-center shrink-0" aria-hidden="true">
        <Icon className="w-5 h-5" />
      </span>
      <div>
        {title && <h2 className="font-serif text-[19px] sm:text-[21px] font-bold text-[#7E0F15] leading-snug">{title}</h2>}
        <div className="mt-1.5 text-[15px] text-[#3A2A1E] leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Related policy links                                                */
/* ------------------------------------------------------------------ */

const POLICY_LINKS = [
  { key: "about", to: "/about", icon: BookOpenCheck, en: "About Veda Library", hi: "पुस्तकालय परिचय", dEn: "Mission, scope and how the library is built.", dHi: "उद्देश्य, विस्तार और कार्यपद्धति।" },
  { key: "editorial", to: "/editorial-policy", icon: ShieldCheck, en: "Editorial Policy", hi: "संपादकीय नीति", dEn: "How content is reviewed before it goes live.", dHi: "प्रकाशन से पहले सामग्री की समीक्षा कैसे होती है।" },
  { key: "sources", to: "/source-attribution", icon: ScrollText, en: "Source & Attribution", hi: "स्रोत एवं उद्धरण नीति", dEn: "Which editions we rely on and how we cite them.", dHi: "हम किन संस्करणों पर आधारित हैं और उद्धरण कैसे देते हैं।" },
  { key: "privacy", to: "/privacy-policy", icon: ShieldCheck, en: "Privacy Policy", hi: "गोपनीयता नीति", dEn: "What data we keep, and your rights over it.", dHi: "हम कौन-सा डेटा रखते हैं और उस पर आपके अधिकार।" },
  { key: "terms", to: "/terms", icon: FileText, en: "Terms of Service", hi: "नियम एवं शर्तें", dEn: "Permitted use, licensing and citation.", dHi: "अनुमत उपयोग, लाइसेंस और उद्धरण।" },
];

export function RelatedPolicies({ current }) {
  const { isHindi } = useLanguage();
  const items = POLICY_LINKS.filter((p) => p.key !== current);
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12" aria-labelledby="related-policies">
      <h2 id="related-policies" className="font-serif text-[22px] sm:text-[26px] font-bold text-[#7E0F15]">
        {isHindi ? "अन्य नीतियाँ एवं जानकारी" : "Other policies & information"}
      </h2>
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {items.map(({ key, to, icon: Icon, en, hi, dEn, dHi }) => (
          <Link
            key={key}
            to={to}
            className="group rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] p-4 hover:border-[#D9A441] hover:shadow-[0_8px_22px_rgba(120,60,10,0.12)] transition-all"
          >
            <span className="w-9 h-9 rounded-full bg-[#FFE9B0] text-[#7E0F15] inline-flex items-center justify-center" aria-hidden="true">
              <Icon className="w-4.5 h-4.5" />
            </span>
            <span className="mt-3 flex items-center justify-between gap-2 font-semibold text-[#7E0F15]">
              {isHindi ? hi : en}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
            <span className="mt-1 block text-[13.5px] text-[#5A4636] leading-relaxed">{isHindi ? dHi : dEn}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Table of contents with scroll-spy                                   */
/* ------------------------------------------------------------------ */

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-110px 0px -60% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

function scrollToId(e, id) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
}

function Toc({ sections, active, label }) {
  return (
    <ol className="space-y-1">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            onClick={(e) => scrollToId(e, s.id)}
            aria-current={active === s.id ? "true" : undefined}
            className={`flex gap-2.5 rounded-[10px] px-3 py-2 text-[14px] leading-snug transition-colors ${
              active === s.id
                ? "bg-[#7E0F15] text-white font-semibold"
                : "text-[#4A3A2C] hover:bg-[#FFF1D6] hover:text-[#7E0F15]"
            }`}
          >
            <span className={`tabular-nums ${active === s.id ? "text-[#FFE9B0]" : "text-[#B8893A]"}`}>{i + 1}.</span>
            <span>{s.title}</span>
          </a>
        </li>
      ))}
      <li className="sr-only">{label}</li>
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* PolicyLayout                                                        */
/* ------------------------------------------------------------------ */

/**
 * Shared layout for legal / policy pages.
 * sections: [{ id, title, icon, content }]
 * contact: { email, label, note }
 */
export default function PolicyLayout({ hero, intro, highlights = [], sections, contact, current, footer }) {
  const { isHindi } = useLanguage();
  const ids = sections.map((s) => s.id);
  const active = useActiveSection(ids);
  const tocLabel = isHindi ? "इस पृष्ठ पर" : "On this page";

  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return undefined;
    const t = setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: "start" }), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-[#FEF7E7] text-[#2A1A12]">
      <PageHero {...hero}>
        <div className="mt-5 flex flex-wrap gap-2 print:hidden">
          <a
            href={`#${ids[0]}`}
            onClick={(e) => scrollToId(e, ids[0])}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#7E0F15] hover:bg-[#5A0A0F] text-white text-[14px] font-semibold"
          >
            {isHindi ? "पढ़ना शुरू करें" : "Start reading"} <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-[#D9A441] bg-[#FFF6E0] text-[#7E0F15] text-[14px] font-semibold hover:bg-[#F7E5B7] cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" /> {isHindi ? "प्रिंट / PDF" : "Print / PDF"}
          </button>
        </div>
      </PageHero>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
        {/* Desktop TOC */}
        <aside className="hidden lg:block print:hidden">
          <nav aria-label={tocLabel} className="sticky top-[88px] rounded-[16px] border border-[#E3D3B3] bg-[#FFF9EF] p-3">
            <p className="px-3 pt-1 pb-2 text-[12px] font-bold uppercase tracking-wide text-[#B8893A]">{tocLabel}</p>
            <Toc sections={sections} active={active} label={tocLabel} />
          </nav>
        </aside>

        <div className="min-w-0 space-y-6">
          {/* Mobile TOC */}
          <details className="lg:hidden rounded-[14px] border border-[#E3D3B3] bg-[#FFF9EF] group print:hidden">
            <summary className="flex items-center justify-between cursor-pointer list-none px-4 min-h-[48px] font-semibold text-[#7E0F15]">
              {tocLabel} ({sections.length})
              <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="px-2 pb-3">
              <Toc sections={sections} active={active} label={tocLabel} />
            </div>
          </details>

          {intro}

          {highlights.length > 0 && (
            <div>
              <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#7E0F15]">
                {isHindi ? "संक्षेप में" : "At a glance"}
              </h2>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {highlights.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="rounded-[14px] border border-[#E3D3B3] bg-[#FFF9EF] p-4">
                    {Icon && <Icon className="w-5 h-5 text-[#B8893A]" aria-hidden="true" />}
                    <p className="mt-2 font-semibold text-[#2A1A12] leading-snug">{title}</p>
                    {text && <p className="mt-1 text-[13.5px] text-[#5A4636] leading-relaxed">{text}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {sections.map(({ id, title, icon: Icon, content }, i) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-title`}
              className="scroll-mt-28 rounded-[18px] border border-[#E3D3B3] bg-[#FFF9EF] p-5 sm:p-7 shadow-[0_2px_10px_rgba(120,60,10,0.05)]"
            >
              <div className="flex items-start gap-3 pb-4 mb-4 border-b border-[#EFE2C6]">
                <span className="w-10 h-10 rounded-full bg-[#FFE9B0] text-[#7E0F15] inline-flex items-center justify-center shrink-0" aria-hidden="true">
                  {Icon ? <Icon className="w-5 h-5" /> : <span className="font-bold">{i + 1}</span>}
                </span>
                <h2 id={`${id}-title`} className="font-serif text-[20px] sm:text-[24px] font-bold text-[#7E0F15] leading-snug pt-1">
                  <span className="text-[#B8893A] mr-1.5">{i + 1}.</span>
                  {title}
                </h2>
              </div>
              <div className="space-y-4">{content}</div>
            </section>
          ))}

          {contact && (
            <div className="rounded-[18px] bg-[#7E0F15] text-white p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <div>
                <p className="font-serif text-[20px] font-bold text-[#FFE9B0]">{contact.title}</p>
                {contact.note && <p className="mt-1 text-[14.5px] text-white/85">{contact.note}</p>}
                {contact.email && (
                  <a href={`mailto:${contact.email}`} className="mt-2 inline-flex items-center gap-2 text-[15px] font-semibold text-white underline underline-offset-4 break-all">
                    <Mail className="w-4 h-4 text-[#FFE9B0]" aria-hidden="true" /> {contact.email}
                  </a>
                )}
              </div>
              {contact.action && (
                <Link
                  to={contact.action.to}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-[#D9A441] hover:bg-[#E8B95A] text-[#3A1A0A] text-[14px] font-bold shrink-0 print:hidden"
                >
                  {contact.action.label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          )}
          {footer}
        </div>
      </div>

      <div className="border-t border-[#E3D3B3] bg-[#FFF5DE] print:hidden">
        <RelatedPolicies current={current} />
      </div>
    </div>
  );
}
