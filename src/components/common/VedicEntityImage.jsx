import React, { useId } from "react";
import { resolveLibraryImage } from "../../lib/libraryMedia.js";

const DEVATA_IMAGES = [
  { terms: ["अग्नि", "agni"], key: "card-yagya-fire.jpg" },
  { terms: ["रुद्र", "rudra", "shiva", "शिव"], key: "deity-shiva.jpg" },
  { terms: ["सरस्वती", "saraswati", "वाक्", "vak"], key: "deity-saraswati.jpg" },
  { terms: ["विष्णु", "vishnu", "नारायण", "narayana"], key: "deity-vishnu.jpg" },
];

const RISHI_STYLES = [
  { terms: ["मधुच्छन्दा", "madhuchhanda"], colors: ["#6b281c", "#e7a43b"], emblem: "ऋ", portrait: "young" },
  { terms: ["गृत्समद", "gritsamada"], colors: ["#274b40", "#d0aa54"], emblem: "ॐ", portrait: "scholar" },
  { terms: ["विश्वामित्र", "vishvamitra"], colors: ["#43326b", "#e5b857"], emblem: "☼", portrait: "royal" },
  { terms: ["वामदेव", "vamadeva"], colors: ["#31536a", "#d99b58"], emblem: "ॐ", portrait: "ascetic" },
  { terms: ["अत्रि", "atri"], colors: ["#6b4133", "#d6b66e"], emblem: "ऋ", portrait: "elder" },
  { terms: ["भारद्वाज", "bharadvaja"], colors: ["#36534a", "#cf9c55"], emblem: "ॐ", portrait: "teacher" },
  { terms: ["वसिष्ठ", "vasishtha", "vashistha"], colors: ["#4c3a69", "#e1b658"], emblem: "ॐ", portrait: "vasistha" },
  { terms: ["कण्व", "kanva"], colors: ["#4f4a32", "#d5a85c"], emblem: "ऋ", portrait: "forest" },
  { terms: ["पवमान", "pavamana"], colors: ["#334b70", "#c3d3e2"], emblem: "सोम", portrait: "soma" },
  { terms: ["नारायण", "narayana"], colors: ["#31516b", "#e0b65f"], emblem: "ॐ", portrait: "meditation" },
  { terms: ["प्रजापति", "prajapati"], colors: ["#6b3f4c", "#e2b55a"], emblem: "कमल", portrait: "creator" },
];

const RASHI_GLYPHS = [
  { terms: ["मेष", "mesha", "aries"], glyph: "♈" },
  { terms: ["वृषभ", "vrishabha", "taurus"], glyph: "♉" },
  { terms: ["मिथुन", "mithuna", "gemini"], glyph: "♊" },
  { terms: ["कर्क", "karka", "cancer"], glyph: "♋" },
  { terms: ["सिंह", "simha", "leo"], glyph: "♌" },
  { terms: ["कन्या", "kanya", "virgo"], glyph: "♍" },
  { terms: ["तुला", "tula", "libra"], glyph: "♎" },
  { terms: ["वृश्चिक", "vrishchika", "vrischika", "scorpio"], glyph: "♏" },
  { terms: ["धनु", "dhanu", "sagittarius"], glyph: "♐" },
  { terms: ["मकर", "makara", "capricorn"], glyph: "♑" },
  { terms: ["कुम्भ", "कुंभ", "kumbha", "aquarius"], glyph: "♒" },
  { terms: ["मीन", "meena", "pisces"], glyph: "♓" },
];

const DEVATA_SYMBOLS = [
  { terms: ["सविता", "सवितृ", "savita", "savitri", "सूर्य", "surya"], glyph: "☼", colors: ["#70431c", "#f7bf4c"] },
  { terms: ["इन्द्र", "इंद्र", "indra"], glyph: "⚡", colors: ["#27445f", "#eab94e"] },
  { terms: ["सोम", "soma", "चन्द्र", "चंद्र", "moon"], glyph: "☾", colors: ["#30415f", "#d8dced"] },
  { terms: ["वरुण", "varuna"], glyph: "≈", colors: ["#174b67", "#69bfd0"] },
  { terms: ["वायु", "पवन", "vayu"], glyph: "〰", colors: ["#376054", "#bedb9a"] },
  { terms: ["उषा", "usha"], glyph: "☀", colors: ["#793c48", "#f4ac73"] },
  { terms: ["मरुत", "marut"], glyph: "✧", colors: ["#375b70", "#b2d8d7"] },
];

