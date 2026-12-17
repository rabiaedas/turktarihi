import type { Metadata } from "next";
import { Geist, Merriweather } from "next/font/google";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { TimelineBar } from "@/components/TimelineBar";
import { Footer } from "@/components/Footer";
import { HistoryAssistant } from "@/components/chat/HistoryAssistant";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: {
    default: "Türk Tarihi — Kronolojik Ansiklopedi ve Topluluk Platformu",
    template: "%s | Türk Tarihi Ansiklopedisi",
  },
  description:
    "Orta Asya bozkırlarından çağdaş Türk dünyasına uzanan altı bin yıllık Türk tarihini 11 ana dönem, etkileşimli forum, mini test ve tarih asistanıyla keşfedin.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${geistSans.variable} ${merriweather.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#F7F3EB] font-sans text-[#2C221E] antialiased">
        <Suspense fallback={<div className="h-16 border-b border-[#6E5343]/55 bg-[#2C221E]" />}>
          <Navbar />
        </Suspense>
        <Suspense fallback={<div className="h-16 border-b border-[#6E5343]/30 bg-[#EAE0D0]" />}>
          <TimelineBar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
        <HistoryAssistant />
      </body>
    </html>
  );
}
