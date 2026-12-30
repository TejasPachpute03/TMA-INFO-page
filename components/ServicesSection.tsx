"use client";

import Image from "next/image";
import { useState } from "react";
import { SERVICE_IMAGES } from "@/data/content";
import { useLanguage } from "./LanguageContext";

export default function ServicesSection() {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const current = t.services.items[activeIdx];

  return (
    <section
      id="services"
      className="services-backdrop relative isolate overflow-hidden border-y border-[#df8b00]/22 bg-[#fbf7ef] py-11 md:py-14"
    >
      <div className="tma-container">
        <div className="mx-auto mb-7 max-w-[720px] text-center">
          <span className="eyebrow justify-center">{t.services.eyebrow}</span>
          <h2 className="font-tma-serif mt-2 text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#111111]">
            {t.services.titleBefore}
            <span className="text-[#b38b00]">{t.services.titleAccent}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
          {/* Left: Option A hairline selector list */}
          <div
            role="tablist"
            aria-label="Our Services"
            className="flex flex-col justify-between border-y border-black/16 bg-[#fffdf8]/72 backdrop-blur-sm"
          >
            {t.services.items.map((svc, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={svc.title}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`font-tma-serif group flex w-full flex-1 cursor-pointer items-center justify-between gap-3 border-b border-black/10 border-l-[3px] px-4 py-2.75 text-left text-[15px] leading-[1.25] transition-all duration-200 last:border-b-0 ${
                    active
                      ? "border-l-[#f5c800] bg-gradient-to-r from-[#f5c800]/24 to-[#f5c800]/6 pl-5 font-bold text-[#111111]"
                      : "border-l-transparent bg-transparent font-medium text-[#2c2c2c] hover:bg-[#f5c800]/11 hover:text-[#111111]"
                  }`}
                >
                  <span>{svc.title}</span>
                  <span
                    aria-hidden="true"
                    className={`font-tma-sans shrink-0 text-[13.5px] font-bold transition-all duration-200 ${
                      active
                        ? "translate-x-[3px] text-[#b38b00] opacity-100"
                        : "text-[#b87931] opacity-55 group-hover:translate-x-[3px] group-hover:text-[#b38b00] group-hover:opacity-100"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Option H full-bleed photographic spotlight stage */}
          <div
            role="tabpanel"
            aria-live="polite"
            className="print-preserve relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-[24px] border border-[#f5c800]/36 bg-[#111111] shadow-[0_22px_50px_rgba(0,0,0,0.22)] lg:min-h-[416px]"
          >
            <div className="relative min-h-[230px] flex-1 overflow-hidden bg-[#0b0b0b]">
              {SERVICE_IMAGES.map((src, idx) => (
                <Image
                  key={src}
                  src={src}
                  alt={t.services.items[idx].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className={`object-cover object-top transition-all duration-500 ${
                    idx === activeIdx ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
                  }`}
                />
              ))}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(8, 8, 8, 0.08) 0%, rgba(12, 12, 11, 0.28) 58%, #111111 98%)",
                }}
              />
            </div>

            <div className="relative z-10 bg-[#111111] px-5 pt-1.5 pb-5.5 text-white sm:px-7 sm:pb-6">
              <span className="font-tma-sans mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f5c800]">
                <span aria-hidden="true" className="h-[2px] w-5 bg-[#f5c800]" />
                {current.kicker}
              </span>
              <h3 className="font-tma-serif text-[clamp(1.32rem,2.15vw,1.7rem)] font-medium leading-[1.22] text-white">
                {current.title}
              </h3>
              <p className="mt-2.5 text-[14.2px] leading-[1.66] text-white/82">{current.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
