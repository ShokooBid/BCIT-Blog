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

  async getVote(userId: number, postId: number): Promise<IVote> {
    const result = this.votes.filter(
      (vote) => vote.userId === userId && vote.postId === postId
    );
    return result[0];
  }

  async removeVote(userId: number, postId: number): Promise<void> {
    this.votes = this.votes.filter(
      (vote) => !(vote.userId === userId && vote.postId === postId)
    );
  }

  async updateVote(vote: IVote): Promise<void> {
    const index = this.votes.findIndex(
      (v) => v.userId === vote.userId && v.postId === vote.postId
    );
    if (index !== -1) {
      this.votes[index].value = vote.value;
    } else {
      this.votes.push(vote);
    }
  }
}
