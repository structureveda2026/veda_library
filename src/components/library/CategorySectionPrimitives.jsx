import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus, Minus, ChevronDown, ChevronUp } from "lucide-react";
import Breadcrumb from "./Breadcrumb.jsx";

export function SectionHeading({
  title,
  actionLabel,
  actionTo,
  onAction,
  className = "",
}) {
  return (
    <div className={`flex items-baseline justify-between gap-4 mb-6 ${className}`}>
      <h2 className="font-serif-title text-[24px] md:text-[28px] font-bold text-[var(--veda-ink-900)] leading-tight">
        {title}
      </h2>
      {actionLabel && actionTo ? (
        <Link
          to={actionTo}
          className="text-[14px] font-medium text-[var(--veda-red-800)] hover:underline whitespace-nowrap shrink-0 inline-flex items-center gap-1"
        >
          {actionLabel} <ArrowRight size={14} aria-hidden="true" />
        </Link>
      ) : actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="text-[14px] font-medium text-[var(--veda-red-800)] hover:underline whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0"
        >
          {actionLabel} <ArrowRight size={14} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

export function CategoryHero({
  breadcrumbs = [],
  devanagariTitle,
  title,
  subtitle,
  aboutToggleLabel,
  aboutText,
  aboutOpen = false,
  onToggleAbout,
  statsLine,
  primaryCtaLabel,
  onPrimaryCta,
  secondaryCtaLabel,
  secondaryCtaTo,
  imageSrc,
  imageAlt,
}) {
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-5 pb-10">
      <Breadcrumb items={breadcrumbs} />

      <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-6 space-y-3.5">
          {devanagariTitle && (
            <div className="font-devanagari text-[22px] md:text-[26px] font-bold text-[var(--veda-red-800)] leading-snug">
              {devanagariTitle}
            </div>
          )}

          <h1 className="font-serif-title text-[34px] md:text-[44px] font-bold text-[var(--veda-ink-900)] leading-[1.12] tracking-tight">
            {title}
          </h1>

          {subtitle && (
            <p className="text-[15px] md:text-[16px] text-[#4A3828] leading-relaxed max-w-[520px]">
              {subtitle}
            </p>
          )}

          {aboutToggleLabel && aboutText && (
            <div>
              <button
                type="button"
                onClick={onToggleAbout}
                aria-expanded={aboutOpen}
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--veda-red-800)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
              >
                {aboutToggleLabel}
                {aboutOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {aboutOpen && (
                <p className="mt-2 text-[14px] text-[#5C4938] leading-relaxed bg-[#FFFAF0] border border-[#E3D3B3] rounded-[10px] p-3.5 max-w-[520px]">
                  {aboutText}
                </p>
              )}
            </div>
          )}

          {statsLine && (
            <p className="text-[13.5px] font-medium text-[#6B5A4A]">
              {statsLine}
            </p>
          )}

          <div className="pt-2 flex flex-wrap items-center gap-4">
            {primaryCtaLabel && (
              <button
                type="button"
                onClick={onPrimaryCta}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-[var(--veda-red-800)] hover:bg-[var(--veda-red-900)] text-white text-[14px] font-semibold transition-colors cursor-pointer border-0"
              >
                {primaryCtaLabel} <ArrowRight size={15} aria-hidden="true" />
              </button>
            )}
            {secondaryCtaLabel && secondaryCtaTo && (
              <Link
                to={secondaryCtaTo}
                className="text-[14px] font-medium text-[var(--veda-red-800)] hover:underline underline-offset-4"
              >
                {secondaryCtaLabel}
              </Link>
            )}
          </div>
        </div>

        <div className="md:col-span-6">
          <div className="rounded-[12px] overflow-hidden border border-[#E3D3B3] bg-[#FFFAF0] shadow-[0_2px_10px_rgba(60,30,10,0.07)]">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="w-full aspect-[16/10] object-cover block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CategoryTimeline({
  title,
  actionLabel,
  actionTo,
  steps = [],
}) {
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
      <SectionHeading title={title} actionLabel={actionLabel} actionTo={actionTo} />

      {/* Desktop horizontal timeline */}
      <div className="hidden md:block relative pt-2">
        <div
          className="absolute top-[22px] left-[4%] right-[4%] h-[2px] bg-[#E3D3B3]"
          aria-hidden="true"
        />
        <div
          className="grid gap-3 relative"
          style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
        >
          {steps.map((step) => (
            <div key={step.num} className="flex flex-col items-center text-center px-1">
              <div className="w-9 h-9 rounded-full bg-[#C98A12] text-white font-semibold text-[14px] flex items-center justify-center shadow-sm border-2 border-[var(--veda-cream-100)] relative z-10">
                {step.num}
              </div>
              <div className="mt-2.5 text-[13.5px] font-bold text-[var(--veda-ink-900)] leading-snug">
                {step.title}
              </div>
              <div className="mt-0.5 text-[12.5px] text-[#6B5A4A] leading-snug">
                {step.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile vertical timeline */}
      <div className="md:hidden relative pl-7 space-y-4">
        <div
          className="absolute left-[13px] top-2 bottom-2 w-[2px] bg-[#E3D3B3]"
          aria-hidden="true"
        />
        {steps.map((step) => (
          <div key={step.num} className="relative flex items-start gap-3">
            <div className="absolute -left-7 w-7 h-7 rounded-full bg-[#C98A12] text-white font-semibold text-[13px] flex items-center justify-center border-2 border-[var(--veda-cream-100)]">
              {step.num}
            </div>
            <div>
              <div className="text-[14px] font-bold text-[var(--veda-ink-900)]">{step.title}</div>
              <div className="text-[13px] text-[#6B5A4A]">{step.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CategoryFAQ({
  title,
  faqs = [],
  openIdx = 0,
  onToggle,
}) {
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-14">
      <h2 className="font-serif-title text-[24px] md:text-[28px] font-bold text-[var(--veda-ink-900)] mb-5">
        {title}
      </h2>
      <div className="rounded-[12px] border border-[#E3D3B3] bg-[#FFFAF0] divide-y divide-[#E3D3B3] overflow-hidden shadow-[0_1px_2px_rgba(60,30,10,0.06)]">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={faq.q || idx}>
              <button
                type="button"
                onClick={() => onToggle(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer bg-transparent border-0 hover:bg-[#FAF1E0] transition-colors"
              >
                <span className="text-[15px] font-semibold text-[var(--veda-ink-900)]">
                  {faq.q}
                </span>
                <span className="text-[var(--veda-red-800)] shrink-0" aria-hidden="true">
                  {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-[14px] text-[#5C4938] leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
