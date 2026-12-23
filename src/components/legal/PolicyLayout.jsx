import { ReadingIntro } from "../common/ResponsiveReading.jsx";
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

export function PageHero({
  crumbs,
  eyebrow,
  tagline,
  shloka,
  title,
  subtitle,
  meta = [],
  image = bannerSanctum,
  imagePosition = "center",
  children,
}) {
  const lead = tagline || eyebrow;
  return (
    <section className="reading-hero relative overflow-hidden bg-[linear-gradient(90deg,#FAF0D9_0%,#F4E4C3_48%,#EAD3A8_100%)] border-b border-[#E8D4A8]">
      {/* Tablet/Desktop right-side artwork with seamless multi-stop alpha blend */}
      <div
        className="hidden md:block absolute inset-y-0 right-0 md:w-[54%] lg:w-[66%] pointer-events-none"
        style={{
          maskImage:
            "linear-gradient(to left, rgba(0,0,0,1) 44%, rgba(0,0,0,0.82) 58%, rgba(0,0,0,0.5) 72%, rgba(0,0,0,0.2) 86%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to left, rgba(0,0,0,1) 44%, rgba(0,0,0,0.82) 58%, rgba(0,0,0,0.5) 72%, rgba(0,0,0,0.2) 86%, rgba(0,0,0,0) 100%)",
        }}
        aria-hidden="true"
      >
        <img
          src={image}
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="w-full h-full object-cover"
          style={{ objectPosition: imagePosition }}
        />
      </div>
      {/* Mobile full-bleed artwork with light dark scrim matching Home hero */}
      <div className="md:hidden absolute inset-0 pointer-events-none" aria-hidden="true">
        <img src={image} alt="" loading="eager" fetchPriority="high" decoding="sync" className="w-full h-full object-cover" style={{ objectPosition: imagePosition }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/52 via-black/42 to-black/58" />
      </div>
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-3 pb-4 md:pt-5 md:pb-8 min-h-[195px] md:min-h-[220px] flex flex-col justify-center">
        {crumbs && <Breadcrumb items={crumbs} onDarkMobile />}
        <div className="mt-2 md:mt-3.5">
          <div className="max-w-full md:max-w-[390px] lg:max-w-[520px]">
            <h1 className="font-serif text-[26px] sm:text-[38px] font-bold text-[var(--veda-cream-50)] md:text-[var(--veda-red-800)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] md:drop-shadow-none leading-[1.2] tracking-[-0.01em]">
              {title}
            </h1>
            {lead && (
              <p className="mt-1 md:mt-1.5 font-serif text-[15px] sm:text-[20px] font-semibold text-[#FCE8B8] md:text-[#8E1B1B] drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)] md:drop-shadow-none leading-snug">
                {lead}
              </p>
            )}
            {shloka && (
              <p
                className="mt-1.5 md:mt-2 font-shloka text-[14.5px] sm:text-[17px] text-[#FCE8B8] md:text-[#A0522D] drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)] md:drop-shadow-none"
                lang="sa"
              >
                <span className="text-[var(--veda-gold-500)] md:text-[#C8902E] mr-1.5">॥</span>
                {shloka}
                <span className="text-[var(--veda-gold-500)] md:text-[#C8902E] ml-1.5">॥</span>
              </p>
            )}
            {subtitle && (
              <ReadingIntro className="mt-1.5 md:mt-2 text-[13.5px] sm:text-[15.5px] text-white/95 md:text-[var(--veda-ink-700)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] md:drop-shadow-none leading-snug md:leading-relaxed max-w-[520px]">
                {subtitle}
              </ReadingIntro>
            )}
          </div>
          {meta.length > 0 && (
            <ul className="mt-3.5 flex flex-wrap gap-2">
              {meta.map((m) => (
                <li
                  key={m}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--veda-surface)]/90 border border-[#E3D3B3] text-[12.5px] font-semibold text-[#5A4636]"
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

/** Small section title used across About / Contact / policy pages (reference: maroon serif, no ornament). */
export function SectionTitle({ children, as: Tag = "h2", className = "" }) {
  return (
    <Tag
      className={`font-serif text-[22px] sm:text-[26px] font-bold text-[var(--veda-red-800)] leading-snug ${className}`}
    >
      {children}
    </Tag>
  );
}

export function P({ children }) {
  return (
    <p className="text-[15px] sm:text-[15.5px] text-[var(--veda-ink-700)] leading-[1.75]">
      {children}
    </p>
  );
}

export function Bullets({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it, i) => (
        <li
          key={i}
          className="flex gap-3 text-[15px] text-[var(--veda-ink-700)] leading-relaxed"
        >
          <span
            className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--veda-gold-500)] shrink-0"
            aria-hidden="true"
          />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function InfoGrid({ items, cols = 3 }) {
  const grid =
    cols === 2
      ? "sm:grid-cols-2"
      : cols === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`grid grid-cols-1 ${grid} gap-3`}>
      {items.map((it, i) => (
        <div
          key={i}
          className="rounded-[14px] border border-[#E3D3B3] bg-[var(--veda-cream-100)] p-4"
        >
          {it.kicker && (
            <span className="block text-[12px] font-bold uppercase tracking-wide text-[#B8893A]">
              {it.kicker}
            </span>
          )}
          <span className="block font-semibold text-[var(--veda-red-800)] text-[15px] leading-snug">
            {it.title}
          </span>
          {it.text && (
            <p className="mt-1 text-[13.5px] text-[#5A4636] leading-relaxed">
              {it.text}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export function Callout({ icon: Icon = Info, title, children }) {
  return (
    <div className="rounded-[16px] border border-[var(--veda-gold-500)] bg-[#FFF3D6] p-5 sm:p-6 flex gap-4">
      <span
        className="w-11 h-11 rounded-full bg-[var(--veda-red-800)] text-[#FFE9B0] inline-flex items-center justify-center shrink-0"
        aria-hidden="true"
      >
        <Icon className="w-5 h-5" />
      </span>
      <div>
        {title && (
          <h2 className="font-serif text-[19px] sm:text-[21px] font-bold text-[var(--veda-red-800)] leading-snug">
            {title}
          </h2>
        )}
        <div className="mt-1.5 text-[15px] text-[var(--veda-ink-700)] leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Related policy links                                                */
/* ------------------------------------------------------------------ */

const POLICY_LINKS = [
  {
    key: "about",
    to: "/about",
    icon: BookOpenCheck,
    en: "About Veda Library",
    hi: "पुस्तकालय परिचय",
    dEn: "Mission, scope and how the library is built.",
    dHi: "उद्देश्य, विस्तार और कार्यपद्धति।",
  },
  {
    key: "editorial",
    to: "/editorial-policy",
    icon: ShieldCheck,
    en: "Editorial Policy",
    hi: "संपादकीय नीति",
    dEn: "How content is reviewed before it goes live.",
    dHi: "प्रकाशन से पहले सामग्री की समीक्षा कैसे होती है।",
  },
  {
    key: "sources",
    to: "/source-attribution",
    icon: ScrollText,
    en: "Source & Attribution",
    hi: "स्रोत एवं उद्धरण नीति",
    dEn: "Which editions we rely on and how we cite them.",
    dHi: "हम किन संस्करणों पर आधारित हैं और उद्धरण कैसे देते हैं।",
  },
  {
    key: "privacy",
    to: "/privacy-policy",
    icon: ShieldCheck,
    en: "Privacy Policy",
    hi: "गोपनीयता नीति",
    dEn: "What data we keep, and your rights over it.",
    dHi: "हम कौन-सा डेटा रखते हैं और उस पर आपके अधिकार।",
  },
  {
    key: "terms",
    to: "/terms",
    icon: FileText,
    en: "Terms of Service",
    hi: "नियम एवं शर्तें",
    dEn: "Permitted use, licensing and citation.",
    dHi: "अनुमत उपयोग, लाइसेंस और उद्धरण।",
  },
];

export function RelatedPolicies({ current }) {
  const { isHindi } = useLanguage();
  const items = POLICY_LINKS.filter((p) => p.key !== current);
  return (
    <section
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12"
      aria-labelledby="related-policies"
    >
      <h2
        id="related-policies"
        className="font-serif text-[22px] sm:text-[26px] font-bold text-[var(--veda-red-800)]"
      >
        {isHindi ? "अन्य नीतियाँ एवं जानकारी" : "Other policies & information"}
      </h2>
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {items.map(({ key, to, icon: Icon, en, hi, dEn, dHi }) => (
          <Link
            key={key}
            to={to}
            className="group rounded-[16px] border border-[#E3D3B3] bg-[var(--veda-surface)] p-4 hover:border-[var(--veda-gold-500)] hover:shadow-[0_8px_22px_rgba(120,60,10,0.12)] transition-[color,background-color,border-color,box-shadow,transform]"
          >
            <span
              className="w-9 h-9 rounded-full bg-[#FFE9B0] text-[var(--veda-red-800)] inline-flex items-center justify-center"
              aria-hidden="true"
            >
              <Icon className="w-4.5 h-4.5" />
            </span>
            <span className="mt-3 flex items-center justify-between gap-2 font-semibold text-[var(--veda-red-800)]">
              {isHindi ? hi : en}
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="mt-1 block text-[13.5px] text-[#5A4636] leading-relaxed">
              {isHindi ? dHi : dEn}
            </span>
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
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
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
                ? "bg-[var(--veda-red-800)] text-white font-semibold"
                : "text-[#4A3A2C] hover:bg-[#FFF1D6] hover:text-[var(--veda-red-800)]"
            }`}
          >
            <span
              className={`tabular-nums ${active === s.id ? "text-[#FFE9B0]" : "text-[#B8893A]"}`}
            >
              {i + 1}.
            </span>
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
export default function PolicyLayout({
  hero,
  intro,
  highlights = [],
  highlightsTitle,
  afterHighlights,
  sections,
  contact,
  current,
  footer,
}) {
  const { isHindi } = useLanguage();
  const [open, setOpen] = useState(() => new Set([sections[0]?.id]));

  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return undefined;
    const id = decodeURIComponent(hash.slice(1));
    if (!sections.some((s) => s.id === id)) return undefined;
    setOpen((prev) => new Set(prev).add(id));
    const t = setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ block: "start" }),
      300,
    );
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const allOpen = open.size === sections.length;

  return (
    <div className="min-h-screen bg-[var(--veda-cream-100)] text-[var(--veda-ink-900)]">
      <PageHero {...hero} />

      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {intro}

        {highlights.length > 0 && (
          <div>
            {highlightsTitle && <SectionTitle>{highlightsTitle}</SectionTitle>}
            <div
              className={`grid grid-cols-1 gap-3 sm:gap-4 ${highlights.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"} ${highlightsTitle ? "mt-3" : ""}`}
            >
              {highlights.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-[14px] border border-[#E8D4A8] bg-[var(--veda-surface)] p-4 sm:p-5 text-center shadow-[0_2px_10px_rgba(120,60,10,0.05)]"
                >
                  {Icon && (
                    <span
                      className="mx-auto w-11 h-11 rounded-full bg-[#FFF1D6] border border-[#E8D4A8] text-[#9B1C1C] inline-flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                  )}
                  <p className="mt-2.5 font-serif text-[16.5px] font-bold text-[var(--veda-red-800)] leading-snug">
                    {title}
                  </p>
                  {text && (
                    <p className="mt-1 text-[13.5px] text-[#5A4636] leading-relaxed">
                      {text}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {afterHighlights}

        <div>
          <div className="flex items-end justify-between gap-3 mb-3">
            <SectionTitle>
              {isHindi ? "विस्तृत जानकारी" : "Read the details"}
            </SectionTitle>
            <button
              type="button"
              onClick={() =>
                setOpen(
                  allOpen ? new Set() : new Set(sections.map((s) => s.id)),
                )
              }
              className="shrink-0 min-h-[44px] px-2 text-[14px] font-semibold text-[var(--veda-red-800)] underline underline-offset-4 cursor-pointer print:hidden"
            >
              {allOpen
                ? isHindi
                  ? "सब बंद करें"
                  : "Collapse all"
                : isHindi
                  ? "सब खोलें"
                  : "Expand all"}
            </button>
          </div>
          <div className="rounded-[16px] border border-[#E8D4A8] bg-[var(--veda-surface)] shadow-[0_2px_12px_rgba(120,60,10,0.06)] divide-y divide-[#EFE2C6] overflow-hidden">
            {sections.map(({ id, title, icon: Icon, content }, i) => {
              const isOpen = open.has(id);
              return (
                <section
                  key={id}
                  id={id}
                  aria-labelledby={`${id}-title`}
                  className="scroll-mt-28"
                >
                  <h2 id={`${id}-title`} className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${id}-panel`}
                      onClick={() => toggle(id)}
                      className={`w-full flex items-center gap-3.5 text-left px-4 sm:px-6 min-h-[60px] py-3 cursor-pointer transition-colors ${isOpen ? "bg-[#FFF3DC]" : "hover:bg-[#FFF5E3]"}`}
                    >
                      <span
                        className="w-9 h-9 rounded-[10px] bg-[#FFE9C2] text-[#9B1C1C] inline-flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        {Icon ? (
                          <Icon className="w-[18px] h-[18px]" />
                        ) : (
                          <span className="font-bold text-[14px]">{i + 1}</span>
                        )}
                      </span>
                      <span className="flex-1 font-serif text-[16.5px] sm:text-[18px] font-bold text-[var(--veda-ink-900)] leading-snug">
                        {title}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#9B1C1C] shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : "-rotate-90"}`}
                        aria-hidden="true"
                      />
                    </button>
                  </h2>
                  <div
                    id={`${id}-panel`}
                    hidden={!isOpen}
                    className="px-4 sm:px-6 pb-6 pt-1 sm:pl-[74px] space-y-4 print:block"
                  >
                    {content}
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        {contact && (
          <div className="rounded-[18px] border border-[#E8D4A8] bg-[linear-gradient(100deg,#FFF3DC,#FBE6BE)] p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <div className="flex gap-4">
              <span
                className="w-12 h-12 rounded-full bg-[var(--veda-red-800)] text-[#FFE9B0] inline-flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Mail className="w-5 h-5" />
              </span>
              <div>
                <p className="font-serif text-[20px] font-bold text-[var(--veda-red-800)]">
                  {contact.title}
                </p>
                {contact.note && (
                  <p className="mt-1 text-[14.5px] text-[#5A4636]">
                    {contact.note}
                  </p>
                )}
                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1.5 inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--veda-red-800)] underline underline-offset-4 break-all"
                  >
                    {contact.email}
                  </a>
                )}
              </div>
            </div>
            {contact.action && (
              <Link
                to={contact.action.to}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold shrink-0 print:hidden"
              >
                {contact.action.label}{" "}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
        {footer}
      </div>

      <div className="border-t border-[#E3D3B3] bg-[#FFF5DE] print:hidden">
        <RelatedPolicies current={current} />
      </div>
    </div>
  );
}
