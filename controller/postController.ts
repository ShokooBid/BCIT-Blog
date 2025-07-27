import {
  postService,
  userService,
  voteService,
  commentService,
} from "../DB/dbProvider";
import { IComments } from "../Interfaces/Comment";

import { DecoratedPost, IPost } from "../Interfaces/Post";
import { IVote } from "../Interfaces/Vote";

export async function getPosts(n = 5, sub: string | undefined) {
  return await postService.getPosts(n, sub);
}

export function addPost(post: IPost) {
  return postService.addPost(post);
}
export function editPost(postId: number, changes: IPost) {
  return postService.editPost(postId, changes);
}
export function deletePost(postId: number) {
  return postService.deletePost(postId);
}
export async function getPost(id: number, userId: number | undefined) {
  const post = await postService.getPost(id);
  if (post) return decoratePost(post, userId);
  else return null;
}
async function decoratePost(
  post: IPost,
  userId: number | undefined
): Promise<DecoratedPost> {
  const user = await userService.getUser(post.creator);
  if (!post.id) throw new Error("Invalid Post");

  const commentsRaw = await commentService.getComments(post.id);
  const decoratedComments = await Promise.all(
    commentsRaw.map(async (comment) => ({
      ...comment,
      creatorName: (await userService.getUser(comment.creator))?.uname || "",
    }))
  );

  const votes = await voteService.getVotesForPost(post.id);
  const totalVotes = votes.reduce((sum, vote) => sum + vote.value, 0);

  let userVote = 0;
  if (userId) {
    const vote = await voteService.getVote(userId, post.id);
    if (vote) userVote = vote.value;
  }

  const decoratePost: DecoratedPost = {
    ...post,
    creatorName: user?.uname || "",
    votes: totalVotes,
    comments: decoratedComments,
    userVote: userVote,
  };

  return decoratePost;
}

export async function addComment(comment: IComments): Promise<IComments> {
  return commentService.addComment(comment);
}

export async function getSubs() {
  return await postService.getSubs();
}
