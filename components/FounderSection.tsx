"use client";

import { Award, UserCheck } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function FounderSection() {
  const { t } = useLanguage();

  return (
    <section
      id="leadership"
      className="print-preserve section-dark-grid relative overflow-hidden bg-[#0d0d0d] py-8 text-white/85 md:py-10"
    >
      <div className="tma-container relative z-10">
        <div className="mb-5 max-w-[680px]">
          <span className="eyebrow eyebrow-dark">{t.founder.eyebrow}</span>
          <h2 className="font-tma-serif mt-2 text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-white">
            {t.founder.titleBefore}
            <span className="text-[#f5c800]">{t.founder.titleAccent}</span>
          </h2>
          <p className="mt-2.5 text-[15.4px] text-white/68">{t.founder.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {/* Left: Founder Image Card (drop real photo into public/images/founder.jpg and replace placeholder) */}
          <div className="relative overflow-hidden rounded-[24px] border border-[#f5c800]/32 bg-[#141414] p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:p-3">
            <div className="relative flex h-full min-h-[270px] w-full flex-col justify-between overflow-hidden rounded-[18px] bg-[#0a0a0a] p-4 sm:p-5">
              {/* Subtle radial amber spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 34%, rgba(245, 200, 0, 0.14), transparent 50%), linear-gradient(145deg, #171715, #070707)",
                }}
              />

              {/* Rounded gold corner accents (inset cleanly from border radius) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 h-7 w-7 rounded-tl-[8px] border-t-2 border-l-2 border-[#f5c800]/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 h-7 w-7 rounded-br-[8px] border-r-2 border-b-2 border-[#f5c800]/75"
              />

              {/* Centered portrait placeholder — replace with <Image src="/images/founder.jpg" alt={t.founder.name} fill className="object-cover object-top" /> when ready */}
              <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-5 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#f5c800]/35 bg-[#f5c800]/10 text-[#f5c800] shadow-[0_0_35px_rgba(245,200,0,0.1)]">
                  <UserCheck className="h-9 w-9" strokeWidth={1.6} />
                </div>
                <p className="mt-3.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-white/55">
                  {t.founder.photoLabel}
                </p>
              </div>

              {/* Bottom identity bar in normal flow (zero overlap) */}
              <div className="relative z-10 mt-auto flex items-center justify-between gap-3 rounded-xl border border-neutral-800 bg-neutral-950/90 px-4 py-3 text-left backdrop-blur-md">
                <div>
                  <p className="font-tma-serif text-[15px] font-bold leading-tight text-white">
                    {t.founder.name}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#f5c800]">
                    {t.founder.role}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#f5c800]/30 bg-[#f5c800]/10 text-[#f5c800]">
                  <Award className="h-4.5 w-4.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Right: Founder Information Card (exact equal size as left card) */}
          <article className="relative flex h-full flex-col justify-center overflow-hidden rounded-[24px] border border-black/12 bg-[#faf7f2] p-6 pl-7 text-[#111111] shadow-[0_20px_50px_rgba(0,0,0,0.38)] md:p-7 md:pl-8">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-[#f5c800]" />
            <div>
              <div className="mb-4 flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="font-tma-serif grid h-[60px] w-[60px] shrink-0 place-items-center rounded-[16px] border-2 border-[#f5c800] bg-gradient-to-br from-[#111111] to-[#24231f] text-[22px] font-bold text-[#f5c800] shadow-[0_8px_20px_rgba(0,0,0,0.14)]"
                >
                  ST
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#b87931]">
                    {t.founder.role}
                  </span>
                  <h3 className="font-tma-serif mt-0.5 text-[26px] font-semibold leading-tight text-[#111111]">
                    {t.founder.name}
                  </h3>
                </div>
              </div>

              <p className="mb-4 text-[14.8px] leading-[1.68] text-black/78">
                <strong className="text-[#111111]">{t.founder.bio1Before}</strong>
                {t.founder.bio1Mid}
                <span className="font-bold text-[#b87931]">{t.founder.bio1Org}</span>
                {t.founder.bio1After}
              </p>

              <span className="inline-flex items-center rounded-full border border-[#b87931]/35 bg-[#f5c800]/18 px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.04em] text-[#6b4b12]">
                {t.founder.expPill}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
