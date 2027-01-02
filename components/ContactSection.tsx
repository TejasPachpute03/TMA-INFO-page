"use client";

import Image from "next/image";
import { useState } from "react";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import {
  EMAIL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  SITE_URL,
  SOCIAL_LINKS,
  WHATSAPP_URL,
} from "@/data/content";
import { useLanguage } from "./LanguageContext";

function SocialIcon({ kind }: { kind: (typeof SOCIAL_LINKS)[number]["key"] }) {
  switch (kind) {
    case "linkedin":
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.75a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9z" />
        </svg>
      );
    case "instagram":
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
        </svg>
      );
    case "x":
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "youtube":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
  }
}

export default function ContactSection() {
  const { t } = useLanguage();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const el = document.createElement("textarea");
      el.value = value;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1600);
  };

  return (
    <section id="contact" className="border-y border-black/10 bg-white py-8 md:py-10">
      <div className="tma-container">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-11">
          {/* Left: Brand Logo Lockup, Description, CTAs & Icon-Only Socials */}
          <div>
            <span className="eyebrow">{t.contact.eyebrow}</span>

            {/* Logo + 3-line Tagline (exact match to main site ContactFooter.tsx) */}
            <div className="mt-4 flex items-center gap-4 sm:gap-5">
              <Image
                src="/images/tma-logo.png"
                alt="The Maharashtra Analytica Logo"
                width={96}
                height={96}
                className="h-[82px] w-[82px] shrink-0 object-contain sm:h-[92px] sm:w-[92px]"
              />
              <p className="text-[11px] font-bold uppercase leading-[1.55] tracking-[0.15em] text-[#111111] sm:text-[12px]">
                {t.contact.brandTagline.map((line, i) => (
                  <span key={line}>
                    {line}
                    {i < t.contact.brandTagline.length - 1 && <br />}
                  </span>
                ))}
              </p>
            </div>

            <p className="mt-4 mb-5 max-w-[46ch] text-[14.5px] leading-[1.68] text-[#333333]">
              {t.contact.desc}
            </p>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#f5c800] px-5.5 py-3 text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#111111] shadow-[0_8px_22px_rgba(245,200,0,0.22)] transition hover:-translate-y-0.5 hover:bg-[#eab900]"
              >
                {t.contact.siteBtn}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border-2 border-[#f5c800] bg-black px-5.5 py-3 text-[12.5px] font-bold uppercase tracking-[0.08em] text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#161616]"
              >
                {t.contact.waBtn}
              </a>
            </div>

            <div className="mt-6 border-t border-black/10 pt-5">
              <span className="mb-3 block text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#b38b00]">
                {t.contact.socialTitle}
              </span>
              <div className="flex flex-nowrap items-center gap-2.5">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.name}
                    aria-label={s.name}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#111111] shadow-[0_2px_6px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:border-[#f5c800] hover:bg-[#f5c800] hover:text-slate-950 hover:shadow-[0_8px_16px_rgba(245,200,0,0.25)]"
                  >
                    <SocialIcon kind={s.key} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Cards */}
          <div className="grid gap-2.5">
            {/* Phone */}
            <div className="flex items-start justify-between gap-3 rounded-2xl border border-black/10 bg-[#faf7f2] px-4 py-3 transition hover:border-[#f5c800]">
              <div className="flex min-w-0 items-start gap-3">
                <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[#111111] text-[#f5c800]">
                  <Phone size={17} />
                </span>
                <div>
                  <span className="mb-0.5 block text-[10.8px] font-extrabold uppercase tracking-[0.12em] text-[#b38b00]">
                    {t.contact.lblPhone}
                  </span>
                  <a
                    href={PHONE_HREF}
                    className="text-[14.4px] font-semibold text-[#111111] hover:text-[#b38b00] hover:underline"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("phone", PHONE_DISPLAY)}
                className={`no-print shrink-0 cursor-pointer rounded-[7px] border px-2.5 py-1.5 text-[11.5px] font-bold transition ${
                  copiedKey === "phone"
                    ? "border-green-300 bg-green-100 text-green-800"
                    : "border-black/18 bg-white text-[#111111] hover:border-[#111111]"
                }`}
              >
                {copiedKey === "phone" ? t.contact.copied : t.contact.copy}
              </button>
            </div>

            {/* Email */}
            <div className="flex items-start justify-between gap-3 rounded-2xl border border-black/10 bg-[#faf7f2] px-4 py-3 transition hover:border-[#f5c800]">
              <div className="flex min-w-0 items-start gap-3">
                <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[#111111] text-[#f5c800]">
                  <Mail size={17} />
                </span>
                <div className="min-w-0">
                  <span className="mb-0.5 block text-[10.8px] font-extrabold uppercase tracking-[0.12em] text-[#b38b00]">
                    {t.contact.lblEmail}
                  </span>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="break-all text-[14.4px] font-semibold text-[#111111] hover:text-[#b38b00] hover:underline"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("email", EMAIL)}
                className={`no-print shrink-0 cursor-pointer rounded-[7px] border px-2.5 py-1.5 text-[11.5px] font-bold transition ${
                  copiedKey === "email"
                    ? "border-green-300 bg-green-100 text-green-800"
                    : "border-black/18 bg-white text-[#111111] hover:border-[#111111]"
                }`}
              >
                {copiedKey === "email" ? t.contact.copied : t.contact.copy}
              </button>
            </div>

            {/* Address */}
            <div className="flex items-start justify-between gap-3 rounded-2xl border border-black/10 bg-[#faf7f2] px-4 py-3 transition hover:border-[#f5c800]">
              <div className="flex min-w-0 items-start gap-3">
                <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[#111111] text-[#f5c800]">
                  <MapPin size={17} />
                </span>
                <div>
                  <span className="mb-0.5 block text-[10.8px] font-extrabold uppercase tracking-[0.12em] text-[#b38b00]">
                    {t.contact.lblAddr}
                  </span>
                  <p className="text-[14.4px] font-semibold leading-[1.45] text-[#111111]">
                    {t.contact.addr}
                  </p>
                </div>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="no-print shrink-0 rounded-[7px] border border-black/18 bg-white px-2.5 py-1.5 text-[11.5px] font-bold text-[#111111] transition hover:border-[#111111]"
              >
                {t.contact.mapBtn}
              </a>
            </div>

            {/* Website */}
            <div className="flex items-start gap-3 rounded-2xl border border-black/10 bg-[#faf7f2] px-4 py-3 transition hover:border-[#f5c800]">
              <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[#111111] text-[#f5c800]">
                <Globe size={17} />
              </span>
              <div className="min-w-0">
                <span className="mb-0.5 block text-[10.8px] font-extrabold uppercase tracking-[0.12em] text-[#b38b00]">
                  {t.contact.lblWeb}
                </span>
                <a
                  href={SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-[14.4px] font-semibold text-[#111111] hover:text-[#b38b00] hover:underline"
                >
                  https://maharashtraanalytica.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
