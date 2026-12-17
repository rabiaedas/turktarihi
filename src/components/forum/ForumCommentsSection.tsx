"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useState, useTransition } from "react";
import { AlertCircle, LogIn, MessageCircle, Send, Trash2 } from "lucide-react";
import { addCommentAction, deleteCommentAction } from "@/app/forum/actions";
import { formatTurkishDate } from "@/lib/validators/forum";
import type { CommentActionState, ForumCommentItem } from "@/types/forum";

interface ForumCommentsSectionProps {
  postId: string;
  comments: ForumCommentItem[];
  currentUserId: string | null;
}

export function ForumCommentsSection({
  postId,
  comments,
  currentUserId,
}: ForumCommentsSectionProps) {
  const router = useRouter();
  const [commentText, setCommentText] = useState("");
  const [deletingCommentId, setDeletingCommentId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeleting, startDeleteTransition] = useTransition();

  const initialState: CommentActionState = { status: "idle", value: "" };
  const [state, formAction, isPending] = useActionState(
    async (prev: CommentActionState, formData: FormData) => {
      const res = await addCommentAction(prev, formData);
      if (res.status === "error" && typeof res.value === "string") {
        setCommentText(res.value);
      } else if (res.status === "success") {
        setCommentText("");
        router.refresh();
      }
      return res;
    },
    initialState,
  );

  function handleDeleteComment(commentId: string) {
    setDeleteError(null);
    setDeletingCommentId(commentId);
    startDeleteTransition(async () => {
      const res = await deleteCommentAction(commentId, postId);
      setDeletingCommentId(null);
      if (!res.ok) {
        setDeleteError(res.error ?? "Yorum silinemedi.");
        return;
      }
      router.refresh();
    });
  }

  return (
    <section className="mt-8 rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#6E5343]/30 pb-3.5">
        <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#2C221E]">
          <MessageCircle className="h-5 w-5 text-[#1B8A99]" />
          <span>Topluluk Yorumları ({comments.length})</span>
        </h2>

        {!currentUserId ? (
          <Link
            href={`/giris?next=${encodeURIComponent(`/forum/${postId}`)}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B8A99] px-3.5 py-1.5 text-xs font-semibold text-[#F7F3EB] transition hover:bg-[#115863]"
          >
            <LogIn className="h-3.5 w-3.5" />
            <span>Yorum &amp; Beğeni İçin Giriş Yap</span>
          </Link>
        ) : null}
      </div>

      {/* Yorum Yazma Formu (giriş yapmış kullanıcıya açık) */}
      {currentUserId ? (
        <form action={formAction} className="mt-4 space-y-2.5">
          <input type="hidden" name="post_id" value={postId} />
          <label
            htmlFor="new-comment-input"
            className="block text-xs font-semibold tracking-wide text-[#6E5343] uppercase"
          >
            Yorumunuzu Ekleyin
          </label>
          <textarea
            id="new-comment-input"
            name="content"
            rows={3}
            required
            minLength={2}
            maxLength={2000}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Tarihsel kaynak veya görüşünüzü paylaşın..."
            className="w-full rounded-xl border border-[#6E5343]/40 bg-[#F7F3EB] px-3.5 py-2.5 text-sm text-[#2C221E] placeholder:text-[#6E5343]/65 focus:border-[#1B8A99] focus:ring-1 focus:ring-[#1B8A99] focus:outline-none"
          />

          {state.status === "error" && state.message ? (
            <div className="flex items-center gap-1.5 text-xs font-medium text-red-800">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{state.message}</span>
            </div>
          ) : null}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B8A99] px-4 py-2 text-xs font-semibold text-[#F7F3EB] transition hover:bg-[#115863] disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{isPending ? "Gönderiliyor..." : "Yorumu Yayınla"}</span>
            </button>
          </div>
        </form>
      ) : null}

      {deleteError ? (
        <div className="mt-3 rounded-lg border border-red-800/35 bg-red-50 px-3 py-2 text-xs text-red-900">
          {deleteError}
        </div>
      ) : null}

      {comments.length > 0 ? (
        <div className="mt-5 space-y-3">
          {comments.map((comment) => {
            const isCommentOwner = Boolean(currentUserId && currentUserId === comment.user_id);
            return (
              <div
                key={comment.id}
                className="rounded-xl border border-[#6E5343]/30 bg-[#F7F3EB] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E5343]">
                  <div className="flex items-center gap-2">
                    <strong className="font-semibold text-[#2C221E]">{comment.author_name}</strong>
                    <span>•</span>
                    <span>{formatTurkishDate(comment.created_at)}</span>
                  </div>

                  {isCommentOwner ? (
                    <button
                      type="button"
                      disabled={isDeleting && deletingCommentId === comment.id}
                      onClick={() => handleDeleteComment(comment.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-red-700/30 bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-900 transition hover:bg-red-700 hover:text-white disabled:opacity-60"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>
                        {isDeleting && deletingCommentId === comment.id ? "Siliniyor..." : "Sil"}
                      </span>
                    </button>
                  ) : null}
                </div>
                <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[#2C221E]">
                  {comment.content}
                </p>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="mt-5 text-sm text-[#6E5343]">
          Bu yazıya henüz yorum yapılmamış.{" "}
          {currentUserId
            ? "Yukarıdan ilk yorumu siz ekleyebilirsiniz."
            : "İlk yorumu eklemek için giriş yapabilirsiniz."}
        </p>
      )}
    </section>
  );
}
