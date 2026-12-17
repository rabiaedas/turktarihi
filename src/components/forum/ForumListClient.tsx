"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  Calendar,
  LogIn,
  MessageCircle,
  MessageSquarePlus,
  Search,
  Tag,
  User,
} from "lucide-react";
import { ForumPostForm } from "@/components/forum/ForumPostForm";
import { LikeButton } from "@/components/forum/LikeButton";
import { PERIODS } from "@/data/periods";
import { formatTurkishDate } from "@/lib/validators/forum";
import type { ForumPostSummary } from "@/types/forum";

interface ForumListClientProps {
  initialPosts: ForumPostSummary[];
  totalCount: number;
  currentUserId: string | null;
  activePeriodSlug: string;
  initialShowCreate: boolean;
}

export function ForumListClient({
  initialPosts,
  totalCount,
  currentUserId,
  activePeriodSlug,
  initialShowCreate,
}: ForumListClientProps) {
  const router = useRouter();
  const [searchText, setSearchText] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(
    Boolean(initialShowCreate && currentUserId),
  );

  const q = searchText.trim().toLocaleLowerCase("tr-TR");
  const visiblePosts = initialPosts.filter((post) => {
    if (!q) return true;
    return (
      post.title.toLocaleLowerCase("tr-TR").includes(q) ||
      post.content.toLocaleLowerCase("tr-TR").includes(q) ||
      post.author_name.toLocaleLowerCase("tr-TR").includes(q) ||
      post.period_label.toLocaleLowerCase("tr-TR").includes(q)
    );
  });

  function selectCategory(slug: string) {
    if (slug === "tumu") {
      router.push("/forum");
    } else {
      router.push(`/forum?donem=${encodeURIComponent(slug)}`);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Üst Başlık */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-[#6E5343] uppercase">
            Açık Erişimli Tarih Topluluğu
          </span>
          <h1 className="mt-1 font-serif text-2xl font-bold text-[#2C221E] sm:text-3xl">
            Türk Tarihi Topluluk Forumu
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#2C221E]/85 sm:text-base">
            Dönem incelemelerini, harita yorumlarını ve serbest tarih makalelerini giriş yapmadan
            okuyabilirsiniz. Yeni yazı paylaşımı, düzenleme, silme, yorum ve beğeni işlemleri üye
            girişiyle yapılır.
          </p>
        </div>

        {currentUserId ? (
          <button
            type="button"
            onClick={() => setShowCreateForm((prev) => !prev)}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-[#1B8A99] px-5 py-3 text-sm font-semibold text-[#F7F3EB] shadow-xs transition hover:bg-[#115863] sm:self-center"
          >
            <MessageSquarePlus className="h-4 w-4" />
            <span>{showCreateForm ? "Formu Gizle" : "Yeni Gönderi Paylaş"}</span>
          </button>
        ) : (
          <Link
            href="/giris?next=/forum?yeni=1"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-[#1B8A99] px-5 py-3 text-sm font-semibold text-[#F7F3EB] shadow-xs transition hover:bg-[#115863] sm:self-center"
          >
            <LogIn className="h-4 w-4" />
            <span>Paylaşım İçin Giriş Yap</span>
          </Link>
        )}
      </div>

      {/* Yeni Gönderi Formu (yalnızca giriş yapmış kullanıcıya açılır) */}
      {currentUserId && showCreateForm ? (
        <div className="mt-6">
          <ForumPostForm
            mode="create"
            onCancel={() => setShowCreateForm(false)}
            onSuccess={(createdId) => {
              setShowCreateForm(false);
              if (createdId) {
                router.push(`/forum/${createdId}`);
              } else {
                router.refresh();
              }
            }}
          />
        </div>
      ) : null}

      {/* Arama ve Kategori Filtreleri (Genel / Serbest + Tüm Dönemler) */}
      <div className="mt-6 space-y-3 rounded-2xl border border-[#6E5343]/35 bg-[#EAE0D0]/70 p-4 sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6E5343]" />
          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Forum yazılarında başlık, içerik veya yazar ara..."
            aria-label="Forum yazılarında ara"
            className="w-full rounded-xl border border-[#6E5343]/40 bg-[#F7F3EB] py-2.5 pr-4 pl-10 text-sm text-[#2C221E] placeholder:text-[#6E5343]/75 focus:border-[#1B8A99] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => selectCategory("tumu")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activePeriodSlug === "tumu"
                ? "bg-[#1B8A99] text-[#F7F3EB]"
                : "border border-[#6E5343]/35 bg-[#F7F3EB] text-[#2C221E] hover:border-[#1B8A99]"
            }`}
          >
            Tümü ({totalCount})
          </button>

          <button
            type="button"
            onClick={() => selectCategory("genel")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activePeriodSlug === "genel"
                ? "bg-[#1B8A99] text-[#F7F3EB]"
                : "border border-[#6E5343]/35 bg-[#F7F3EB] text-[#2C221E] hover:border-[#1B8A99]"
            }`}
          >
            Genel / Serbest
          </button>

          {PERIODS.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => selectCategory(p.slug)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activePeriodSlug === p.slug
                  ? "bg-[#1B8A99] text-[#F7F3EB]"
                  : "border border-[#6E5343]/35 bg-[#F7F3EB] text-[#2C221E] hover:border-[#1B8A99]"
              }`}
            >
              {p.short_title}
            </button>
          ))}
        </div>
      </div>

      {/* Gönderi Listesi */}
      <div className="mt-7 space-y-5">
        {visiblePosts.length > 0 ? (
          visiblePosts.map((post) => {
            const firstParagraph = post.content.split(/\n\s*\n/)[0] ?? post.content;
            return (
              <article
                key={post.id}
                className="overflow-hidden rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] shadow-xs transition hover:border-[#1B8A99]"
              >
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#1B8A99]/40 bg-[#F7F3EB] px-3 py-0.5 font-semibold text-[#115863]">
                      <Tag className="h-3 w-3 text-[#1B8A99]" />
                      {post.period_label}
                    </span>

                    <div className="flex flex-wrap items-center gap-3 text-[#6E5343]">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <User className="h-3.5 w-3.5 text-[#1B8A99]" />
                        {post.author_name}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#1B8A99]" />
                        {formatTurkishDate(post.created_at)}
                      </span>
                    </div>
                  </div>

                  <Link href={`/forum/${post.id}`} className="group block">
                    <h2 className="mt-2.5 font-serif text-xl font-bold text-[#2C221E] transition group-hover:text-[#115863] sm:text-2xl">
                      {post.title}
                    </h2>
                  </Link>

                  {post.image_url ? (
                    <Link
                      href={`/forum/${post.id}`}
                      className="mt-4 block overflow-hidden rounded-xl border border-[#6E5343]/30 bg-[#F7F3EB]"
                    >
                      <div className="relative h-52 w-full sm:h-64">
                        <Image
                          src={post.image_url}
                          alt={post.title}
                          fill
                          unoptimized
                          sizes="(max-width: 768px) 100vw, 720px"
                          className="object-contain p-3"
                        />
                      </div>
                    </Link>
                  ) : null}

                  <p className="mt-3.5 line-clamp-3 text-sm leading-relaxed text-[#2C221E]/90 sm:text-base">
                    {firstParagraph}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#6E5343]/25 pt-3.5">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#6E5343]">
                      <LikeButton
                        postId={post.id}
                        initialLiked={post.liked_by_me}
                        initialCount={post.likes_count}
                        isAuthenticated={Boolean(currentUserId)}
                        redirectTo="/forum"
                      />
                      <span className="inline-flex items-center gap-1.5">
                        <MessageCircle className="h-4 w-4 text-[#1B8A99]" />
                        {post.comments_count} Yorum
                      </span>
                    </div>

                    <Link
                      href={`/forum/${post.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B8A99] hover:text-[#115863]"
                    >
                      <span>Detay &amp; Yorumlar</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })
        ) : (
          <div className="rounded-2xl border border-[#6E5343]/35 bg-[#EAE0D0] p-8 text-center">
            <p className="text-sm font-medium text-[#2C221E]">
              Seçili filtre veya arama terimi için forum gönderisi bulunamadı.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchText("");
                router.push("/forum");
              }}
              className="mt-3 rounded-lg bg-[#1B8A99] px-4 py-2 text-xs font-semibold text-[#F7F3EB] hover:bg-[#115863]"
            >
              Tüm Gönderileri Göster
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
