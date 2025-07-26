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
export async function getPost(id: number) {
  const post = await postService.getPost(id);
  if (post) return decoratePost(post);
  else return null;
}
async function decoratePost(post: IPost): Promise<DecoratedPost> {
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

  const decoratePost: DecoratedPost = {
    ...post,
    creatorName: user?.uname || "",
    votes: totalVotes,
    comments: decoratedComments,
  };

  return decoratePost;
}

export async function addComment(comment: IComments): Promise<IComments> {
  return commentService.addComment(comment);
}

export async function addVote(vote: IVote) {
  voteService.addVote(vote);
}

export async function getSubs() {
  return await postService.getSubs();
}
