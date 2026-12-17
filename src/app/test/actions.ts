"use server";

import { revalidatePath } from "next/cache";
import { POINTS_PER_CORRECT, QUIZ_QUESTIONS } from "@/data/quizQuestions";
import { createClient } from "@/lib/supabase/server";
import { quizSubmitSchema } from "@/lib/validators/quiz";

export interface QuizLeaderboardEntry {
  id: string;
  nickname: string;
  score: number;
  total_questions: number;
  duration_sec: number;
  created_at: string;
}

export async function fetchTopQuizScores(): Promise<QuizLeaderboardEntry[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("quiz_scores")
    .select("id, nickname, score, total_questions, duration_sec, created_at")
    .order("score", { ascending: false })
    .order("duration_sec", { ascending: true })
    .order("created_at", { ascending: true })
    .limit(10);

  if (error || !data) {
    return [];
  }

  return data as QuizLeaderboardEntry[];
}

export async function submitQuizScoreAction(input: {
  nickname: string;
  durationSec: number;
  answers: number[];
}): Promise<{
  ok: boolean;
  error?: string;
  savedScore?: number;
  correctCount?: number;
  leaderboard?: QuizLeaderboardEntry[];
}> {
  const parsed = quizSubmitSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Skor bilgileri geçersiz.",
    };
  }

  if (parsed.data.answers.length !== QUIZ_QUESTIONS.length) {
    return {
      ok: false,
      error: "Soru sayısı uyuşmuyor.",
    };
  }

  // Skoru istemciden değil sunucudan hesapla
  let correctCount = 0;
  for (let i = 0; i < QUIZ_QUESTIONS.length; i++) {
    if (parsed.data.answers[i] === QUIZ_QUESTIONS[i].correctIndex) {
      correctCount++;
    }
  }
  const computedScore = correctCount * POINTS_PER_CORRECT;

  const supabase = await createClient();
  const { error: insertError } = await supabase.from("quiz_scores").insert({
    nickname: parsed.data.nickname,
    score: computedScore,
    total_questions: QUIZ_QUESTIONS.length,
    duration_sec: parsed.data.durationSec,
  });

  if (insertError) {
    return {
      ok: false,
      error: `Skor kaydedilemedi: ${insertError.message}`,
    };
  }

  revalidatePath("/test");
  const leaderboard = await fetchTopQuizScores();

  return {
    ok: true,
    savedScore: computedScore,
    correctCount,
    leaderboard,
  };
}
