import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Calendar, Heart, LogIn, MessageCircle, Tag, User } from "lucide-react";
import { SAMPLE_FORUM_POSTS } from "@/data/forumSeed";

interface ForumDetailProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return SAMPLE_FORUM_POSTS.map((post) => ({ id: post.id }));
}

export async function generateMetadata({ params }: ForumDetailProps): Promise<Metadata> {
  const { id } = await params;
  const post = SAMPLE_FORUM_POSTS.find((p) => p.id === id);
  if (!post) return { title: "Gönderi Bulunamadı" };
  return {
    title: post.title,
    description: post.content[0],
  };
}

async function ForumPostDetailContent({ params }: ForumDetailProps) {
  const { id } = await params;
  const post = SAMPLE_FORUM_POSTS.find((p) => p.id === id);

  if (!post) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/forum"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B8A99] hover:text-[#115863]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Tüm Forum Yazılarına Dön</span>
      </Link>

      <article className="mt-4 overflow-hidden rounded-2xl border border-[#6E5343]/45 bg-[#EAE0D0] shadow-xs">
        <div className="border-b border-[#6E5343]/35 bg-[#2C221E] px-5 py-5 text-[#F7F3EB] sm:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1B8A99] px-3 py-0.5 font-semibold text-[#F7F3EB]">
              <Tag className="h-3 w-3" />
              {post.period_label}
            </span>
            {post.period_slug ? (
              <Link
                href={`/donemler/${post.period_slug}`}
                className="rounded-full border border-[#EAE0D0]/30 px-3 py-0.5 text-[#EAE0D0] hover:border-[#4CC3D2] hover:text-[#4CC3D2]"
              >
                İlgili Ansiklopedi Dönemine Git →
              </Link>
            ) : null}
          </div>

          <h1 className="mt-3 font-serif text-2xl leading-snug font-bold text-[#F7F3EB] sm:text-3xl">
            {post.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#EAE0D0]/85">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <User className="h-3.5 w-3.5 text-[#4CC3D2]" />
              {post.author_name}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#4CC3D2]" />
              {post.created_at}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Heart className="h-3.5 w-3.5 text-[#4CC3D2]" />
              {post.likes_count} Beğeni
            </span>
          </div>
        </div>

        {post.image_url ? (
          <div className="border-b border-[#6E5343]/30 bg-[#F7F3EB] p-4 sm:p-6">
            <div className="relative h-64 w-full sm:h-80">
              <Image
                src={post.image_url}
                alt={post.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-contain"
              />
            </div>
          </div>
        ) : null}

        <div className="space-y-4 p-5 text-base leading-relaxed text-[#2C221E] sm:p-8">
          {post.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </article>

      {/* Yorumlar Bölümü */}
      <section className="mt-8 rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#6E5343]/30 pb-3.5">
          <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#2C221E]">
            <MessageCircle className="h-5 w-5 text-[#1B8A99]" />
            <span>Topluluk Yorumları ({post.comments.length})</span>
          </h2>

          <Link
            href="/giris"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B8A99] px-3.5 py-1.5 text-xs font-semibold text-[#F7F3EB] transition hover:bg-[#115863]"
          >
            <LogIn className="h-3.5 w-3.5" />
            <span>Yorum &amp; Beğeni İçin Giriş Yap</span>
          </Link>
        </div>

        {post.comments.length > 0 ? (
          <div className="mt-4 space-y-3">
            {post.comments.map((comment) => (
              <div
                key={comment.id}
                className="rounded-xl border border-[#6E5343]/30 bg-[#F7F3EB] p-4"
              >
                <div className="flex items-center justify-between text-xs text-[#6E5343]">
                  <strong className="font-semibold text-[#2C221E]">{comment.author_name}</strong>
                  <span>{comment.created_at}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2C221E]">{comment.content}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm text-[#6E5343]">
            Bu yazıya henüz yorum yapılmamış. İlk yorumu eklemek için giriş yapabilirsiniz.
          </p>
        )}
      </section>
    </div>
  );
}

export default function ForumPostDetailPage({ params }: ForumDetailProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-12 text-sm text-[#6E5343] sm:px-6">
          Forum yazısı yükleniyor...
        </div>
      }
    >
      <ForumPostDetailContent params={params} />
    </Suspense>
  );
}
