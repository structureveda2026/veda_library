import React from "react";

/**
 * Lotus + Om circular emblem matching the Veda Structure brand mark.
 */
export function VedaLotusOmEmblem({ className = "w-10 h-10", light = false }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="vedaGoldGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6D365" />
          <stop offset="50%" stopColor="#D49A2A" />
          <stop offset="100%" stopColor="#A66D14" />
        </linearGradient>
        <linearGradient id="vedaMaroonGrad" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7A1F1B" />
          <stop offset="100%" stopColor="#4F110F" />
        </linearGradient>
      </defs>

      {/* Outer golden ring */}
      <circle
        cx="32"
        cy="32"
        r="29"
        fill={light ? "url(#vedaMaroonGrad)" : "#FFF8E6"}
        stroke="url(#vedaGoldGrad)"
        strokeWidth="2.5"
      />
      <circle
        cx="32"
        cy="32"
        r="25.5"
        stroke="url(#vedaGoldGrad)"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />

      {/* Lotus petals */}
      <path
        d="M32 10C28 17 25 23 25 29C25 34 28 38 32 41C36 38 39 34 39 29C39 23 36 17 32 10Z"
        fill="url(#vedaGoldGrad)"
        fillOpacity={light ? "0.28" : "0.22"}
        stroke="url(#vedaGoldGrad)"
        strokeWidth="1.2"
      />
      <path
        d="M15 26C19 29 22 33 24 38C25 41 28 43 32 44C26 44 19 41 15 35C13 32 13 28 15 26Z"
        fill="url(#vedaGoldGrad)"
        fillOpacity={light ? "0.45" : "0.35"}
        stroke="url(#vedaGoldGrad)"
        strokeWidth="1.2"
      />
      <path
        d="M49 26C45 29 42 33 40 38C39 41 36 43 32 44C38 44 45 41 49 35C51 32 51 28 49 26Z"
        fill="url(#vedaGoldGrad)"
        fillOpacity={light ? "0.45" : "0.35"}
        stroke="url(#vedaGoldGrad)"
        strokeWidth="1.2"
      />
      <path
        d="M10 38C15 39 21 41 26 45C28 47 30 48 32 49C24 50 15 47 10 41C9 40 9 38.5 10 38Z"
        fill="url(#vedaGoldGrad)"
        fillOpacity={light ? "0.65" : "0.55"}
      />
      <path
        d="M54 38C49 39 43 41 38 45C36 47 34 48 32 49C40 50 49 47 54 41C55 40 55 38.5 54 38Z"
        fill="url(#vedaGoldGrad)"
        fillOpacity={light ? "0.65" : "0.55"}
      />

      {/* Om glyph in center */}
      <text
        x="32"
        y="37"
        textAnchor="middle"
        fontSize="21"
        fontWeight="700"
        fontFamily="Noto Serif Devanagari, serif"
        fill={light ? "#F6D365" : "#6D1B18"}
      >
        ॐ
      </text>
    </svg>
  );
}

/**
 * Ornamental section heading with gold lotus/leaf flourishes on both sides.
 */
export function OrnamentalSectionHeading({ title, className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-3 sm:gap-3.5 mt-6 mb-4 ${className}`}>
      {/* Left gold line + small lotus */}
      <div className="flex items-center gap-2">
        <span className="hidden sm:block w-16 md:w-28 h-[1px] bg-gradient-to-l from-[var(--veda-gold-500)] to-transparent" />
        <svg viewBox="0 0 28 18" className="w-6 h-3.5 text-[var(--veda-gold-500)]" fill="currentColor" aria-hidden="true">
          <path d="M14 2c-2 4-3.5 7.5-3.5 10.5 0 2 1.5 3.5 3.5 3.5s3.5-1.5 3.5-3.5C17.5 9.5 16 6 14 2zm-6.5 4.5c-2.5 2-4.5 4.5-4.5 7 2.5 0 5-1 6.5-3-1-1.5-1.5-2.8-2-4zm13 0c-.5 1.2-1 2.5-2 4 1.5 2 4 3 6.5 3 0-2.5-2-5-4.5-7z" />
        </svg>
      </div>

      <h2 className="font-serif text-[20px] sm:text-[22px] font-bold text-[var(--veda-red-800)] tracking-tight text-center leading-snug">
        {title}
      </h2>

      {/* Right small lotus + gold line */}
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 28 18" className="w-6 h-3.5 text-[var(--veda-gold-500)]" fill="currentColor" aria-hidden="true">
          <path d="M14 2c-2 4-3.5 7.5-3.5 10.5 0 2 1.5 3.5 3.5 3.5s3.5-1.5 3.5-3.5C17.5 9.5 16 6 14 2zm-6.5 4.5c-2.5 2-4.5 4.5-4.5 7 2.5 0 5-1 6.5-3-1-1.5-1.5-2.8-2-4zm13 0c-.5 1.2-1 2.5-2 4 1.5 2 4 3 6.5 3 0-2.5-2-5-4.5-7z" />
        </svg>
        <span className="hidden sm:block w-16 md:w-28 h-[1px] bg-gradient-to-r from-[var(--veda-gold-500)] to-transparent" />
      </div>
    </div>
  );
}
