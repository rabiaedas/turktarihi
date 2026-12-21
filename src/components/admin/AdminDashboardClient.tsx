"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  AlertCircle,
  Ban,
  CheckCircle2,
  ExternalLink,
  Heart,
  MessageCircle,
  MessageSquare,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Trophy,
  Users,
} from "lucide-react";
import {
  adminDeleteCommentAction,
  adminDeletePostAction,
  toggleUserBanAction,
  updateUserRoleAction,
} from "@/app/admin/actions";
import type { AdminDashboardData, UserRole } from "@/lib/admin/queries";
import { formatTurkishDate } from "@/lib/validators/forum";

interface AdminDashboardClientProps {
  data: AdminDashboardData;
}

const ROLE_LABELS: Record<UserRole, { label: string; perms: string; badgeClass: string }> = {
  admin: {
    label: "Yönetici (Admin)",
    perms: "Tam yetki: üye rolü/kısıtlama, tüm gönderi & yorum moderasyonu",
    badgeClass: "bg-[#1B8A99] text-[#F7F3EB]",
  },
  moderator: {
    label: "Moderatör",
    perms: "Forum paylaşım, yorum, beğeni ve topluluk denetimi",
    badgeClass: "bg-[#6E5343] text-[#F7F3EB]",
  },
  user: {
    label: "Standart Üye",
    perms: "Gönderi oluşturma, kendi içeriğini düzenleme/silme, yorum ve beğeni",
    badgeClass: "bg-[#EAE0D0] text-[#2C221E] border border-[#6E5343]/35",
  },
};

