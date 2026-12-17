import { createClient as createAnonClient } from "@supabase/supabase-js";
import { PERIODS } from "@/data/periods";
import { createClient, getAuthenticatedUser } from "@/lib/supabase/server";
import type { ForumCommentItem, ForumPostDetail, ForumPostSummary } from "@/types/forum";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const PERIOD_BY_ID = new Map(PERIODS.map((p) => [p.id, p]));
const PERIOD_BY_SLUG = new Map(PERIODS.map((p) => [p.slug, p]));

interface RawPostRow {
  id: string;
  user_id: string;
  author_name: string;
  period_id: number | null;
  title: string;
  content: string;
  image_url: string | null;
  image_path: string | null;
  created_at: string;
  updated_at: string;
  comments?: Array<{
    id: string;
    post_id?: string;
    user_id?: string;
    author_name?: string;
    content?: string;
    created_at?: string;
  }> | null;
  post_likes?: Array<{ user_id: string }> | null;
}

function mapPeriodMeta(periodId: number | null) {
  if (periodId === null) {
    return { period_slug: null, period_label: "Genel / Serbest" };
  }
  const period = PERIOD_BY_ID.get(periodId);
  if (!period) {
    return { period_slug: null, period_label: "Genel / Serbest" };
  }
  return {
    period_slug: period.slug,
    period_label: `${period.sort_order}. ${period.short_title}`,
  };
}

function mapRawPostToSummary(row: RawPostRow, currentUserId: string | null): ForumPostSummary {
  const periodMeta = mapPeriodMeta(row.period_id);
  const likes = row.post_likes ?? [];
  const comments = row.comments ?? [];

  return {
    id: row.id,
    user_id: row.user_id,
    author_name: row.author_name,
    period_id: row.period_id,
    period_slug: periodMeta.period_slug,
    period_label: periodMeta.period_label,
    title: row.title,
    content: row.content,
    image_url: row.image_url,
    image_path: row.image_path,
    created_at: row.created_at,
    updated_at: row.updated_at,
    likes_count: likes.length,
    comments_count: comments.length,
    liked_by_me: Boolean(currentUserId && likes.some((l) => l.user_id === currentUserId)),
  };
}

export async function fetchForumPosts(options?: {
  periodSlug?: string;
  searchQuery?: string;
}): Promise<{
  posts: ForumPostSummary[];
  totalCount: number;
  currentUserId: string | null;
}> {
  const { supabase, user } = await getAuthenticatedUser();
  const currentUserId = user?.id ?? null;

  const { data, error } = await supabase
    .from("posts")
    .select(
      "id, user_id, author_name, period_id, title, content, image_url, image_path, created_at, updated_at, comments(id), post_likes(user_id)",
    )
    .order("created_at", { ascending: false });

  if (error || !data) {
    return { posts: [], totalCount: 0, currentUserId };
  }

  const allMapped = (data as unknown as RawPostRow[]).map((row) =>
    mapRawPostToSummary(row, currentUserId),
  );

  const periodSlug = options?.periodSlug ?? "tumu";
  const q = (options?.searchQuery ?? "").trim().toLocaleLowerCase("tr-TR");

  const filtered = allMapped.filter((post) => {
    const matchesCategory =
      periodSlug === "tumu"
        ? true
        : periodSlug === "genel"
          ? post.period_id === null
          : post.period_id === (PERIOD_BY_SLUG.get(periodSlug)?.id ?? -1);

    const matchesQuery =
      !q ||
      post.title.toLocaleLowerCase("tr-TR").includes(q) ||
      post.content.toLocaleLowerCase("tr-TR").includes(q) ||
      post.author_name.toLocaleLowerCase("tr-TR").includes(q) ||
      post.period_label.toLocaleLowerCase("tr-TR").includes(q);

    return matchesCategory && matchesQuery;
  });

  return {
    posts: filtered,
    totalCount: allMapped.length,
    currentUserId,
  };
}

export async function fetchForumPostById(id: string): Promise<{
  post: ForumPostDetail | null;
  currentUserId: string | null;
}> {
  if (!UUID_REGEX.test(id)) {
    return { post: null, currentUserId: null };
  }

  const { supabase, user } = await getAuthenticatedUser();
  const currentUserId = user?.id ?? null;

  const { data, error } = await supabase
    .from("posts")
    .select(
      "id, user_id, author_name, period_id, title, content, image_url, image_path, created_at, updated_at, comments(id, post_id, user_id, author_name, content, created_at), post_likes(user_id)",
    )
    .eq("id", id)
    .maybeSingle();

  if (error || !data) {
    return { post: null, currentUserId };
  }

  const row = data as unknown as RawPostRow;
  const summary = mapRawPostToSummary(row, currentUserId);
  const comments: ForumCommentItem[] = (row.comments ?? [])
    .filter((c): c is Required<NonNullable<RawPostRow["comments"]>[number]> =>
      Boolean(c.id && c.post_id && c.user_id && c.author_name && c.content && c.created_at),
    )
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());

  return {
    post: {
      ...summary,
      comments,
    },
    currentUserId,
  };
}

export async function fetchPublicPostMeta(id: string): Promise<{
  title: string;
  description: string;
} | null> {
  if (!UUID_REGEX.test(id)) {
    return null;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  const supabase = createAnonClient(url, key);
  const { data } = await supabase
    .from("posts")
    .select("title, content")
    .eq("id", id)
    .maybeSingle();

  if (!data) return null;

  return {
    title: data.title,
    description: data.content.slice(0, 160),
  };
}

export async function searchLiveForumPosts(rawQuery: string): Promise<ForumPostSummary[]> {
  const q = rawQuery.trim().toLocaleLowerCase("tr-TR");
  if (!q) return [];

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select(
      "id, user_id, author_name, period_id, title, content, image_url, image_path, created_at, updated_at, comments(id), post_likes(user_id)",
    )
    .order("created_at", { ascending: false });

  if (error || !data) return [];

  return (data as unknown as RawPostRow[])
    .map((row) => mapRawPostToSummary(row, null))
    .filter(
      (post) =>
        post.title.toLocaleLowerCase("tr-TR").includes(q) ||
        post.content.toLocaleLowerCase("tr-TR").includes(q) ||
        post.author_name.toLocaleLowerCase("tr-TR").includes(q) ||
        post.period_label.toLocaleLowerCase("tr-TR").includes(q),
    );
}
