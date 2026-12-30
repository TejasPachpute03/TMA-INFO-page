"use client";

import Image from "next/image";
import { SITE_URL } from "@/data/content";
import { useLanguage } from "./LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="print-preserve relative isolate -mt-3 overflow-hidden bg-[#050505] pt-14 pb-10 text-white md:-mt-4 md:pt-20 md:pb-12">
      {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 scale-[1.02] bg-[url('/images/tma_new_hero_bg_clean.jpg')] bg-cover bg-center opacity-72"
      />
      {/* Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 78% 36%, rgba(245, 200, 0, 0.12), transparent 44%), linear-gradient(90deg, rgba(5, 5, 5, 0.92) 0%, rgba(5, 5, 5, 0.68) 56%, rgba(5, 5, 5, 0.8) 100%)",
        }}
      />

      <div className="tma-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.78fr)] lg:gap-12">
          {/* Left Content */}
          <div>
            <h1 className="font-tma-serif text-[clamp(1.95rem,7.2vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white sm:whitespace-nowrap sm:text-[clamp(1.8rem,3.55vw,3.2rem)]">
              {t.hero.titleBefore}
              <span className="text-[#f5c800]">{t.hero.titleAccent}</span>
              {t.hero.titleAfter}
            </h1>

            <p className="font-tma-serif relative mt-4 pt-4 text-[clamp(1.35rem,2.3vw,1.95rem)] font-medium leading-[1.16] tracking-[-0.015em] text-white">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[2px] w-11 bg-[#f5c800]"
              />
              {t.hero.slogan.map((line) => (
                <span key={line.lead} className="block">
                  {line.lead}
                  <strong className="font-medium text-[#f5c800]">{line.accent}</strong>
                </span>
              ))}
            </p>

            <p className="mt-5 max-w-[56ch] border-l-2 border-[#f5c800] pl-4 text-[15.4px] leading-[1.65] text-white/85">
              {t.hero.lead}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#f5c800] px-6 py-3 text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#111111] shadow-[0_8px_22px_rgba(245,200,0,0.22)] transition hover:-translate-y-0.5 hover:bg-[#eab900]"
              >
                {t.hero.ctaSite}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/28 bg-white/5 px-6 py-3 text-[12.5px] font-bold uppercase tracking-[0.08em] text-white transition hover:border-[#f5c800] hover:bg-[#f5c800]/10 hover:text-[#f5c800]"
              >
                {t.hero.ctaContact}
              </a>
            </div>
          </div>

          {/* Right Crest Medallion */}
          <div className="relative mx-auto w-full max-w-[340px] rounded-[24px] border border-[#f5c800]/45 bg-gradient-to-br from-white to-[#faf6ee] px-7 pt-8 pb-6 text-center shadow-[0_24px_60px_rgba(0,0,0,0.45)] lg:max-w-[360px]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 left-3 h-7 w-7 rounded-tl-md border-t-2 border-l-2 border-[#f5c800]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 bottom-3 h-7 w-7 rounded-br-md border-r-2 border-b-2 border-[#f5c800]"
            />
            <Image
              src="/images/tma-logo.png"
              alt="The Maharashtra Analytica Official Logo"
              width={210}
              height={210}
              priority
              className="mx-auto h-auto w-[min(210px,72%)] object-contain"
            />
            <div className="my-4 h-px bg-gradient-to-r from-transparent via-[#f5c800] to-transparent" />
            <p className="text-[11px] font-extrabold uppercase leading-[1.55] tracking-[0.16em] text-[#111111]">
              {t.hero.crestMotto.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < t.hero.crestMotto.length - 1 && <br />}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Bottom 5-Stat KPI Strip (includes 90%+ Win Rate) */}
        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-white/14 bg-[#0e0e0d]/72 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-5">
          {t.hero.stats.map((stat, idx) => {
            const isLast = idx === t.hero.stats.length - 1;
            return (
              <div
                key={stat.label}
                className={`flex min-w-0 items-center gap-3 border-b border-white/10 px-4 py-4.5 sm:px-5 lg:border-b-0 lg:border-r lg:last:border-r-0 ${
                  isLast ? "border-b-0 sm:col-span-2 sm:justify-center lg:col-span-1 lg:justify-start" : ""
                } ${idx % 2 === 1 ? "sm:border-r-0 lg:border-r" : "sm:border-r"}`}
              >
                <span className="font-tma-sans shrink-0 whitespace-nowrap text-[clamp(1.45rem,2.25vw,1.95rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#f5c800]">
                  {stat.num}
                </span>
                <div className="min-w-0">
                  <strong className="block text-[13.8px] font-bold leading-tight text-white">
                    {stat.label}
                  </strong>
                  <span className="mt-0.5 block text-[11.8px] text-white/60">{stat.sub}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