const NAME_KIND_TERMS = {
  rishi: ["ऋषि", "rishi", ...RISHI_STYLES.flatMap((style) => style.terms)],
  devata: [
    "देवता",
    "deity",
    ...DEVATA_IMAGES.flatMap((item) => item.terms),
    ...DEVATA_SYMBOLS.flatMap((item) => item.terms),
    "रुद्र",
    "rudra",
    "इन्द्र",
    "इंद्र",
    "indra",
    "सरस्वती",
    "saraswati",
    "विष्णु",
    "vishnu",
  ],
  rashi: [
    "राशि",
    "zodiac",
    ...RASHI_GLYPHS.flatMap((item) => item.terms),
  ],
};

function normalizedName(name) {
  return String(name || "").toLowerCase();
}

export function getVedicEntityType(name) {
  const value = normalizedName(name);
  if (!value) return null;
  for (const [type, terms] of Object.entries(NAME_KIND_TERMS)) {
    if (terms.some((term) => value.includes(term.toLowerCase()))) return type;
  }
  return null;
}

function getRishiStyle(name) {
  const value = normalizedName(name);
  return (
    RISHI_STYLES.find((style) =>
      style.terms.some((term) => value.includes(term.toLowerCase())),
    ) || { colors: ["#445044", "#d5ae63"], emblem: "ॐ", portrait: "ascetic" }
  );
}

function getDevataSymbol(name) {
  const value = normalizedName(name);
  return DEVATA_SYMBOLS.find((item) =>
    item.terms.some((term) => value.includes(term.toLowerCase())),
  ) || { glyph: "ॐ", colors: ["#51422f", "#e1b050"] };
}

function getRashiGlyph(name) {
  const value = normalizedName(name);
  return (
    RASHI_GLYPHS.find((item) =>
      item.terms.some((term) => value.includes(term.toLowerCase())),
    )?.glyph || "१२"
  );
}

function getDevataImage(name) {
  const value = normalizedName(name);
  const image = DEVATA_IMAGES.find((item) =>
    item.terms.some((term) => value.includes(term.toLowerCase())),
  );
  return image ? resolveLibraryImage(image.key) : null;
}

