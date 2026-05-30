require("dotenv").config({ quiet: true });

const express = require("express");
const errorHandler = require("./src/middleware/errorHandler");
const notFound = require("./src/middleware/notFound");
const requestLogger = require("./src/middleware/requestLogger");
const productsRouter = require("./src/routes/products");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(requestLogger);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Shopping cart products API is running.",
    routes: ["/products", "/products/:id"],
  });
});

app.use("/products", productsRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
