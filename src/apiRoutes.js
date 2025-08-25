import { Router } from "express";
import userRoutes from "./module/user/user.routes.js";
import tradeUserRoutes from "./module/trade/app/trade.routes.js";

const router = Router();

router.use("/user", userRoutes);
router.use("/trade", tradeUserRoutes); // برای یوزرها

export default router;
