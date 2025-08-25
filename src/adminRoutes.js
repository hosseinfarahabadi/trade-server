import { Router } from "express";

import userRoutes from "./module/user/user.routes.js";
import tradeAdminRoutes from "./module/trade/admin/trade.routes.js";

const router = Router();

router.use("/user", userRoutes);
router.use("/trade", tradeAdminRoutes);

export default router;
