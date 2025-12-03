import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getLikesCount, getUserLike, toggleLike } from "../services/like";

type ToggleLike = {
  userId: string | undefined;
  postId: string;
  hasLiked: boolean;
};

export const useToggleLike = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, postId, hasLiked }: ToggleLike) =>
      toggleLike({ userId, postId, hasLiked }),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["likes", variables.postId] });
      queryClient.invalidateQueries({ queryKey: ["likes-count", variables.postId] });
    },
  });
};

//function to check if user liked a post
export const useUserLike = (userId: string | undefined, postId: string) => {
    return useQuery({
        queryFn:() => getUserLike(userId,postId),
        queryKey:["likes",postId,userId],
        enabled:!!postId && !!userId
    })
};


export const useLikesCount = (postId:string) => {
    return useQuery({
        queryKey:["likes-count",postId],
        queryFn:() => getLikesCount(postId),
        enabled:!!postId
    })
}