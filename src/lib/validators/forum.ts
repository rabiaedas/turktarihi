import type { User } from "@supabase/supabase-js";
import { z } from "zod";

export const MAX_FORUM_IMAGE_BYTES = 3 * 1024 * 1024; // 3 MB

export const postMutationSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Başlık en az 3 karakter olmalıdır.")
    .max(160, "Başlık en fazla 160 karakter olabilir."),
  content: z
    .string()
    .trim()
    .min(10, "İçerik en az 10 karakter olmalıdır.")
    .max(8000, "İçerik en fazla 8000 karakter olabilir."),
  period_id: z
    .union([z.literal(""), z.literal("genel"), z.null(), z.undefined(), z.coerce.number().int()])
    .transform((val) => {
      if (val === "" || val === "genel" || val === null || val === undefined) {
        return null;
      }
      return val;
    })
    .refine(
      (val) => val === null || (Number.isInteger(val) && val >= 1 && val <= 10),
      "Geçersiz dönem seçimi.",
    ),
});

export const commentMutationSchema = z.object({
  post_id: z.string().uuid("Geçersiz gönderi kimliği."),
  content: z
    .string()
    .trim()
    .min(2, "Yorum en az 2 karakter olmalıdır.")
    .max(2000, "Yorum en fazla 2000 karakter olabilir."),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Geçerli bir e-posta adresi girin."),
  password: z.string().min(6, "Şifre en az 6 karakter olmalıdır."),
});

export const registerSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, "Ad soyad en az 2 karakter olmalıdır.")
    .max(50, "Ad soyad en fazla 50 karakter olabilir."),
  email: z.string().trim().email("Geçerli bir e-posta adresi girin."),
  password: z
    .string()
    .min(6, "Şifre en az 6 karakter olmalıdır.")
    .max(72, "Şifre en fazla 72 karakter olabilir."),
});

export interface ValidatedImageResult {
  buffer: Buffer;
  mime: "image/jpeg" | "image/png" | "image/webp";
  ext: "jpg" | "png" | "webp";
}

export function detectImageMimeByMagicBytes(
  bytes: Uint8Array,
): { mime: "image/jpeg" | "image/png" | "image/webp"; ext: "jpg" | "png" | "webp" } | null {
  if (bytes.length < 12) {
    return null;
  }

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { mime: "image/jpeg", ext: "jpg" };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return { mime: "image/png", ext: "png" };
  }

  // WEBP: "RIFF" + 4 byte size + "WEBP"
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return { mime: "image/webp", ext: "webp" };
  }

  return null;
}

export async function validateUploadedImageFile(
  file: File,
): Promise<{ ok: true; data: ValidatedImageResult } | { ok: false; error: string }> {
  if (file.size === 0) {
    return { ok: false, error: "Seçilen görsel dosyası boş görünüyor." };
  }

  if (file.size > MAX_FORUM_IMAGE_BYTES) {
    return {
      ok: false,
      error: "Görsel boyutu en fazla 3 MB olabilir.",
    };
  }

  const arrayBuffer = await file.arrayBuffer();
  const bytes = new Uint8Array(arrayBuffer);
  const detected = detectImageMimeByMagicBytes(bytes);

  if (!detected) {
    return {
      ok: false,
      error:
        "Geçersiz görsel formatı. Uzantıdan bağımsız olarak yalnızca gerçek JPG, PNG veya WebP dosyaları kabul edilir.",
    };
  }

  return {
    ok: true,
    data: {
      buffer: Buffer.from(arrayBuffer),
      mime: detected.mime,
      ext: detected.ext,
    },
  };
}

export function resolveAuthorName(user: User): string {
  const metaName =
    typeof user.user_metadata?.display_name === "string"
      ? user.user_metadata.display_name.trim()
      : typeof user.user_metadata?.full_name === "string"
        ? user.user_metadata.full_name.trim()
        : "";

  if (metaName.length >= 2) {
    return metaName.slice(0, 60);
  }

  if (user.email) {
    return user.email.split("@")[0].slice(0, 60);
  }

  return "Tarih Okuru";
}

export function formatTurkishDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return isoDate.slice(0, 10);
  }
}
