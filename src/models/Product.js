let products = [
  {
    id: "1",
    name: "Keyboard",
    price: 49.99,
    quantity: 1,
  },
  {
    id: "2",
    name: "Mouse",
    price: 24.99,
    quantity: 2,
  },
];

function generateProductId() {
  return `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

async function getAllProducts() {
  return [...products];
}

async function findProductById(id) {
  return products.find((product) => product.id === id);
}

async function createProduct(body) {
  const newProduct = {
    id: generateProductId(),
    name: body.name.trim(),
    price: body.price,
    quantity: body.quantity ?? 1,
  };

  products.push(newProduct);
  return newProduct;
}

async function updateProduct(id, body) {
  const product = products.find((product) => product.id === id);

  if (!product) {
    return null;
  }

  if (body.name !== undefined) {
    product.name = body.name.trim();
  }

  if (body.price !== undefined) {
    product.price = body.price;
  }

  if (body.quantity !== undefined) {
    product.quantity = body.quantity;
  }

  return product;
}

async function replaceProduct(id, body) {
  const productIndex = products.findIndex((product) => product.id === id);

  if (productIndex === -1) {
    return null;
  }

  const updatedProduct = {
    id,
    name: body.name.trim(),
    price: body.price,
    quantity: body.quantity ?? 1,
  };

  products[productIndex] = updatedProduct;
  return updatedProduct;
}

async function deleteProduct(id) {
  const productIndex = products.findIndex((product) => product.id === id);

  if (productIndex === -1) {
    return null;
  }

  const [deletedProduct] = products.splice(productIndex, 1);
  return deletedProduct;
}

function validateNewProduct(body = {}) {
  const { name, price, quantity } = body;

  if (typeof name !== "string" || name.trim() === "") {
    return "Product name is required and must be a non-empty string.";
  }

  if (typeof price !== "number" || Number.isNaN(price) || price < 0) {
    return "Product price is required and must be a number greater than or equal to 0.";
  }

  if (
    quantity !== undefined &&
    (typeof quantity !== "number" || Number.isNaN(quantity) || quantity < 0)
  ) {
    return "Product quantity must be a number greater than or equal to 0.";
  }

  return null;
}

function validateProductUpdates(body = {}) {
  const allowedFields = ["name", "price", "quantity"];
  const updateKeys = Object.keys(body);

  if (updateKeys.length === 0) {
    return "At least one product field is required to update.";
  }

  const hasUnknownField = updateKeys.some((key) => !allowedFields.includes(key));
  if (hasUnknownField) {
    return "Only name, price, and quantity can be updated.";
  }

  if (
    body.name !== undefined &&
    (typeof body.name !== "string" || body.name.trim() === "")
  ) {
    return "Product name must be a non-empty string.";
  }

  if (
    body.price !== undefined &&
    (typeof body.price !== "number" || Number.isNaN(body.price) || body.price < 0)
  ) {
    return "Product price must be a number greater than or equal to 0.";
  }

  if (
    body.quantity !== undefined &&
    (typeof body.quantity !== "number" ||
      Number.isNaN(body.quantity) ||
      body.quantity < 0)
  ) {
    return "Product quantity must be a number greater than or equal to 0.";
  }

  return null;
}

module.exports = {
  createProduct,
  deleteProduct,
  findProductById,
  getAllProducts,
  replaceProduct,
  updateProduct,
  validateNewProduct,
  validateProductUpdates,
};
