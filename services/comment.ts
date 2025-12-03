import { supabase } from "../lib/SupabaseClient";

export const createComment = async (
  userId: string,
  postId: string,
  content: string
) => {
  const { error: insertError } = await supabase.from("comments").insert({
    user_id: userId,
    post_id: postId,
    content,
  });

  if (insertError) {
    console.log("commentInsertError:", insertError.message);
    return;
  }

  return true;
};

export const getComments = async (postId: string) => {
  const { data, error } = await supabase
    .from("comments")
    .select("*,profiles (id,name,username,avatar_url)")
    .eq("post_id", postId)
    .order("created_at", { ascending: false });

  if (error) {
    console.log("fetchCommentsError:", error.message);
    return;
  }

  return data ?? [];
};

export const deleteComment = async (commentId: string) => {
  const { error } = await supabase
    .from("comments")
    .delete()
    .eq("id", commentId);

  if (error) {
    throw new Error(error.message);
  }
};

export const getCommentsCount = async (postId: string) => {
  const {error,count} = await supabase
    .from("comments")
    .select("id", { head: true, count: "exact" })
    .eq("post_id", postId);

    if(error){
        console.log("commentsCountError:",error.message);
    }

    return count ?? 0;
};
