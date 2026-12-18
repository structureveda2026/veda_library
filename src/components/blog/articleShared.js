/**
 * Shared helpers for the Articles (blog) hub and reader pages.
 * Pure data/formatting utilities — the API calls stay in services/blogService.js.
 */
import imgCatAllArticles from "../../assets/images/library/cards/cat-all-articles.jpg";
import imgCatAstrology from "../../assets/images/library/cards/cat-vedic-astrology.jpg";
import imgCatMantra from "../../assets/images/library/cards/cat-mantra-stotrams.jpg";
import imgCatVastu from "../../assets/images/library/cards/cat-vastu-shastra.jpg";
import imgCatPuja from "../../assets/images/library/cards/cat-puja-rituals.jpg";
import imgCatVrat from "../../assets/images/library/cards/cat-vrat-katha.jpg";
import imgCatRudraksha from "../../assets/images/library/cards/cat-rudraksha-gemstones.jpg";
import imgCatAyurveda from "../../assets/images/library/cards/cat-ayurveda-health.jpg";

export const ARTICLE_TOPICS = [
  { key: "All", en: "All Articles", hi: "समस्त लेख", hinglish: "Sabhi Lekh", image: imgCatAllArticles },
  { key: "Vedic Astrology", en: "Vedic Astrology", hi: "वैदिक ज्योतिष", hinglish: "Vedic Jyotish", image: imgCatAstrology },
  { key: "Mantras & Stotrams", en: "Mantras & Stotrams", hi: "मंत्र एवं स्तोत्र", hinglish: "Mantra aur Stotra", image: imgCatMantra },
  { key: "Vastu Shastra", en: "Vastu Shastra", hi: "वास्तु शास्त्र", hinglish: "Vastu Shastra", image: imgCatVastu },
  { key: "Puja & Rituals", en: "Puja & Rituals", hi: "पूजा एवं अनुष्ठान", hinglish: "Puja aur Anushthan", image: imgCatPuja },
  { key: "Vrat & Katha", en: "Vrat & Katha", hi: "व्रत एवं कथा", hinglish: "Vrat aur Katha", image: imgCatVrat },
  { key: "Rudraksha & Gemstones", en: "Rudraksha & Gemstones", hi: "रुद्राक्ष एवं रत्न", hinglish: "Rudraksha aur Ratna", image: imgCatRudraksha },
  { key: "Ayurveda & Health", en: "Ayurveda & Health", hi: "आयुर्वेद एवं स्वास्थ्य", hinglish: "Ayurveda aur Swasthya", image: imgCatAyurveda },
];

export const POPULAR_TAGS = [
  { key: "Lord Shiva", hi: "भगवान शिव" },
  { key: "Rudrabhishek", hi: "रुद्राभिषेक" },
  { key: "Navgrah", hi: "नवग्रह" },
  { key: "Vedic Astrology", hi: "वैदिक ज्योतिष" },
  { key: "Mantras", hi: "मंत्र साधना" },
  { key: "Vastu Tips", hi: "वास्तु शास्त्र" },
  { key: "Ayurveda", hi: "आयुर्वेद" },
  { key: "Daily Sadhana", hi: "दैनिक साधना" },
  { key: "Rigveda", hi: "ऋग्वेद" },
];

export const DEFAULT_ARTICLE_IMAGE = imgCatAllArticles;

/** Translate helper bound to the current UI language. */
export function makeL(language) {
  return (en, hi, hinglish) => {
    if (language === "hi") return hi ?? en;
    if (language === "hinglish") return hinglish ?? en;
    return en;
  };
}

export function topicFor(category = "") {
  const c = String(category || "").toLowerCase();
  return ARTICLE_TOPICS.find((t) => t.key.toLowerCase() === c) || null;
}

export function topicLabel(category, language) {
  const t = topicFor(category);
  if (!t) return category || (language === "hi" ? "वैदिक ज्ञान" : "Vedic Wisdom");
  return t[language] || t.en;
}

export function topicImage(category) {
  return topicFor(category)?.image || DEFAULT_ARTICLE_IMAGE;
}

function toArray(v) {
  if (Array.isArray(v)) return v.filter(Boolean).map(String);
  if (typeof v === "string" && v.trim()) {
    try {
      const parsed = JSON.parse(v);
      if (Array.isArray(parsed)) return parsed.filter(Boolean).map(String);
    } catch {
      return v.split(",").map((s) => s.trim()).filter(Boolean);
    }
  }
  return [];
}

