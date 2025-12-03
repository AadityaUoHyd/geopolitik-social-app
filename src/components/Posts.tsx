"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BsThreeDots } from "react-icons/bs";
import { useGetPosts } from "../../custom-hooks/usePost";
import { Post } from "../../types/types";
import moment from "moment";
import PostActions from "./PostActions";
import LoadingSpinner from "./LoadingSpinner";

export default function Posts() {

  const { isLoading, isError, error, data: posts } = useGetPosts();

  if (isLoading) return <LoadingSpinner isLoading={true} />;
  if (isError) return <h1 className="text-2xl text-white">{error.message}</h1>;
  return (
    <div>
      {posts?.map((post: Post) => {
        return (
          <div
            key={post.id}
            className="px-4 py-2 flex gap-3 border-b border-border"
          >
            <Image
              src={post.profiles.avatar_url}
              alt="profile-pic"
              width={100}
              height={100}
              className="w-10 h-10 object-cover rounded-full shrink-0"
            />
            <div className="w-full">
              <div className="flex justify-between">
                <div className="flex gap-1 items-center text-sm">
                  <span className="text-white font-bold">
                    {post.profiles.name}
                  </span>
                  <span className="text-secondary-text">
                    @{post.profiles.username}
                  </span>
                  <span className="text-secondary-text">
                    {moment(post.created_at).fromNow()}
                  </span>
                </div>
                <BsThreeDots className="text-secondary-text" />
              </div>
              {post.content && (
                <Link
                  href={`/home/post/${post.id}`}
                  className="text-white my-2 block"
                >
                  {post.content}
                </Link>
              )}
              {post.image_url && (
                <Link href={`/home/post/${post.id}`}>
                  <Image
                    src={post.image_url}
                    alt="post-image"
                    width={1800}
                    height={1800}
                    className="h-70 md:h-130 w-full rounded-lg border border-border object-cover"
                  />
                </Link>
              )}
              <PostActions
                creatorId={post.profiles.id}
                postId={post.id}
                imagePath={post.image_Path}
                isPostPostViewPage={false}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
