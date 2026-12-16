import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ListTree,
  Map as MapIcon,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { PolityCard } from "@/components/PolityCard";
import { PERIODS, getAdjacentPeriods, getPeriodBySlug } from "@/data/periods";
import { POLITY_GROUPS_BY_PERIOD } from "@/data/polities";

interface PeriodPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PERIODS.map((period) => ({ slug: period.slug }));
}

export async function generateMetadata({ params }: PeriodPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "cumhuriyet") {
    return { title: "Türk Dünyası" };
  }
  if (slug === "milli-mucadele") {
    return { title: "Türkiye Cumhuriyeti" };
  }
  const period = getPeriodBySlug(slug);
  if (!period) {
    return { title: "Dönem Bulunamadı" };
  }
  return {
    title: `${period.sort_order}. ${period.full_title} (${period.date_range})`,
    description: period.summary,
  };
}

async function PeriodDetailContent({ params }: PeriodPageProps) {
  const { slug } = await params;

  if (slug === "cumhuriyet") {
    redirect("/donemler/turk-dunyasi");
  }
  if (slug === "milli-mucadele") {
    redirect("/donemler/turkiye-cumhuriyeti");
  }

  const period = getPeriodBySlug(slug);

  if (!period) {
    notFound();
  }

  const { prev, next } = getAdjacentPeriods(period.sort_order);
  const { infobox_json: info } = period;
  const groups = POLITY_GROUPS_BY_PERIOD[period.slug] ?? [];
  const allPolities = groups.flatMap((g) => g.items);

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Üst Ekmek Kırıntısı (Breadcrumb) */}
      <nav
        aria-label="Sayfa konumu"
        className="flex flex-wrap items-center gap-1.5 text-xs text-[#6E5343]"
      >
        <Link href="/" className="hover:text-[#1B8A99]">
          Ana Sayfa
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        <Link href="/donemler" className="hover:text-[#1B8A99]">
          Dönemler
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        <span className="font-semibold text-[#2C221E]">
          {period.sort_order}. {period.short_title}
        </span>
      </nav>

      {/* DÖNEM GENEL BAŞLIĞI VE EN ÜSTTE GENEL DÖNEM HARİTALARI */}
      <header className="mt-4 rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-5 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[#2C221E] px-2.5 py-1 text-xs font-bold text-[#F7F3EB]">
            Dönem #{period.sort_order} / {PERIODS.length}
          </span>
          <span className="rounded-md border border-[#1B8A99]/40 bg-[#F7F3EB] px-2.5 py-1 text-xs font-semibold text-[#115863]">
            {period.date_range}
          </span>
        </div>

        <h1 className="mt-3 font-serif text-2xl leading-snug font-bold text-[#2C221E] sm:text-4xl">
          {period.full_title}
        </h1>
        <p className="mt-3 max-w-4xl text-base leading-relaxed text-[#2C221E]/90 sm:text-lg">
          {period.summary}
        </p>

        {/* Genel Dönem Haritaları (En Üstte) */}
        {info.period_maps.length > 0 ? (
          <div className="mt-6">
            <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#6E5343] uppercase">
              <MapIcon className="h-4 w-4 text-[#1B8A99]" />
              <span>Dönemin Genel Tarih Haritası</span>
            </div>
            <div
              className={
                info.period_maps.length >= 2 ? "grid gap-4 md:grid-cols-2" : "max-w-3xl"
              }
            >
              {info.period_maps.map((mapImg) => (
                <figure
                  key={mapImg.src}
                  className="overflow-hidden rounded-xl border border-[#6E5343]/35 bg-[#F7F3EB] shadow-2xs"
                >
                  <div className="relative aspect-[16/9] w-full">
                    <Image
                      src={mapImg.src}
                      alt={mapImg.alt}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-contain p-2"
                    />
                  </div>
                  <figcaption className="border-t border-[#6E5343]/20 bg-[#EAE0D0]/60 px-3 py-2 text-center text-xs font-medium text-[#6E5343]">
                    {mapImg.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ) : null}

        {/* Dönemin Kırılma Noktaları Özeti */}
        <div className="mt-5 rounded-xl border border-[#6E5343]/30 bg-[#F7F3EB] p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#6E5343] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#1B8A99]" />
            <span>Dönemin Başlıca Kırılma Noktaları</span>
          </div>
          <ul className="mt-2.5 grid gap-2 text-xs leading-relaxed text-[#2C221E] sm:grid-cols-2 sm:text-sm">
            {info.turning_points.map((tp) => (
              <li key={tp} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B8A99]" />
                <span>{tp}</span>
              </li>
            ))}
          </ul>
        </div>

        {info.historical_note ? (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#6E5343]/40 bg-[#F7F3EB]/85 p-3.5 text-xs leading-relaxed text-[#2C221E] sm:text-sm">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#6E5343]" />
            <p>
              <strong className="font-semibold text-[#6E5343]">Dönem Metodoloji Notu:</strong>{" "}
              {info.historical_note}
            </p>
          </div>
        ) : null}
      </header>

      {/* Dönem İçindeki Devlet, Boy ve Evrelere Hızlı Geçiş */}
      {allPolities.length > 1 ? (
        <nav
          aria-label="Bu dönemdeki devlet, boy ve evreler"
          className="mt-6 rounded-2xl border border-[#6E5343]/35 bg-[#EAE0D0] p-4 sm:p-5"
        >
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#6E5343] uppercase">
            <ListTree className="h-4 w-4 text-[#1B8A99]" />
            <span>Bu Dönemdeki Başlıklar ({allPolities.length})</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {allPolities.map((polity, idx) => (
              <a
                key={polity.id}
                href={`#${polity.id}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#6E5343]/35 bg-[#F7F3EB] px-3 py-1.5 text-xs font-semibold text-[#2C221E] transition hover:border-[#1B8A99] hover:bg-[#1B8A99] hover:text-[#F7F3EB]"
              >
                <span className="font-mono text-xs opacity-75">{idx + 1}.</span>
                <span>{polity.name}</span>
              </a>
            ))}
          </div>
        </nav>
      ) : null}

      {/* KAHVERENGİ BÜYÜK GRUP BAŞLIKLARI VE ALTINDA TEK TEK ALT ALTA DEVLET / BOY / EVRE KARTLARI */}
      <div className="mt-8 space-y-12">
        {groups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-24 space-y-6">
            {group.group_title ? (
              <div className="rounded-2xl border-2 border-[#6E5343]/60 bg-[#2C221E] px-6 py-5 text-[#F7F3EB] shadow-sm">
                <span className="text-[11px] font-semibold tracking-widest text-[#4CC3D2] uppercase">
                  Ana Bölüm
                </span>
                <h2 className="mt-1 font-serif text-xl font-bold text-[#F7F3EB] sm:text-2xl">
                  {group.group_title}
                </h2>
                {group.group_subtitle ? (
                  <p className="mt-1 text-sm text-[#EAE0D0]/85">{group.group_subtitle}</p>
                ) : null}
              </div>
            ) : null}

            {group.summary_table ? (
              <div className="overflow-hidden rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] shadow-2xs">
                {group.summary_table.note ? (
                  <div className="border-b border-[#6E5343]/25 bg-[#F7F3EB]/80 px-4 py-2.5 text-xs text-[#6E5343]">
                    {group.summary_table.note}
                  </div>
                ) : null}
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                    <thead className="border-b border-[#6E5343]/35 bg-[#3A2D27] text-[#F7F3EB]">
                      <tr>
                        {group.summary_table.headers.map((h) => (
                          <th key={h} className="px-3.5 py-2.5 font-semibold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#6E5343]/20 bg-[#F7F3EB]">
                      {group.summary_table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[#EAE0D0]/55">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3.5 py-2.5 text-[#2C221E] ${
                                cIdx === 0 ? "font-bold text-[#115863] whitespace-nowrap" : ""
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}

            {/* Alt Alta Ayrı Ayrı Kartlar */}
            <div className="space-y-7">
              {group.items.map((polity, idx) => (
                <PolityCard key={polity.id} polity={polity} index={idx} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Bu Dönem Hakkında Topluluk Tartışması Çağrısı */}
      <div className="mt-12 flex flex-col justify-between gap-4 rounded-2xl border border-[#6E5343]/50 bg-[#2C221E] p-5 text-[#F7F3EB] sm:flex-row sm:items-center sm:p-6">
        <div>
          <span className="text-xs font-semibold tracking-wider text-[#4CC3D2] uppercase">
            Topluluk Forumu
          </span>
          <h3 className="mt-1 font-serif text-lg font-bold">
            {period.short_title} Dönemi Hakkında Yazıları İnceleyin
          </h3>
          <p className="mt-1 text-sm text-[#EAE0D0]/85">
            Bu döneme ait makaleleri, görselleri ve topluluk yorumlarını forumda okuyabilirsiniz.
          </p>
        </div>
        <Link
          href={`/forum?donem=${period.slug}`}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-[#1B8A99] px-4 py-2.5 text-sm font-semibold text-[#F7F3EB] transition hover:bg-[#115863] sm:self-center"
        >
          <MessageSquare className="h-4 w-4" />
          <span>Forumda Gör</span>
        </Link>
      </div>

      {/* Önceki / Sonraki Dönem Geçiş Kartları */}
      <nav aria-label="Dönemler arası geçiş" className="mt-6 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/donemler/${prev.slug}`}
            className="group flex items-center gap-3 rounded-xl border border-[#6E5343]/35 bg-[#EAE0D0] p-4 transition hover:border-[#1B8A99]"
          >
            <ArrowLeft className="h-5 w-5 shrink-0 text-[#1B8A99] transition-transform group-hover:-translate-x-1" />
            <div className="min-w-0">
              <span className="block text-xs text-[#6E5343]">Önceki Dönem</span>
              <span className="block truncate font-serif text-sm font-bold text-[#2C221E]">
                {prev.sort_order}. {prev.short_title} ({prev.date_range})
              </span>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={`/donemler/${next.slug}`}
            className="group flex items-center justify-between gap-3 rounded-xl border border-[#6E5343]/35 bg-[#EAE0D0] p-4 text-right transition hover:border-[#1B8A99]"
          >
            <div className="min-w-0 flex-1">
              <span className="block text-xs text-[#6E5343]">Sonraki Dönem</span>
              <span className="block truncate font-serif text-sm font-bold text-[#2C221E]">
                {next.sort_order}. {next.short_title} ({next.date_range})
              </span>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#1B8A99] transition-transform group-hover:translate-x-1" />
          </Link>
        ) : null}
      </nav>
    </article>
  );
}

export default function PeriodDetailPage({ params }: PeriodPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-[#6E5343] sm:px-6">
          Dönem ansiklopedisi yükleniyor...
        </div>
      }
    >
      <PeriodDetailContent params={params} />
    </Suspense>
  );
}
