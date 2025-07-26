import { ICommentFunctionality, IComments } from "../../Interfaces/Comment";

export class MemoryComments implements ICommentFunctionality {
  comments: Record<number, IComments> = {
    9001: {
      id: 9001,
      postId: 102,
      creator: 1,
      description: "Actually I learned a lot :pepega:",
      timestamp: new Date(1642691742010),
    },
  };

  async getComments(postId: number): Promise<IComments[]> {
    return Object.values(this.comments).filter((cm) => cm.postId === postId);
  }

  async addComment(comment: IComments): Promise<IComments> {
    let id = Math.max(...Object.keys(this.comments).map(Number)) + 1;
    comment.id = id;
    comment.timestamp = new Date();

    this.comments[id] = comment;
    return comment;
  }
}
