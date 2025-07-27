export interface IVote {
  userId: number;
  postId: number;
  value: number;
}

export interface IVoteFunctionality {
  addVote(vote: IVote): Promise<void>;
  getVotes(): Promise<IVote[]>;
  getVotesForPost(postId: number): Promise<IVote[]>;
  getVote(userId: number, postId: number): Promise<IVote>;
  removeVote(userId: number, postId: number): Promise<void>;
  updateVote(vote: IVote): Promise<void>;
}
