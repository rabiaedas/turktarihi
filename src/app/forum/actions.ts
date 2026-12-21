"use server";

import { revalidatePath } from "next/cache";
import { getAuthenticatedUser } from "@/lib/supabase/server";
import {
  commentMutationSchema,
  postMutationSchema,
  resolveAuthorName,
  validateUploadedImageFile,
} from "@/lib/validators/forum";
import type { CommentActionState, ForumPostActionState } from "@/types/forum";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FORUM_BUCKET = "forum-images";

function extractFormValues(formData: FormData) {
  return {
    title: typeof formData.get("title") === "string" ? (formData.get("title") as string) : "",
    content: typeof formData.get("content") === "string" ? (formData.get("content") as string) : "",
    period_id:
      typeof formData.get("period_id") === "string" ? (formData.get("period_id") as string) : "",
  };
}

export async function createPostAction(
  _prevState: ForumPostActionState,
  formData: FormData,
): Promise<ForumPostActionState> {
  const values = extractFormValues(formData);
  const { supabase, user } = await getAuthenticatedUser();

  if (!user) {
    return {
      status: "error",
      message: "Gönderi paylaşmak için üye girişi yapmanız gerekir.",
      values,
    };
  }

  const { data: profile } = await supabase
    .from("user_profiles")
    .select("is_banned")
    .eq("user_id", user.id)
    .maybeSingle();

  if (profile?.is_banned) {
    return {
      status: "error",
      message: "Hesabınızın forumda gönderi paylaşma yetkisi yönetici tarafından kısıtlanmıştır.",
      values,
    };
  }

  const parsed = postMutationSchema.safeParse({
    title: values.title,
    content: values.content,
    period_id: values.period_id,
  });

  if (!parsed.success) {
    const fieldErrors: ForumPostActionState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (key === "title" && !fieldErrors.title) fieldErrors.title = issue.message;
      if (key === "content" && !fieldErrors.content) fieldErrors.content = issue.message;
      if (key === "period_id" && !fieldErrors.period_id) fieldErrors.period_id = issue.message;
    }

    return {
      status: "error",
      message: "Lütfen form alanlarını kontrol edin.",
      fieldErrors,
      values,
    };
  }

  let imageUrl: string | null = null;
  let imagePath: string | null = null;

  const rawImage = formData.get("image");
  if (rawImage instanceof File && rawImage.size > 0) {
    const imgCheck = await validateUploadedImageFile(rawImage);
    if (!imgCheck.ok) {
      return {
        status: "error",
        message: imgCheck.error,
        fieldErrors: { image: imgCheck.error },
        values,
      };
    }

    const storagePath = `${user.id}/${crypto.randomUUID()}.${imgCheck.data.ext}`;
    const { error: uploadError } = await supabase.storage
      .from(FORUM_BUCKET)
      .upload(storagePath, imgCheck.data.buffer, {
        contentType: imgCheck.data.mime,
        upsert: false,
      });

    if (uploadError) {
      return {
        status: "error",
        message: `Görsel yüklenemedi: ${uploadError.message}`,
        fieldErrors: { image: uploadError.message },
        values,
      };
    }

    const { data: publicUrlData } = supabase.storage.from(FORUM_BUCKET).getPublicUrl(storagePath);
    imageUrl = publicUrlData.publicUrl;
    imagePath = storagePath;
  }

  const { data: inserted, error: insertError } = await supabase
    .from("posts")
    .insert({
      user_id: user.id,
      author_name: resolveAuthorName(user),
      period_id: parsed.data.period_id,
      title: parsed.data.title,
      content: parsed.data.content,
      image_url: imageUrl,
      image_path: imagePath,
    })
    .select("id")
    .single();

  if (insertError || !inserted) {
    if (imagePath) {
      await supabase.storage.from(FORUM_BUCKET).remove([imagePath]);
    }
    return {
      status: "error",
      message: `Gönderi kaydedilemedi: ${insertError?.message ?? "Bilinmeyen hata"}`,
      values,
    };
  }

  revalidatePath("/forum");
  revalidatePath("/arama");

  return {
    status: "success",
    message: "Gönderiniz topluluk forumunda yayınlandı.",
    createdPostId: inserted.id,
    values: { title: "", content: "", period_id: "" },
  };
}

