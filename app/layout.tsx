import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lumora (@lumorafolio) — Ideas made digital. Built with creativity.",
  description:
    "Studio kreatif & web development untuk Landing Page konversi tinggi, Company Profile profesional, dan Custom Web App.",
  openGraph: {
    title: "Lumora — Digital Creative & Web Development Studio",
    description: "Ideas made digital. Built with creativity. ✦",
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f7f4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="bg-canvas text-obsidian antialiased">{children}</body>
    </html>
  );
}
