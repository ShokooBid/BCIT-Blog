import { IPost, IPostFunctionality } from "../../Interfaces/Post";
import { prisma } from "../index";

export class DBPosts implements IPostFunctionality {
  async getAllPosts(): Promise<IPost[]> {
    const posts = await prisma.post.findMany();
    return posts;
  }
  async getPosts(n: number, sub: string | undefined): Promise<IPost[]> {
    const posts = await prisma.post.findMany({
      take: n,
      where: { subgroup: sub },
    });
    return posts;
  }
  async getPost(id: number): Promise<IPost | null> {
    const post = await prisma.post.findUnique({
      where: { id: id },
    });
    return post;
  }

  async addPost(post: IPost): Promise<IPost> {
    const newPost = await prisma.post.create({
      data: post,
    });
    return newPost;
  }

  async editPost(postId: number, changes: IPost) {
    const updatedPost = await prisma.post.update({
      where: { id: postId },
      data: changes,
    });

    return updatedPost;
  }
  async deletePost(postId: number) {
    await prisma.post.delete({ where: { id: postId } });
  }

  async getSubs() {
    const subgroups = await prisma.post.findMany({
      select: { subgroup: true },
      distinct: ["subgroup"],
    });

  return subgroups.map(post => post.subgroup).sort((a, b) => a.localeCompare(b));

  }
}
