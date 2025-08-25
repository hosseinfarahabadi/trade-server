import autoBind from "auto-bind";
import tradeRepository from "../trade.repository.js";
import { TradeMessage } from "../trade.message.js";

class TradeAdminService {
  constructor() {
    autoBind(this);
  }

  async getAllTrades() {
    return await tradeRepository.findAllTrades();
  }

  async getTradeById(id) {
    const trade = await tradeRepository.findById(id);
    if (!trade) {
      throw {
        data: null,
        message: TradeMessage.notFound,
        statusCode: 404,
      };
    }
    return trade;
  }

  async updateTrade(id, updateDTO) {
    const trade = await tradeRepository.updateTrade(id, updateDTO);
    if (!trade) {
      throw {
        data: null,
        message: TradeMessage.notFound,
        statusCode: 404,
      };
    }
    return {
      data: trade,
      message: TradeMessage.update,
    };
  }

  async deleteTrade(id) {
    const trade = await tradeRepository.deleteTrade(id);
    if (!trade) {
      throw {
        data: null,
        message: TradeMessage.notFound,
        statusCode: 404,
      };
    }
    return {
      data: null,
      message: TradeMessage.delete,
    };
  }
}

export default new TradeAdminService();
