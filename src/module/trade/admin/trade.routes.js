import { Router } from "express";
import TradeController from "./trade.controller.js";
import authorization from "../../../common/middleware/authorization.middleware.js";
import isAdmin from "../../../common/middleware/isAdmin.js";

const router = Router();

router.use(authorization, isAdmin);

// فقط ادمین همه تریدها رو ببینه
router.get("/", TradeController.getAllTrades);
router.get("/:id", TradeController.getTradeById);
router.put("/:id", TradeController.updateTrade);
router.delete("/:id", TradeController.deleteTrade);

export default router;
