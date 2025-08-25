import autoBind from "auto-bind";
import tradeRepository from "../trade.repository.js";
import { TradeMessage } from "../trade.message.js";

class TradeUserService {
  constructor() {
    autoBind(this);
  }

  async createTrade(tradeDTO) {
    const trade = await tradeRepository.createTrade(tradeDTO);
    return {
      data: trade,
      message: TradeMessage.create,
    };
  }

  async getUserTrades(userId) {
    return await tradeRepository.findAllTradesByUser(userId);
  }

  async getUserTradeById(id, userId) {
    const trade = await tradeRepository.findById(id);
    if (!trade || trade.userId.toString() !== userId.toString()) {
      throw {
        data: null,
        message: TradeMessage.notFound,
        statusCode: 404,
      };
    }
    return trade;
  }

  async updateUserTrade(id, updateDTO, userId) {
    const trade = await tradeRepository.findById(id);
    if (!trade || trade.userId.toString() !== userId.toString()) {
      throw {
        data: null,
        message: TradeMessage.notFound,
        statusCode: 404,
      };
    }
    const updated = await tradeRepository.updateTrade(id, updateDTO);
    return {
      data: updated,
      message: TradeMessage.update,
    };
  }

  async deleteUserTrade(id, userId) {
    const trade = await tradeRepository.findById(id);
    if (!trade || trade.userId.toString() !== userId.toString()) {
      throw {
        data: null,
        message: TradeMessage.notFound,
        statusCode: 404,
      };
    }
    await tradeRepository.deleteTrade(id);
    return {
      data: null,
      message: TradeMessage.delete,
    };
  }
}

export default new TradeUserService();
