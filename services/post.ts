import { supabase } from "../lib/SupabaseClient";

export const createPost = async (
  userId: string,
  content: string | null,
  postImage: File | null
) => {
  let imageURL: null | string = null;
  let imagePath: null | string = null;

  //handle image uploaded
  if (postImage) {
    const timestamp = Date.now();
    const path = `${timestamp}_${postImage.name}`;

    const { error: imgError } = await supabase.storage
      .from("post-images")
      .upload(path, postImage);

    if (imgError) {
      console.log("PostImageUploadError:", imgError.message);
      return;
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("post-images").getPublicUrl(path);

    imageURL = publicUrl;
    imagePath = path;
  }

  //save posts
  const { error: insertError } = await supabase.from("posts").insert({
    user_id: userId,
    content: content ? content : null,
    image_url: imageURL,
    image_path: imagePath,
  });

  if (insertError) {
    console.log("PostInsertError:", insertError.message);
    return;
  }

  return true;
};

export const getPosts = async () => {
  const { error, data } = await supabase
    .from("posts")
    .select(`*,profiles(id,username,name,avatar_url)`)
    .order("created_at", { ascending: false });

  if (error) {
    console.log("fetchPostsError:", error.message);
  }

  return data;
};

export const deletePost = async (postId: string, imagePath?: string) => {
  //delete the post record
  const { error: deleteError } = await supabase
    .from("posts")
    .delete()
    .eq("id", postId);

  if (deleteError) {
    console.log("DeletePostError", deleteError.message);
    return;
  }

  if (imagePath) {
    const { error: imageError } = await supabase.storage
      .from("post-images")
      .remove([imagePath]);

      if(imageError){
        console.log("ImageDeleteError", imageError.message);        
      }
  }
};
