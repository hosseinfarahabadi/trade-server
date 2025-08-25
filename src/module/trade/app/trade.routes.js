import { Router } from "express";
import TradeController from "./trade.controller.js";
import authorization from "../../../common/middleware/authorization.middleware.js";

const router = Router();

router.use(authorization);

// فقط تریدهای همین یوزر
router.get("/", TradeController.getUserTrades);
router.post("/", TradeController.createTrade);
router.get("/:id", TradeController.getUserTradeById);
router.put("/:id", TradeController.updateUserTrade);
router.delete("/:id", TradeController.deleteUserTrade);

export default router;
