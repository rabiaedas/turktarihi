import type { Metadata } from "next";
import Link from "next/link";
import { KeyRound, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Üye ve Demo Girişi",
  description: "Topluluk forumunda paylaşım, yorum ve beğeni yapmak için giriş sayfası.",
};

export default function LoginPlaceholderPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-6 shadow-xs sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#1B8A99]/35 bg-[#F7F3EB] px-3 py-1 text-xs font-semibold text-[#115863]">
          <KeyRound className="h-3.5 w-3.5 text-[#1B8A99]" />
          <span>Kimlik Doğrulama (Aşama 2 Modülü)</span>
        </div>

        <h1 className="mt-3 font-serif text-2xl font-bold text-[#2C221E]">
          Üye ve Demo Hesap Girişi
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#2C221E]/85">
          Ansiklopedi dönemlerini, aramayı ve videoları giriş yapmadan özgürce gezebilirsiniz.
          Supabase Auth bağlantısı ve hazır demo hesaplar (<code>a@demo.com</code> ve{" "}
          <code>b@demo.com</code>) <strong>Aşama 2</strong> kurulumunda aktif edilecektir.
        </p>

        <div className="mt-5 rounded-xl border border-[#6E5343]/35 bg-[#F7F3EB] p-4 text-xs text-[#2C221E]">
          <div className="flex items-center gap-1.5 font-semibold text-[#6E5343]">
            <ShieldCheck className="h-4 w-4 text-[#1B8A99]" />
            <span>Planlanan Hazır Demo Hesaplar (Aşama 2)</span>
          </div>
          <ul className="mt-2 space-y-1">
            <li>
              Hesap 1: <code>a@demo.com</code> — Şifre: <code>Demo1234</code>
            </li>
            <li>
              Hesap 2: <code>b@demo.com</code> — Şifre: <code>Demo1234</code>
            </li>
          </ul>
        </div>

        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center rounded-xl bg-[#1B8A99] px-4 py-2.5 text-sm font-semibold text-[#F7F3EB] transition hover:bg-[#115863]"
          >
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    </div>
  );
}
