import { PERIODS } from "@/data/periods";
import { getAuthenticatedUser } from "@/lib/supabase/server";

export type UserRole = "user" | "moderator" | "admin";

export interface UserProfileRow {
  user_id: string;
  email: string;
  display_name: string;
  role: UserRole;
  is_banned: boolean;
  created_at: string;
  updated_at: string;
}

export interface AdminUserItem extends UserProfileRow {
  posts_count: number;
  comments_count: number;
}

export interface AdminForumPostItem {
  id: string;
  user_id: string;
  author_name: string;
  period_label: string;
  title: string;
  image_url: string | null;
  created_at: string;
  likes_count: number;
  comments_count: number;
}

export interface AdminCommentItem {
  id: string;
  post_id: string;
  user_id: string;
  author_name: string;
  content: string;
  created_at: string;
}

export interface AdminDashboardData {
  currentAdminId: string;
  currentAdminName: string;
  users: AdminUserItem[];
  posts: AdminForumPostItem[];
  comments: AdminCommentItem[];
  stats: {
    totalUsers: number;
    adminCount: number;
    bannedCount: number;
    totalPosts: number;
    totalComments: number;
    totalLikes: number;
    totalQuizScores: number;
  };
}

const PERIOD_BY_ID = new Map(PERIODS.map((p) => [p.id, p]));

export async function getAdminAccessStatus(): Promise<
  | { status: "unauthenticated" }
  | { status: "forbidden"; email: string; role: string }
  | { status: "authorized"; profile: UserProfileRow }
> {
  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    return { status: "unauthenticated" };
  }

  const { data: profile } = await supabase
    .from("user_profiles")
    .select("user_id, email, display_name, role, is_banned, created_at, updated_at")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!profile || profile.role !== "admin" || profile.is_banned) {
    return {
      status: "forbidden",
      email: user.email ?? "",
      role: profile?.role ?? "user",
    };
  }

  return {
    status: "authorized",
    profile: profile as UserProfileRow,
  };
}

export async function fetchAdminDashboardData(): Promise<AdminDashboardData | null> {
  const access = await getAdminAccessStatus();
  if (access.status !== "authorized") {
    return null;
  }

  const { supabase } = await getAuthenticatedUser();

  const [profilesRes, postsRes, commentsRes, quizCountRes] = await Promise.all([
    supabase
      .from("user_profiles")
      .select("user_id, email, display_name, role, is_banned, created_at, updated_at")
      .order("created_at", { ascending: true }),
    supabase
      .from("posts")
      .select("id, user_id, author_name, period_id, title, image_url, created_at, comments(id), post_likes(user_id)")
      .order("created_at", { ascending: false }),
    supabase
      .from("comments")
      .select("id, post_id, user_id, author_name, content, created_at")
      .order("created_at", { ascending: false })
      .limit(50),
    supabase.from("quiz_scores").select("*", { count: "exact", head: true }),
  ]);

  const rawProfiles = (profilesRes.data ?? []) as UserProfileRow[];
  const rawPosts = (postsRes.data ?? []) as Array<{
    id: string;
    user_id: string;
    author_name: string;
    period_id: number | null;
    title: string;
    image_url: string | null;
    created_at: string;
    comments?: Array<{ id: string }> | null;
    post_likes?: Array<{ user_id: string }> | null;
  }>;
  const rawComments = (commentsRes.data ?? []) as AdminCommentItem[];

  const postCountByUser = new Map<string, number>();
  const commentCountByUser = new Map<string, number>();
  let totalLikes = 0;
  let totalCommentsCount = 0;

  for (const p of rawPosts) {
    postCountByUser.set(p.user_id, (postCountByUser.get(p.user_id) ?? 0) + 1);
    totalLikes += p.post_likes?.length ?? 0;
    totalCommentsCount += p.comments?.length ?? 0;
  }

  for (const c of rawComments) {
    commentCountByUser.set(c.user_id, (commentCountByUser.get(c.user_id) ?? 0) + 1);
  }

  const users: AdminUserItem[] = rawProfiles.map((u) => ({
    ...u,
    posts_count: postCountByUser.get(u.user_id) ?? 0,
    comments_count: commentCountByUser.get(u.user_id) ?? 0,
  }));

  const posts: AdminForumPostItem[] = rawPosts.map((p) => {
    const period = p.period_id !== null ? PERIOD_BY_ID.get(p.period_id) : null;
    return {
      id: p.id,
      user_id: p.user_id,
      author_name: p.author_name,
      period_label: period ? `${period.sort_order}. ${period.short_title}` : "Genel / Serbest",
      title: p.title,
      image_url: p.image_url,
      created_at: p.created_at,
      likes_count: p.post_likes?.length ?? 0,
      comments_count: p.comments?.length ?? 0,
    };
  });

  return {
    currentAdminId: access.profile.user_id,
    currentAdminName: access.profile.display_name,
    users,
    posts,
    comments: rawComments,
    stats: {
      totalUsers: users.length,
      adminCount: users.filter((u) => u.role === "admin").length,
      bannedCount: users.filter((u) => u.is_banned).length,
      totalPosts: posts.length,
      totalComments: totalCommentsCount,
      totalLikes,
      totalQuizScores: quizCountRes.count ?? 0,
    },
  };
}
