const express = require("express");
const asyncHandler = require("../middleware/asyncHandler");
const {
  createProduct,
  deleteProduct,
  findProductById,
  getAllProducts,
  replaceProduct,
  updateProduct,
  validateNewProduct,
  validateProductUpdates,
} = require("../models/Product");
const createError = require("../utils/createError");

const router = express.Router();

router.get("/", asyncHandler(async (req, res) => {
  const { name, sort } = req.query;
  let results = await getAllProducts();

  if (name) {
    results = results.filter((product) =>
      product.name.toLowerCase().includes(String(name).toLowerCase())
    );
  }

  if (sort === "price") {
    results.sort((a, b) => a.price - b.price);
  }

  if (sort === "-price") {
    results.sort((a, b) => b.price - a.price);
  }

  res.status(200).json({
    count: results.length,
    products: results,
  });
}));

router.get("/:id", asyncHandler(async (req, res, next) => {
  const product = await findProductById(req.params.id);

  if (!product) {
    return next(createError(404, `Product with id ${req.params.id} was not found.`));
  }

  res.status(200).json(product);
}));

router.post("/", asyncHandler(async (req, res, next) => {
  const body = req.body || {};
  const validationError = validateNewProduct(body);

  if (validationError) {
    return next(createError(400, validationError));
  }

  const newProduct = await createProduct(body);

  res.status(201).json(newProduct);
}));

router.patch("/:id", asyncHandler(async (req, res, next) => {
  const product = await findProductById(req.params.id);

  if (!product) {
    return next(createError(404, `Product with id ${req.params.id} was not found.`));
  }

  const body = req.body || {};
  const validationError = validateProductUpdates(body);

  if (validationError) {
    return next(createError(400, validationError));
  }

  const updatedProduct = await updateProduct(req.params.id, body);

  res.status(200).json(updatedProduct);
}));

router.put("/:id", asyncHandler(async (req, res, next) => {
  const body = req.body || {};
  const validationError = validateNewProduct(body);

  if (validationError) {
    return next(createError(400, validationError));
  }

  const updatedProduct = await replaceProduct(req.params.id, body);

  if (!updatedProduct) {
    return next(createError(404, `Product with id ${req.params.id} was not found.`));
  }

  res.status(200).json(updatedProduct);
}));

router.delete("/:id", asyncHandler(async (req, res, next) => {
  const deletedProduct = await deleteProduct(req.params.id);

  if (!deletedProduct) {
    return next(createError(404, `Product with id ${req.params.id} was not found.`));
  }

  res.status(200).json({
    message: "Product deleted successfully.",
    product: deletedProduct,
  });
}));

module.exports = router;
