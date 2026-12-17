"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { AlertTriangle, Pencil, Trash2 } from "lucide-react";
import { deletePostAction } from "@/app/forum/actions";
import { ForumPostForm } from "@/components/forum/ForumPostForm";
import { LikeButton } from "@/components/forum/LikeButton";

interface ForumDetailActionsProps {
  postId: string;
  title: string;
  content: string;
  periodId: number | null;
  imageUrl: string | null;
  isOwner: boolean;
  isAuthenticated: boolean;
  likedByMe: boolean;
  likesCount: number;
}

export function ForumDetailActions({
  postId,
  title,
  content,
  periodId,
  imageUrl,
  isOwner,
  isAuthenticated,
  likedByMe,
  likesCount,
}: ForumDetailActionsProps) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeleting, startDeleteTransition] = useTransition();

  function handleConfirmDelete() {
    setDeleteError(null);
    startDeleteTransition(async () => {
      const res = await deletePostAction(postId);
      if (!res.ok) {
        setDeleteError(res.error ?? "Gönderi silinemedi.");
        return;
      }
      router.push("/forum");
      router.refresh();
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#6E5343]/25 pt-4">
        <LikeButton
          postId={postId}
          initialLiked={likedByMe}
          initialCount={likesCount}
          isAuthenticated={isAuthenticated}
          redirectTo={`/forum/${postId}`}
        />

        {isOwner ? (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setEditing((prev) => !prev);
                setConfirmDelete(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1B8A99]/50 bg-[#F7F3EB] px-3 py-1.5 text-xs font-semibold text-[#115863] transition hover:bg-[#1B8A99] hover:text-[#F7F3EB]"
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>{editing ? "Düzenlemeyi Kapat" : "Düzenle"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setConfirmDelete((prev) => !prev);
                setEditing(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-700/40 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-900 transition hover:bg-red-700 hover:text-white"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Sil</span>
            </button>
          </div>
        ) : null}
      </div>

      {/* İki Aşamalı Silme Onayı */}
      {isOwner && confirmDelete ? (
        <div
          role="alertdialog"
          aria-label="Gönderi silme onayı"
          className="rounded-xl border border-red-800/40 bg-red-50 p-4 text-sm text-red-950"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
            <div className="flex-1">
              <p className="font-semibold">Bu gönderiyi silmek istediğinize emin misiniz?</p>
              <p className="mt-1 text-xs leading-relaxed text-red-900/90">
                Gönderi, tüm yorumları ve varsa yüklenmiş görseli Supabase Storage üzerinden kalıcı
                olarak silinecektir. Bu işlem geri alınamaz.
              </p>

              {deleteError ? (
                <p className="mt-2 text-xs font-semibold text-red-800">{deleteError}</p>
              ) : null}

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={handleConfirmDelete}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-red-800 disabled:opacity-60"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{isDeleting ? "Siliniyor..." : "Evet, Kalıcı Olarak Sil"}</span>
                </button>
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => setConfirmDelete(false)}
                  className="rounded-lg border border-[#6E5343]/40 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2C221E] hover:bg-[#EAE0D0]"
                >
                  Vazgeç
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Düzenleme Formu */}
      {isOwner && editing ? (
        <ForumPostForm
          mode="edit"
          postId={postId}
          initialTitle={title}
          initialContent={content}
          initialPeriodId={periodId}
          existingImageUrl={imageUrl}
          onCancel={() => setEditing(false)}
          onSuccess={() => {
            setEditing(false);
            router.refresh();
          }}
        />
      ) : null}
    </div>
  );
}
