"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";

const QUICK_TERMS = [
  "Orhun Yazıtları",
  "Mete Han",
  "Türgişler",
  "Kervansaray",
  "Uluğ Bey",
  "Mimar Sinan",
  "Lozan",
  "Türk Devletleri Teşkilatı",
];

interface SearchBarClientProps {
  initialQuery: string;
}

export function SearchBarClient({ initialQuery }: SearchBarClientProps) {
  const router = useRouter();
  const [inputVal, setInputVal] = useState(initialQuery);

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
            {QUICK_TERMS.map((term) => (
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
  );
}
