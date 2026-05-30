function errorHandler(err, req, res, next) {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({
      error: {
        message: "Request body must be valid JSON.",
      },
    });
  }

  const status = err.status || 500;

  res.status(status).json({
    error: {
      message: err.message || "Something went wrong on the server.",
    },
  });
}

module.exports = errorHandler;
