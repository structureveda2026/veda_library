import React from "react";
import { Link } from "react-router-dom";
import { OrnamentalSectionHeading } from "../common/VedaOrnaments.jsx";

function LiteratureIcon({ type }) {
  switch (type) {
    case "samhita":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M24 13c-5-3-12-3-16-1v22c4-2 11-2 16 1 5-3 12-3 16-1V12c-4-2-11-2-16 1z" fill="#7A1F1B" stroke="#C89B3C" strokeWidth="1.5" />
          <path d="M24 13v22" stroke="#F6D365" strokeWidth="1.5" />
          <path d="M12 18h7M12 23h7M29 18h7M29 23h7" stroke="#F6D365" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "brahmana":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M24 8c2 5 7 8 7 15a7 7 0 1 1-14 0c0-4 2-7 4-9 0 3 2 4 3 4-1-3-1-6 0-10z" fill="#7A1F1B" stroke="#C89B3C" strokeWidth="1.4" />
          <path d="M24 17c1.5 2.5 3.5 4.5 3.5 7.5a3.5 3.5 0 1 1-7 0c0-2 1.2-3.8 3.5-7.5z" fill="#D99B2B" />
          <path d="M14 34l20 3M14 37l20-3" stroke="#7A1F1B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "aranyaka":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M24 38V22m0 16l-6 2m6-2l6 2" stroke="#6D1B18" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="24" cy="17" r="7" fill="#7A1F1B" />
          <circle cx="17" cy="21" r="5.5" fill="#8C2621" />
          <circle cx="31" cy="21" r="5.5" fill="#8C2621" />
          <circle cx="20" cy="13" r="5" fill="#9E2F29" />
          <circle cx="28" cy="13" r="5" fill="#9E2F29" />
          <circle cx="24" cy="18" r="2" fill="#F6D365" opacity="0.7" />
        </svg>
      );
    case "upanishad":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <circle cx="24" cy="14" r="4" fill="#7A1F1B" />
          <path d="M16 32c0-6 3.5-11 8-11s8 5 8 11" fill="#7A1F1B" />
          <path d="M11 36c3-2 7-3 13-3s10 1 13 3c-3 2-8 3-13 3s-10-1-13-3z" fill="#A66D14" />
          <circle cx="24" cy="14" r="7.5" stroke="#D49A2A" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
      );
    case "sukta":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="10" stroke="#7A1F1B" strokeWidth="2" fill="#FBF0D6" />
          <path d="M24 9l3 5h-6l3-5zm0 30l3-5h-6l3 5zM9 24l5-3v6l-5-3zm30 0l-5-3v6l5-3zM13.4 13.4l5.2 1.8-3.4 3.4-1.8-5.2zm21.2 21.2l-5.2-1.8 3.4-3.4 1.8 5.2zm0-21.2l-1.8 5.2-3.4-3.4 5.2-1.8zM13.4 34.6l1.8-5.2 3.4 3.4-5.2 1.8z" fill="#7A1F1B" />
          <circle cx="24" cy="24" r="4.5" fill="#C89B3C" />
        </svg>
      );
    case "mantra":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M19 32V14l16-3v18" stroke="#7A1F1B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19 19l16-3" stroke="#C89B3C" strokeWidth="2" />
          <ellipse cx="15.5" cy="33" rx="4.5" ry="3.5" fill="#7A1F1B" />
          <ellipse cx="31.5" cy="30" rx="4.5" ry="3.5" fill="#7A1F1B" />
        </svg>
      );
    case "shakha":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <rect x="13" y="10" width="22" height="28" rx="3" fill="#7A1F1B" stroke="#C89B3C" strokeWidth="1.5" />
          <path d="M11 12h26M11 36h26" stroke="#C89B3C" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M18 19h12M18 24h12M18 29h8" stroke="#F6D365" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "other":
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M24 9l4 6h-8l4-6z" fill="#C89B3C" />
          <path d="M15 22l9-8 9 8H15z" fill="#7A1F1B" />
          <rect x="13" y="22" width="22" height="14" fill="#8C2621" />
          <path d="M17 22v14M22 22v14M26 22v14M31 22v14" stroke="#F6D365" strokeWidth="1.4" />
          <path d="M10 38h28" stroke="#5C1412" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
}

const LITERATURE_ITEMS = [
  { id: "samhita", hindi: "संहिता", english: "Samhita", path: "/library/samhita" },
  { id: "brahmana", hindi: "ब्राह्मण", english: "Brahmana", path: "/library/veda" },
  { id: "aranyaka", hindi: "आरण्यक", english: "Aranyaka", path: "/library/veda" },
  { id: "upanishad", hindi: "उपनिषद", english: "Upanishad", path: "/library/upanishad" },
  { id: "sukta", hindi: "सूक्त", english: "Sukta", path: "/library/sukti" },
  { id: "mantra", hindi: "मंत्र", english: "Mantra", path: "/library/mantra" },
  { id: "shakha", hindi: "शाखाएँ", english: "Shakha", path: "/library/veda" },
  { id: "other", hindi: "अन्य ग्रंथ", english: "Other Texts", path: "/library/collections" },
];

export default function VedicLiteratureSection() {
  return (
    <section className="px-4 sm:px-6 max-w-[1200px] mx-auto">
      <OrnamentalSectionHeading title="Browse by Vedic Literature" />

      <div className="grid grid-cols-4 xl:grid-cols-8 gap-3">
        {LITERATURE_ITEMS.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className="group rounded-[10px] border border-[#F1DDBB] bg-gradient-to-b from-[#FFF6E0] to-[#F9E3C0] hover:brightness-[1.02] px-2 py-3 min-h-[100px] flex flex-col items-center justify-center text-center shadow-[0_2px_8px_rgba(120,60,10,0.08)] hover:shadow-[0_6px_14px_rgba(120,60,10,0.14)] hover:-translate-y-0.5 transition-all duration-200"
          >
            <div className="mb-1.5 transition-transform duration-200 group-hover:scale-110">
              <LiteratureIcon type={item.id} />
            </div>
            <span className="font-serif text-[14px] font-bold text-[#7E0F15] leading-snug">
              {item.hindi}
            </span>
            <span className="text-[12px] sm:text-[13px] font-medium text-[#3A2A1E] mt-0.5 leading-tight">
              {item.english}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
