"use client";

import { Eye, Handshake, HeartHandshake, Microscope, ShieldCheck, Users } from "lucide-react";
import { PRINCIPLE_MEDIA } from "@/data/content";
import { useLanguage } from "./LanguageContext";

const PRINCIPLE_ICONS = [
  ShieldCheck,
  Handshake,
  Users,
  Microscope,
  Eye,
  HeartHandshake,
] as const;

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-12 md:py-16">
      <div className="tma-container">
        <div className="mb-8 max-w-[680px]">
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h2 className="font-tma-serif mt-2 text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#111111]">
            {t.about.titleBefore}
            <span className="text-[#b38b00]">{t.about.titleAccent}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          {/* Left: Who We Are Dark Marble Card */}
          <article className="print-preserve relative isolate flex h-full flex-col justify-center overflow-hidden rounded-[24px] border border-[#f5c800]/32 bg-[#111111] bg-[url('/images/about_bg_2.jpg')] bg-cover bg-right p-7 shadow-[0_18px_44px_rgba(0,0,0,0.16)] md:p-10">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "linear-gradient(125deg, rgba(10, 10, 9, 0.9) 0%, rgba(12, 12, 11, 0.78) 60%, rgba(12, 12, 11, 0.56) 100%)",
              }}
            />
            <div className="space-y-5">
              {t.about.paragraphs.map((para, i) => (
                <p
                  key={i}
                  className="text-base leading-[1.82] text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]"
                >
                  {para}
                </p>
              ))}
            </div>
          </article>

          {/* Right: 6 Equal Principles That Guide Lasting Progress Cards */}
          <div className="flex h-full flex-col">
            <div className="grid flex-1 auto-rows-fr grid-cols-1 gap-3.5 sm:grid-cols-2">
              {PRINCIPLE_MEDIA.map((item, idx) => {
                const Icon = PRINCIPLE_ICONS[idx];
                return (
                  <div
                    key={item.key}
                    className="print-preserve group relative isolate flex min-h-[132px] flex-col justify-between overflow-hidden rounded-[14px] border border-[#f5c800]/28 bg-[#111111] p-4.5 shadow-[0_10px_24px_rgba(0,0,0,0.12)] transition duration-200 hover:-translate-y-0.5 hover:border-[#f5c800] hover:shadow-[0_16px_32px_rgba(0,0,0,0.22)]"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 -z-20 bg-cover transition-transform duration-500 group-hover:scale-[1.07]"
                      style={{
                        backgroundImage: `url('${item.image}')`,
                        backgroundPosition: item.position,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 -z-10"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(8, 8, 8, 0.34) 0%, rgba(8, 8, 8, 0.58) 55%, rgba(8, 8, 8, 0.88) 100%)",
                      }}
                    />
                    <span className="inline-grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[9px] border border-[#f5c800]/45 bg-[#0e0e0d]/72 text-[#f5c800] backdrop-blur-sm transition duration-200 group-hover:border-[#f5c800] group-hover:bg-[#f5c800] group-hover:text-[#111111]">
                      <Icon size={19} strokeWidth={1.8} />
                    </span>
                    <h3 className="font-tma-sans mt-4 text-[12px] font-bold uppercase leading-[1.45] tracking-[0.08em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                      {t.about.principles[idx]}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#f5c800] transition-all duration-300 group-hover:w-full"
                    />
                  </div>
                );
              })}
            </div>
            <p className="mt-3.5 flex items-center justify-center gap-2 text-center text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#777777]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5c800]" />
              {t.about.principlesCaption}
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5c800]" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
