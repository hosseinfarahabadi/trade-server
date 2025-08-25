import autoBind from "auto-bind";
import TradeService from "./trade.service.js";

class TradeController {
  #service = TradeService;

  constructor() {
    autoBind(this);
  }

  async createTrade(req, res, next) {
    try {
      const result = await this.#service.createTrade({
        ...req.body,
        userId: req.user._id,
      });
      return res.status(201).json({ statusCode: 201, ...result });
    } catch (error) {
      next(error);
    }
  }

  async getUserTrades(req, res, next) {
    try {
      const trades = await this.#service.getUserTrades(req.user._id);
      return res.status(200).json({ statusCode: 200, data: trades });
    } catch (error) {
      next(error);
    }
  }

  async getUserTradeById(req, res, next) {
    try {
      const trade = await this.#service.getUserTradeById(
        req.params.id,
        req.user._id
      );
      return res.status(200).json({ statusCode: 200, data: trade });
    } catch (error) {
      next(error);
    }
  }

  async updateUserTrade(req, res, next) {
    try {
      const result = await this.#service.updateUserTrade(
        req.params.id,
        req.body,
        req.user._id
      );
      return res.status(200).json({ statusCode: 200, ...result });
    } catch (error) {
      next(error);
    }
  }

  async deleteUserTrade(req, res, next) {
    try {
      const result = await this.#service.deleteUserTrade(
        req.params.id,
        req.user._id
      );
      return res.status(200).json({ statusCode: 200, ...result });
    } catch (error) {
      next(error);
    }
  }
}

export default new TradeController();
