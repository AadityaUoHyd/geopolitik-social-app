export type Post = {
  id: string;
  user_id: string;
  content: string;
  image_url: string;
  created_at: string;
  image_Path: string;
  profiles: {
    id: string;
    avatar_url: string;
    name: string;
    username: string;
  };
};

export type Comment = {
  id:string,
  user_id:string,
  post_id:string,
  content:string,
  created_at:string,
   profiles: {
    id: string;
    avatar_url: string;
    name: string;
    username: string;
  };
}
