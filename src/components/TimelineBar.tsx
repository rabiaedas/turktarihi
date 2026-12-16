"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PERIODS } from "@/data/periods";

export function TimelineBar() {
  const pathname = usePathname();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const mainRowPeriods = PERIODS.filter((p) => !p.is_parallel);
  const parallelRowPeriods = PERIODS.filter((p) => p.is_parallel);

  function updateScrollButtons() {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }

  useEffect(() => {
    updateScrollButtons();
    const el = scrollRef.current;
    if (!el) return;

    const activeEl = el.querySelector<HTMLElement>('[data-active="true"]');
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }

    const onResize = () => updateScrollButtons();
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [pathname]);

  function scrollTimeline(direction: "left" | "right") {
    const el = scrollRef.current;
    if (!el) return;
    const offset = direction === "left" ? -340 : 340;
    el.scrollBy({ left: offset, behavior: "smooth" });
  }

  return (
    <section
      aria-label="Kronolojik Dönem Şeridi"
      className="border-b border-[#6E5343]/35 bg-[#EAE0D0] text-[#2C221E] shadow-2xs"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-1.5 px-2 py-2.5 sm:gap-2 sm:px-6">
        {/* Sol Kaydırma Ok Butonu */}
        <button
          type="button"
          onClick={() => scrollTimeline("left")}
          disabled={!canScrollLeft}
          aria-label="Kronolojik şeridi sola kaydır"
          className="flex h-12 w-8 shrink-0 items-center justify-center rounded-lg border border-[#6E5343]/40 bg-[#F7F3EB] text-[#2C221E] transition hover:border-[#115863] hover:bg-[#1B8A99] hover:text-[#F7F3EB] disabled:cursor-not-allowed disabled:opacity-35 sm:w-9"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* İki Satırlı Yatay Kaydırılabilir Kronolojik Grid */}
        <div
          ref={scrollRef}
          onScroll={updateScrollButtons}
          className="no-scrollbar min-w-0 flex-1 overflow-x-auto py-0.5"
        >
          <div
            className="grid min-w-[1780px] gap-x-2 gap-y-1.5"
            style={{
              gridTemplateColumns:
                "170px 165px 210px 185px 165px 165px 165px 165px 230px 175px",
            }}
          >
            {/* ÜST SATIR: ANA KRONOLOJİK AKIŞ */}
            {mainRowPeriods.map((period, idx) => {
              const href = `/donemler/${period.slug}`;
              const active = pathname === href;

              return (
                <div
                  key={period.slug}
                  style={{
                    gridRow: 1,
                    gridColumn: `${period.grid_col_start} / ${period.grid_col_end}`,
                  }}
                  className="flex min-w-0 items-center gap-2"
                >
                  <Link
                    href={href}
                    data-active={active ? "true" : "false"}
                    className={`group flex min-w-0 flex-1 flex-col justify-between rounded-lg border px-2.5 py-1.5 transition-all ${
                      active
                        ? "border-[#115863] bg-[#1B8A99] text-[#F7F3EB] shadow-xs"
                        : "border-[#6E5343]/40 bg-[#F7F3EB] text-[#2C221E] hover:border-[#1B8A99] hover:bg-[#F7F3EB]/85"
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded px-1 text-[10px] font-bold ${
                          active
                            ? "bg-[#115863] text-[#F7F3EB]"
                            : "bg-[#EAE0D0] text-[#1B8A99] group-hover:bg-[#1B8A99] group-hover:text-[#F7F3EB]"
                        }`}
                      >
                        {period.sort_order}
                      </span>
                      <span className="text-xs font-semibold whitespace-nowrap">
                        {period.short_title}
                      </span>
                    </div>
                    <span
                      className={`mt-0.5 block text-[10px] whitespace-nowrap ${
                        active ? "text-[#F7F3EB]/90" : "text-[#6E5343]"
                      }`}
                    >
                      {period.date_range}
                    </span>
                  </Link>

                  {idx < mainRowPeriods.length - 1 ? (
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#6E5343]"
                    />
                  ) : null}
                </div>
              );
            })}

            {/* ALT SATIR: EŞ ZAMANLI AKAN UZUN DÖNEM ŞERİTLERİ */}
            {parallelRowPeriods.map((period) => {
              const href = `/donemler/${period.slug}`;
              const active = pathname === href;

              return (
                <div
                  key={period.slug}
                  style={{
                    gridRow: 2,
                    gridColumn: `${period.grid_col_start} / ${period.grid_col_end}`,
                  }}
                  className="pr-6"
                >
                  <Link
                    href={href}
                    data-active={active ? "true" : "false"}
                    title={`${period.full_title} (${period.date_range}) — Üstteki dönemlerle aynı yüzyıllarda farklı coğrafyalarda süren dönem`}
                    className={`group flex w-full items-center justify-between gap-2 rounded-lg border border-dashed px-3 py-1 transition-all ${
                      active
                        ? "border-solid border-[#115863] bg-[#1B8A99] text-[#F7F3EB] shadow-xs"
                        : "border-[#6E5343]/60 bg-[#F7F3EB]/70 text-[#2C221E] hover:border-solid hover:border-[#1B8A99] hover:bg-[#F7F3EB]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span
                        className={`inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded px-1 text-[10px] font-bold ${
                          active
                            ? "bg-[#115863] text-[#F7F3EB]"
                            : "bg-[#6E5343]/20 text-[#6E5343] group-hover:bg-[#1B8A99] group-hover:text-[#F7F3EB]"
                        }`}
                      >
                        {period.sort_order}
                      </span>
                      <span className="text-xs font-semibold whitespace-nowrap">
                        {period.short_title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        className={`h-[1.5px] w-10 sm:w-16 ${
                          active ? "bg-[#F7F3EB]/60" : "bg-[#6E5343]/35"
                        }`}
                      />
                      <span
                        className={`text-[10px] font-medium whitespace-nowrap ${
                          active ? "text-[#F7F3EB]" : "text-[#6E5343]"
                        }`}
                      >
                        {period.date_range}
                      </span>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sağ Kaydırma Ok Butonu */}
        <button
          type="button"
          onClick={() => scrollTimeline("right")}
          disabled={!canScrollRight}
          aria-label="Kronolojik şeridi sağa kaydır"
          className="flex h-12 w-8 shrink-0 items-center justify-center rounded-lg border border-[#6E5343]/40 bg-[#F7F3EB] text-[#2C221E] transition hover:border-[#115863] hover:bg-[#1B8A99] hover:text-[#F7F3EB] disabled:cursor-not-allowed disabled:opacity-35 sm:w-9"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
