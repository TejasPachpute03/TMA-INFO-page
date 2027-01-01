"use client";

import { SITE_URL } from "@/data/content";
import { useLanguage } from "./LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-4 text-[13px] text-[#111111]">
      <div className="tma-container flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p>
          © {year} {t.footer.rights}
        </p>
        <div className="flex flex-wrap gap-5">
          <a href="#about" className="transition hover:text-yellow-600">
            {t.nav.about}
          </a>
          <a href="#vision-mission" className="transition hover:text-yellow-600">
            {t.nav.vision}
          </a>
          <a href="#leadership" className="transition hover:text-yellow-600">
            {t.nav.leadership}
          </a>
          <a href="#services" className="transition hover:text-yellow-600">
            {t.nav.services}
          </a>
          <a href="#projects" className="transition hover:text-yellow-600">
            {t.nav.projects}
          </a>
          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-yellow-600"
          >
            maharashtraanalytica.com
          </a>
        </div>
      </div>
    </footer>
  );
}
