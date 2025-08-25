import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const swaggerConfig = (app) => {
  const swaggerDocument = swaggerJSDoc({
    swaggerDefinition: {
      info: {
        title: "trade backend",
        description: "trade backend",
        version: "1.0.0",
      },
      openapi: "3.0.0",
    },
    apis: [process.cwd() + "/src/modules/**/*.swagger.js"],
  });
  const swagger = swaggerUi.setup(swaggerDocument, {});
  app.use("/api-docs", swaggerUi.serve, swagger);
};

export default swaggerConfig;
