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

  async getVote(userId: number, postId: number): Promise<IVote> {
    const vote = await prisma.vote.findMany({
      where: { postId: postId, userId: userId },
    });
    return vote[0];
  }
  async removeVote(userId: number, postId: number): Promise<void> {
    await prisma.vote.deleteMany({ where: { postId: postId, userId: userId } });
  }
  async updateVote(vote: IVote): Promise<void> {
    await prisma.vote.updateMany({
      where: {
        userId: vote.userId,
        postId: vote.postId,
      },
      data: {
        value: vote.value,
      },
    });
  }
}
