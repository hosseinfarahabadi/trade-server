import autoBind from "auto-bind";
import TradeService from "./trade.service.js";

class TradeController {
  #service = TradeService;

  constructor() {
    autoBind(this);
  }

  async getAllTrades(req, res, next) {
    try {
      const trades = await this.#service.getAllTrades();
      return res.status(200).json({ statusCode: 200, data: trades });
    } catch (error) {
      next(error);
    }
  }

  async getTradeById(req, res, next) {
    try {
      const trade = await this.#service.getTradeById(req.params.id);
      return res.status(200).json({ statusCode: 200, data: trade });
    } catch (error) {
      next(error);
    }
  }

  async updateTrade(req, res, next) {
    try {
      const result = await this.#service.updateTrade(req.params.id, req.body);
      return res.status(200).json({ statusCode: 200, ...result });
    } catch (error) {
      next(error);
    }
  }

  async deleteTrade(req, res, next) {
    try {
      const result = await this.#service.deleteTrade(req.params.id);
      return res.status(200).json({ statusCode: 200, ...result });
    } catch (error) {
      next(error);
    }
  }
}

export default new TradeController();
