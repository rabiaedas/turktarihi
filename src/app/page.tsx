import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink, PlayCircle, Sparkles } from "lucide-react";
import { ParallaxHero } from "@/components/ParallaxHero";
import { CONTINUITY_OVERVIEW, FEATURED_YOUTUBE_VIDEO, PERIODS } from "@/data/periods";

export default function HomePage() {
  return (
    <div>
      {/* 1. Sabit Arka Plan (arka.jpeg) ve Başta Büyük Olup Kaydıkça Küçülerek Sola Giden Atlı Okçu (on.png) */}
      <ParallaxHero />

      {/* 2. Genel Türklük Tanıtımı — 6000 Yıllık Süreklilik Okuma Bloğu */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="rounded-2xl border border-[#6E5343]/35 bg-[#EAE0D0] p-6 shadow-xs sm:p-10">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#1B8A99]/35 bg-[#F7F3EB] px-3 py-1 text-xs font-semibold text-[#115863]">
            <Sparkles className="h-3.5 w-3.5 text-[#1B8A99]" />
            <span>{CONTINUITY_OVERVIEW.badge}</span>
          </div>

          <h2 className="mt-3 font-serif text-2xl font-bold text-[#2C221E] sm:text-3xl">
            {CONTINUITY_OVERVIEW.title}
          </h2>

          <p className="mt-3 text-base leading-relaxed font-medium text-[#2C221E]/90 sm:text-lg">
            {CONTINUITY_OVERVIEW.lead}
          </p>

          <div className="mt-4 grid gap-4 text-sm leading-relaxed text-[#2C221E]/85 sm:text-base md:grid-cols-2 md:gap-8">
            {CONTINUITY_OVERVIEW.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 grid gap-3 border-t border-[#6E5343]/30 pt-6 sm:grid-cols-3">
            {CONTINUITY_OVERVIEW.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#6E5343]/30 bg-[#F7F3EB] px-4 py-3"
              >
                <span className="block text-xs font-semibold tracking-wider text-[#6E5343] uppercase">
                  {item.label}
                </span>
                <span className="mt-1 block text-sm font-semibold text-[#2C221E]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Gömülü (Responsive Embed) YouTube Tarih Videosu (https://www.youtube.com/watch?v=99V9nMEFvnw) */}
      <section className="border-y border-[#6E5343]/40 bg-[#2C221E] py-12 text-[#F7F3EB] sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#4CC3D2] uppercase">
                <PlayCircle className="h-4 w-4 text-[#1B8A99]" />
                <span>Görsel Kronoloji &amp; Belgesel</span>
              </div>
              <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#F7F3EB] sm:text-3xl">
                {FEATURED_YOUTUBE_VIDEO.title}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#EAE0D0]/85">
                {FEATURED_YOUTUBE_VIDEO.subtitle}
              </p>
            </div>
            <a
              href={FEATURED_YOUTUBE_VIDEO.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg bg-[#1B8A99] px-3.5 py-2 text-xs font-semibold text-[#F7F3EB] transition hover:bg-[#115863] sm:self-auto"
            >
              <span>YouTube&apos;da Aç</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border-2 border-[#6E5343]/60 bg-[#1a1412] shadow-xl">
            <div className="relative aspect-video w-full">
              <iframe
                src={FEATURED_YOUTUBE_VIDEO.embedUrl}
                title={FEATURED_YOUTUBE_VIDEO.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dönem Koleksiyonu Özeti (Gerçek Bayrak, Fotoğraf ve Haritalarla) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold tracking-wider text-[#6E5343] uppercase">
              Kronolojik Ansiklopedi
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#2C221E] sm:text-3xl">
              Dönemler, Boylar ve İmparatorluklar
            </h2>
          </div>
          <Link
            href="/donemler"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B8A99] transition hover:text-[#115863]"
          >
            <BookOpen className="h-4 w-4" />
            <span>Tüm Dönemler ve Haritalar</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PERIODS.map((period) => (
            <Link
              key={period.slug}
              href={`/donemler/${period.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#6E5343]/35 bg-[#EAE0D0] shadow-xs transition hover:-translate-y-0.5 hover:border-[#1B8A99] hover:shadow-md"
            >
              {period.cover_image ? (
                <div className="relative h-44 w-full overflow-hidden border-b border-[#6E5343]/30 bg-[#F7F3EB]">
                  <Image
                    src={period.cover_image}
                    alt={period.full_title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="rounded-md bg-[#2C221E]/90 px-2 py-0.5 text-xs font-bold text-[#F7F3EB]">
                      {period.sort_order}. Dönem
                    </span>
                  </div>
                </div>
              ) : null}

              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-semibold text-[#6E5343]">{period.date_range}</span>
                <h3 className="mt-1 font-serif text-lg font-bold text-[#2C221E] transition group-hover:text-[#115863]">
                  {period.full_title}
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#2C221E]/85">
                  {period.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1B8A99] group-hover:text-[#115863]">
                  <span>Harita &amp; Künyeleri İncele</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
