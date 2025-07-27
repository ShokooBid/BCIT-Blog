import { IComments } from "./Comment";

export interface IPost {
  id?: number;
  title: string;
  link: string;
  description: string;
  creator: number;
  subgroup: string;
  timestamp: Date;
}

export interface DecoratedPost extends IPost {
  creatorName: string;
  comments: Array<IComments & { creatorName: string }>;
  votes: number;
  userVote: number;
}

export interface IPostFunctionality {
  getAllPosts(): Promise<IPost[]>;
  getPosts(n: number, sub: string | undefined): Promise<IPost[]>;
  getPost(id: number): Promise<IPost | null>;
  addPost(post: IPost): Promise<IPost>;
  editPost(postId: number, changes: IPost): any;
  deletePost(postId: number): any;
  getSubs(): Promise<string[]>;
}
