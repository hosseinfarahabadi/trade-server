import mongoose from "mongoose";

const connectDB = async () => {
  const MONGO_URI = process.env.MONGO_URI;
  try {
    await mongoose.connect(MONGO_URI);
    console.log("we connected to db");
  } catch (error) {
    console.log(error);
    console.log("can not to connected to db");
  }
};

export default connectDB;
