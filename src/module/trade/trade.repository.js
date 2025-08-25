import TradeModel from "./trade.model.js";

class TradeRepository {
  async createTrade(tradeDTO) {
    return await TradeModel.create(tradeDTO);
  }

  async findAllTrades() {
    return await TradeModel.find();
  }
  async findAllTradesByUser(userId) {
    return TradeModel.find({ userId });
  }
  async findById(id) {
    return await TradeModel.findById(id);
  }

  async updateTrade(id, updateDTO) {
    return await TradeModel.findByIdAndUpdate(id, updateDTO, {
      new: true,
      runValidators: true,
    });
  }

  async deleteTrade(id) {
    return await TradeModel.findByIdAndDelete(id);
  }
}

export default new TradeRepository();
