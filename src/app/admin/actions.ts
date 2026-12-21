"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAuthenticatedUser } from "@/lib/supabase/server";

const updateRoleSchema = z.object({
  userId: z.string().uuid("Geçersiz kullanıcı kimliği."),
  role: z.enum(["user", "moderator", "admin"]),
});

const toggleBanSchema = z.object({
  userId: z.string().uuid("Geçersiz kullanıcı kimliği."),
  isBanned: z.boolean(),
});

const uuidSchema = z.string().uuid("Geçersiz kayıt kimliği.");

async function requireAdminContext() {
  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    return { ok: false as const, error: "Yönetici oturumu bulunamadı." };
  }

  const { data: profile } = await supabase
    .from("user_profiles")
    .select("role, is_banned")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!profile || profile.role !== "admin" || profile.is_banned) {
    return { ok: false as const, error: "Yetkisiz işlem: Yönetici (admin) yetkisi gereklidir." };
  }

  return { ok: true as const, supabase, adminId: user.id };
}

export async function updateUserRoleAction(input: {
  userId: string;
  role: "user" | "moderator" | "admin";
}): Promise<{ ok: boolean; error?: string }> {
  const parsed = updateRoleSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Geçersiz rol verisi." };
  }

  const ctx = await requireAdminContext();
  if (!ctx.ok) return { ok: false, error: ctx.error };

  if (parsed.data.userId === ctx.adminId && parsed.data.role !== "admin") {
    return {
      ok: false,
      error: "Güvenlik nedeniyle kendi yönetici (admin) yetkinizi kaldıramazsınız.",
    };
  }

  const { error } = await ctx.supabase
    .from("user_profiles")
    .update({ role: parsed.data.role })
    .eq("user_id", parsed.data.userId);

  if (error) {
    return { ok: false, error: `Rol güncellenemedi: ${error.message}` };
  }

  revalidatePath("/admin");
  return { ok: true };
}

export async function toggleUserBanAction(input: {
  userId: string;
  isBanned: boolean;
}): Promise<{ ok: boolean; error?: string }> {
  const parsed = toggleBanSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Geçersiz kısıtlama verisi." };
  }

  const ctx = await requireAdminContext();
  if (!ctx.ok) return { ok: false, error: ctx.error };

  if (parsed.data.userId === ctx.adminId) {
    return {
      ok: false,
      error: "Kendi hesabınızı kısıtlayamazsınız.",
    };
  }

  const { error } = await ctx.supabase
    .from("user_profiles")
    .update({ is_banned: parsed.data.isBanned })
    .eq("user_id", parsed.data.userId);

  if (error) {
    return { ok: false, error: `Kullanıcı durumu güncellenemedi: ${error.message}` };
  }

  revalidatePath("/admin");
  return { ok: true };
}

export async function adminDeletePostAction(
  postId: string,
): Promise<{ ok: boolean; error?: string }> {
  const idCheck = uuidSchema.safeParse(postId);
  if (!idCheck.success) {
    return { ok: false, error: "Geçersiz gönderi kimliği." };
  }

  const ctx = await requireAdminContext();
  if (!ctx.ok) return { ok: false, error: ctx.error };

  const { data: existing } = await ctx.supabase
    .from("posts")
    .select("id, image_path")
    .eq("id", idCheck.data)
    .maybeSingle();

  if (!existing) {
    return { ok: false, error: "Gönderi bulunamadı." };
  }

  const { data: deleted, error } = await ctx.supabase
    .from("posts")
    .delete()
    .eq("id", idCheck.data)
    .select("id");

  if (error || !deleted || deleted.length === 0) {
    return { ok: false, error: `Gönderi silinemedi: ${error?.message ?? "Yetki reddedildi"}` };
  }

  if (existing.image_path) {
    await ctx.supabase.storage.from("forum-images").remove([existing.image_path]);
  }

  revalidatePath("/admin");
  revalidatePath("/forum");
  revalidatePath(`/forum/${idCheck.data}`);
  revalidatePath("/arama");

  return { ok: true };
}

export async function adminDeleteCommentAction(
  commentId: string,
  postId: string,
): Promise<{ ok: boolean; error?: string }> {
  const cCheck = uuidSchema.safeParse(commentId);
  const pCheck = uuidSchema.safeParse(postId);
  if (!cCheck.success || !pCheck.success) {
    return { ok: false, error: "Geçersiz yorum veya gönderi kimliği." };
  }

  const ctx = await requireAdminContext();
  if (!ctx.ok) return { ok: false, error: ctx.error };

  const { data: deleted, error } = await ctx.supabase
    .from("comments")
    .delete()
    .eq("id", cCheck.data)
    .select("id");

  if (error || !deleted || deleted.length === 0) {
    return { ok: false, error: `Yorum silinemedi: ${error?.message ?? "Yetki reddedildi"}` };
  }

  revalidatePath("/admin");
  revalidatePath("/forum");
  revalidatePath(`/forum/${pCheck.data}`);

  return { ok: true };
}
