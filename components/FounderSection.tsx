"use client";

import { useLanguage } from "./LanguageContext";

export default function FounderSection() {
  const { t } = useLanguage();

  return (
    <section
      id="leadership"
      className="print-preserve section-dark-grid relative overflow-hidden bg-[#0d0d0d] py-12 text-white/85 md:py-16"
    >
      <div className="tma-container relative z-10">
        <div className="mb-8 max-w-[680px]">
          <span className="eyebrow eyebrow-dark">{t.founder.eyebrow}</span>
          <h2 className="font-tma-serif mt-2 text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-white">
            {t.founder.titleBefore}
            <span className="text-[#f5c800]">{t.founder.titleAccent}</span>
          </h2>
          <p className="mt-2.5 text-[15.4px] text-white/68">{t.founder.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {/* Left: Founder Card (matched warm cream + 4px yellow bar) */}
          <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-black/12 bg-[#faf7f2] py-8 pr-8 pl-9 text-[#111111] shadow-[0_20px_50px_rgba(0,0,0,0.38)]">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-[#f5c800]" />
            <div>
              <div className="mb-4.5 flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="font-tma-serif grid h-[72px] w-[72px] shrink-0 place-items-center rounded-[18px] border-2 border-[#f5c800] bg-gradient-to-br from-[#111111] to-[#24231f] text-[26px] font-bold text-[#f5c800] shadow-[0_8px_20px_rgba(0,0,0,0.14)]"
                >
                  ST
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#b87931]">
                    {t.founder.role}
                  </span>
                  <h3 className="font-tma-serif mt-0.5 text-[28px] font-semibold leading-tight text-[#111111]">
                    {t.founder.name}
                  </h3>
                </div>
              </div>

              <p className="mb-3.5 text-[14.8px] leading-[1.68] text-black/78">
                <strong className="text-[#111111]">{t.founder.bio1Before}</strong>
                {t.founder.bio1Mid}
                <span className="font-bold text-[#b87931]">{t.founder.bio1Org}</span>
                {t.founder.bio1After}
              </p>

              <p className="mb-4 text-[14.8px] leading-[1.68] text-black/78">{t.founder.bio2}</p>

              <span className="inline-flex items-center rounded-full border border-[#b87931]/35 bg-[#f5c800]/18 px-3.5 py-1.5 text-[12px] font-bold tracking-[0.04em] text-[#6b4b12]">
                {t.founder.expPill}
              </span>
            </div>

            <blockquote className="font-tma-serif mt-5 rounded-r-[10px] border-l-[3px] border-[#f5c800] bg-[#f5c800]/12 px-4.5 py-3.5 text-[15.6px] italic text-[#111111]">
              {t.founder.quote}
              <span className="font-tma-sans mt-1 block text-[11px] font-bold uppercase not-italic tracking-[0.14em] text-[#b87931]">
                {t.founder.quoteAuthor}
              </span>
            </blockquote>
          </article>

          {/* Right: Founder's Message Card (equal height, no signature block) */}
          <article className="relative flex h-full flex-col justify-center overflow-hidden rounded-[24px] border border-black/12 bg-[#faf7f2] py-8 pr-8 pl-9 text-[#111111] shadow-[0_20px_50px_rgba(0,0,0,0.38)]">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-[#f5c800]" />
            <div>
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.22em] text-[#b87931]">
                {t.founder.msgLabel}
              </span>
              <h3 className="font-tma-serif mb-4 text-[clamp(1.38rem,2.2vw,1.72rem)] font-semibold leading-[1.2] text-[#111111]">
                {t.founder.msgTitleBefore}
                <span className="text-[#b87931]">{t.founder.msgTitleAccent}</span>
              </h3>
              <div className="space-y-3.5">
                {t.founder.msgParagraphs.map((para, i) => (
                  <p key={i} className="text-[14.2px] leading-[1.66] text-black/74">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
