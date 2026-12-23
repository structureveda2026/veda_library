import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import rishiVishwamitra from "../../assets/images/library/rishis/rishi-vishwamitra.jpg";
import rishiVashishtha from "../../assets/images/library/rishis/rishi-vashishtha.jpg";
import rishiAtri from "../../assets/images/library/rishis/rishi-atri.jpg";
import rishiBharadwaja from "../../assets/images/library/rishis/rishi-bharadwaja.jpg";
import rishiGautama from "../../assets/images/library/rishis/rishi-gautama.jpg";
import rishiKashyapa from "../../assets/images/library/rishis/rishi-kashyapa.jpg";
import devataAgni from "../../assets/images/library/rishis/devata-agni.jpg";
import devataIndra from "../../assets/images/library/rishis/devata-indra.jpg";
import devataSurya from "../../assets/images/library/rishis/devata-surya.jpg";
import devataVaruna from "../../assets/images/library/rishis/devata-varuna.jpg";
import deityShiva from "../../assets/images/library/deities/deity-shiva.jpg";
import deityVishnu from "../../assets/images/library/deities/deity-vishnu.jpg";
import deitySaraswati from "../../assets/images/library/deities/deity-saraswati.jpg";
import deityBrahma from "../../assets/images/library/deities/deity-brahma.jpg";
import deityLakshmi from "../../assets/images/library/deities/deity-lakshmi.jpg";

/** Shared UI pieces for the Veda & Upanishad detail pages (home-page theme). */

const RISHI_IMAGE_RULES = [
  [/विश्वामित्र|vishvamitra|vishwamitra|मधुच्छन्द|madhuchchhand/i, rishiVishwamitra],
  [/वसिष्ठ|वशिष्ठ|vasishtha|vashishtha/i, rishiVashishtha],
  [/अत्रि|atri/i, rishiAtri],
  [/भारद्वाज|bharadwaj/i, rishiBharadwaja],
  [/गौतम|gautam/i, rishiGautama],
  [/कश्यप|kashyap/i, rishiKashyapa],
];

const DEVATA_IMAGE_RULES = [
  [/अग्नि|agni/i, devataAgni],
  [/इन्द्र|indra/i, devataIndra],
  [/सूर्य|सविता|savit|surya/i, devataSurya],
  [/वरुण|varuna|सोम|soma/i, devataVaruna],
  [/रुद्र|शिव|rudra|shiva/i, deityShiva],
  [/विष्णु|vishnu|पुरुष|purusha/i, deityVishnu],
  [/सरस्वती|वाक्|saraswati|vak/i, deitySaraswati],
  [/लक्ष्मी|श्री|lakshmi|shri/i, deityLakshmi],
  [/प्रजापति|ब्रह्म|prajapati|brahma/i, deityBrahma],
];

export function pickImage(text = "", kind = "rishi") {
  const rules = kind === "devata" ? DEVATA_IMAGE_RULES : RISHI_IMAGE_RULES;
  for (const [re, img] of rules) if (re.test(String(text))) return img;
  return kind === "devata" ? devataAgni : rishiVishwamitra;
}

export const NODE_TYPE_LABELS = {
  SHAKHA: { en: "Shakha", hi: "शाखा" },
  SAMHITA: { en: "Samhita", hi: "संहिता" },
  MANDALA: { en: "Mandala", hi: "मण्डल" },
  KANDA: { en: "Kanda", hi: "काण्ड" },
  ADHYAYA: { en: "Adhyaya", hi: "अध्याय" },
  ANUVAKA: { en: "Anuvaka", hi: "अनुवाक" },
  SUKTA: { en: "Sukta", hi: "सूक्त" },
  MANTRA: { en: "Mantra", hi: "मंत्र" },
  BRAHMANA: { en: "Brahmana", hi: "ब्राह्मण" },
  ARANYAKA: { en: "Aranyaka", hi: "आरण्यक" },
  UPANISHAD: { en: "Upanishad", hi: "उपनिषद" },
  ARCHIKA: { en: "Archika", hi: "आर्चिक" },
};

export function nodeTypeLabel(type, isHindi) {
  const key = String(type || "").toUpperCase();
  const entry = NODE_TYPE_LABELS[key];
  if (!entry) return key ? key.charAt(0) + key.slice(1).toLowerCase() : "";
  return isHindi ? entry.hi : entry.en;
}

