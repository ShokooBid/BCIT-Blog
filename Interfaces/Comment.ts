export interface IComments {
  id?: number;
  postId: number;
  creator: number;
  description: string;
  timestamp: Date;
}

export interface ICommentFunctionality {
  getComments(postId: number):  Promise<IComments[]>;
  addComment(comment: IComments): Promise<IComments>;
}
