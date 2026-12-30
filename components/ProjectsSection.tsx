"use client";

import Image from "next/image";
import { PROJECT_IMAGES } from "@/data/content";
import { useLanguage } from "./LanguageContext";

export default function ProjectsSection() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-8 md:py-10">
      <div className="tma-container">
        <div className="mb-5 max-w-[680px]">
          <span className="eyebrow">{t.projects.eyebrow}</span>
          <h2 className="font-tma-serif mt-2 text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#111111]">
            {t.projects.titleBefore}
            <span className="text-[#b38b00]">{t.projects.titleAccent}</span>
          </h2>
        </div>

        {/* 3 Case Study Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.projects.items.map((proj, idx) => (
            <article
              key={proj.title}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition duration-250 hover:-translate-y-1 hover:border-[#f5c800] hover:shadow-[0_18px_40px_rgba(0,0,0,0.12)]"
            >
              <div className="relative h-[175px] overflow-hidden bg-[#111111]">
                <Image
                  src={PROJECT_IMAGES[idx]}
                  alt={proj.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(8, 8, 8, 0.78) 0%, rgba(8, 8, 8, 0.12) 60%, transparent 100%)",
                  }}
                />
                <div className="absolute bottom-2.5 left-3.5 z-10 flex items-baseline gap-2 text-white">
                  <strong className="font-tma-sans text-[27px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#f5c800]">
                    {proj.stat}
                  </strong>
                  <span className="text-[12px] font-semibold text-white/90">{proj.statLabel}</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-tma-serif mb-2 text-[18px] font-semibold leading-[1.28] text-[#111111]">
                  {proj.title}
                </h3>
                <p className="mb-4 text-[13.8px] leading-[1.56] text-[#526078]">{proj.desc}</p>
                <div className="mt-auto border-t border-dashed border-black/18 pt-3.5 text-[12.8px] font-bold text-[#111111]">
                  {proj.result}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Clients & Political Engagements Panel */}
        <div
          id="clients"
          className="print-preserve mt-5 rounded-[24px] border border-[#f5c800]/28 bg-[#171715] p-5 text-white shadow-[0_24px_65px_rgba(24,20,13,0.14)] md:p-6"
        >
          <div className="mb-4 flex flex-wrap items-end justify-between gap-x-8 gap-y-2.5">
            <div>
              <span className="eyebrow eyebrow-dark">{t.projects.clientsEyebrow}</span>
              <h3 className="font-tma-serif mt-1.5 text-[24px] font-semibold text-white">
                {t.projects.clientsTitle}
              </h3>
            </div>
            <p className="max-w-[400px] text-[12.8px] leading-[1.5] text-white/65">
              {t.projects.clientsNote}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:grid-cols-5">
            {t.projects.clients.map((client, idx) => (
              <div
                key={client.label}
                className={`rounded-2xl border border-white/10 bg-white/5 px-3.5 py-4 text-center transition hover:border-[#f5c800] ${
                  idx === t.projects.clients.length - 1 ? "col-span-2 md:col-span-1" : ""
                }`}
              >
                <strong className="font-tma-sans block text-[30px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#f5c800]">
                  {client.num}
                </strong>
                <span className="mt-1.5 block text-[12.2px] font-semibold leading-[1.28] text-white/86">
                  {client.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
