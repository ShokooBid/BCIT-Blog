import {  IUserFunctionality } from "../../Interfaces/User";

const users: Record<number, Express.User> = {
  1: {
    id: 1,
    uname: "alice",
    password: "alpha",
  },
  2: {
    id: 2,
    uname: "theo",
    password: "123",
  },
  3: {
    id: 3,
    uname: "prime",
    password: "123",
  },
  4: {
    id: 4,
    uname: "leerob",
    password: "123",
  },
};

export class MemoryUsers implements IUserFunctionality {
  async getUsers():  Promise<Express.User[]> {
    return Object.values(users);
  }

  async getUser(id: number): Promise<Express.User> {
    return users[id];
  }

  async getUserByUsername(uname: string): Promise<Express.User> {
    return this.getUser(
      Object.values(users).filter((user) => user.uname === uname)[0].id
    );
  }
}
