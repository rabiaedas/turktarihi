import { z } from "zod";

export const quizSubmitSchema = z.object({
  nickname: z
    .string()
    .trim()
    .min(2, "Takma ad en az 2 karakter olmalıdır.")
    .max(40, "Takma ad en fazla 40 karakter olabilir."),
  durationSec: z
    .number()
    .int()
    .min(1, "Geçersiz süre.")
    .max(3600, "Süre sınırı aşıldı."),
  answers: z
    .array(z.number().int().min(-1).max(3))
    .min(1, "Cevap listesi boş olamaz."),
});

export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z
    .string()
    .trim()
    .min(1, "Mesaj boş olamaz.")
    .max(1500, "Mesaj en fazla 1500 karakter olabilir."),
});

export const chatRequestSchema = z.object({
  messages: z
    .array(chatMessageSchema)
    .min(1, "En az bir mesaj gereklidir.")
    .max(12, "Sohbet geçmişi sınırı aşıldı."),
});
