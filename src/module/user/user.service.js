import autoBind from "auto-bind";
import UserModel from "./user.model.js";
import { UserMessage } from "./user.message.js";
import {
  generateToken,
  hashPassword,
  verifyPassword,
} from "../../common/utils/auth.utils.js";
import userRepository from "./user.repository.js";

class UserService {
  #model = UserModel;

  constructor() {
    autoBind(this);
  }

  async register(userDTO) {
    const isUserExist = await userRepository.findByEmail(userDTO.email);
    if (isUserExist) {
      throw {
        data: null,
        message: UserMessage.duplicate,
        statusCode: 400,
      };
    }

    userDTO.password = hashPassword(userDTO.password);

    const user = await userRepository.createUser(userDTO);

    const token = generateToken({ _id: user._id });

    return token;
  }
  async login(userDTO) {
    const user = await userRepository.findByEmail(userDTO.email);
    if (!user) {
      throw {
        data: null,
        message: UserMessage.notFound,
        statusCode: 400,
      };
    }
    if (!verifyPassword(userDTO.password, user.password)) {
      throw {
        data: null,
        message: UserMessage.notFound,
        statusCode: 400,
      };
    }
    return generateToken({ _id: user._id });
  }

  async getUserProfile(userData) {
    const myAccountData = await this.#model.findById(userData._id);
    return myAccountData;
  }

  async logout(res) {
    return res.clearCookie("accessToken");
  }

  async changeUserRole(userDTO) {
    const user = await this.#model.findOne({ email: userDTO.email });
    if (!user) {
      throw {
        data: null,
        statusCode: 404,
        message: UserMessage.notFound,
      };
    }
    user.role = userDTO.role;
    user.save();

    return user;
  }

  async getAllUsersList() {
    return await this.#model.find({});
  }
}

export default new UserService();
