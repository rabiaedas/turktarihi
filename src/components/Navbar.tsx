"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { BookOpen, Compass, HelpCircle, LogIn, Menu, MessageSquare, Search, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Ana Sayfa", icon: Compass },
  { href: "/donemler", label: "Dönemler", icon: BookOpen },
  { href: "/forum", label: "Forum", icon: MessageSquare },
  { href: "/test", label: "Mini Test", icon: HelpCircle },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/arama");
    } else {
      router.push(`/arama?q=${encodeURIComponent(trimmed)}`);
    }
    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
  }

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#6E5343]/55 bg-[#2C221E]/95 text-[#F7F3EB] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3 sm:px-6">
        {/* Logo ve Başlık */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 focus:outline-none"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1B8A99]/60 bg-[#1B8A99] font-serif text-base font-bold tracking-wider text-[#F7F3EB] shadow-sm transition-transform group-hover:scale-105 group-hover:bg-[#115863]">
            TT
          </span>
          <div className="min-w-0">
            <span className="block truncate font-serif text-sm font-bold tracking-wide text-[#F7F3EB] sm:text-base">
              Türk Tarihi
            </span>
            <span className="hidden truncate text-[11px] tracking-widest text-[#EAE0D0]/80 uppercase sm:block">
              Dijital Ansiklopedi &amp; Forum
            </span>
          </div>
        </Link>

        {/* Masaüstü Navigasyon */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Ana menü">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#1B8A99] text-[#F7F3EB] shadow-xs"
                    : "text-[#EAE0D0] hover:bg-[#115863] hover:text-[#F7F3EB]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Masaüstü Arama ve Giriş */}
        <div className="hidden items-center gap-2.5 md:flex">
          <form onSubmit={handleSearchSubmit} className="relative w-56 xl:w-72" role="search">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#EAE0D0]/70" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Dönem veya forumda ara..."
              aria-label="Dönem anlatımlarında ve forum gönderilerinde ara"
              className="w-full rounded-lg border border-[#6E5343] bg-[#211916] py-1.5 pr-3 pl-9 text-sm text-[#F7F3EB] placeholder:text-[#EAE0D0]/60 focus:border-[#1B8A99] focus:ring-1 focus:ring-[#1B8A99] focus:outline-none"
            />
          </form>

          <Link
            href="/giris"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B8A99] px-3.5 py-1.5 text-sm font-semibold text-[#F7F3EB] shadow-xs transition-colors hover:bg-[#115863]"
          >
            <LogIn className="h-4 w-4" />
            <span>Giriş</span>
          </Link>
        </div>

        {/* Mobil Aksiyon Butonları (375px taşmasız) */}
        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((prev) => !prev);
              setMobileMenuOpen(false);
            }}
            aria-label="Arama çubuğunu aç"
            aria-expanded={mobileSearchOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#6E5343] bg-[#211916] text-[#EAE0D0] hover:border-[#1B8A99] hover:text-[#F7F3EB]"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setMobileSearchOpen(false);
            }}
            aria-label="Menüyü aç veya kapat"
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#6E5343] bg-[#211916] text-[#EAE0D0] hover:border-[#1B8A99] hover:text-[#F7F3EB]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobil Arama Çekmecesi */}
      {mobileSearchOpen ? (
        <div className="border-t border-[#6E5343]/60 bg-[#241b17] px-3 py-2.5 md:hidden">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2" role="search">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#EAE0D0]/70" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Dönem veya forumda ara..."
                aria-label="Dönem veya forumda ara"
                autoFocus
                className="w-full rounded-lg border border-[#6E5343] bg-[#1c1512] py-2 pr-3 pl-9 text-sm text-[#F7F3EB] placeholder:text-[#EAE0D0]/60 focus:border-[#1B8A99] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="shrink-0 rounded-lg bg-[#1B8A99] px-3.5 py-2 text-sm font-semibold text-[#F7F3EB] hover:bg-[#115863]"
            >
              Ara
            </button>
          </form>
        </div>
      ) : null}

      {/* Mobil / Tablet Menü Çekmecesi */}
      {mobileMenuOpen ? (
        <nav
          className="border-t border-[#6E5343]/60 bg-[#241b17] px-3 py-3 lg:hidden"
          aria-label="Mobil menü"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[#1B8A99] text-[#F7F3EB]"
                      : "bg-[#1c1512] text-[#EAE0D0] hover:bg-[#115863] hover:text-[#F7F3EB]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
          <div className="mt-2.5 border-t border-[#6E5343]/50 pt-2.5 md:hidden">
            <Link
              href="/giris"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B8A99] px-4 py-2 text-sm font-semibold text-[#F7F3EB] hover:bg-[#115863]"
            >
              <LogIn className="h-4 w-4" />
              <span>Üye / Demo Girişi</span>
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
