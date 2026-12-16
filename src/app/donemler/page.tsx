import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Globe2, Landmark } from "lucide-react";
import { PERIODS } from "@/data/periods";
import { POLITY_GROUPS_BY_PERIOD } from "@/data/polities";

export const metadata: Metadata = {
  title: "Kronolojik Dönemler ve Devlet Künyeleri",
  description:
    "Ön Türkler ve İskitlerden Hun, Göktürk, Uygur, Bozkır Boyları, Selçuklu, Beylikler, Osmanlı, Milli Mücadele ve Türkiye Cumhuriyeti ile Türk Dünyasına tüm dönemler.",
};

export default function PeriodsIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-3xl">
        <span className="text-xs font-semibold tracking-wider text-[#6E5343] uppercase">
          Kronolojik Ansiklopedi Dizini
        </span>
        <h1 className="mt-1.5 font-serif text-3xl font-bold text-[#2C221E] sm:text-4xl">
          Türk Tarihinin Ana Dönemleri, Boyları ve İmparatorlukları
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#2C221E]/85">
          Üstteki iki katmanlı kronolojik şeritte ana akış ve onunla eş zamanlı ilerleyen uzun
          kuşaklar yer alır. Aşağıdaki dönemlerden herhangi birini açarak o çağdaki devletlerin,
          boyların ve evrelerin gerçek bayraklarını, haritalarını, künyelerini ve yaptıklarını
          inceleyebilirsiniz.
        </p>
      </div>

      <div className="mt-8 grid gap-7 md:grid-cols-2">
        {PERIODS.map((period) => {
          const groups = POLITY_GROUPS_BY_PERIOD[period.slug] ?? [];
          const totalItems = groups.reduce((acc, g) => acc + g.items.length, 0);
          const previewMap = period.infobox_json.period_maps[0]?.src ?? null;

          return (
            <Link
              key={period.slug}
              href={`/donemler/${period.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] shadow-xs transition hover:-translate-y-0.5 hover:border-[#1B8A99] hover:shadow-md"
            >
              {/* Kart Başlığı */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#6E5343]/35 bg-[#2C221E] px-5 py-3.5 text-[#F7F3EB]">
                <span className="font-serif text-base font-bold">
                  {period.sort_order}. {period.full_title}
                </span>
                <span className="rounded-full border border-[#EAE0D0]/30 bg-[#3A2D27] px-2.5 py-0.5 text-xs font-semibold text-[#EAE0D0]">
                  {period.date_range}
                </span>
              </div>

              {/* Üst Görsel Alanı: Gerçek Bayrak/Fotoğraf ve Dönem Haritası Yan Yana */}
              {period.cover_image || previewMap ? (
                <div
                  className={`grid gap-3 border-b border-[#6E5343]/30 bg-[#F7F3EB]/85 p-4 ${
                    period.cover_image && previewMap && period.cover_image !== previewMap
                      ? "grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {period.cover_image ? (
                    <div className="relative h-36 w-full overflow-hidden rounded-xl border border-[#6E5343]/25 bg-[#F7F3EB]">
                      <Image
                        src={period.cover_image}
                        alt={period.full_title}
                        fill
                        unoptimized
                        sizes="280px"
                        className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  ) : null}

                  {previewMap && previewMap !== period.cover_image ? (
                    <div className="relative h-36 w-full overflow-hidden rounded-xl border border-[#6E5343]/25 bg-[#F7F3EB]">
                      <Image
                        src={previewMap}
                        alt={`${period.short_title} haritası`}
                        fill
                        unoptimized
                        sizes="280px"
                        className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  ) : null}
                </div>
              ) : null}

              {/* Özellik Özeti (Görsellerden Sonra) */}
              <dl className="grid gap-2 border-b border-[#6E5343]/25 bg-[#F7F3EB]/50 px-5 py-3 text-xs text-[#2C221E] sm:grid-cols-2">
                <div className="flex items-start gap-1.5">
                  <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B8A99]" />
                  <span>
                    <strong className="text-[#6E5343]">Tarih:</strong> {period.date_range}
                  </span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Landmark className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B8A99]" />
                  <span className="line-clamp-1">
                    <strong className="text-[#6E5343]">Merkezler:</strong>{" "}
                    {period.infobox_json.capitals}
                  </span>
                </div>
                <div className="flex items-start gap-1.5 sm:col-span-2">
                  <Globe2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B8A99]" />
                  <span className="line-clamp-1">
                    <strong className="text-[#6E5343]">Coğrafya:</strong>{" "}
                    {period.infobox_json.geography}
                  </span>
                </div>
              </dl>

              {/* Alt Bölüm: Açıklama */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <p className="text-sm leading-relaxed text-[#2C221E]/90">{period.summary}</p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#6E5343]/25 pt-3">
                  <span className="rounded-md bg-[#F7F3EB] px-2.5 py-1 text-xs font-semibold text-[#6E5343]">
                    {totalItems} Ayrı Başlık &amp; Künye
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1B8A99] group-hover:text-[#115863]">
                    <span>Dönemi İncele</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
