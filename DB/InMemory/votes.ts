import { IVote, IVoteFunctionality } from "../../Interfaces/Vote";

export class MemoryVotes implements IVoteFunctionality {
  votes: IVote[] = [
    { userId: 2, postId: 101, value: +1 },
    { userId: 3, postId: 101, value: +1 },
    { userId: 4, postId: 101, value: +1 },
    { userId: 3, postId: 102, value: -1 },
  ];
  async addVote(vote: IVote): Promise<void> {
    this.votes.push(vote);
  }
  async getVotes(): Promise<IVote[]> {
    return this.votes;
  }
  async getVotesForPost(postId: number): Promise<IVote[]> {
    return this.votes.filter((vote) => vote.postId === postId);
  }
}
