"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { ArrowRight, BookOpen, MessageSquare, Search, Tag } from "lucide-react";
import { PERIODS, searchPeriods } from "@/data/periods";
import { searchSampleForumPosts } from "@/data/forumSeed";

function SearchResultsInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [inputVal, setInputVal] = useState(initialQuery);

  const periodResults = searchPeriods(initialQuery);
  const forumResults = searchSampleForumPosts(initialQuery);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = inputVal.trim();
    if (trimmed) {
      router.push(`/arama?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/arama");
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-5 shadow-xs sm:p-8">
        <span className="text-xs font-semibold tracking-wider text-[#6E5343] uppercase">
          Birleşik Ansiklopedi &amp; Forum Araması
        </span>
        <h1 className="mt-1 font-serif text-2xl font-bold text-[#2C221E] sm:text-3xl">
          Devlet, Boy, Künye ve Forum Yazılarında Ara
        </h1>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6E5343]" />
            <input
              type="search"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Örn: Orhun Yazıtları, Türgişler, Kervansaray, Uluğ Bey, Mimar Sinan, Lozan..."
              aria-label="Arama terimi"
              className="w-full rounded-xl border border-[#6E5343]/45 bg-[#F7F3EB] py-3 pr-4 pl-10 text-sm text-[#2C221E] placeholder:text-[#6E5343]/75 focus:border-[#1B8A99] focus:ring-1 focus:ring-[#1B8A99] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#1B8A99] px-6 py-3 text-sm font-semibold text-[#F7F3EB] transition hover:bg-[#115863]"
          >
            Ara
          </button>
        </form>

        {!initialQuery.trim() ? (
          <div className="mt-6">
            <p className="text-xs font-semibold tracking-wide text-[#6E5343] uppercase">
              Önerilen Hızlı Aramalar
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {[
                "Orhun Yazıtları",
                "Mete Han",
                "Türgişler",
                "Kervansaray",
                "Uluğ Bey",
                "Mimar Sinan",
                "Lozan",
                "Türk Devletleri Teşkilatı",
              ].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setInputVal(term);
                    router.push(`/arama?q=${encodeURIComponent(term)}`);
                  }}
                  className="rounded-lg border border-[#6E5343]/35 bg-[#F7F3EB] px-3 py-1.5 text-xs font-semibold text-[#2C221E] transition hover:border-[#1B8A99] hover:bg-[#1B8A99] hover:text-[#F7F3EB]"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {initialQuery.trim() ? (
        <div className="mt-8 space-y-8">
          {/* Dönem ve Devlet/Boy Künyesi Sonuçları */}
          <section>
            <div className="flex items-center justify-between border-b border-[#6E5343]/35 pb-3">
              <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#2C221E]">
                <BookOpen className="h-5 w-5 text-[#1B8A99]" />
                <span>Dönem ve Devlet Künyeleri ({periodResults.length})</span>
              </h2>
            </div>

            {periodResults.length > 0 ? (
              <div className="mt-4 space-y-3.5">
                {periodResults.map(({ period, matchedIn, excerpt }) => (
                  <Link
                    key={period.slug}
                    href={`/donemler/${period.slug}`}
                    className="group block rounded-2xl border border-[#6E5343]/35 bg-[#EAE0D0] p-5 shadow-2xs transition hover:border-[#1B8A99]"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded bg-[#2C221E] px-2 py-0.5 font-bold text-[#F7F3EB]">
                        #{period.sort_order}
                      </span>
                      <span className="font-semibold text-[#6E5343]">{period.date_range}</span>
                      {matchedIn.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#1B8A99]/35 bg-[#F7F3EB] px-2.5 py-0.5 text-[11px] font-semibold text-[#115863]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-bold text-[#2C221E] group-hover:text-[#115863]">
                      {period.full_title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#2C221E]/85">
                      {excerpt}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1B8A99] group-hover:text-[#115863]">
                      <span>Dönem Sayfasına Git</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-4 rounded-xl border border-[#6E5343]/35 bg-[#EAE0D0] p-5 text-sm text-[#2C221E]">
                &ldquo;{initialQuery}&rdquo; için dönem anlatımlarında eşleşme bulunamadı.
              </p>
            )}
          </section>

          {/* Topluluk Forumu Sonuçları */}
          <section>
            <div className="flex items-center justify-between border-b border-[#6E5343]/35 pb-3">
              <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#2C221E]">
                <MessageSquare className="h-5 w-5 text-[#1B8A99]" />
                <span>Topluluk Forumu Yazıları ({forumResults.length})</span>
              </h2>
            </div>

            {forumResults.length > 0 ? (
              <div className="mt-4 space-y-3.5">
                {forumResults.map((post) => (
                  <Link
                    key={post.id}
                    href={`/forum/${post.id}`}
                    className="group block rounded-2xl border border-[#6E5343]/35 bg-[#EAE0D0] p-5 shadow-2xs transition hover:border-[#1B8A99]"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#1B8A99]/35 bg-[#F7F3EB] px-2.5 py-0.5 font-semibold text-[#115863]">
                        <Tag className="h-3 w-3 text-[#1B8A99]" />
                        {post.period_label}
                      </span>
                      <span className="text-[#6E5343]">
                        {post.author_name} • {post.created_at}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-bold text-[#2C221E] group-hover:text-[#115863]">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#2C221E]/85">
                      {post.content[0]}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1B8A99] group-hover:text-[#115863]">
                      <span>Forum Yazısını Oku</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-4 rounded-xl border border-[#6E5343]/35 bg-[#EAE0D0] p-5 text-sm text-[#2C221E]">
                &ldquo;{initialQuery}&rdquo; için forum yazılarında eşleşme bulunamadı.
              </p>
            )}
          </section>
        </div>
      ) : (
        <div className="mt-8">
          <h2 className="font-serif text-lg font-bold text-[#2C221E]">
            Tüm Dönemlere Göz Atın ({PERIODS.length})
          </h2>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {PERIODS.map((p) => (
              <Link
                key={p.slug}
                href={`/donemler/${p.slug}`}
                className="flex items-center justify-between rounded-xl border border-[#6E5343]/35 bg-[#EAE0D0] px-4 py-3 text-sm transition hover:border-[#1B8A99]"
              >
                <span className="font-medium text-[#2C221E]">
                  {p.sort_order}. {p.full_title}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#1B8A99]" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 text-sm text-[#6E5343] sm:px-6">
          Arama modülü yükleniyor...
        </div>
      }
    >
      <SearchResultsInner />
    </Suspense>
  );
}
