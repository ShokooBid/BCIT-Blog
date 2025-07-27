import { voteService } from "../DB/dbProvider";

import { IVote } from "../Interfaces/Vote";

export async function addVote(vote: IVote) {
  voteService.addVote(vote);
}

export async function getVote(
  userId: number,
  postId: number
): Promise<IVote> {
  return voteService.getVote(userId, postId);
}
export async function removeVote(
  userId: number,
  postId: number
): Promise<void> {
  return voteService.removeVote(userId, postId);
}
export async function updateVote(vote: IVote): Promise<void> {
  return voteService.updateVote(vote);
}
