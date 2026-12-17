import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Calendar, Heart, Tag, User } from "lucide-react";
import { ForumCommentsSection } from "@/components/forum/ForumCommentsSection";
import { ForumDetailActions } from "@/components/forum/ForumDetailActions";
import { fetchForumPostById, fetchPublicPostMeta } from "@/lib/forum/queries";
import { formatTurkishDate } from "@/lib/validators/forum";

interface ForumDetailProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ForumDetailProps): Promise<Metadata> {
  const { id } = await params;
  const meta = await fetchPublicPostMeta(id);
  if (!meta) return { title: "Forum Yazısı" };
  return {
    title: meta.title,
    description: meta.description,
  };
}

async function ForumPostDetailContent({ params }: ForumDetailProps) {
  const { id } = await params;
  const { post, currentUserId } = await fetchForumPostById(id);

  if (!post) {
    notFound();
  }

  const isOwner = Boolean(currentUserId && currentUserId === post.user_id);
  const paragraphs = post.content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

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
              {formatTurkishDate(post.created_at)}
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

        <div className="space-y-5 p-5 sm:p-8">
          <div className="space-y-4 text-base leading-relaxed text-[#2C221E]">
            {paragraphs.map((paragraph, idx) => (
              <p key={idx} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>

          <ForumDetailActions
            postId={post.id}
            title={post.title}
            content={post.content}
            periodId={post.period_id}
            imageUrl={post.image_url}
            isOwner={isOwner}
            isAuthenticated={Boolean(currentUserId)}
            likedByMe={post.liked_by_me}
            likesCount={post.likes_count}
          />
        </div>
      </article>

      <ForumCommentsSection
        postId={post.id}
        comments={post.comments}
        currentUserId={currentUserId}
      />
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
