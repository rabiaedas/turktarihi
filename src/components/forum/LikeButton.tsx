"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Heart } from "lucide-react";
import { toggleLikeAction } from "@/app/forum/actions";

interface LikeButtonProps {
  postId: string;
  initialLiked: boolean;
  initialCount: number;
  isAuthenticated: boolean;
  redirectTo?: string;
}

export function LikeButton({
  postId,
  initialLiked,
  initialCount,
  isAuthenticated,
  redirectTo,
}: LikeButtonProps) {
  const router = useRouter();
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    setErrorMsg(null);
    if (!isAuthenticated) {
      const next = redirectTo ?? `/forum/${postId}`;
      router.push(`/giris?next=${encodeURIComponent(next)}`);
      return;
    }

    const prevLiked = liked;
    const prevCount = count;
    setLiked(!prevLiked);
    setCount(prevLiked ? Math.max(0, prevCount - 1) : prevCount + 1);

    startTransition(async () => {
      const res = await toggleLikeAction(postId);
      if (!res.ok) {
        setLiked(prevLiked);
        setCount(prevCount);
        setErrorMsg(res.error ?? "Beğeni güncellenemedi.");
        return;
      }
      if (typeof res.liked === "boolean") setLiked(res.liked);
      if (typeof res.likesCount === "number") setCount(res.likesCount);
    });
  }

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        title={isAuthenticated ? (liked ? "Beğeniyi geri al" : "Beğen") : "Beğenmek için giriş yapın"}
        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition disabled:opacity-60 ${
          liked
            ? "border-[#1B8A99] bg-[#1B8A99] text-[#F7F3EB]"
            : "border-[#6E5343]/35 bg-[#F7F3EB] text-[#6E5343] hover:border-[#1B8A99] hover:text-[#115863]"
        }`}
      >
        <Heart className={`h-3.5 w-3.5 ${liked ? "fill-current" : ""}`} />
        <span>{count} Beğeni</span>
      </button>
      {errorMsg ? <span className="text-xs text-red-700">{errorMsg}</span> : null}
    </div>
  );
}
