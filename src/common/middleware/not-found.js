const notFound = (app) => {
  app.use((req, res, next) => {
    return res.json({
      data: null,
      message: "route not found",
    });
  });
};

export default notFound;
