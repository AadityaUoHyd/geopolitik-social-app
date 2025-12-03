import React from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa6";
import {
  useLikesCount,
  useToggleLike,
  useUserLike,
} from "../../custom-hooks/useLike";
import { Session } from "@supabase/supabase-js";

type LikeButtonProps = {
  postId: string;
  userId: string | undefined;
  session: Session | null;
};

export default function LikeButton({
  postId,
  userId,
  session,
}: LikeButtonProps) {
  const { data: hasLiked } = useUserLike(userId, postId);
  const { data: likesCount } = useLikesCount(postId);
  const { mutate } = useToggleLike();

  const handleLike = () => {
    if (!session) return;

    mutate({
      userId,
      postId,
      hasLiked: !!hasLiked,
    });
  };
  return (
    <>
      {hasLiked ? (
        <button
          onClick={handleLike}
          className="text-pink-700 flex items-center gap-1 hover:text-pink-400 cursor-pointer"
        >
          <FaHeart />
          <span className="text-sm">{likesCount}</span>
        </button>
      ) : (
        <button
          onClick={handleLike}
          className="text-secondary-text flex items-center gap-1 hover:text-blue-400 cursor-pointer"
        >
          <FaRegHeart />
          <span className="text-sm">{likesCount}</span>
        </button>
      )}
    </>
  );
}
