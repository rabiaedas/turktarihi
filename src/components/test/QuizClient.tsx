"use client";

import Link from "next/link";
import { useEffect, useState, useTransition, type FormEvent } from "react";
import {
  AlertCircle,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  HelpCircle,
  Play,
  RotateCcw,
  Save,
  Trophy,
  XCircle,
} from "lucide-react";
import { submitQuizScoreAction, type QuizLeaderboardEntry } from "@/app/test/actions";
import {
  POINTS_PER_CORRECT,
  QUIZ_DURATION_SECONDS,
  QUIZ_QUESTIONS,
} from "@/data/quizQuestions";
import { formatTurkishDate } from "@/lib/validators/forum";

interface QuizClientProps {
  initialLeaderboard: QuizLeaderboardEntry[];
  defaultNickname: string;
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function QuizClient({ initialLeaderboard, defaultNickname }: QuizClientProps) {
  const [phase, setPhase] = useState<"intro" | "active" | "finished">("intro");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>(() =>
    Array(QUIZ_QUESTIONS.length).fill(-1),
  );
  const [remainingSec, setRemainingSec] = useState(QUIZ_DURATION_SECONDS);
  const [elapsedSec, setElapsedSec] = useState(0);

  const [nickname, setNickname] = useState(defaultNickname);
  const [leaderboard, setLeaderboard] = useState<QuizLeaderboardEntry[]>(initialLeaderboard);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [scoreSaved, setScoreSaved] = useState(false);
  const [isSaving, startSavingTransition] = useTransition();

  useEffect(() => {
    if (phase !== "active") return;

    const timer = setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setElapsedSec(QUIZ_DURATION_SECONDS);
          setPhase("finished");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase]);

  function startQuiz() {
    setAnswers(Array(QUIZ_QUESTIONS.length).fill(-1));
    setCurrentIdx(0);
    setRemainingSec(QUIZ_DURATION_SECONDS);
    setElapsedSec(0);
    setSaveMessage(null);
    setSaveError(null);
    setScoreSaved(false);
    setPhase("active");
  }

  function finishQuiz() {
    const used = Math.max(1, QUIZ_DURATION_SECONDS - remainingSec);
    setElapsedSec(used);
    setPhase("finished");
  }

  function selectOption(optionIdx: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIdx] = optionIdx;
      return next;
    });
  }

  const correctCount = QUIZ_QUESTIONS.reduce((acc, q, idx) => {
    return acc + (answers[idx] === q.correctIndex ? 1 : 0);
  }, 0);
  const totalScore = correctCount * POINTS_PER_CORRECT;
  const maxScore = QUIZ_QUESTIONS.length * POINTS_PER_CORRECT;
  const answeredCount = answers.filter((a) => a >= 0).length;

  function handleSaveScore(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (scoreSaved) return;
    setSaveError(null);
    setSaveMessage(null);

    startSavingTransition(async () => {
      const res = await submitQuizScoreAction({
        nickname,
        durationSec: Math.max(1, elapsedSec),
        answers,
      });

      if (!res.ok) {
        setSaveError(res.error ?? "Skor kaydedilemedi.");
        return;
      }

      if (res.leaderboard) {
        setLeaderboard(res.leaderboard);
      }
      setScoreSaved(true);
      setSaveMessage(
        `Tebrikler! ${res.savedScore ?? totalScore} puan (${res.correctCount ?? correctCount}/${QUIZ_QUESTIONS.length} doğru) liderlik tablosuna kaydedildi.`,
      );
    });
  }

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Sol / Ana Test Alanı */}
        <div className="lg:col-span-8">
          {phase === "intro" ? (
            <div className="rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-6 shadow-xs sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1B8A99]/35 bg-[#F7F3EB] px-3 py-1 text-xs font-semibold text-[#115863]">
                <HelpCircle className="h-3.5 w-3.5 text-[#1B8A99]" />
                <span>Süreli Türk Tarihi Bilgi Yarışması</span>
              </div>

              <h1 className="mt-3 font-serif text-2xl font-bold text-[#2C221E] sm:text-3xl">
                Türk Tarihi Mini Testi
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-[#2C221E]/85 sm:text-base">
                Ön Türklerden Çağdaş Türk Dünyasına kadar uzanan dönemlerden seçilmiş{" "}
                <strong>{QUIZ_QUESTIONS.length} çoktan seçmeli soru</strong> ile tarih bilginizi
                test edin. Test sonunda puanınızı liderlik tablosuna kaydedebilirsiniz.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#6E5343]/30 bg-[#F7F3EB] p-4">
                  <p className="text-xs font-semibold text-[#6E5343] uppercase">Soru Sayısı</p>
                  <p className="mt-1 font-serif text-xl font-bold text-[#2C221E]">
                    {QUIZ_QUESTIONS.length} Soru
                  </p>
                </div>
                <div className="rounded-xl border border-[#6E5343]/30 bg-[#F7F3EB] p-4">
                  <p className="text-xs font-semibold text-[#6E5343] uppercase">Toplam Süre</p>
                  <p className="mt-1 font-serif text-xl font-bold text-[#2C221E]">
                    {Math.floor(QUIZ_DURATION_SECONDS / 60)} Dakika
                  </p>
                </div>
                <div className="rounded-xl border border-[#6E5343]/30 bg-[#F7F3EB] p-4">
                  <p className="text-xs font-semibold text-[#6E5343] uppercase">Azami Puan</p>
                  <p className="mt-1 font-serif text-xl font-bold text-[#115863]">
                    {maxScore} Puan
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={startQuiz}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1B8A99] px-6 py-3 text-sm font-semibold text-[#F7F3EB] shadow-xs transition hover:bg-[#115863]"
                >
                  <Play className="h-4 w-4" />
                  <span>Testi Başlat</span>
                </button>

                <Link
                  href="/donemler"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#6E5343]/40 bg-[#F7F3EB] px-4 py-3 text-sm font-semibold text-[#2C221E] transition hover:border-[#1B8A99] hover:text-[#115863]"
                >
                  <BookOpen className="h-4 w-4 text-[#1B8A99]" />
                  <span>Önce Dönemlere Çalış</span>
                </Link>
              </div>
            </div>
          ) : null}

          {phase === "active" && currentQuestion ? (
            <div className="rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-5 shadow-xs sm:p-8">
              {/* Üst Çubuk: Soru Sayacı & Kalan Süre */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#6E5343]/30 pb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-[#2C221E] px-2.5 py-1 text-xs font-bold text-[#F7F3EB]">
                    Soru {currentIdx + 1} / {QUIZ_QUESTIONS.length}
                  </span>
                  <span className="rounded-full border border-[#1B8A99]/40 bg-[#F7F3EB] px-3 py-0.5 text-xs font-semibold text-[#115863]">
                    {currentQuestion.eraLabel}
                  </span>
                </div>

                <div
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold ${
                    remainingSec <= 30
                      ? "bg-red-700 text-white"
                      : "bg-[#1B8A99] text-[#F7F3EB]"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  <span>{formatClock(remainingSec)}</span>
                </div>
              </div>

              {/* İlerleme Çubuğu */}
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#F7F3EB]">
                <div
                  className="h-full rounded-full bg-[#1B8A99] transition-all"
                  style={{
                    width: `${Math.round(((currentIdx + 1) / QUIZ_QUESTIONS.length) * 100)}%`,
                  }}
                />
              </div>

              {/* Soru Metni */}
              <h2 className="mt-5 font-serif text-lg leading-snug font-bold text-[#2C221E] sm:text-xl">
                {currentQuestion.question}
              </h2>

              {/* Şıklar */}
              <div className="mt-5 space-y-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const selected = answers[currentIdx] === idx;
                  const letter = ["A", "B", "C", "D"][idx];
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => selectOption(idx)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition sm:p-4 ${
                        selected
                          ? "border-[#1B8A99] bg-[#1B8A99] font-semibold text-[#F7F3EB] shadow-xs"
                          : "border-[#6E5343]/35 bg-[#F7F3EB] text-[#2C221E] hover:border-[#1B8A99]"
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                          selected
                            ? "bg-[#F7F3EB] text-[#115863]"
                            : "bg-[#EAE0D0] text-[#2C221E]"
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Gezinme Butonları */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#6E5343]/25 pt-4">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#6E5343]/40 bg-[#F7F3EB] px-4 py-2 text-xs font-semibold text-[#2C221E] transition hover:border-[#1B8A99] disabled:opacity-45"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Önceki</span>
                </button>

                <span className="text-xs text-[#6E5343]">
                  Yanıtlanan: {answeredCount}/{QUIZ_QUESTIONS.length}
                </span>

                {currentIdx < QUIZ_QUESTIONS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIdx((i) => Math.min(QUIZ_QUESTIONS.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-[#1B8A99] px-4 py-2 text-xs font-semibold text-[#F7F3EB] transition hover:bg-[#115863]"
                  >
                    <span>Sonraki</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={finishQuiz}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#2C221E] px-5 py-2 text-xs font-semibold text-[#F7F3EB] transition hover:bg-[#115863]"
                  >
                    <Award className="h-4 w-4 text-[#4CC3D2]" />
                    <span>Testi Bitir</span>
                  </button>
                )}
              </div>
            </div>
          ) : null}

          {phase === "finished" ? (
            <div className="space-y-6">
              <div className="rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-6 shadow-xs sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold tracking-wider text-[#6E5343] uppercase">
                      Test Sonucu
                    </span>
                    <h2 className="mt-1 font-serif text-2xl font-bold text-[#2C221E] sm:text-3xl">
                      {totalScore} / {maxScore} Puan
                    </h2>
                    <p className="mt-1 text-sm text-[#2C221E]/85">
                      {correctCount} doğru cevap • Süre: {elapsedSec} saniye
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={startQuiz}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#6E5343]/40 bg-[#F7F3EB] px-4 py-2.5 text-xs font-semibold text-[#2C221E] transition hover:border-[#1B8A99] hover:text-[#115863]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Tekrar Çöz</span>
                  </button>
                </div>

                {/* Skor Kaydetme Formu */}
                <form
                  onSubmit={handleSaveScore}
                  className="mt-6 rounded-xl border border-[#1B8A99]/40 bg-[#F7F3EB] p-4 sm:p-5"
                >
                  <label
                    htmlFor="quiz-nickname"
                    className="block text-xs font-semibold tracking-wide text-[#6E5343] uppercase"
                  >
                    Liderlik Tablosu İçin Takma Adınız
                  </label>
                  <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
                    <input
                      id="quiz-nickname"
                      type="text"
                      required
                      minLength={2}
                      maxLength={40}
                      disabled={scoreSaved || isSaving}
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      placeholder="Örn: BilgeOkur"
                      className="flex-1 rounded-xl border border-[#6E5343]/45 bg-white px-3.5 py-2.5 text-sm text-[#2C221E] placeholder:text-[#6E5343]/60 focus:border-[#1B8A99] focus:outline-none disabled:opacity-65"
                    />
                    <button
                      type="submit"
                      disabled={scoreSaved || isSaving}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1B8A99] px-5 py-2.5 text-sm font-semibold text-[#F7F3EB] transition hover:bg-[#115863] disabled:opacity-60"
                    >
                      <Save className="h-4 w-4" />
                      <span>
                        {scoreSaved
                          ? "Kaydedildi"
                          : isSaving
                            ? "Kaydediliyor..."
                            : "Skoru Kaydet"}
                      </span>
                    </button>
                  </div>

                  {saveError ? (
                    <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-800">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{saveError}</span>
                    </p>
                  ) : null}

                  {saveMessage ? (
                    <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#115863]">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1B8A99]" />
                      <span>{saveMessage}</span>
                    </p>
                  ) : null}
                </form>
              </div>

              {/* Soru Bazlı Çözüm Özeti */}
              <div className="rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-5 sm:p-6">
                <h3 className="font-serif text-lg font-bold text-[#2C221E]">
                  Cevap Anahtarı ve Açıklamalar
                </h3>
                <div className="mt-4 space-y-3">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const userAns = answers[idx];
                    const isRight = userAns === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-[#6E5343]/30 bg-[#F7F3EB] p-4"
                      >
                        <div className="flex items-start gap-2.5">
                          {isRight ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B8A99]" />
                          ) : (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                          )}
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-[#6E5343]">{q.eraLabel}</p>
                            <p className="mt-0.5 text-sm font-semibold text-[#2C221E]">
                              {idx + 1}. {q.question}
                            </p>
                            <p className="mt-1.5 text-xs text-[#115863]">
                              <strong>Doğru Cevap:</strong> {q.options[q.correctIndex]}
                            </p>
                            {!isRight && userAns >= 0 ? (
                              <p className="mt-0.5 text-xs text-red-800">
                                <strong>Sizin Seçiminiz:</strong> {q.options[userAns]}
                              </p>
                            ) : null}
                            <p className="mt-1 text-xs leading-relaxed text-[#2C221E]/85">
                              {q.explanation}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Sağ / En Yüksek 10 Skor Liderlik Tablosu */}
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-5 shadow-xs sm:p-6">
            <div className="flex items-center gap-2 border-b border-[#6E5343]/30 pb-3">
              <Trophy className="h-5 w-5 text-[#1B8A99]" />
              <h2 className="font-serif text-lg font-bold text-[#2C221E]">
                En Yüksek 10 Skor
              </h2>
            </div>

            {leaderboard.length > 0 ? (
              <ol className="mt-4 space-y-2.5">
                {leaderboard.map((entry, idx) => (
                  <li
                    key={entry.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#6E5343]/25 bg-[#F7F3EB] px-3.5 py-2.5 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-bold ${
                          idx === 0
                            ? "bg-[#1B8A99] text-[#F7F3EB]"
                            : idx < 3
                              ? "bg-[#2C221E] text-[#F7F3EB]"
                              : "bg-[#EAE0D0] text-[#2C221E]"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#2C221E]">
                          {entry.nickname}
                        </p>
                        <p className="text-[11px] text-[#6E5343]">
                          {entry.duration_sec} sn • {formatTurkishDate(entry.created_at)}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-lg bg-[#EAE0D0] px-2.5 py-1 font-bold text-[#115863]">
                      {entry.score} P
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-4 text-xs leading-relaxed text-[#6E5343]">
                Henüz kaydedilmiş skor yok. İlk testi çözüp liderlik tablosunun zirvesine yerleşin!
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
