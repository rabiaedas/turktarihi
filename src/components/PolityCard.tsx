import Image from "next/image";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Coins,
  Crown,
  Globe2,
  HeartHandshake,
  Landmark,
  Languages,
  Scale,
} from "lucide-react";
import type { PolityCardData } from "@/types/history";

interface PolityCardProps {
  polity: PolityCardData;
  index: number;
}

export function PolityCard({ polity, index }: PolityCardProps) {
  const visuals: Array<{ src: string; caption?: string }> = [];

  if (polity.flag_image) {
    visuals.push({ src: polity.flag_image, caption: polity.flag_caption });
  }
  if (polity.secondary_flag_image) {
    visuals.push({
      src: polity.secondary_flag_image,
      caption: polity.secondary_flag_caption,
    });
  }
  if (polity.map_image) {
    visuals.push({ src: polity.map_image, caption: polity.map_caption });
  }
  if (polity.secondary_map_image) {
    visuals.push({
      src: polity.secondary_map_image,
      caption: polity.secondary_map_caption,
    });
  }

  const gridClass =
    visuals.length >= 3
      ? "grid items-stretch gap-4 md:grid-cols-3"
      : visuals.length === 2
        ? "grid items-stretch gap-4 md:grid-cols-2"
        : "mx-auto max-w-xl";

  return (
    <article
      id={polity.id}
      className="scroll-mt-28 overflow-hidden rounded-2xl border border-[#6E5343]/45 bg-[#EAE0D0] shadow-sm"
    >
      {/* 1. DEVLET / BEYLİK / ÜLKE BAŞLIĞI */}
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-[#6E5343]/40 bg-[#3A2D27] px-4 py-3.5 text-[#F7F3EB] sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md bg-[#1B8A99] px-1.5 font-serif text-xs font-bold text-[#F7F3EB]">
            {index + 1}
          </span>
          <h3 className="font-serif text-base leading-snug font-bold tracking-wide text-[#F7F3EB] sm:text-xl">
            {polity.name}
          </h3>
        </div>
        <span className="rounded-full border border-[#EAE0D0]/30 bg-[#2C221E] px-3 py-0.5 text-xs font-semibold text-[#EAE0D0]">
          {polity.dates}
        </span>
      </header>

      {/* 2. ÜST GÖRSEL VİTRİNİ (Yalnızca gerçek bayrak/fotoğraf veya harita varsa gösterilir; yoksa boş geçilir) */}
      {visuals.length > 0 ? (
        <div className="border-b border-[#6E5343]/35 bg-[#F7F3EB]/85 p-4 sm:p-6">
          <div className={gridClass}>
            {visuals.map((vis) => (
              <figure
                key={vis.src}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#6E5343]/35 bg-[#F7F3EB] shadow-2xs"
              >
                <div className="relative h-52 w-full sm:h-60">
                  <Image
                    src={vis.src}
                    alt={vis.caption ?? polity.name}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-contain p-3"
                  />
                </div>
                {vis.caption ? (
                  <figcaption className="border-t border-[#6E5343]/20 bg-[#EAE0D0]/60 px-3 py-2 text-center text-xs font-medium text-[#6E5343]">
                    {vis.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </div>
      ) : null}

      {/* 3. ÖZELLİKLER / KÜNYE BLOĞU */}
      <div className="border-b border-[#6E5343]/30 bg-[#F7F3EB]/55 p-4 sm:p-6">
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#6E5343]/25 bg-[#F7F3EB] px-3.5 py-2.5">
            <dt className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#6E5343] uppercase">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-[#1B8A99]" />
              <span>Tarih / Bağımsızlık</span>
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#2C221E]">{polity.dates}</dd>
          </div>

          <div className="rounded-xl border border-[#6E5343]/25 bg-[#F7F3EB] px-3.5 py-2.5">
            <dt className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#6E5343] uppercase">
              <Landmark className="h-3.5 w-3.5 shrink-0 text-[#1B8A99]" />
              <span>Başkent / Merkez</span>
            </dt>
            <dd className="mt-1 text-sm leading-snug font-medium text-[#2C221E]">
              {polity.capital}
            </dd>
          </div>

          <div className="rounded-xl border border-[#6E5343]/25 bg-[#F7F3EB] px-3.5 py-2.5">
            <dt className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#6E5343] uppercase">
              <Languages className="h-3.5 w-3.5 shrink-0 text-[#1B8A99]" />
              <span>Dil</span>
            </dt>
            <dd className="mt-1 text-sm leading-snug font-medium text-[#2C221E]">
              {polity.language}
            </dd>
          </div>

          <div className="rounded-xl border border-[#6E5343]/25 bg-[#F7F3EB] px-3.5 py-2.5">
            <dt className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#6E5343] uppercase">
              <HeartHandshake className="h-3.5 w-3.5 shrink-0 text-[#1B8A99]" />
              <span>Din / Toplumsal Yapı</span>
            </dt>
            <dd className="mt-1 text-sm leading-snug font-medium text-[#2C221E]">
              {polity.religion}
            </dd>
          </div>

          <div className="rounded-xl border border-[#6E5343]/25 bg-[#F7F3EB] px-3.5 py-2.5 sm:col-span-2">
            <dt className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#6E5343] uppercase">
              <Globe2 className="h-3.5 w-3.5 shrink-0 text-[#1B8A99]" />
              <span>Coğrafya, Yüzölçümü &amp; Nüfus</span>
            </dt>
            <dd className="mt-1 text-sm leading-snug text-[#2C221E]/95">{polity.geography}</dd>
          </div>

          <div className="rounded-xl border border-[#6E5343]/25 bg-[#F7F3EB] px-3.5 py-2.5 sm:col-span-2">
            <dt className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#6E5343] uppercase">
              <Crown className="h-3.5 w-3.5 shrink-0 text-[#1B8A99]" />
              <span>Önemli Yöneticiler &amp; Devlet Başkanı</span>
            </dt>
            <dd className="mt-1 text-sm leading-snug text-[#2C221E]/95">{polity.rulers}</dd>
          </div>

          <div className="rounded-xl border border-[#6E5343]/25 bg-[#F7F3EB] px-3.5 py-2.5 sm:col-span-2">
            <dt className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#6E5343] uppercase">
              <Coins className="h-3.5 w-3.5 shrink-0 text-[#1B8A99]" />
              <span>Para Birimi &amp; Ekonomi</span>
            </dt>
            <dd className="mt-1 text-sm leading-snug text-[#2C221E]/95">{polity.currency}</dd>
          </div>

          {polity.governance ? (
            <div className="rounded-xl border border-[#6E5343]/25 bg-[#F7F3EB] px-3.5 py-2.5 sm:col-span-2">
              <dt className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#6E5343] uppercase">
                <Scale className="h-3.5 w-3.5 shrink-0 text-[#1B8A99]" />
                <span>Yönetim &amp; Devlet Yapısı</span>
              </dt>
              <dd className="mt-1 text-sm leading-snug text-[#2C221E]/95">{polity.governance}</dd>
            </div>
          ) : null}
        </dl>
      </div>

      {/* 4. AÇIKLAMA VE NELER YAPTIKLARI / KÜLTÜR VE İLİŞKİLER */}
      <div className="space-y-5 p-5 sm:p-6">
        <div>
          <h4 className="font-serif text-base font-bold text-[#6E5343] sm:text-lg">
            Tarihsel Arka Plan, Siyasi Süreç ve Güncel Durum
          </h4>
          <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-[#2C221E]/92 sm:text-base">
            {polity.description.map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#6E5343]/35 bg-[#F7F3EB] p-4 sm:p-5">
          <h4 className="font-serif text-base font-bold text-[#115863] sm:text-lg">
            Öne Çıkan Katkılar, Kültür Mirası ve Türkiye ile İlişkiler
          </h4>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#2C221E] sm:text-base">
            {polity.achievements.map((item, aIdx) => (
              <li key={aIdx} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B8A99]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {polity.historical_note ? (
          <div className="flex items-start gap-2.5 rounded-xl border border-[#6E5343]/40 bg-[#F7F3EB]/85 p-3.5 text-xs leading-relaxed text-[#2C221E] sm:text-sm">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#6E5343]" />
            <p>
              <strong className="font-semibold text-[#6E5343]">Not:</strong>{" "}
              {polity.historical_note}
            </p>
          </div>
        ) : null}
      </div>
    </article>
  );
}
