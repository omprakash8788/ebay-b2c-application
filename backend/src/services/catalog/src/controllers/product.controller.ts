
import type { Request, Response } from "express";

// import { sequelize } from "../config/database.js";

import Product from "../models/Product.js";
import ProductImage from "../models/ProductImage.js";
import ProductSize from "../models/ProductSize.js";
import sequelize from "../config/database.js";

// Keep the accepted request shape explicit.
interface CreateProductBody {
  name: string;
  description: string;
  price: number;
  category: string;
  subCategory: string;
  sizes: string[];
  bestSeller?: boolean;
  imageUrls?: string[];
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const isNonEmptyString = (value: unknown): value is string => {
  return typeof value === "string" && value.trim().length > 0;
};

const isStringArray = (value: unknown): value is string[] => {
  return (
    Array.isArray(value) &&
    value.every(
      (item) => typeof item === "string" && item.trim().length > 0
    )
  );
};

// POST /api/products
export const createProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const body = req.body as CreateProductBody;

    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestSeller = false,
      imageUrls = [],
    } = body;

    // Validate required text fields.
    if (
      !isNonEmptyString(name) ||
      !isNonEmptyString(description) ||
      !isNonEmptyString(category) ||
      !isNonEmptyString(subCategory)
    ) {
      res.status(400).json({
        success: false,
        message:
          "name, description, category and subCategory are required.",
      });
      return;
    }

    // Validate price.
    if (
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      res.status(400).json({
        success: false,
        message: "price must be a number greater than zero.",
      });
      return;
    }

    // Validate sizes and image URLs.
    if (!isStringArray(sizes)) {
      res.status(400).json({
        success: false,
        message: "sizes must be an array of non-empty strings.",
      });
      return;
    }

    if (!isStringArray(imageUrls)) {
      res.status(400).json({
        success: false,
        message: "imageUrls must be an array of non-empty strings.",
      });
      return;
    }

    if (typeof bestSeller !== "boolean") {
      res.status(400).json({
        success: false,
        message: "bestSeller must be a boolean.",
      });
      return;
    }

    // Create the product and its related records atomically.
    const product = await sequelize.transaction(async (transaction) => {
      const createdProduct = await Product.create(
        {
          name: name.trim(),
          description: description.trim(),
          price,
          category: category.trim(),
          subCategory: subCategory.trim(),
          bestSeller,
        },
        { transaction }
      );

      if (imageUrls.length > 0) {
        await ProductImage.bulkCreate(
          imageUrls.map((imageUrl, index) => ({
            productId: createdProduct.id,
            imageUrl: imageUrl.trim(),
            position: index,
          })),
          { transaction }
        );
      }

      await ProductSize.bulkCreate(
        sizes.map((size) => ({
          productId: createdProduct.id,
          size: size.trim(),
        })),
        { transaction }
      );

      // Return the created product with its related records.
      const result = await Product.findByPk(createdProduct.id, {
        include: [
          { model: ProductImage, as: "images" },
          { model: ProductSize, as: "sizes" },
        ],
        transaction,
      });

      if (!result) {
        throw new Error("Created product could not be retrieved.");
      }

      return result;
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully.",
      data: product,
    });
  } catch (error) {
    console.error("Create product error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to create product.",
    });
  }
};

// GET /api/products
export const getProducts = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const products = await Product.findAll({
      include: [
        { model: ProductImage, as: "images" },
        { model: ProductSize, as: "sizes" },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error("Get products error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve products.",
    });
  }
};

// GET /api/products/:productId
export const getProductById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { productId } = req.params;

    if (!UUID_REGEX.test(productId)) {
      res.status(400).json({
        success: false,
        message: "Invalid product ID.",
      });
      return;
    }

    const product = await Product.findByPk(productId, {
      include: [
        { model: ProductImage, as: "images" },
        { model: ProductSize, as: "sizes" },
      ],
    });

    if (!product) {
      res.status(404).json({
        success: false,
        message: "Product not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error("Get product error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve product.",
    });
  }
};

// DELETE /api/products/:productId
export const deleteProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { productId } = req.params;

    if (!UUID_REGEX.test(productId)) {
      res.status(400).json({
        success: false,
        message: "Invalid product ID.",
      });
      return;
    }

    const product = await Product.findByPk(productId);

    if (!product) {
      res.status(404).json({
        success: false,
        message: "Product not found.",
      });
      return;
    }

    await product.destroy();

    res.status(200).json({
      success: true,
      message: "Product deleted successfully.",
    });
  } catch (error) {
    console.error("Delete product error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete product.",
    });
  }
};
