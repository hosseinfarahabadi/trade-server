const errorHandler = (app) => {
  app.use((err, req, res, next) => {
    console.log(JSON.stringify(err));

    const status = err.statusCode ?? err.status ?? 500;

    if (err) {
      return res.status(status).json({
        statusCode: status,
        data: err?.data ?? null,
        message: err.message ?? null,
      });
    }
  });
};

export default errorHandler;
