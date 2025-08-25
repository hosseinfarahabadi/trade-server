import connectDB from "./src/config/mongoose.config.js";
import app from "./src/app.js";

const main = async () => {
  await connectDB();

  const PORT = process.env.PORT;
  app.listen(PORT, () => {
    console.log(`app run on http://localhost:${PORT}`);
  });
};

main();
