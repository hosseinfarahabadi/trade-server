import UserModel from "./user.model.js";

const findByEmail = (email) => {
  return UserModel.findOne({ email });
};

const createUser = (data) => {
  return UserModel.create(data);
};

export default {
  findByEmail,
  createUser,
};
