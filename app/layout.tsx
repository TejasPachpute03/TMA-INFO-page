import type { Metadata } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Maharashtra Analytica (TMA) — Official Company Overview",
  description:
    "The Maharashtra Analytica (TMA) — Research-driven political consulting, strategic intelligence, ground surveys, and campaign management across all 36 districts of Maharashtra.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={devanagari.variable}>
      <body>{children}</body>
    </html>
  );
}
