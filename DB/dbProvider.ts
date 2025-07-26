import { MemoryUsers } from "../DB/InMemory/users";
import { MemoryPosts } from "../DB/InMemory/posts";
import { MemoryVotes } from "../DB/InMemory/votes";
import { MemoryComments } from "../DB/InMemory/comments";
import { IUserFunctionality } from "../Interfaces/User";
import { IPostFunctionality } from "../Interfaces/Post";
import { IVoteFunctionality } from "../Interfaces/Vote";
import { ICommentFunctionality } from "../Interfaces/Comment";
import { DBUsers } from "./SqLite/users";
import { DBPosts } from "./SqLite/posts";
import { DBVotes } from "./SqLite/votes";
import { DBComments } from "./SqLite/comments";

export const userService: IUserFunctionality = new DBUsers();
export const postService: IPostFunctionality = new DBPosts();
export const voteService: IVoteFunctionality = new DBVotes();
export const commentService: ICommentFunctionality = new DBComments();

// export const userService: IUserFunctionality = new MemoryUsers();
// export const postService: IPostFunctionality = new MemoryPosts();
// export const voteService: IVoteFunctionality = new MemoryVotes();
// export const commentService: ICommentFunctionality = new MemoryComments();
