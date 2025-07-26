import {userService} from "../DB/dbProvider"

export const getUserByEmailIdAndPassword = async (
  uname: string,
  password: string,
 
) => {

  let user =await  userService.getUserByUsername(uname);
  if (user) {
    if (user.password === password) {
      return user;
    } else {
      return null;
    }
  }
};

export const getUserById = async (id: number) => {
  let user = userService.getUser(id);
  if (user) {
    return user;
  }
 };
