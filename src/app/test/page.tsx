import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Mini Test ve Liderlik Tablosu",
  description: "11 dönemi kapsayan süreli Türk tarihi bilgi testi ve en yüksek skorlar tablosu.",
};

export default function QuizPlaceholderPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-6 shadow-xs sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#1B8A99]/35 bg-[#F7F3EB] px-3 py-1 text-xs font-semibold text-[#115863]">
          <HelpCircle className="h-3.5 w-3.5 text-[#1B8A99]" />
          <span>Mini Test &amp; Skor Tablosu (Aşama 3 Modülü)</span>
        </div>

        <h1 className="mt-3 font-serif text-2xl font-bold text-[#2C221E] sm:text-3xl">
          Türk Tarihi Süreli Mini Testi
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#2C221E]/85">
          Türk tarihinin 11 döneminden derlenmiş çoktan seçmeli, süreli ve puanlı bilgi yarışması ile
          en yüksek 10 skoru sıralayan liderlik tablosu <strong>Aşama 3</strong> kapsamında devreye
          alınacaktır.
        </p>

        <div className="mt-6">
          <Link
            href="/donemler"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1B8A99] px-5 py-2.5 text-sm font-semibold text-[#F7F3EB] transition hover:bg-[#115863]"
          >
            <BookOpen className="h-4 w-4" />
            <span>Test Öncesi Dönemlere Çalış</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