export function AdminDashboardClient({ data }: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"users" | "forum">("users");
  const [userSearch, setUserSearch] = useState("");
  const [postSearch, setPostSearch] = useState("");
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [confirmPostId, setConfirmPostId] = useState<string | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const uq = userSearch.trim().toLocaleLowerCase("tr-TR");
  const filteredUsers = data.users.filter((u) => {
    if (!uq) return true;
    return (
      u.display_name.toLocaleLowerCase("tr-TR").includes(uq) ||
      u.email.toLocaleLowerCase("tr-TR").includes(uq) ||
      u.role.toLocaleLowerCase("tr-TR").includes(uq)
    );
  });

  const pq = postSearch.trim().toLocaleLowerCase("tr-TR");
  const filteredPosts = data.posts.filter((p) => {
    if (!pq) return true;
    return (
      p.title.toLocaleLowerCase("tr-TR").includes(pq) ||
      p.author_name.toLocaleLowerCase("tr-TR").includes(pq) ||
      p.period_label.toLocaleLowerCase("tr-TR").includes(pq)
    );
  });

  function handleRoleChange(userId: string, nextRole: UserRole) {
    setFeedback(null);
    setBusyKey(`role-${userId}`);
    startTransition(async () => {
      const res = await updateUserRoleAction({ userId, role: nextRole });
      setBusyKey(null);
      if (!res.ok) {
        setFeedback({ type: "err", text: res.error ?? "Rol güncellenemedi." });
        return;
      }
      setFeedback({ type: "ok", text: "Kullanıcı yetkisi güncellendi." });
      router.refresh();
    });
  }

  function handleToggleBan(userId: string, nextBanned: boolean) {
    setFeedback(null);
    setBusyKey(`ban-${userId}`);
    startTransition(async () => {
      const res = await toggleUserBanAction({ userId, isBanned: nextBanned });
      setBusyKey(null);
      if (!res.ok) {
        setFeedback({ type: "err", text: res.error ?? "Durum güncellenemedi." });
        return;
      }
      setFeedback({
        type: "ok",
        text: nextBanned
          ? "Kullanıcının forum yazma yetkisi kısıtlandı."
          : "Kullanıcının forum erişim kısıtı kaldırıldı.",
      });
      router.refresh();
    });
  }

  function handleDeletePost(postId: string) {
    setFeedback(null);
    setBusyKey(`post-${postId}`);
    startTransition(async () => {
      const res = await adminDeletePostAction(postId);
      setBusyKey(null);
      setConfirmPostId(null);
      if (!res.ok) {
        setFeedback({ type: "err", text: res.error ?? "Gönderi silinemedi." });
        return;
      }
      setFeedback({
        type: "ok",
        text: "Gönderi ve varsa Storage görseli kalıcı olarak silindi.",
      });
      router.refresh();
    });
  }

  function handleDeleteComment(commentId: string, postId: string) {
    setFeedback(null);
    setBusyKey(`comment-${commentId}`);
    startTransition(async () => {
      const res = await adminDeleteCommentAction(commentId, postId);
      setBusyKey(null);
      if (!res.ok) {
        setFeedback({ type: "err", text: res.error ?? "Yorum silinemedi." });
        return;
      }
      setFeedback({ type: "ok", text: "Yorum moderasyon tarafından silindi." });
      router.refresh();
    });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Üst Başlık */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#6E5343]/45 bg-[#2C221E] p-6 text-[#F7F3EB] shadow-xs sm:flex-row sm:items-center sm:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1B8A99]/50 bg-[#1B8A99]/20 px-3 py-1 text-xs font-semibold text-[#4CC3D2]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Yönetici Kontrol Paneli • {data.currentAdminName}</span>
          </div>
          <h1 className="mt-2.5 font-serif text-2xl font-bold sm:text-3xl">
            Forum, Üye Bilgileri ve Yetki Yönetimi
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[#EAE0D0]/85">
            Üyelerin bilgilerini, rol ve yazma yetkilerini görüntüleyebilir; forum gönderileri ile
            yorumları doğrudan denetleyebilirsiniz.
          </p>
        </div>

        <Link
          href="/forum"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-[#1B8A99] px-4 py-2.5 text-sm font-semibold text-[#F7F3EB] transition hover:bg-[#115863] sm:self-center"
        >
          <MessageSquare className="h-4 w-4" />
          <span>Foruma Dön</span>
        </Link>
      </div>

      {/* İstatistik Özeti */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <div className="rounded-xl border border-[#6E5343]/35 bg-[#EAE0D0] p-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6E5343]">
            <Users className="h-4 w-4 text-[#1B8A99]" />
            <span>Toplam Üye</span>
          </div>
          <p className="mt-1 font-serif text-2xl font-bold text-[#2C221E]">
            {data.stats.totalUsers}
          </p>
          <p className="text-[11px] text-[#6E5343]">
            {data.stats.adminCount} yönetici • {data.stats.bannedCount} kısıtlı
          </p>
        </div>

        <div className="rounded-xl border border-[#6E5343]/35 bg-[#EAE0D0] p-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6E5343]">
            <MessageSquare className="h-4 w-4 text-[#1B8A99]" />
            <span>Forum Yazısı</span>
          </div>
          <p className="mt-1 font-serif text-2xl font-bold text-[#2C221E]">
            {data.stats.totalPosts}
          </p>
        </div>

        <div className="rounded-xl border border-[#6E5343]/35 bg-[#EAE0D0] p-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6E5343]">
            <MessageCircle className="h-4 w-4 text-[#1B8A99]" />
            <span>Toplam Yorum</span>
          </div>
          <p className="mt-1 font-serif text-2xl font-bold text-[#2C221E]">
            {data.stats.totalComments}
          </p>
        </div>

        <div className="rounded-xl border border-[#6E5343]/35 bg-[#EAE0D0] p-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6E5343]">
            <Heart className="h-4 w-4 text-[#1B8A99]" />
            <span>Toplam Beğeni</span>
          </div>
          <p className="mt-1 font-serif text-2xl font-bold text-[#2C221E]">
            {data.stats.totalLikes}
          </p>
        </div>

        <div className="col-span-2 rounded-xl border border-[#6E5343]/35 bg-[#EAE0D0] p-4 sm:col-span-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6E5343]">
            <Trophy className="h-4 w-4 text-[#1B8A99]" />
            <span>Test Skoru</span>
          </div>
          <p className="mt-1 font-serif text-2xl font-bold text-[#2C221E]">
            {data.stats.totalQuizScores}
          </p>
        </div>
      </div>

      {/* Bildirim Çubuğu */}
      {feedback ? (
        <div
          role={feedback.type === "err" ? "alert" : "status"}
          className={`mt-5 flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${
            feedback.type === "err"
              ? "border-red-800/35 bg-red-50 text-red-900"
              : "border-[#1B8A99]/40 bg-[#EAE0D0] text-[#115863]"
          }`}
        >
          {feedback.type === "err" ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B8A99]" />
          )}
          <span>{feedback.text}</span>
        </div>
      ) : null}

      {/* Sekme Seçimi */}
      <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl border border-[#6E5343]/35 bg-[#EAE0D0] p-1.5 sm:inline-grid sm:w-auto">
        <button
          type="button"
          onClick={() => setActiveTab("users")}
          className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition sm:text-sm ${
            activeTab === "users"
              ? "bg-[#1B8A99] text-[#F7F3EB] shadow-2xs"
              : "text-[#2C221E] hover:bg-[#F7F3EB]"
          }`}
        >
          <Shield className="h-4 w-4" />
          <span>Üyeler ve Yetkiler ({data.users.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("forum")}
          className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition sm:text-sm ${
            activeTab === "forum"
              ? "bg-[#1B8A99] text-[#F7F3EB] shadow-2xs"
              : "text-[#2C221E] hover:bg-[#F7F3EB]"
          }`}
        >
          <ShieldAlert className="h-4 w-4" />
          <span>Forum Moderasyonu ({data.posts.length})</span>
        </button>
      </div>

      {/* Sekme 1: Üyeler ve Yetki Yönetimi */}
      {activeTab === "users" ? (
        <section className="mt-5 space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6E5343]" />
            <input
              type="search"
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              placeholder="Üye adı, e-posta veya role göre filtrele..."
              aria-label="Üyelerde ara"
              className="w-full rounded-xl border border-[#6E5343]/40 bg-[#F7F3EB] py-2.5 pr-4 pl-10 text-sm text-[#2C221E] placeholder:text-[#6E5343]/70 focus:border-[#1B8A99] focus:outline-none"
            />
          </div>

          <div className="space-y-3">
            {filteredUsers.map((u) => {
              const isSelf = u.user_id === data.currentAdminId;
              const roleMeta = ROLE_LABELS[u.role];
              const isBusy = isPending && (busyKey === `role-${u.user_id}` || busyKey === `ban-${u.user_id}`);

              return (
                <div
                  key={u.user_id}
                  className="rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-4 shadow-xs sm:p-5"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-serif text-base font-bold text-[#2C221E] sm:text-lg">
                          {u.display_name}
                        </h2>
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${roleMeta.badgeClass}`}>
                          {roleMeta.label}
                        </span>
                        {u.is_banned ? (
                          <span className="rounded-full bg-red-700 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            Yazma Kısıtlı
                          </span>
                        ) : (
                          <span className="rounded-full border border-[#1B8A99]/40 bg-[#F7F3EB] px-2.5 py-0.5 text-[11px] font-semibold text-[#115863]">
                            Aktif
                          </span>
                        )}
                        {isSelf ? (
                          <span className="rounded bg-[#2C221E] px-2 py-0.5 text-[10px] font-semibold text-[#F7F3EB]">
                            Mevcut Oturum
                          </span>
                        ) : null}
                      </div>

                      <p className="truncate font-mono text-xs text-[#6E5343]">{u.email}</p>
                      <p className="text-xs text-[#2C221E]/80">{roleMeta.perms}</p>
                      <p className="text-[11px] text-[#6E5343]">
                        Kayıt: {formatTurkishDate(u.created_at)} • {u.posts_count} gönderi •{" "}
                        {u.comments_count} yorum
                      </p>
                    </div>

                    {/* Rol ve Kısıtlama Kontrolleri */}
                    <div className="flex flex-wrap items-center gap-2.5 border-t border-[#6E5343]/25 pt-3 lg:border-t-0 lg:pt-0">
                      <label className="flex items-center gap-2 text-xs font-semibold text-[#6E5343]">
                        <span>Rol:</span>
                        <select
                          aria-label={`${u.display_name} rolü`}
                          value={u.role}
                          disabled={isSelf || isBusy}
                          onChange={(e) => handleRoleChange(u.user_id, e.target.value as UserRole)}
                          className="rounded-lg border border-[#6E5343]/45 bg-[#F7F3EB] px-2.5 py-1.5 text-xs font-semibold text-[#2C221E] focus:border-[#1B8A99] focus:outline-none disabled:opacity-55"
                        >
                          <option value="user">Standart Üye</option>
                          <option value="moderator">Moderatör</option>
                          <option value="admin">Yönetici (Admin)</option>
                        </select>
                      </label>

                      <button
                        type="button"
                        disabled={isSelf || isBusy}
                        onClick={() => handleToggleBan(u.user_id, !u.is_banned)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition disabled:opacity-50 ${
                          u.is_banned
                            ? "bg-[#1B8A99] text-[#F7F3EB] hover:bg-[#115863]"
                            : "border border-red-700/40 bg-red-50 text-red-900 hover:bg-red-700 hover:text-white"
                        }`}
                      >
                        <Ban className="h-3.5 w-3.5" />
                        <span>{u.is_banned ? "Kısıtı Kaldır" : "Forumu Kısıtla"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        /* Sekme 2: Forum Moderasyonu */
        <section className="mt-5 space-y-6">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6E5343]" />
            <input
              type="search"
              value={postSearch}
              onChange={(e) => setPostSearch(e.target.value)}
              placeholder="Forum gönderilerinde başlık, yazar veya dönem ara..."
              aria-label="Forum gönderilerinde ara"
              className="w-full rounded-xl border border-[#6E5343]/40 bg-[#F7F3EB] py-2.5 pr-4 pl-10 text-sm text-[#2C221E] placeholder:text-[#6E5343]/70 focus:border-[#1B8A99] focus:outline-none"
            />
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-lg font-bold text-[#2C221E]">
              Forum Gönderileri ({filteredPosts.length})
            </h2>

            {filteredPosts.map((post) => {
              const confirming = confirmPostId === post.id;
              const isBusy = isPending && busyKey === `post-${post.id}`;

              return (
                <div
                  key={post.id}
                  className="rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-4 shadow-xs sm:p-5"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full border border-[#1B8A99]/40 bg-[#F7F3EB] px-2.5 py-0.5 font-semibold text-[#115863]">
                          {post.period_label}
                        </span>
                        <span className="text-[#6E5343]">
                          {post.author_name} • {formatTurkishDate(post.created_at)}
                        </span>
                      </div>
                      <Link
                        href={`/forum/${post.id}`}
                        className="inline-flex items-center gap-1.5 font-serif text-base font-bold text-[#2C221E] hover:text-[#115863]"
                      >
                        <span>{post.title}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#1B8A99]" />
                      </Link>
                      <p className="text-xs text-[#6E5343]">
                        {post.likes_count} beğeni • {post.comments_count} yorum
                        {post.image_url ? " • Görselli" : ""}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {!confirming ? (
                        <button
                          type="button"
                          onClick={() => setConfirmPostId(post.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-red-700/40 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-900 transition hover:bg-red-700 hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Gönderiyi Sil</span>
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleDeletePost(post.id)}
                            className="rounded-lg bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-60"
                          >
                            {isBusy ? "Siliniyor..." : "Evet, Sil"}
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => setConfirmPostId(null)}
                            className="rounded-lg border border-[#6E5343]/40 bg-[#F7F3EB] px-3 py-1.5 text-xs font-semibold text-[#2C221E]"
                          >
                            Vazgeç
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Son Yorumlar Moderasyonu */}
          <div className="space-y-3 pt-2">
            <h2 className="font-serif text-lg font-bold text-[#2C221E]">
              Son Yorumlar ({data.comments.length})
            </h2>

            {data.comments.map((comment) => {
              const isBusy = isPending && busyKey === `comment-${comment.id}`;
              return (
                <div
                  key={comment.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[#6E5343]/35 bg-[#F7F3EB] p-4 sm:flex-row sm:items-start"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E5343]">
                      <strong className="text-[#2C221E]">{comment.author_name}</strong>
                      <span>•</span>
                      <span>{formatTurkishDate(comment.created_at)}</span>
                      <Link
                        href={`/forum/${comment.post_id}`}
                        className="font-semibold text-[#1B8A99] hover:text-[#115863]"
                      >
                        Gönderiye Git →
                      </Link>
                    </div>
                    <p className="whitespace-pre-line text-sm text-[#2C221E]">{comment.content}</p>
                  </div>

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleDeleteComment(comment.id, comment.post_id)}
                    className="inline-flex shrink-0 items-center gap-1 self-start rounded-lg border border-red-700/35 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-900 transition hover:bg-red-700 hover:text-white disabled:opacity-60"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{isBusy ? "Siliniyor..." : "Yorumu Sil"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
