import express, { Request, Response } from "express";
import * as database from "../controller/postController";
import * as voteController from "../controller/voteController";

const router = express.Router();
import { ensureAuthenticated } from "../middleware/checkAuth";
import { IPost } from "../Interfaces/Post";
import { cp } from "fs";
import { IComments } from "../Interfaces/Comment";
import { IVote } from "../Interfaces/Vote";

router.get("/", async (req, res) => {
  const posts = await database.getPosts(20, undefined);
  const user = await req.user;
  res.render("posts", { posts, user });
});

router.get("/create", ensureAuthenticated, (req, res) => {
  res.render("createPosts");
});

router.post(
  "/create",
  ensureAuthenticated,
  async (req: Request, res: Response) => {
    const { title, description, link, subgroup } = req.body;
    if (!req.user) throw new Error("Invalid User");

    const newPost: IPost = {
      title,
      description,
      link,
      subgroup,
      creator: req.user.id,
      timestamp: new Date(),
    };

    await database.addPost(newPost);
    res.redirect("/posts");
  }
);

router.get("/show/:postid", async (req: Request, res: Response) => {
  let userId: number | undefined;
  if (req.user) userId = req.user.id;

  const postId = parseInt(req.params.postid);
  const decoratedPost = await database.getPost(postId, userId);
  const user = req.user;

  res.render("individualPost", { post: decoratedPost, user });
});

router.get(
  "/edit/:postid",
  ensureAuthenticated,
  async (req: Request, res: Response) => {
    let userId: number | undefined;
    if (req.user) userId = req.user.id;

    const postId = parseInt(req.params.postid);
    const post = await database.getPost(postId, userId);

    res.render("editPost", { post });
  }
);

router.post(
  "/edit/:postid",
  ensureAuthenticated,
  async (req: Request, res: Response) => {
    const { id, title, description, link, subgroup } = req.body;
    if (!req.user) throw new Error("Invalid User");

    const Post: IPost = {
      title,
      description,
      link,
      subgroup,
      creator: req.user.id,
      timestamp: new Date(),
    };

    await database.editPost(parseInt(id), Post);
    res.redirect("/posts");
  }
);

router.get(
  "/deleteconfirm/:postid",
  ensureAuthenticated,
  async (req: Request, res: Response) => {
    const postId = parseInt(req.params.postid);
    res.render("confirmDelete", { postId });
  }
);

router.post(
  "/delete/:postid",
  ensureAuthenticated,
  async (req: Request, res: Response) => {
    const postId = parseInt(req.params.postid);
    await database.deletePost(postId);
    res.redirect("/posts");
  }
);

router.post(
  "/comment-create/:postid",
  ensureAuthenticated,
  async (req: Request, res: Response) => {
    if (!req.user) throw new Error("Invalid User");

    const { description } = req.body;
    const postId = parseInt(req.params.postid);
    const creator = req.user.id;

    const comment: IComments = {
      postId,
      creator,
      description,
      timestamp: new Date(),
    };
    database.addComment(comment);

    res.redirect("/posts/show/" + postId);
  }
);

router.post(
  "/vote/:postid",
  ensureAuthenticated,
  async (req: Request, res: Response) => {
    if (!req.user) throw new Error("Invalid User");

    const value = Number(req.body.value);
    const postId = parseInt(req.params.postid);
    const userId = req.user.id;

    const existingVote = await voteController.getVote(userId, postId);

    if (existingVote) {
      if (existingVote.value === value) {
        await voteController.removeVote(userId, postId);
      } else {
        await voteController.updateVote({ userId, postId, value });
      }
    } else {
      await voteController.addVote({ userId, postId, value });
    }

    res.redirect("/posts/show/" + postId);
  }
);

export default router;
