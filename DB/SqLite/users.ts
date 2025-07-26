import {  IUserFunctionality } from "../../Interfaces/User";
import { prisma } from "../index";

export class DBUsers implements IUserFunctionality {
  async getUsers(): Promise<Express.User[]> {
    const users: Express.User[] = await prisma.user.findMany();

    return users;
  }
  async getUser(id: number): Promise<Express.User> {
    const user = await prisma.user.findUnique({
      where: { id: id },
    });
    if (!user) throw new Error("User not found");
    return user;
  }
  async getUserByUsername(uname: string): Promise<Express.User> {
    const user = await prisma.user.findFirst({
      where: {
        uname: uname,
      },
    });
    if (!user) throw new Error("User not found");
    return user;
  }
}
