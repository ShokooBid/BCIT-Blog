import { ICommentFunctionality, IComments } from "../../Interfaces/Comment";
import { prisma } from "../index";

export class DBComments implements ICommentFunctionality {
    
  async getComments(postId: number): Promise<IComments[]> {
    const comment = await prisma.comments.findMany({
      where: { postId: postId },
    });
    return comment;
  }

  async addComment(comment: IComments): Promise<IComments>  {
    const newComment = await prisma.comments.create({ data: comment });
    return newComment;
  }
}
