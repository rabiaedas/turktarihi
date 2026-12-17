import type { Metadata } from "next";
import { Suspense } from "react";
import { fetchTopQuizScores } from "@/app/test/actions";
import { QuizClient } from "@/components/test/QuizClient";
import { getAuthenticatedUser } from "@/lib/supabase/server";
import { resolveAuthorName } from "@/lib/validators/forum";

export const metadata: Metadata = {
  title: "Mini Test ve Liderlik Tablosu",
  description: "Türk tarihinin tüm dönemlerini kapsayan süreli mini test ve en yüksek 10 skor tablosu.",
};

async function TestPageContent() {
  const [leaderboard, auth] = await Promise.all([
    fetchTopQuizScores(),
    getAuthenticatedUser(),
  ]);

  const defaultNickname = auth.user ? resolveAuthorName(auth.user) : "";

  return (
    <QuizClient
      initialLeaderboard={leaderboard}
      defaultNickname={defaultNickname}
    />
  );
}

export default function TestPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-[#6E5343] sm:px-6">
          Mini test ve skor tablosu yükleniyor...
        </div>
      }
    >
      <TestPageContent />
    </Suspense>
  );
}
