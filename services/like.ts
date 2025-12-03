import { supabase } from "../lib/SupabaseClient";

type ToggleLike = {
  userId: string | undefined;
  postId: string;
  hasLiked: boolean;
};

export const toggleLike = async ({ userId, postId, hasLiked }: ToggleLike) => {
  if (hasLiked) {
    const { error } = await supabase
      .from("likes")
      .delete()
      .eq("post_id", postId)
      .eq("user_id", userId);

    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from("likes").insert({
      post_id: postId,
      user_id: userId,
    });

    if (error) throw new Error(error.message);
  }
};

export const getUserLike = async (
  userId: string | undefined,
  postId: string
) => {
  const { data, error } = await supabase
    .from("likes")
    .select("*")
    .eq("user_id", userId)
    .eq("post_id", postId)
    .maybeSingle();

  if (error) throw new Error(error.message);

  return !!data;
};

export const getLikesCount = async (postId:string) => {
    const {count,error} = await supabase.from("likes").select("id",{head:true,count:"exact"}).eq("post_id",postId);

    if (error) throw new Error(error.message);

    return count ?? 0;
}
