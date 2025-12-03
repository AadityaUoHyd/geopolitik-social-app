import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createComment,
  deleteComment,
  getComments,
  getCommentsCount,
} from "../services/comment";

export const useCreateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      userId,
      postId,
      content,
    }: {
      userId: string;
      postId: string;
      content: string;
    }) => createComment(userId, postId, content),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["comments", variables.postId],
      });
      queryClient.invalidateQueries({
        queryKey: ["comments-count", variables.postId],
      });
    },
  });
};

export const useGetComments = (postId: string) => {
  return useQuery({
    queryFn: () => getComments(postId),
    queryKey: ["comments", postId],
    enabled: !!postId,
  });
};

export const useDeleteComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      postId,
      commentId,
    }: {
      postId: string;
      commentId: string;
    }) => deleteComment(commentId),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["comments", variables.postId],
      });
      queryClient.invalidateQueries({
        queryKey: ["comments-count", variables.postId],
      });
    },
  });
};

export const useCommentsCount = (postId: string) => {
  return useQuery({
    queryFn: () => getCommentsCount(postId),
    queryKey: ["comments-count", postId],
    enabled: !!postId,
  });
};
