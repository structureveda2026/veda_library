import React from "react";
import Breadcrumb from "./Breadcrumb.jsx";

/**
 * Shared PageHero matching Image 2 (Rigveda listing hero):
 * Breadcrumb -> Devanagari title -> English subtitle -> max 2-line description -> real stats row,
 * with warm manuscript/temple artwork blended cleanly on the right.
 */
export default function PageHero({
  breadcrumbs = [],
  titleDevanagari,
  titleEnglish,
  description,
  stats = [],
  image,
  imageAlt = "",
  children,
}) {
  return (
    <section className="relative overflow-hidden bg-[#FEF7E7] border-b border-[#E3D3B3]">
      {image && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-full object-cover object-right opacity-90"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #FEF7E7 0%, rgba(254,247,231,0.95) 42%, rgba(254,247,231,0.6) 68%, rgba(254,247,231,0.12) 100%)",
            }}
          />
        </div>
      )}

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {breadcrumbs.length > 0 && (
          <div className="mb-3">
            <Breadcrumb items={breadcrumbs} />
          </div>
        )}

        <div className="max-w-2xl">
          {titleDevanagari && (
            <h1 className="font-serif text-[32px] sm:text-[42px] font-bold text-[#7E0F15] leading-[1.15]">
              {titleDevanagari}
            </h1>
          )}

          {titleEnglish && (
            <p className="font-serif text-[19px] sm:text-[23px] font-bold text-[#2A1A12] mt-1 leading-snug">
              {titleEnglish}
            </p>
          )}

          {description && (
            <p className="text-[14px] sm:text-[15px] text-[#3A2A1E] mt-2 leading-relaxed line-clamp-2 max-w-xl">
              {description}
            </p>
          )}

          {stats.length > 0 && (
            <div className="mt-4 inline-flex flex-wrap items-stretch rounded-[12px] border border-[#E3D3B3] bg-[#FFF9EF]/95 shadow-[0_1px_2px_rgba(60,30,10,0.06)] divide-x divide-[#E3D3B3]">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={`${stat.label}-${idx}`}
                    className="flex items-center gap-2.5 px-4 py-2.5"
                  >
                    {Icon && <Icon className="w-5 h-5 text-[#B8893A] shrink-0" />}
                    <div>
                      <span className="block text-[15px] font-bold text-[#2A1A12] leading-tight">
                        {stat.value}
                      </span>
                      <span className="block text-[12px] font-medium text-[#6B5A4A]">
                        {stat.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {children}
        </div>
      </div>
    </section>
  );
}
