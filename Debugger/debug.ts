import { userService,postService,commentService,voteService } from "../DB/dbProvider";

export function debug() {
  console.log("==== DB DEBUGING ====");
  console.log("users", userService.getUsers);
  console.log("posts", postService.getAllPosts());
  console.log("votes", voteService.getVotes());
  console.log("==== DB DEBUGING ====");
}
