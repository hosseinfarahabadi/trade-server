import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import notFound from "./common/middleware/not-found.js";
import errorHandler from "./common/middleware/error-handler.js";
import apiRoutes from "./apiRoutes.js";
import adminRoutes from "./adminRoutes.js";
import swaggerConfig from "./config/swagger.config.js";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(cookieParser("askdjlfsdf"));
dotenv.config();

app.use("/api", apiRoutes);
app.use("/admin/api", adminRoutes);
swaggerConfig(app);

notFound(app);
errorHandler(app);

export default app;
