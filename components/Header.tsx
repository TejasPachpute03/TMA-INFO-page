"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_URL } from "@/data/content";
import { useLanguage } from "./LanguageContext";

const NAV_IDS = ["about", "vision-mission", "leadership", "services", "projects", "contact"] as const;

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const navItems = [
    { id: "about", label: t.nav.about },
    { id: "vision-mission", label: t.nav.vision },
    { id: "leadership", label: t.nav.leadership },
    { id: "services", label: t.nav.services },
    { id: "projects", label: t.nav.projects },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <header
      id="top"
      className={`no-print sticky top-0 z-50 rounded-b-2xl border-b border-slate-200/85 bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? "shadow-[0_12px_30px_rgba(0,0,0,0.12)]" : "shadow-[0_10px_25px_rgba(0,0,0,0.08)]"
      }`}
    >
      {/* Top 3px Gold Accent Bar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#d4af37] via-[#f5c800] to-[#d4af37]" />

      <div className="tma-container flex h-[68px] items-center justify-between gap-4">
        {/* Logo Only */}
        <a href="#top" aria-label="The Maharashtra Analytica Home" className="flex shrink-0 items-center">
          <Image
            src="/images/tma-logo.png"
            alt="The Maharashtra Analytica Logo"
            width={64}
            height={64}
            priority
            className="h-[54px] w-[54px] object-contain md:h-[60px] md:w-[60px]"
          />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group relative whitespace-nowrap py-1 text-[13.5px] font-semibold transition-colors ${
                  active ? "text-[#f5c800]" : "text-slate-800 hover:text-[#f5c800]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-0.5 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-[#f5c800] transition-transform duration-200 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2.5">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex rounded-full border border-black/18 bg-[#f4f0e7] p-[3px]"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[11.5px] font-bold transition ${
                lang === "en" ? "bg-[#111111] text-[#f5c800]" : "text-[#526078]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("mr")}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[11.5px] font-bold transition ${
                lang === "mr" ? "bg-[#111111] text-[#f5c800]" : "text-[#526078]"
              }`}
            >
              मराठी
            </button>
          </div>

          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap rounded-full border-2 border-[#f5c800] bg-black px-4 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#161616] md:inline-flex md:items-center"
          >
            {t.nav.site}
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/18 bg-white text-[#111111] md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <nav className="flex flex-col gap-3 rounded-b-2xl border-t border-black/10 bg-white px-6 py-4 shadow-xl md:hidden">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-semibold ${
                activeId === item.id ? "text-[#b38b00]" : "text-slate-800"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-1 inline-flex items-center justify-center rounded-full border-2 border-[#f5c800] bg-black px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white"
          >
            {t.nav.site}
          </a>
        </nav>
      )}
    </header>
  );
}
