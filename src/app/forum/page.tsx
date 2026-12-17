import type { Metadata } from "next";
import { Suspense } from "react";
import { ForumListClient } from "@/components/forum/ForumListClient";
import { fetchForumPosts } from "@/lib/forum/queries";

export const metadata: Metadata = {
  title: "Topluluk Forumu",
  description:
    "Türk tarihinin tüm dönemleri ve genel tarih başlıkları üzerine topluluk makaleleri, tartışmalar, görseller ve yorumlar.",
};

interface ForumPageProps {
  searchParams: Promise<{ donem?: string; yeni?: string }>;
}

async function ForumPageContent({ searchParams }: ForumPageProps) {
  const params = await searchParams;
  const activePeriodSlug = params.donem ?? "tumu";
  const initialShowCreate = params.yeni === "1";

  const { posts, totalCount, currentUserId } = await fetchForumPosts({
    periodSlug: activePeriodSlug,
  });

  return (
    <ForumListClient
      initialPosts={posts}
      totalCount={totalCount}
      currentUserId={currentUserId}
      activePeriodSlug={activePeriodSlug}
      initialShowCreate={initialShowCreate}
    />
  );
}

export default function ForumPage({ searchParams }: ForumPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-[#6E5343] sm:px-6">
          Topluluk forumu yükleniyor...
        </div>
      }
    >
      <ForumPageContent searchParams={searchParams} />
    </Suspense>
  );
}
