
import { Router } from "express";

import {
  createProduct,
  getProducts,
  getProductById,
  deleteProduct,
} from "../controllers/product.controller.js";

const productRouter = Router();

productRouter.post("/", createProduct);

productRouter.get("/", getProducts);

productRouter.get("/:productId", getProductById);

productRouter.delete("/:productId", deleteProduct);

export default productRouter;
