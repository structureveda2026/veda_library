import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { OrnamentalSectionHeading } from "../common/VedaOrnaments.jsx";
import rigvedaImg from "../../assets/images/library/cards/veda-rigveda-card.jpg";
import yajurvedaImg from "../../assets/images/library/cards/veda-yajurveda-card.jpg";
import samavedaImg from "../../assets/images/library/cards/veda-samaveda-card.jpg";
import atharvavedaImg from "../../assets/images/library/cards/veda-atharvaveda-card.jpg";

const FOUR_VEDAS = [
  {
    id: "rigveda",
    hindi: "ऋग्वेद",
    english: "Rigveda",
    subtitle: "Hymns of Wisdom",
    image: rigvedaImg,
    path: "/library/veda/rigveda",
  },
  {
    id: "yajurveda",
    hindi: "यजुर्वेद",
    english: "Yajurveda",
    subtitle: "Sacred Rituals",
    image: yajurvedaImg,
    path: "/library/veda/yajurveda",
  },
  {
    id: "samaveda",
    hindi: "सामवेद",
    english: "Samaveda",
    subtitle: "Melodies of Chant",
    image: samavedaImg,
    path: "/library/veda/samaveda",
  },
  {
    id: "atharvaveda",
    hindi: "अथर्ववेद",
    english: "Atharvaveda",
    subtitle: "Knowledge for Life",
    image: atharvavedaImg,
    path: "/library/veda/atharvaveda",
  },
];

export default function FourVedasSection() {
  return (
    <section className="px-4 sm:px-6 max-w-[1200px] mx-auto">
      <OrnamentalSectionHeading title="Explore Four Vedas" />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {FOUR_VEDAS.map((veda) => (
          <Link
            key={veda.id}
            to={veda.path}
            className="group relative rounded-[10px] border border-[#F1DDBB] bg-gradient-to-b from-[#FFF6E0] to-[#F9E3C0] overflow-hidden shadow-[0_2px_8px_rgba(120,60,10,0.08)] hover:shadow-[0_6px_16px_rgba(120,60,10,0.14)] hover:-translate-y-0.5 transition-all duration-200 min-h-[135px] flex items-center justify-end p-3.5"
          >
            {/* Left 50% illustration blending into right-side parchment */}
            <img
              src={veda.image}
              alt={`${veda.english} (${veda.hindi})`}
              className="absolute inset-0 w-full h-full object-cover object-left transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFF6E0]/35 via-48% to-[#F9E3C0] to-66%" />

            {/* Right-aligned card text & Explore CTA */}
            <div className="relative z-10 w-[55%] flex flex-col items-center text-center">
              <h3 className="font-serif text-[25px] font-bold text-[#7E0F15] leading-tight">
                {veda.hindi}
              </h3>
              <p className="font-serif text-[16px] font-bold text-[#7E0F15] mt-0.5 leading-snug">
                {veda.english}
              </p>
              <p className="text-[11px] font-medium text-[#6B5A48] mt-0.5">
                {veda.subtitle}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 px-4 py-1 rounded-full bg-[#7E0F15] group-hover:bg-[#5A0A0F] text-white text-[11.5px] font-semibold shadow-xs transition-colors">
                <span>Explore</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
