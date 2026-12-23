import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";

export function usePhone() {
  const [phone, setPhone] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setPhone(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return phone;
}

export function ReadingSection({ id, label, children, className, initiallyOpen = false }) {
  const phone = usePhone();
  const [expanded, setExpanded] = useState(initiallyOpen);
  useEffect(() => {
    function reveal() {
      if (window.location.hash === "#" + id) setExpanded(true);
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [id]);

  return (
    <section id={id} className={className}>
      {phone && (
        <button type="button" className="reading-toggle" aria-expanded={expanded}
          aria-controls={id + "-body"} onClick={() => setExpanded(!expanded)}>
          {label}<span aria-hidden="true">{expanded ? "−" : "+"}</span>
        </button>
      )}
      <div id={id + "-body"} className={phone && !expanded ? "hidden" : "contents"}>
        {children}
      </div>
    </section>
  );
}

export function ReadingIntro({ children, className, lines = 3 }) {
  const { isHindi } = useLanguage();
  const ref = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [long, setLong] = useState(false);
  useEffect(() => {
    const node = ref.current;
    const observer = new ResizeObserver(() => {
      if (!expanded) setLong(node.scrollHeight > node.clientHeight + 1);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [expanded, children]);

  return (
    <>
      <p ref={ref} className={"reading-summary " + className + (expanded ? "" : " reading-intro")}
        style={{ "--intro-lines": lines }}>{children}</p>
      {long && (
        <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}
          className="min-h-[44px] text-sm font-semibold underline underline-offset-4 text-[var(--veda-red-800)] md:hidden">
          {expanded ? (isHindi ? "कम दिखाएँ" : "Show less") : (isHindi ? "और पढ़ें" : "Read more")}
        </button>
      )}
    </>
  );
}
