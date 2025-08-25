import { verifyToken } from "../utils/auth.utils.js";

const authorization = async (req, res, next) => {
  try {
    const token = await req.cookies.accessToken;

    if (!token) {
      throw {
        data: null,
        statusCode: 403,
        message: "Unauthorized",
      };
    }
    const tokenData = verifyToken(token);

    if (!tokenData) {
      throw {
        data: null,
        statusCode: 403,
        message: "Unauthorized",
      };
    }

    req.user = tokenData;
    next();
  } catch (error) {
    next(error);
  }
};

export default authorization;
