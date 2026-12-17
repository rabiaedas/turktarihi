export interface ForumPeriodOption {
  id: number;
  slug: string;
  short_title: string;
  sort_order: number;
}

export interface ForumCommentItem {
  id: string;
  post_id: string;
  user_id: string;
  author_name: string;
  content: string;
  created_at: string;
}

export interface ForumPostSummary {
  id: string;
  user_id: string;
  author_name: string;
  period_id: number | null;
  period_slug: string | null;
  period_label: string;
  title: string;
  content: string;
  image_url: string | null;
  image_path: string | null;
  created_at: string;
  updated_at: string;
  likes_count: number;
  comments_count: number;
  liked_by_me: boolean;
}

export interface ForumPostDetail extends ForumPostSummary {
  comments: ForumCommentItem[];
}

export interface ForumPostActionState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: {
    title?: string;
    content?: string;
    period_id?: string;
    image?: string;
  };
  values?: {
    title: string;
    content: string;
    period_id: string;
  };
  createdPostId?: string;
}

export interface CommentActionState {
  status: "idle" | "success" | "error";
  message?: string;
  value?: string;
}