export async function updatePostAction(
  _prevState: ForumPostActionState,
  formData: FormData,
): Promise<ForumPostActionState> {
  const postId = typeof formData.get("post_id") === "string" ? (formData.get("post_id") as string) : "";
  const removeImage = formData.get("remove_image") === "1";
  const values = extractFormValues(formData);

  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    return {
      status: "error",
      message: "Gönderi düzenlemek için giriş yapmanız gerekir.",
      values,
    };
  }

  if (!UUID_REGEX.test(postId)) {
    return {
      status: "error",
      message: "Geçersiz gönderi kimliği.",
      values,
    };
  }

  const { data: existing, error: fetchErr } = await supabase
    .from("posts")
    .select("id, user_id, image_url, image_path")
    .eq("id", postId)
    .maybeSingle();

  if (fetchErr || !existing) {
    return {
      status: "error",
      message: "Düzenlenmek istenen gönderi bulunamadı.",
      values,
    };
  }

  if (existing.user_id !== user.id) {
    return {
      status: "error",
      message: "Yetkisiz işlem: Yalnızca kendi gönderinizi düzenleyebilirsiniz.",
      values,
    };
  }

  const parsed = postMutationSchema.safeParse({
    title: values.title,
    content: values.content,
    period_id: values.period_id,
  });

  if (!parsed.success) {
    const fieldErrors: ForumPostActionState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (key === "title" && !fieldErrors.title) fieldErrors.title = issue.message;
      if (key === "content" && !fieldErrors.content) fieldErrors.content = issue.message;
      if (key === "period_id" && !fieldErrors.period_id) fieldErrors.period_id = issue.message;
    }

    return {
      status: "error",
      message: "Lütfen düzenleme formundaki hataları giderin.",
      fieldErrors,
      values,
    };
  }

  let nextImageUrl: string | null = existing.image_url;
  let nextImagePath: string | null = existing.image_path;
  let newlyUploadedPath: string | null = null;
  let shouldDeleteOldPath: string | null = null;

  const rawImage = formData.get("image");
  if (rawImage instanceof File && rawImage.size > 0) {
    const imgCheck = await validateUploadedImageFile(rawImage);
    if (!imgCheck.ok) {
      return {
        status: "error",
        message: imgCheck.error,
        fieldErrors: { image: imgCheck.error },
        values,
      };
    }

    const storagePath = `${user.id}/${crypto.randomUUID()}.${imgCheck.data.ext}`;
    const { error: uploadError } = await supabase.storage
      .from(FORUM_BUCKET)
      .upload(storagePath, imgCheck.data.buffer, {
        contentType: imgCheck.data.mime,
        upsert: false,
      });

    if (uploadError) {
      return {
        status: "error",
        message: `Yeni görsel yüklenemedi: ${uploadError.message}`,
        fieldErrors: { image: uploadError.message },
        values,
      };
    }

    const { data: publicUrlData } = supabase.storage.from(FORUM_BUCKET).getPublicUrl(storagePath);
    newlyUploadedPath = storagePath;
    nextImageUrl = publicUrlData.publicUrl;
    nextImagePath = storagePath;
    if (existing.image_path) {
      shouldDeleteOldPath = existing.image_path;
    }
  } else if (removeImage) {
    nextImageUrl = null;
    nextImagePath = null;
    if (existing.image_path) {
      shouldDeleteOldPath = existing.image_path;
    }
  }

  const { data: updated, error: updateError } = await supabase
    .from("posts")
    .update({
      title: parsed.data.title,
      content: parsed.data.content,
      period_id: parsed.data.period_id,
      image_url: nextImageUrl,
      image_path: nextImagePath,
    })
    .eq("id", postId)
    .eq("user_id", user.id)
    .select("id")
    .maybeSingle();

  if (updateError || !updated) {
    if (newlyUploadedPath) {
      await supabase.storage.from(FORUM_BUCKET).remove([newlyUploadedPath]);
    }
    return {
      status: "error",
      message: `Gönderi güncellenemedi: ${updateError?.message ?? "Yetki veya veritabanı hatası"}`,
      values,
    };
  }

  if (shouldDeleteOldPath) {
    await supabase.storage.from(FORUM_BUCKET).remove([shouldDeleteOldPath]);
  }

  revalidatePath("/forum");
  revalidatePath(`/forum/${postId}`);
  revalidatePath("/arama");

  return {
    status: "success",
    message: "Gönderiniz başarıyla güncellendi.",
    values,
  };
}

export async function deletePostAction(
  postId: string,
): Promise<{ ok: boolean; error?: string }> {
  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    return { ok: false, error: "Silme işlemi için giriş yapmanız gerekir." };
  }

  if (!UUID_REGEX.test(postId)) {
    return { ok: false, error: "Geçersiz gönderi kimliği." };
  }

  const { data: existing, error: fetchErr } = await supabase
    .from("posts")
    .select("id, user_id, image_path")
    .eq("id", postId)
    .maybeSingle();

  if (fetchErr || !existing) {
    return { ok: false, error: "Silinmek istenen gönderi bulunamadı." };
  }

  if (existing.user_id !== user.id) {
    return { ok: false, error: "Yetkisiz işlem: Başkasının gönderisini silemezsiniz." };
  }

  const { data: deletedRows, error: deleteError } = await supabase
    .from("posts")
    .delete()
    .eq("id", postId)
    .eq("user_id", user.id)
    .select("id");

  if (deleteError || !deletedRows || deletedRows.length === 0) {
    return {
      ok: false,
      error: `Gönderi silinemedi: ${deleteError?.message ?? "Yetki reddedildi"}`,
    };
  }

  if (existing.image_path) {
    await supabase.storage.from(FORUM_BUCKET).remove([existing.image_path]);
  }

  revalidatePath("/forum");
  revalidatePath(`/forum/${postId}`);
  revalidatePath("/arama");

  return { ok: true };
}