function RishiPortrait({ style }) {
  const accent = style.colors[1];

  if (style.portrait === "ascetic") {
    return (
      <g>
        <path d="M22 96c2-17 11-27 26-27s24 10 26 27z" fill="#c9954c" />
        <path d="M47 24c-9 5-13 15-12 26 1 11 5 17 13 20 8-3 12-9 13-20 1-11-3-21-12-26z" fill="#d7a477" />
        <path d="M35 42c0-15 4-23 13-23s13 8 13 23l-5 5c-1-10-4-15-8-15s-7 5-8 15z" fill="#342721" />
        <path d="M41 56c3 2 9 2 12 0l-2 12-4 5-4-5z" fill="#efe2cc" />
        <path d="M69 34v59M66 36h6" fill="none" stroke="#a27949" strokeWidth="3" strokeLinecap="round" />
        <path d="M18 45c-5 6-5 13 0 19M78 45c5 6 5 13 0 19" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        <path d="M46 35h4v11h-4z" fill="#a33a26" />
      </g>
    );
  }

  if (style.portrait === "teacher") {
    return (
      <g>
        <path d="M17 96c3-17 14-27 31-27s28 10 31 27z" fill="#a97a40" />
        <ellipse cx="46" cy="40" rx="14" ry="17" fill="#d8a273" />
        <path d="M32 37c1-14 6-21 14-21s13 7 14 21l-4 4c-2-8-6-12-10-12s-8 4-10 12z" fill="#47342a" />
        <path d="M39 52c3 3 11 3 14 0l-2 12-5 6-5-6z" fill="#eee0ca" />
        <path d="M58 67l22 4v20l-22 4z" fill="#e9d7a9" />
        <path d="M62 75l13-2M62 80l13-2M62 85l13-2" stroke="#715736" strokeWidth="2" />
        <path d="M46 34h4v11h-4z" fill="#a33a26" />
        <circle cx="23" cy="79" r="7" fill="none" stroke={accent} strokeWidth="2" />
      </g>
    );
  }

  if (style.portrait === "vasistha") {
    return (
      <g>
        <path d="M18 96c2-18 13-28 30-28s28 10 30 28z" fill="#b69a64" />
        <ellipse cx="48" cy="41" rx="15" ry="18" fill="#d6a77a" />
        <path d="M32 41c0-16 7-24 16-24s16 8 16 24l-4 5c-2-12-6-17-12-17s-10 5-12 17z" fill="#e3dfd1" />
        <path d="M36 50c3 5 6 7 12 7s9-2 12-7l-4 22-8 11-8-11z" fill="#f3efe3" />
        <path d="M35 71c-7 4-9 11-8 20M61 71c7 4 9 11 8 20" fill="none" stroke="#e3dfd1" strokeWidth="4" strokeLinecap="round" />
        <path d="M72 48v44M69 50h6" fill="none" stroke="#81613d" strokeWidth="3" strokeLinecap="round" />
        <path d="M45 35h5v12h-5z" fill="#a33a26" />
        <path d="M14 80c5-7 12-7 16 0M14 80v8h16v-8" fill="none" stroke={accent} strokeWidth="2" />
      </g>
    );
  }

  if (style.portrait === "soma") {
    return (
      <g>
        <path d="M18 96c2-18 13-27 30-27s28 9 30 27z" fill="#5c7290" />
        <path d="M25 25a13 13 0 1 0 17 18 11 11 0 1 1-17-18z" fill="#f3e7c2" />
        <circle cx="60" cy="25" r="2" fill="#fff4d2" />
        <circle cx="70" cy="34" r="1.5" fill="#fff4d2" />
        <ellipse cx="48" cy="43" rx="14" ry="17" fill="#d7a77b" />
        <path d="M34 40c0-14 6-21 14-21s14 7 14 21l-4 4c-2-8-6-13-10-13s-8 5-10 13z" fill="#44352c" />
        <path d="M40 55c3 3 13 3 16 0l-3 12-5 6-5-6z" fill="#eee5d5" />
        <path d="M29 79c6-7 12-10 19-10s13 3 19 10" fill="none" stroke="#d3ddeb" strokeWidth="3" />
        <path d="M46 36h4v11h-4z" fill="#9e4742" />
      </g>
    );
  }

  if (style.portrait === "royal") {
    return (
      <g>
        <path d="M12 94V42l7-21 7 21v52M70 94V42l7-21 7 21v52" fill="none" stroke={accent} strokeWidth="3" />
        <path d="M27 96c2-20 11-29 21-29s19 9 21 29z" fill="#d0a04b" />
        <path d="M37 68l11 11 11-11 5 28H32z" fill="#edf0d8" fillOpacity=".85" />
        <path d="M34 42c0-17 6-25 14-25s14 8 14 25l-4 9H38z" fill="#30221e" />
        <ellipse cx="48" cy="43" rx="13" ry="16" fill="#d9a16d" />
        <path d="M35 37c2-13 8-20 13-20s12 7 13 20c-8-4-18-4-26 0z" fill="#30221e" />
        <path d="M40 53c4 4 12 4 16 0l-2 12-6 7-6-7z" fill="#f3dfc5" />
        <path d="M33 27l15-11 15 11-4 4H37z" fill={accent} />
        <circle cx="48" cy="20" r="3" fill="#fff1bc" />
        <path d="M46 38h4v11h-4z" fill="#a33a26" />
      </g>
    );
  }

  if (style.portrait === "elder") {
    return (
      <g>
        <path d="M16 96c2-19 14-29 32-29s30 10 32 29z" fill="#d7d1bb" />
        <path d="M38 68l10 10 10-10 8 28H30z" fill={accent} fillOpacity=".8" />
        <ellipse cx="48" cy="42" rx="16" ry="19" fill="#d6a77a" />
        <path d="M30 42c0-16 7-25 18-25s18 9 18 25l-5 5c0-12-6-17-13-17s-13 5-13 17z" fill="#e1dfd4" />
        <path d="M36 48c4 4 6 6 12 6s8-2 12-6l-3 19-9 13-9-13z" fill="#f0ede3" />
        <path d="M32 44c-5 8-5 20-1 27M64 44c5 8 5 20 1 27" fill="none" stroke="#e1dfd4" strokeWidth="5" strokeLinecap="round" />
        <path d="M69 50v43M66 51h6" fill="none" stroke="#916941" strokeWidth="3" strokeLinecap="round" />
        <path d="M46 36h4v12h-4z" fill="#a33a26" />
      </g>
    );
  }

  if (style.portrait === "meditation") {
    return (
      <g>
        <circle cx="48" cy="40" r="24" fill="none" stroke={accent} strokeWidth="3" strokeOpacity=".8" />
        <path d="M30 47c0-14 8-22 18-22s18 8 18 22l-5 8H35z" fill="#282421" />
        <ellipse cx="48" cy="45" rx="13" ry="15" fill="#d5a276" />
        <path d="M40 54c4 3 12 3 16 0l-2 10h-12z" fill="#f1dfc7" />
        <path d="M18 88c7-8 17-11 30-11s23 3 30 11l-5 8H23z" fill="#dba84f" />
        <path d="M28 81c8-8 15-12 20-12s12 4 20 12M35 92l13-10 13 10" fill="none" stroke="#f6dfaa" strokeWidth="4" strokeLinecap="round" />
        <path d="M46 39h4v10h-4z" fill="#a33a26" />
      </g>
    );
  }

  if (style.portrait === "creator") {
    return (
      <g>
        <path d="M18 94c5-14 15-22 30-22s25 8 30 22z" fill="#d2a24c" />
        <path d="M22 80c10 2 17 6 26 14 9-8 16-12 26-14M27 85l21-1 21 1" fill="none" stroke="#ffe0a2" strokeWidth="3" strokeLinecap="round" />
        {[[-15, 0], [15, 0], [0, -13], [0, 13]].map(([dx, dy], index) => (
          <g key={index} transform={`translate(${dx} ${dy})`}>
            <ellipse cx="48" cy="43" rx="8" ry="10" fill="#d8a273" />
            <path d="M40 41c0-8 3-12 8-12s8 4 8 12l-3 2c-2-4-8-4-10 0z" fill="#403128" />
            <path d="M45 51c2 2 4 2 6 0" fill="none" stroke="#efe2c8" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
        <circle cx="48" cy="16" r="4" fill={accent} />
      </g>
    );
  }

  if (style.portrait === "scholar") {
    return (
      <g>
        <path d="M20 96c2-17 13-26 28-26s26 9 28 26z" fill="#c9954c" />
        <ellipse cx="48" cy="42" rx="15" ry="18" fill="#d8a273" />
        <path d="M33 39c0-15 6-22 15-22s15 7 15 22l-4 6c-2-10-7-15-11-15s-9 5-11 15z" fill="#49352b" />
        <path d="M38 52c3 3 6 4 10 4s7-1 10-4l-3 13-7 7-7-7z" fill="#efe4d1" />
        <path d="M58 76l22-8v22l-22 5z" fill="#e8d4a0" />
        <path d="M62 77l14-5M62 82l14-5M62 87l14-5" stroke="#81643c" strokeWidth="2" />
        <path d="M46 37h4v11h-4z" fill="#a33a26" />
      </g>
    );
  }

  if (style.portrait === "forest") {
    return (
      <g>
        <path d="M15 95V37M80 95V37" stroke="#9cbe80" strokeWidth="3" />
        <path d="M6 48l10-17 10 17zM70 48l10-17 10 17z" fill="#9cbe80" fillOpacity=".8" />
        <path d="M20 96c2-18 12-27 28-27s26 9 28 27z" fill="#b68e4c" />
        <ellipse cx="48" cy="42" rx="14" ry="17" fill="#d6a073" />
        <path d="M34 39c1-14 6-21 14-21s13 7 14 21l-4 4c-2-8-7-12-10-12s-8 4-10 12z" fill="#382a23" />
        <path d="M41 54c4 3 10 3 14 0l-2 11-5 7-5-7z" fill="#eee0c8" />
        <path d="M46 37h4v11h-4z" fill="#a33a26" />
        <path d="M24 62l6-8 6 8M66 62l6-8 6 8" fill="none" stroke="#b8d18c" strokeWidth="3" />
      </g>
    );
  }

  return (
    <g>
      <path d="M14 96c2-20 15-30 34-30s32 10 34 30z" fill="#d69c49" />
      <path d="M35 69l13 11 13-11 8 27H27z" fill="#f3d486" fillOpacity=".75" />
      <ellipse cx="48" cy="44" rx="15" ry="18" fill="#d79c68" />
      <path d="M33 39c2-14 8-21 15-21s13 7 15 21c-8-4-22-4-30 0z" fill="#33221e" />
      <path d="M38 53c4 4 16 4 20 0l-3 13-7 8-7-8z" fill="#f3dfc5" />
      <circle cx="48" cy="22" r="5" fill={accent} />
      <path d="M46 38h4v12h-4z" fill="#a33a26" />
    </g>
  );
}

export default function VedicEntityImage({
  name,
  type = "auto",
  className = "h-12 w-12",
}) {
  const generatedId = useId().replace(/:/g, "");
  const resolvedType = type === "auto" ? getVedicEntityType(name) : type;
  const devataImage = resolvedType === "devata" ? getDevataImage(name) : null;
  const rishiStyle = resolvedType === "rishi" ? getRishiStyle(name) : null;

  if (devataImage) {
    return (
      <img
        src={devataImage}
        alt={`${name} illustration`}
        className={`shrink-0 rounded-xl object-cover ${className}`}
        loading="lazy"
      />
    );
  }

  const palette =
    resolvedType === "rishi"
      ? getRishiStyle(name).colors
      : resolvedType === "devata"
        ? getDevataSymbol(name).colors
        : ["#283b52", "#d6ad59"];
  const gradientId = `vedic-entity-${generatedId}`;

  return (
    <svg
      viewBox="0 0 96 96"
      role="img"
      aria-label={`${name} illustration`}
      className={`shrink-0 rounded-xl ${className}`}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette[0]} />
          <stop offset="100%" stopColor={palette[1]} />
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="18" fill={`url(#${gradientId})`} />
      <circle cx="48" cy="48" r="37" fill="none" stroke="#fff4d2" strokeOpacity=".3" />
      {resolvedType === "rishi" ? (
        <RishiPortrait style={rishiStyle} />
      ) : resolvedType === "rashi" ? (
        <>
          <circle cx="48" cy="48" r="27" fill="none" stroke="#f8e6b7" strokeWidth="2" />
          <circle cx="48" cy="48" r="17" fill="#fff2cf" fillOpacity=".12" />
          {Array.from({ length: 12 }, (_, index) => {
            const angle = (index * Math.PI) / 6;
            const x = 48 + Math.cos(angle) * 35;
            const y = 48 + Math.sin(angle) * 35;
            return <circle key={index} cx={x} cy={y} r="1.5" fill="#fff4d2" />;
          })}
          <text x="48" y="57" textAnchor="middle" fill="#fff3cf" fontSize="29" fontWeight="600">
            {getRashiGlyph(name)}
          </text>
        </>
      ) : (
        <>
          <circle cx="48" cy="48" r="25" fill="#fff5d5" fillOpacity=".16" />
          <text x="48" y="60" textAnchor="middle" fill="#fff2cf" fontSize="40" fontWeight="600">
            {getDevataSymbol(name).glyph}
          </text>
        </>
      )}
    </svg>
  );
}
