import Link from "next/link";
import { PERIODS } from "@/data/periods";

export function Footer() {
  return (
    <footer className="border-t border-[#6E5343]/50 bg-[#2C221E] text-[#EAE0D0]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B8A99] font-serif text-sm font-bold text-[#F7F3EB]">
                TT
              </span>
              <span className="font-serif text-base font-bold text-[#F7F3EB]">
                Türk Tarihi Etkileşimli Web Platformu
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#EAE0D0]/80">
              Orta Asya bozkır kültürlerinden çağdaş Türk dünyasına uzanan altı bin yıllık tarihi;
              kronolojik ansiklopedi, topluluk forumu ve mini test modülleriyle sunan açık erişimli
              dijital tarih platformu.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-[#1B8A99] uppercase">
              Platform Modülleri
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="transition hover:text-[#1B8A99]">
                  Ana Sayfa &amp; Video Tanıtım
                </Link>
              </li>
              <li>
                <Link href="/donemler" className="transition hover:text-[#1B8A99]">
                  11 Ana Dönem Ansiklopedisi
                </Link>
              </li>
              <li>
                <Link href="/forum" className="transition hover:text-[#1B8A99]">
                  Topluluk Forumu
                </Link>
              </li>
              <li>
                <Link href="/test" className="transition hover:text-[#1B8A99]">
                  Süreli Mini Test &amp; Liderlik Tablosu
                </Link>
              </li>
              <li>
                <Link href="/arama" className="transition hover:text-[#1B8A99]">
                  Birleşik Tarih ve Forum Araması
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-[#1B8A99] uppercase">
              Kronolojik Duraklar
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {PERIODS.map((p) => (
                <Link
                  key={p.slug}
                  href={`/donemler/${p.slug}`}
                  className="rounded-md border border-[#6E5343]/60 bg-[#211916] px-2 py-1 text-xs text-[#EAE0D0] transition hover:border-[#1B8A99] hover:bg-[#115863] hover:text-[#F7F3EB]"
                >
                  {p.sort_order}. {p.short_title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-[#6E5343]/40 pt-5 text-center text-xs text-[#EAE0D0]/65">
          Türk Tarihi Dijital Ansiklopedisi — Akademik dönemlendirme notları ve açık erişimli kültür
          arşivi.
        </div>
      </div>
    </footer>
  );
}
