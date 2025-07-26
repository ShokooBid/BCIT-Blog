import { IPost, IPostFunctionality } from "../../Interfaces/Post";

export class MemoryPosts implements IPostFunctionality {
  posts: Record<number, IPost> = {
    101: {
      id: 101,
      title: "Mochido opens its new location in Coquitlam this week",
      link: "https://dailyhive.com/vancouver/mochido-coquitlam-open",
      description:
        "New mochi donut shop, Mochido, is set to open later this week.",
      creator: 1,
      subgroup: "food",
      timestamp: new Date(1643648446955),
    },
    102: {
      id: 102,
      title: "2023 State of Databases for Serverless & Edge",
      link: "https://leerob.io/blog/backend",
      description:
        "An overview of databases that pair well with modern application and compute providers.",
      creator: 4,
      subgroup: "coding",
      timestamp: new Date(1642611742010),
    },
  };

  async getAllPosts(): Promise<IPost[]> {
    return Object.values(this.posts);
  }

  /**
   * @param {*} n how many posts to get, defaults to 5
   * @param {*} sub which sub to fetch, defaults to all subs
   */
  async getPosts(n = 5, sub = undefined) {
    let allPosts = Object.values(this.posts);
    if (sub) {
      allPosts = allPosts.filter((post) => post.subgroup === sub);
    }
    allPosts.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    return allPosts.slice(0, n);
  }

  async getPost(id: number): Promise<IPost> {
    return this.posts[id];
  }

  async addPost(post: IPost) {
    let id = Math.max(...Object.keys(this.posts).map(Number)) + 1;
    post.id = id;
    post.timestamp = new Date();

    this.posts[id] = post;
    return post;
  }

  editPost(postId: number, changes: IPost) {
    let post = this.posts[postId];
    if (changes.title) {
      post.title = changes.title;
    }
    if (changes.link) {
      post.link = changes.link;
    }
    if (changes.description) {
      post.description = changes.description;
    }
    if (changes.subgroup) {
      post.subgroup = changes.subgroup;
    }
  }

  deletePost(postId: number) {
    delete this.posts[postId];
  }

  async getSubs() {
    return Array.from(
      new Set(Object.values(this.posts).map((post) => post.subgroup))
    );
  }
}
