
import { Router } from "express";

import {
  createProduct,
  getProducts,
  getProductById,
  deleteProduct,
} from "../controllers/product.controller.js";

import upload from "../middleware/upload.middleware.js";


const productRouter = Router();


productRouter.post(
  "/",
  upload.array("images", 4),
  createProduct
);

productRouter.get("/", getProducts);

productRouter.get("/:productId", getProductById);

productRouter.delete("/:productId", deleteProduct);

export default productRouter;