/** Centered ornamental section title, same pattern as the home page. */
export function OrnateHeading({ title, subtitle, id, action }) {
  return (
    <div id={id} className="scroll-mt-32 mb-6 sm:mb-8">
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        <span className="hidden sm:block h-px w-16 md:w-28 bg-gradient-to-r from-transparent to-[var(--veda-gold-500)]" aria-hidden="true" />
        <span className="text-[var(--veda-gold-500)] text-sm" aria-hidden="true">❖</span>
        <h2 className="font-serif text-[24px] sm:text-[30px] font-bold text-[var(--veda-red-800)] text-center leading-tight">
          {title}
        </h2>
        <span className="text-[var(--veda-gold-500)] text-sm" aria-hidden="true">❖</span>
        <span className="hidden sm:block h-px w-16 md:w-28 bg-gradient-to-l from-transparent to-[var(--veda-gold-500)]" aria-hidden="true" />
      </div>
      {subtitle && (
        <p className="mt-2 text-center text-[14px] sm:text-[15px] text-[#6B5A4A] max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      {action && <div className="mt-3 flex justify-center">{action}</div>}
    </div>
  );
}

export function SectionShell({ children, className = "" }) {
  return (
    <section className={`max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 ${className}`}>
      {children}
    </section>
  );
}

/** Sticky in-page navigation chips. */
export function InPageNav({ items = [], label = "On this page" }) {
  if (!items.length) return null;
  return (
    <nav
      aria-label={label}
      className="sticky top-[56px] lg:top-[64px] z-30 bg-[var(--veda-cream-100)]/95 backdrop-blur border-y border-[#E3D3B3]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex gap-2 overflow-x-auto py-2.5 [scrollbar-width:none]">
        {items.map((it) => (
          <a
            key={it.href}
            href={it.href}
            onClick={() => {
              const target = document.getElementById(it.href.slice(1));
              const toggle = target?.querySelector(":scope > .reading-toggle");
              if (toggle?.getAttribute("aria-expanded") === "false") toggle.click();
            }}
            className="shrink-0 inline-flex items-center min-h-[36px] px-4 rounded-full border border-[#E3D3B3] bg-[var(--veda-surface)] text-[13.5px] font-semibold text-[var(--veda-red-800)] hover:border-[#B8893A] hover:bg-[#FFF1D6] transition-colors"
          >
            {it.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function GoldLink({ to, children, className = "" }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--veda-red-800)] hover:underline underline-offset-4 ${className}`}
    >
      {children} <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </Link>
  );
}

export function PrimaryButton({ to, onClick, children, className = "" }) {
  const cls = `inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold shadow-sm transition-colors ${className}`;
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children} <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={`${cls} cursor-pointer border-0`}>
      {children} <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}

export function SecondaryButton({ href, to, children }) {
  const cls =
    "inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full border border-[var(--veda-gold-500)] bg-[var(--veda-cream-150)] text-[var(--veda-red-800)] text-[14px] font-semibold hover:bg-[#F7E5B7] transition-colors";
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  return <a href={href} className={cls}>{children}</a>;
}

/** Circular gold-ringed avatar used for Rishis / Devatas (same as home page). */
export function SageAvatar({ image, name, sub, to }) {
  const inner = (
    <>
      <span className="block w-[76px] h-[76px] sm:w-[84px] sm:h-[84px] rounded-full p-[3px] bg-gradient-to-br from-[#F4C95D] via-[var(--veda-gold-500)] to-[#9A6A1E] shadow-[0_4px_12px_rgba(120,60,10,0.18)] mx-auto">
        <img
          src={image}
          alt={name}
          decoding="async"
          className="w-full h-full rounded-full object-cover bg-[#F1E6CF] border-2 border-[var(--veda-surface)]"
        />
      </span>
      <span className="mt-2 block font-serif text-[14.5px] font-bold text-[var(--veda-ink-900)] leading-snug line-clamp-2">{name}</span>
      {sub && <span className="mt-0.5 block text-[12.5px] text-[#6B5A4A] leading-snug line-clamp-2">{sub}</span>}
    </>
  );
  const cls = "group block text-center w-[120px] sm:w-[140px] shrink-0 snap-start";
  return to ? (
    <Link to={to} className={cls}>{inner}</Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
