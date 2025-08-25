import autoBind from "auto-bind";
import UserService from "./user.service.js";
import { UserMessage } from "./user.message.js";

class UserController {
  #service = UserService;

  constructor() {
    autoBind(this);
  }

  async register(req, res, next) {
    try {
      const { email, password } = req.body;

      const token = await this.#service.register({
        email,
        password,
        role: "admin",
      });

      return res
        .status(201)
        .cookie("accessToken", token, {
          httpOnly: process.env.NODE_ENV === "development" ? false : true,
          secure: process.env.NODE_ENV === "development" ? false : true,
          expireIn: 24 * 60 * 60 * 1000,
          sameSite: "strict",
        })
        .json({
          statusCode: res.statusCode,
          data: {
            accessToken: token,
          },
          message: UserMessage.register,
        });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      const token = await this.#service.login({ email, password });
      return res
        .status(200)
        .cookie("accessToken", token, {
          httpOnly: process.env.NODE_ENV === "development" ? false : true,
          secure: process.env.NODE_ENV === "development" ? false : true,
          expireIn: 24 * 60 * 60 * 1000,
          sameSite: "strict",
        })
        .json({
          statusCode: res.statusCode,
          data: {
            accessToken: token,
          },
          message: UserMessage.login,
        });
    } catch (error) {
      next(error);
    }
  }

  async getUserProfile(req, res, next) {
    const userData = await this.#service.getUserProfile(req.user);
    try {
      return res.status(200).json({
        statusCode: res.statusCode,
        data: userData,
      });
    } catch (error) {
      next(error);
    }
  }

  async logout(req, res, next) {
    try {
      this.#service.logout(res);

      return res.status(200).json({
        statusCode: res.statusCode,
        message: UserMessage.logout,
      });
    } catch (error) {
      next(error);
    }
  }

  async changeUserRole(req, res, next) {
    try {
      const { email, role } = req.body;

      const data = this.#service.changeUserRole({ email, role });

      return res.status(200).json({
        statusCode: res.statusCode,
        message: `سطح دسترسی کاربر ${email} تغییر پیدا کرد`,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllUsersList(req, res, next) {
    try {
      const users = await this.#service.getAllUsersList();

      return res.status(200).json({
        data: users,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();
