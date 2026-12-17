"use client";

import { useRouter } from "next/navigation";
import { useActionState, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, ImagePlus, Save, Send, Trash2, X } from "lucide-react";
import { createPostAction, updatePostAction } from "@/app/forum/actions";
import { PERIODS } from "@/data/periods";
import type { ForumPostActionState } from "@/types/forum";

interface ForumPostFormProps {
  mode: "create" | "edit";
  postId?: string;
  initialTitle?: string;
  initialContent?: string;
  initialPeriodId?: number | null;
  existingImageUrl?: string | null;
  onCancel?: () => void;
  onSuccess?: (createdId?: string) => void;
}

export function ForumPostForm({
  mode,
  postId,
  initialTitle = "",
  initialContent = "",
  initialPeriodId = null,
  existingImageUrl = null,
  onCancel,
  onSuccess,
}: ForumPostFormProps) {
  const router = useRouter();
  const actionFn = mode === "edit" ? updatePostAction : createPostAction;

  const initialState: ForumPostActionState = {
    status: "idle",
    values: {
      title: initialTitle,
      content: initialContent,
      period_id: initialPeriodId !== null ? String(initialPeriodId) : "",
    },
  };

  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [periodId, setPeriodId] = useState(
    initialPeriodId !== null ? String(initialPeriodId) : "",
  );
  const [removeImage, setRemoveImage] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [state, formAction, isPending] = useActionState(
    async (prev: ForumPostActionState, formData: FormData) => {
      const res = await actionFn(prev, formData);
      if (res.status === "error" && res.values) {
        setTitle(res.values.title);
        setContent(res.values.content);
        setPeriodId(res.values.period_id);
      } else if (res.status === "success") {
        if (mode === "create") {
          setTitle("");
          setContent("");
          setPeriodId("");
          setSelectedFileName(null);
          if (fileInputRef.current) fileInputRef.current.value = "";
          if (onSuccess) {
            onSuccess(res.createdPostId);
          } else if (res.createdPostId) {
            router.push(`/forum/${res.createdPostId}`);
          }
        } else {
          setSelectedFileName(null);
          if (fileInputRef.current) fileInputRef.current.value = "";
          if (onSuccess) {
            onSuccess();
          }
        }
        router.refresh();
      }
      return res;
    },
    initialState,
  );

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-2xl border border-[#1B8A99]/45 bg-[#F7F3EB] p-5 shadow-xs sm:p-6"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#6E5343]/25 pb-3">
        <h2 className="font-serif text-lg font-bold text-[#2C221E] sm:text-xl">
          {mode === "edit" ? "Gönderiyi Düzenle" : "Yeni Forum Gönderisi Oluştur"}
        </h2>
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            aria-label="Formu kapat"
            className="inline-flex items-center gap-1 rounded-lg border border-[#6E5343]/35 bg-[#EAE0D0] px-2.5 py-1 text-xs font-semibold text-[#2C221E] hover:border-[#2C221E]"
          >
            <X className="h-3.5 w-3.5" />
            <span>Kapat</span>
          </button>
        ) : null}
      </div>

      {mode === "edit" && postId ? <input type="hidden" name="post_id" value={postId} /> : null}

      {state.status === "error" && state.message ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-800/35 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
          <span>{state.message}</span>
        </div>
      ) : null}

      {state.status === "success" && state.message ? (
        <div
          role="status"
          className="flex items-start gap-2 rounded-xl border border-[#1B8A99]/45 bg-[#EAE0D0] px-4 py-3 text-sm text-[#115863]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B8A99]" />
          <span>{state.message}</span>
        </div>
      ) : null}

      {/* Kategori / Dönem Seçimi (İsteğe bağlı -> boş bırakılırsa Genel / Serbest) */}
      <div>
        <label
          htmlFor={`post-period-${mode}`}
          className="block text-xs font-semibold tracking-wide text-[#6E5343] uppercase"
        >
          İlgili Dönem (İsteğe Bağlı)
        </label>
        <select
          id={`post-period-${mode}`}
          name="period_id"
          value={periodId}
          onChange={(e) => setPeriodId(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#6E5343]/45 bg-white px-3.5 py-2.5 text-sm text-[#2C221E] focus:border-[#1B8A99] focus:ring-1 focus:ring-[#1B8A99] focus:outline-none"
        >
          <option value="">Genel / Serbest (Dönem Dışı veya Genel Konu)</option>
          {PERIODS.map((p) => (
            <option key={p.id} value={String(p.id)}>
              {p.sort_order}. {p.short_title} ({p.date_range})
            </option>
          ))}
        </select>
        {state.fieldErrors?.period_id ? (
          <p className="mt-1 text-xs font-medium text-red-700">{state.fieldErrors.period_id}</p>
        ) : null}
      </div>

      {/* Başlık */}
      <div>
        <label
          htmlFor={`post-title-${mode}`}
          className="block text-xs font-semibold tracking-wide text-[#6E5343] uppercase"
        >
          Başlık
        </label>
        <input
          id={`post-title-${mode}`}
          name="title"
          type="text"
          required
          minLength={3}
          maxLength={160}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Örn: Orhun Yazıtları'nda Töre ve Devlet Anlayışı"
          className="mt-1.5 w-full rounded-xl border border-[#6E5343]/45 bg-white px-3.5 py-2.5 text-sm text-[#2C221E] placeholder:text-[#6E5343]/60 focus:border-[#1B8A99] focus:ring-1 focus:ring-[#1B8A99] focus:outline-none"
        />
        {state.fieldErrors?.title ? (
          <p className="mt-1 text-xs font-medium text-red-700">{state.fieldErrors.title}</p>
        ) : null}
      </div>

      {/* İçerik */}
      <div>
        <label
          htmlFor={`post-content-${mode}`}
          className="block text-xs font-semibold tracking-wide text-[#6E5343] uppercase"
        >
          Yazı İçeriği
        </label>
        <textarea
          id={`post-content-${mode}`}
          name="content"
          required
          rows={6}
          minLength={10}
          maxLength={8000}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Tarihsel kaynaklara dayanan değerlendirmenizi, yorumunuzu veya sorunuzu yazın..."
          className="mt-1.5 w-full rounded-xl border border-[#6E5343]/45 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#2C221E] placeholder:text-[#6E5343]/60 focus:border-[#1B8A99] focus:ring-1 focus:ring-[#1B8A99] focus:outline-none"
        />
        {state.fieldErrors?.content ? (
          <p className="mt-1 text-xs font-medium text-red-700">{state.fieldErrors.content}</p>
        ) : null}
      </div>

      {/* Görsel Yükleme */}
      <div className="rounded-xl border border-[#6E5343]/30 bg-[#EAE0D0]/60 p-4">
        <label
          htmlFor={`post-image-${mode}`}
          className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#6E5343] uppercase"
        >
          <ImagePlus className="h-4 w-4 text-[#1B8A99]" />
          <span>Görsel Ekle (İsteğe Bağlı — JPG, PNG, WebP / Maks. 3 MB)</span>
        </label>

        {mode === "edit" && existingImageUrl ? (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#6E5343]/30 bg-[#F7F3EB] px-3 py-2 text-xs">
            <span className="truncate text-[#2C221E]">
              {removeImage ? "Mevcut görsel kaldırılacak." : "Bu gönderide mevcut bir görsel var."}
            </span>
            <label className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-red-800">
              <input
                type="checkbox"
                name="remove_image"
                value="1"
                checked={removeImage}
                onChange={(e) => setRemoveImage(e.target.checked)}
                className="accent-red-700"
              />
              <Trash2 className="h-3.5 w-3.5" />
              <span>Mevcut görseli kaldır</span>
            </label>
          </div>
        ) : null}

        <input
          ref={fileInputRef}
          id={`post-image-${mode}`}
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => {
            const f = e.target.files?.[0];
            setSelectedFileName(f ? `${f.name} (${(f.size / 1024).toFixed(0)} KB)` : null);
          }}
          className="mt-2.5 block w-full text-xs text-[#2C221E] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#1B8A99] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#F7F3EB] hover:file:bg-[#115863]"
        />

        {selectedFileName ? (
          <p className="mt-1.5 text-xs text-[#115863]">Seçilen dosya: {selectedFileName}</p>
        ) : null}

        {state.fieldErrors?.image ? (
          <p className="mt-1.5 text-xs font-medium text-red-700">{state.fieldErrors.image}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-[#6E5343]/40 bg-[#EAE0D0] px-4 py-2.5 text-sm font-semibold text-[#2C221E] transition hover:border-[#2C221E]"
          >
            Vazgeç
          </button>
        ) : null}

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-xl bg-[#1B8A99] px-5 py-2.5 text-sm font-semibold text-[#F7F3EB] shadow-xs transition hover:bg-[#115863] disabled:opacity-60"
        >
          {mode === "edit" ? <Save className="h-4 w-4" /> : <Send className="h-4 w-4" />}
          <span>
            {isPending
              ? mode === "edit"
                ? "Kaydediliyor..."
                : "Yayınlanıyor..."
              : mode === "edit"
                ? "Değişiklikleri Kaydet"
                : "Gönderiyi Yayınla"}
          </span>
        </button>
      </div>
    </form>
  );
}