/** Make API and fallback records the same shape (tags array, booleans, numbers). */
export function normalizeBlog(b) {
  if (!b) return b;
  return {
    ...b,
    tags: toArray(b.tags).map((t) => t.replace(/^#/, "")),
    isFeatured: b.isFeatured === true || b.isFeatured === "true",
    viewsCount: b.viewsCount != null && b.viewsCount !== "" ? Number(b.viewsCount) || 0 : undefined,
  };
}

/** Pick a localized field (title, subtitle, excerpt, content) with sensible fallbacks. */
export function pickField(blog, field, language) {
  if (!blog) return "";
  const en = blog[field];
  const hi = blog[`${field}Hi`];
  const hg = blog[`${field}Hinglish`];
  if (language === "hi") return hi || en || hg || "";
  if (language === "hinglish") return hg || en || hi || "";
  return en || hi || hg || "";
}

export function availableLanguages(blog) {
  if (!blog) return [];
  const langs = [];
  if (blog.content) langs.push("en");
  if (blog.contentHi) langs.push("hi");
  if (blog.contentHinglish) langs.push("hinglish");
  return langs;
}

export function formatArticleDate(dateString, language) {
  if (!dateString) return "";
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(language === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatReadTime(readTime, language) {
  const m = String(readTime || "").match(/\d+/);
  const n = m ? m[0] : "5";
  if (language === "hi") return `${n} मिनट पठन`;
  if (language === "hinglish") return `${n} min padhai`;
  return `${n} min read`;
}

export function articleHref(blog) {
  return `/library/articles/${blog?.slug || blog?.id || ""}`;
}

/* ------------------------------------------------------------------ */
/* Content rendering: markdown or CMS HTML → sanitized HTML + TOC      */
/* ------------------------------------------------------------------ */

const escapeHtml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function inlineMd(s) {
  return escapeHtml(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, "$1<em>$2</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
}

export function looksLikeHtml(text = "") {
  return /<(p|h[1-6]|div|ul|ol|li|blockquote|table|br|span|strong|em)\b[^>]*>/i.test(text);
}

export function markdownToHtml(md = "") {
  const lines = String(md).replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let list = null; // "ul" | "ol"
  let quote = [];
  let table = [];
  let para = [];

  const flushPara = () => {
    if (para.length) out.push(`<p>${inlineMd(para.join(" "))}</p>`);
    para = [];
  };
  const flushList = () => {
    if (list) out.push(`</${list}>`);
    list = null;
  };
  const flushQuote = () => {
    if (!quote.length) return;
    const body = quote
      .map((l) => l.replace(/^>\s?/, "").trim())
      .filter((l) => l.length)
      .map((l) => `<p>${inlineMd(l)}</p>`)
      .join("");
    out.push(`<blockquote>${body}</blockquote>`);
    quote = [];
  };
  const flushTable = () => {
    if (!table.length) return;
    const rows = table.filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c)));
    const [head, ...body] = rows;
    let html = "<table><thead><tr>";
    html += (head || []).map((c) => `<th>${inlineMd(c)}</th>`).join("");
    html += "</tr></thead><tbody>";
    html += body.map((r) => `<tr>${r.map((c) => `<td>${inlineMd(c)}</td>`).join("")}</tr>`).join("");
    html += "</tbody></table>";
    out.push(html);
    table = [];
  };
  const flushAll = () => {
    flushPara();
    flushList();
    flushQuote();
    flushTable();
  };

  for (const raw of lines) {
    const t = raw.trim();
    if (t.startsWith("|") && t.endsWith("|") && t.length > 1) {
      flushPara();
      flushList();
      flushQuote();
      table.push(t.slice(1, -1).split("|").map((c) => c.trim()));
      continue;
    } else if (table.length) flushTable();

    if (t.startsWith(">")) {
      flushPara();
      flushList();
      quote.push(t);
      continue;
    } else if (quote.length) flushQuote();

    if (!t) {
      flushPara();
      flushList();
      continue;
    }
    const h = t.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      flushAll();
      const level = Math.min(4, Math.max(2, h[1].length));
      out.push(`<h${level}>${inlineMd(h[2].replace(/\*\*/g, ""))}</h${level}>`);
      continue;
    }
    if (/^(-{3,}|\*{3,})$/.test(t)) {
      flushAll();
      out.push("<hr/>");
      continue;
    }
    const ul = t.match(/^[-*•]\s+(.*)$/);
    const ol = t.match(/^\d+[.)]\s+(.*)$/);
    if (ul || ol) {
      flushPara();
      const kind = ul ? "ul" : "ol";
      if (list !== kind) {
        flushList();
        out.push(`<${kind}>`);
        list = kind;
      }
      out.push(`<li>${inlineMd((ul || ol)[1])}</li>`);
      continue;
    }
    flushList();
    para.push(t);
  }
  flushAll();
  return out.join("\n");
}

