"use client";

import { Eye, Target } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function VisionMissionSection() {
  const { t } = useLanguage();
  const { vision, mission } = t.visionMission;

  const cards = [
    {
      data: vision,
      icon: Eye,
      image: "/images/about_bg_2.jpg",
      position: "right center",
    },
    {
      data: mission,
      icon: Target,
      image: "/images/value-excellence.png",
      position: "center 48%",
    },
  ];

  return (
    <section id="vision-mission" className="border-t border-black/10 bg-white py-8 md:py-10">
      <div className="tma-container">
        <div className="mb-5 max-w-[680px]">
          <span className="eyebrow">{t.visionMission.eyebrow}</span>
          <h2 className="font-tma-serif mt-2 text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#111111]">
            {t.visionMission.titleBefore}
            <span className="text-[#b38b00]">{t.visionMission.titleAccent}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
          {cards.map(({ data, icon: Icon, image, position }) => (
            <article
              key={data.label}
              className="print-preserve group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-[#f5c800]/32 bg-[#111111] p-6 shadow-[0_18px_44px_rgba(0,0,0,0.16)] transition duration-300 hover:border-[#f5c800] md:p-8"
            >
              {/* Background marble/gold imagery */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-20 bg-cover transition-transform duration-700 group-hover:scale-[1.04]"
                style={{
                  backgroundImage: `url('${image}')`,
                  backgroundPosition: position,
                }}
              />
              {/* Dark reading gradient */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(10, 10, 9, 0.9) 0%, rgba(12, 12, 11, 0.78) 58%, rgba(12, 12, 11, 0.88) 100%)",
                }}
              />
              {/* Top gold hairline bar */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#f5c800] via-[#d4af37] to-transparent"
              />

              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="inline-grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#f5c800]/45 bg-[#f5c800]/12 text-[#f5c800] backdrop-blur-sm transition duration-200 group-hover:bg-[#f5c800] group-hover:text-[#111111]">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f5c800]">
                    {data.label}
                  </span>
                </div>

                <h3 className="font-tma-serif text-[clamp(1.38rem,2.1vw,1.72rem)] font-medium leading-[1.2] text-white">
                  {data.title}
                </h3>

                <p className="mt-3.5 text-[14.8px] leading-[1.72] text-white/82">
                  {data.text}
                </p>
              </div>

              {/* Focus pillars */}
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/12 pt-4">
                {data.points.map((pt) => (
                  <span
                    key={pt}
                    className="rounded-full border border-[#f5c800]/30 bg-white/6 px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-[#f5e393]"
                  >
                    {pt}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
