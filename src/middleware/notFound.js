const createError = require("../utils/createError");

function notFound(req, res, next) {
  next(createError(404, `Route ${req.method} ${req.originalUrl} was not found.`));
}

module.exports = notFound;
