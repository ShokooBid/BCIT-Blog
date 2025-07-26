
declare global {
  namespace Express {
    interface User {
      id: number;
      uname: string;
      password?: string;
    }
  }
}

export interface IUserFunctionality {
  getUsers(): Promise<Express.User[] | null>;
  getUser(id: number): Promise<Express.User>;
  getUserByUsername(uname: string): Promise<Express.User>;
}
