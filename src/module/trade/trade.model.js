import { Schema, model } from "mongoose";

const tradeSchema = new Schema({
  userId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: [true, "فیلد نام الزامی است"],
    unique: false,
  },
  result: {
    type: String,
    required: [true, "فیلد نتیجه الزامی است"],
    enum: {
      values: ["win", "lose"],
      message: "مقدار نتیجه باید فقط 'win' یا 'lose' باشد",
    },
  },
  risk_to_reward: {
    type: Number,
    required: [true, "فیلد نسبت ریسک به ریوارد الزامی است"],
  },
  buy_sell: {
    type: String,
    enum: {
      values: ["buy", "sell"],
      message: "مقدار buy_sell باید 'buy' یا 'sell' باشد",
    },
    required: false,
  },
  entry_price: {
    type: Number,
    required: false,
  },
  take_profit: {
    type: Number,
    required: false,
  },
  stop: {
    type: Number,
    required: false,
  },
  volume: {
    type: Number,
    required: false,
  },
  sign: {
    type: String,
    required: false,
  },
});

const TradeModel = model("trade", tradeSchema);

export default TradeModel;