const ALLOWED_TAGS = new Set([
  "P", "BR", "HR", "H2", "H3", "H4", "STRONG", "B", "EM", "I", "U", "S", "SUB", "SUP", "SPAN",
  "UL", "OL", "LI", "BLOCKQUOTE", "A", "IMG", "FIGURE", "FIGCAPTION", "TABLE", "THEAD", "TBODY",
  "TR", "TH", "TD", "CODE", "PRE", "MARK", "SMALL", "DIV",
]);
const DROP_WITH_CONTENT = new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "FORM", "INPUT", "BUTTON", "SELECT", "TEXTAREA", "SVG", "NOSCRIPT"]);

const slugify = (text, i) =>
  `sec-${i}-${String(text).toLowerCase().trim().replace(/[^\w\u0900-\u097F]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60)}`;

/**
 * Turn article content (markdown or CMS HTML) into safe HTML, plus a table of contents.
 * Inline styles/classes from the CMS are removed so the page theme controls the look.
 */
export function prepareArticleContent(text = "") {
  if (!text || typeof window === "undefined" || typeof DOMParser === "undefined") {
    return { html: "", toc: [], words: 0 };
  }
  const source = looksLikeHtml(text) ? text : markdownToHtml(text);
  const doc = new DOMParser().parseFromString(`<div id="__root">${source}</div>`, "text/html");
  const root = doc.getElementById("__root");

  const clean = (el) => {
    [...el.children].forEach(clean); // children first, so unwrapping is safe
    if (el === root) return;
    let tag = el.tagName;
    if (DROP_WITH_CONTENT.has(tag)) {
      el.remove();
      return;
    }
    if (tag === "H1" || tag === "H5" || tag === "H6") {
      const replacement = doc.createElement(tag === "H1" ? "h2" : "h4");
      while (el.firstChild) replacement.appendChild(el.firstChild);
      el.replaceWith(replacement);
      el = replacement;
      tag = el.tagName;
    }
    if (!ALLOWED_TAGS.has(tag)) {
      const frag = doc.createDocumentFragment();
      while (el.firstChild) frag.appendChild(el.firstChild);
      el.replaceWith(frag);
      return;
    }
    [...el.attributes].forEach((attr) => {
      const name = attr.name.toLowerCase();
      const keep =
        (tag === "A" && (name === "href" || name === "title")) ||
        (tag === "IMG" && (name === "src" || name === "alt")) ||
        ((tag === "TD" || tag === "TH") && (name === "colspan" || name === "rowspan"));
      if (!keep) el.removeAttribute(attr.name);
    });
    if (tag === "A") {
      const href = el.getAttribute("href") || "";
      if (/^\s*(javascript|data|vbscript):/i.test(href)) el.removeAttribute("href");
      if (/^https?:\/\//i.test(href) && !href.includes("vedastructure.com")) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    }
    if (tag === "IMG") {
      const src = el.getAttribute("src") || "";
      if (!/^(https?:)?\/\//i.test(src) && !src.startsWith("/")) el.remove();
      else el.setAttribute("loading", "lazy");
    }
  };
  clean(root);

  // Remove empty paragraphs/spans left behind by the CMS editor
  root.querySelectorAll("p, span, div").forEach((el) => {
    if (!el.textContent.replace(/\u00a0/g, " ").trim() && !el.querySelector("img")) el.remove();
  });

  const toc = [];
  root.querySelectorAll("h2, h3").forEach((h, i) => {
    const text = h.textContent.replace(/\s+/g, " ").trim();
    if (!text) return;
    const id = slugify(text, i);
    h.setAttribute("id", id);
    toc.push({ id, text, level: h.tagName === "H2" ? 2 : 3 });
  });

  const words = root.textContent.trim().split(/\s+/).filter(Boolean).length;
  return { html: root.innerHTML, toc, words };
}

/** Plain-text excerpt for cards and SEO. */
export function plainExcerpt(blog, language, max = 170) {
  const raw = pickField(blog, "excerpt", language) || pickField(blog, "subtitle", language) || pickField(blog, "content", language) || "";
  const text = String(raw)
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`|]/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, "")}…` : text;
}

/* Saved (bookmarked) articles, kept on this device. */
const SAVED_KEY = "veda-library:saved-articles";
export function getSavedArticles() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
  } catch {
    return [];
  }
}
export function toggleSavedArticle(slug) {
  const list = getSavedArticles();
  const next = list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
  return next.includes(slug);
}
