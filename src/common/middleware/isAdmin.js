import UserModel from "../../module/user/user.model.js";

const isAdmin = async (req, res, next) => {
  try {
    const user = await UserModel.findById(req.user._id);

    if (!user) {
      throw {
        data: null,
        statusCode: 404,
        message: "این کاربر وجود ندارد",
      };
    }
    if (user.role !== "admin") {
      throw {
        data: null,
        statusCode: 403,
        message: "دسترسی به این بخش محدود است",
      };
    }

    next();
  } catch (error) {
    next(error);
  }
};

export default isAdmin;
