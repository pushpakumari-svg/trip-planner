import User from "../models/user"

export const create = async(data) => {
  const result = User.create(data)

  return result;
}