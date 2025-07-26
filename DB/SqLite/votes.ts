import { IVote, IVoteFunctionality } from "../../Interfaces/Vote";
import { prisma } from "../index";

export class DBVotes implements IVoteFunctionality {
  async addVote(vote: IVote): Promise<void> {
    await prisma.vote.create({ data: vote });
  }
  async getVotes(): Promise<IVote[]> {
    const votes = await prisma.vote.findMany();
    return votes;
  }
  async getVotesForPost(postId: number): Promise<IVote[]> {
    const votes = await prisma.vote.findMany({ where: { postId: postId } });
    return votes;
  }
}
