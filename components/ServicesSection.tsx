"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SERVICE_IMAGES } from "@/data/content";
import { useLanguage } from "./LanguageContext";

export default function ServicesSection() {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, startScrollLeft: 0 });
  const [activeIdx, setActiveIdx] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [dragging, setDragging] = useState(false);

  const items = t.services.items;

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);

    const firstCard = el.querySelector<HTMLElement>("[data-carousel-card]");
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 20;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIdx(Math.max(0, Math.min(items.length - 1, idx)));
  }, [items.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>("[data-carousel-card]");
    const target = cards[index];
    if (!target) return;
    el.scrollTo({ left: target.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("[data-carousel-card]");
    const step = firstCard ? firstCard.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Mouse click-and-drag swipe support (touch swipe works natively)
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    };
    setDragging(true);
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - dragState.current.startX;
    el.scrollLeft = dragState.current.startScrollLeft - dx;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setDragging(false);
    const el = trackRef.current;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      id="services"
      className="services-backdrop relative isolate overflow-hidden border-y border-[#df8b00]/22 bg-[#fbf7ef] py-8 md:py-10"
    >
      <div className="tma-container">
        <div className="mx-auto mb-6 max-w-[720px] text-center">
          <span className="eyebrow justify-center">{t.services.eyebrow}</span>
          <h2 className="font-tma-serif mt-2 text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#111111]">
            {t.services.titleBefore}
            <span className="text-[#b38b00]">{t.services.titleAccent}</span>
          </h2>
        </div>

        {/* Swipeable & Draggable Photo Carousel */}
        <div
          ref={trackRef}
          aria-label="Our Services Carousel"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={`svc-carousel-track ${dragging ? "is-dragging" : ""}`}
        >
          {items.map((svc, idx) => (
            <article
              key={SERVICE_IMAGES[idx]}
              data-carousel-card
              className="print-preserve svc-carousel-card group"
            >
              {/* Full-bleed Photo */}
              <Image
                src={SERVICE_IMAGES[idx]}
                alt={svc.title}
                fill
                draggable={false}
                sizes="(max-width: 640px) 84vw, (max-width: 1024px) 50vw, 33vw"
                style={{ objectFit: "cover", objectPosition: "center top" }}
                className="transition-transform duration-500 group-hover:scale-[1.05]"
              />

              {/* Rich bottom obsidian gradient so white text reads crisply */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  background:
                    "linear-gradient(180deg, rgba(8, 8, 8, 0.06) 0%, rgba(10, 10, 9, 0.35) 38%, rgba(12, 12, 11, 0.92) 66%, #111111 100%)",
                }}
              />

              {/* Bottom Card Text */}
              <div className="svc-carousel-body">
                <h3 className="svc-carousel-title">{svc.title}</h3>
                <p className="svc-carousel-desc">{svc.desc}</p>
              </div>

              {/* Hover Gold Bottom Bar */}
              <span aria-hidden="true" className="svc-carousel-bar" />
            </article>
          ))}
        </div>

        {/* Bottom Controls: Pagination Dots + Circular Prev/Next Buttons */}
        <div className="no-print mt-5 flex items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Slide pagination"
            style={{ display: "flex", alignItems: "center", gap: "6px" }}
          >
            {items.map((svc, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={svc.title}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show ${svc.title}`}
                  onClick={() => scrollToIndex(idx)}
                  style={{
                    height: "8px",
                    width: active ? "24px" : "8px",
                    borderRadius: "999px",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    backgroundColor: active ? "#111111" : "rgba(17, 17, 17, 0.22)",
                    transition: "all 0.2s ease",
                  }}
                />
              );
            })}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              type="button"
              aria-label="Previous service"
              disabled={!canPrev}
              onClick={() => scrollByCard(-1)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#f5c800]/60 bg-[#111111] text-[#f5c800] shadow-md transition hover:bg-[#f5c800] hover:text-[#111111] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-[#111111] disabled:hover:text-[#f5c800]"
            >
              <ChevronLeft size={18} strokeWidth={2.4} />
            </button>
            <button
              type="button"
              aria-label="Next service"
              disabled={!canNext}
              onClick={() => scrollByCard(1)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#f5c800]/60 bg-[#111111] text-[#f5c800] shadow-md transition hover:bg-[#f5c800] hover:text-[#111111] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-[#111111] disabled:hover:text-[#f5c800]"
            >
              <ChevronRight size={18} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
