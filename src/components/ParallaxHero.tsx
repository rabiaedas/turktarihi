"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, BookOpen, Compass, MessageSquare } from "lucide-react";

export function ParallaxHero() {
  const foregroundRiderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    function handleScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.max(0, Math.min(window.scrollY, 900));
        if (foregroundRiderRef.current) {
          // Başta büyük (scale 1.08), aşağı kaydıkça küçülerek (0.42'ye kadar) atın koştuğu sola doğru ilerler
          const moveX = -y * 0.55;
          const moveY = y * 0.16;
          const scale = Math.max(0.42, 1.08 - y * 0.00082);
          foregroundRiderRef.current.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(${scale})`;
        }
      });
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      aria-label="Türk Tarihi Giriş Alanı"
      className="relative isolate flex min-h-[600px] items-center overflow-hidden border-b-2 border-[#6E5343]/50 [clip-path:inset(0)] sm:min-h-[720px] lg:min-h-[800px]"
    >
      {/* KATMAN 1: Sabit Duran Arka Plan Fotoğrafı (/images/arka.jpeg) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-30 h-screen w-full"
      >
        <Image
          src="/images/arka.jpeg"
          alt="Bozkırda ilerleyen atlı Türk süvarileri"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C221E]/92 via-[#2C221E]/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#2C221E]/80 to-transparent" />
      </div>

      {/* KATMAN 2: Başta Büyük, Kaydırıldıkça Küçülerek Sola Giden Ön Katman (/images/on.png) */}
      <div
        ref={foregroundRiderRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-8 -z-10 w-[450px] origin-bottom opacity-90 will-change-transform sm:-right-12 sm:-bottom-12 sm:w-[700px] sm:opacity-100 md:w-[850px] lg:-right-8 lg:w-[980px] xl:-right-4 xl:w-[1100px]"
      >
        <Image
          src="/images/on.png"
          alt="Yay geren atlı Türk okçusu"
          width={1300}
          height={920}
          priority
          unoptimized
          className="h-auto w-full object-contain drop-shadow-[0_22px_34px_rgba(20,12,8,0.72)]"
        />
      </div>

      {/* KATMAN 3: Ön Plan Başlık ve Eylem İçeriği */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-xl lg:max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EAE0D0]/35 bg-[#2C221E]/85 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#EAE0D0] backdrop-blur-xs">
            <Compass className="h-3.5 w-3.5 text-[#1B8A99]" />
            <span>MÖ 4000 Bozkır Kültürlerinden Çağdaş Türk Dünyasına</span>
          </div>

          <h1 className="mt-5 font-serif text-3xl leading-tight font-bold tracking-tight text-[#F7F3EB] drop-shadow-md sm:text-5xl lg:text-[3.35rem]">
            Altı Bin Yıllık{" "}
            <span className="text-[#4CC3D2] underline decoration-[#1B8A99]/60 decoration-2 underline-offset-8">
              Türk Tarihi
            </span>{" "}
            Dijital Ansiklopedisi
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F7F3EB]/95 drop-shadow-sm sm:text-lg">
            Orta Asya kurganlarından Orhun Abideleri&apos;ne, Selçuklu kervansaraylarından Osmanlı
            cihan düzenine, Milli Mücadele&apos;den Türkiye Cumhuriyeti ve Türk Dünyası&apos;na uzanan
            tarihsel sürekliliği keşfedin.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/donemler/on-turkler"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1B8A99] px-5 py-3 text-sm font-semibold text-[#F7F3EB] shadow-lg transition hover:bg-[#115863]"
            >
              <BookOpen className="h-4 w-4" />
              <span>Kronolojiye Başla (MÖ 4000)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/donemler"
              className="inline-flex items-center gap-2 rounded-xl border border-[#EAE0D0]/50 bg-[#2C221E]/85 px-4 py-3 text-sm font-semibold text-[#F7F3EB] backdrop-blur-xs transition hover:border-[#1B8A99] hover:bg-[#115863]"
            >
              <span>Tüm Dönemleri İncele</span>
            </Link>

            <Link
              href="/forum"
              className="inline-flex items-center gap-2 rounded-xl border border-[#EAE0D0]/35 bg-[#2C221E]/75 px-4 py-3 text-sm font-medium text-[#EAE0D0] backdrop-blur-xs transition hover:border-[#1B8A99] hover:bg-[#115863] hover:text-[#F7F3EB]"
            >
              <MessageSquare className="h-4 w-4 text-[#4CC3D2]" />
              <span>Topluluk Forumu</span>
            </Link>
          </div>

          <dl className="mt-9 grid max-w-md grid-cols-3 gap-3 rounded-xl border border-[#EAE0D0]/25 bg-[#2C221E]/82 px-4 py-3.5 backdrop-blur-xs sm:gap-6">
            <div>
              <dt className="text-[11px] tracking-wider text-[#EAE0D0]/75 uppercase">Kronoloji</dt>
              <dd className="mt-0.5 font-serif text-lg font-bold text-[#4CC3D2] sm:text-2xl">
                10 Ana Çağ
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-wider text-[#EAE0D0]/75 uppercase">Zaman Ufku</dt>
              <dd className="mt-0.5 font-serif text-lg font-bold text-[#F7F3EB] sm:text-2xl">
                ~6000 Yıl
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-wider text-[#EAE0D0]/75 uppercase">Coğrafya</dt>
              <dd className="mt-0.5 font-serif text-lg font-bold text-[#F7F3EB] sm:text-2xl">
                3 Kıta
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
