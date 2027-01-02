"use client";

import { Eye, Target } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function AboutSection() {
  const { t } = useLanguage();
  const { vision, mission } = t.visionMission;

  const vmCards = [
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
    <section id="about" className="py-8 md:py-10">
      <div className="tma-container">
        <div className="mb-5 max-w-[680px]">
          <div className="flex flex-col items-start gap-1.5">
            <span className="eyebrow">{t.about.eyebrow}</span>
            <span className="eyebrow">{t.visionMission.eyebrow}</span>
          </div>
          <h2 className="font-tma-serif mt-2 text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#111111]">
            {t.about.titleBefore}
            <span className="text-[#b38b00]">{t.about.titleAccent}</span>
          </h2>
        </div>

        {/* Equal-height split: About Us (Left) + Vision & Mission (Right) */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
          {/* Left: About Us Dark Marble Card */}
          <article className="print-preserve relative isolate flex h-full flex-col justify-center overflow-hidden rounded-[24px] border border-[#f5c800]/32 bg-[#111111] bg-[url('/images/about_bg_2.jpg')] bg-cover bg-right p-6 shadow-[0_18px_44px_rgba(0,0,0,0.16)] md:p-8">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "linear-gradient(125deg, rgba(10, 10, 9, 0.92) 0%, rgba(12, 12, 11, 0.8) 64%, rgba(12, 12, 11, 0.68) 100%)",
              }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#f5c800] via-[#d4af37] to-transparent"
            />
            <div className="w-full space-y-4 text-left md:text-justify">
              {t.about.paragraphs.map((para, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-[1.78] text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] md:text-[15.5px]"
                >
                  {para}
                </p>
              ))}
            </div>
          </article>

          {/* Right: Vision & Mission Stacked (matched total height) */}
          <div className="grid h-full grid-cols-1 gap-4">
            {vmCards.map(({ data, icon: Icon, image, position }) => (
              <article
                key={data.label}
                className="print-preserve group relative isolate flex h-full flex-col justify-center overflow-hidden rounded-[20px] border border-[#f5c800]/32 bg-[#111111] p-5 shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition duration-300 hover:border-[#f5c800] md:p-6"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-20 bg-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  style={{
                    backgroundImage: `url('${image}')`,
                    backgroundPosition: position,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10"
                  style={{
                    background:
                      "linear-gradient(145deg, rgba(10, 10, 9, 0.91) 0%, rgba(12, 12, 11, 0.78) 58%, rgba(12, 12, 11, 0.88) 100%)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#f5c800] via-[#d4af37] to-transparent"
                />

                <div className="mb-2.5 flex items-center gap-2.5">
                  <span className="inline-grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#f5c800]/45 bg-[#f5c800]/12 text-[#f5c800] backdrop-blur-sm transition duration-200 group-hover:bg-[#f5c800] group-hover:text-[#111111]">
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#f5c800]">
                    {data.label}
                  </span>
                </div>

                <h3 className="font-tma-serif text-[clamp(1.18rem,1.7vw,1.38rem)] font-medium leading-[1.22] text-white">
                  {data.title}
                </h3>

                <p className="mt-2 text-[13.8px] leading-[1.62] text-white/82">
                  {data.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
