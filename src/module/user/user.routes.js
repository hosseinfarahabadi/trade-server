import { Router } from "express";
import userController from "./user.controller.js";
import authorization from "../../common/middleware/authorization.middleware.js";
import isAdmin from "../../common/middleware/isAdmin.js";

const router = Router();

router.post("/register", userController.register);
router.post("/login", userController.login);
router.post("/logout", userController.logout);
router.get("/me", authorization, userController.getUserProfile);
router.put(
  "/change-user-role",
  authorization,
  isAdmin,
  userController.changeUserRole
);
router.get("/list", authorization, isAdmin, userController.getAllUsersList);

export default router;