export async function toggleLikeAction(postId: string): Promise<{
  ok: boolean;
  liked?: boolean;
  likesCount?: number;
  error?: string;
}> {
  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    return { ok: false, error: "Gönderiyi beğenmek için giriş yapmalısınız." };
  }

  if (!UUID_REGEX.test(postId)) {
    return { ok: false, error: "Geçersiz gönderi kimliği." };
  }

  const { data: existingLike } = await supabase
    .from("post_likes")
    .select("post_id")
    .eq("post_id", postId)
    .eq("user_id", user.id)
    .maybeSingle();

  let liked = false;
  if (existingLike) {
    const { error } = await supabase
      .from("post_likes")
      .delete()
      .eq("post_id", postId)
      .eq("user_id", user.id);

    if (error) {
      return { ok: false, error: "Beğeni geri alınamadı." };
    }
    liked = false;
  } else {
    const { error } = await supabase.from("post_likes").insert({
      post_id: postId,
      user_id: user.id,
    });

    if (error) {
      return { ok: false, error: "Beğeni eklenemedi." };
    }
    liked = true;
  }

  const { count } = await supabase
    .from("post_likes")
    .select("*", { count: "exact", head: true })
    .eq("post_id", postId);

  revalidatePath("/forum");
  revalidatePath(`/forum/${postId}`);

  return {
    ok: true,
    liked,
    likesCount: count ?? 0,
  };
}

export async function addCommentAction(
  _prevState: CommentActionState,
  formData: FormData,
): Promise<CommentActionState> {
  const postId = typeof formData.get("post_id") === "string" ? (formData.get("post_id") as string) : "";
  const content = typeof formData.get("content") === "string" ? (formData.get("content") as string) : "";

  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    return {
      status: "error",
      message: "Yorum yazmak için giriş yapmanız gerekir.",
      value: content,
    };
  }

  const { data: profile } = await supabase
    .from("user_profiles")
    .select("is_banned")
    .eq("user_id", user.id)
    .maybeSingle();

  if (profile?.is_banned) {
    return {
      status: "error",
      message: "Hesabınızın forumda yorum yapma yetkisi yönetici tarafından kısıtlanmıştır.",
      value: content,
    };
  }

  const parsed = commentMutationSchema.safeParse({ post_id: postId, content });
  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Geçersiz yorum metni.",
      value: content,
    };
  }

  const { error } = await supabase.from("comments").insert({
    post_id: parsed.data.post_id,
    user_id: user.id,
    author_name: resolveAuthorName(user),
    content: parsed.data.content,
  });

  if (error) {
    return {
      status: "error",
      message: `Yorum eklenemedi: ${error.message}`,
      value: content,
    };
  }

  revalidatePath("/forum");
  revalidatePath(`/forum/${parsed.data.post_id}`);

  return {
    status: "success",
    message: "Yorumunuz eklendi.",
    value: "",
  };
}

export async function deleteCommentAction(
  commentId: string,
  postId: string,
): Promise<{ ok: boolean; error?: string }> {
  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    return { ok: false, error: "Yorum silmek için giriş yapmanız gerekir." };
  }

  if (!UUID_REGEX.test(commentId) || !UUID_REGEX.test(postId)) {
    return { ok: false, error: "Geçersiz yorum veya gönderi kimliği." };
  }

  const { data: existing } = await supabase
    .from("comments")
    .select("id, user_id")
    .eq("id", commentId)
    .maybeSingle();

  if (!existing) {
    return { ok: false, error: "Yorum bulunamadı." };
  }

  if (existing.user_id !== user.id) {
    return { ok: false, error: "Yetkisiz işlem: Yalnızca kendi yorumunuzu silebilirsiniz." };
  }

  const { data: deletedRows, error } = await supabase
    .from("comments")
    .delete()
    .eq("id", commentId)
    .eq("user_id", user.id)
    .select("id");

  if (error || !deletedRows || deletedRows.length === 0) {
    return {
      ok: false,
      error: `Yorum silinemedi: ${error?.message ?? "Yetki reddedildi"}`,
    };
  }

  revalidatePath("/forum");
  revalidatePath(`/forum/${postId}`);

  return { ok: true };
}
