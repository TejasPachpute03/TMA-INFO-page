"use client";

import { useLanguage } from "./LanguageContext";

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-8 md:py-10">
      <div className="tma-container">
        <div className="mb-5 max-w-[680px]">
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h2 className="font-tma-serif mt-2 text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#111111]">
            {t.about.titleBefore}
            <span className="text-[#b38b00]">{t.about.titleAccent}</span>
          </h2>
        </div>

        {/* Full-width Who We Are dark marble card */}
        <article className="print-preserve relative isolate overflow-hidden rounded-[24px] border border-[#f5c800]/32 bg-[#111111] bg-[url('/images/about_bg_2.jpg')] bg-cover bg-right p-7 shadow-[0_18px_44px_rgba(0,0,0,0.16)] md:p-10">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10"
            style={{
              background:
                "linear-gradient(120deg, rgba(10, 10, 9, 0.9) 0%, rgba(12, 12, 11, 0.8) 65%, rgba(12, 12, 11, 0.72) 100%)",
            }}
          />
          <div className="w-full space-y-5 text-left md:text-justify">
            {t.about.paragraphs.map((para, i) => (
              <p
                key={i}
                className="w-full text-[15.5px] leading-[1.85] text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] md:text-[16.5px]"
              >
                {para}
              </p>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
