# The Maharashtra Analytica — Info Page

Standalone Next.js (App Router) overview page for **The Maharashtra Analytica (TMA)**, built with TypeScript, Tailwind CSS v4, and full **English / मराठी** language switching.

## Structure

- `app/` — `layout.tsx`, `page.tsx`, `globals.css`, and `icon.png`
- `components/` — Modular section components (`Header`, `Hero`, `AboutSection`, `FounderSection`, `ServicesSection`, `ProjectsSection`, `ContactSection`, `Footer`, and `LanguageContext`)
- `data/content.ts` — Centralized typed English & Marathi content, metrics, services, projects, and links
- `public/images/` — Official TMA logos, backgrounds, principle imagery, service photography, and case study images

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```
Deployment automation verified with Vercel.
