
import type { Request, Response } from "express";

import sequelize from "../config/database.js";

import Product from "../models/Product.js";
import ProductImage from "../models/ProductImage.js";
import ProductSize from "../models/ProductSize.js";

import {
  uploadProductImage,
  getProductImageUrl,
  deleteProductImage,
} from "../services/image-storage.service.js";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const parseStringArray = (value: unknown): string[] | null => {
  if (typeof value !== "string") {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(value);

    if (
      !Array.isArray(parsed) ||
      !parsed.every(
        (item) => typeof item === "string" && item.trim().length > 0
      )
    ) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
};

const serializeProduct = async (product: Product) => {
  const plain = product.get({ plain: true }) as any;

  plain.images = await Promise.all(
    (plain.images ?? []).map(async (image: any) => {
      const imageUrl = await getProductImageUrl(image.objectKey);

      // Do not expose the storage key as a public API field.
      const { objectKey, ...publicImage } = image;

      return {
        ...publicImage,
        imageUrl,
      };
    })
  );

  return plain;
};

// POST /api/products
export const createProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  const uploadedKeys: string[] = [];

  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes: rawSizes,
      bestSeller: rawBestSeller = "false",
    } = req.body;

    const files = (req.files ?? []) as Express.Multer.File[];

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof category !== "string" ||
      !category.trim() ||
      typeof subCategory !== "string" ||
      !subCategory.trim()
    ) {
      res.status(400).json({
        success: false,
        message: "Required product fields are missing.",
      });
      return;
    }

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      res.status(400).json({
        success: false,
        message: "Price must be greater than zero.",
      });
      return;
    }

    const sizes = parseStringArray(rawSizes);

    if (!sizes || sizes.length === 0) {
      res.status(400).json({
        success: false,
        message: "sizes must be a non-empty JSON string array.",
      });
      return;
    }

    if (files.length === 0 || files.length > 4) {
      res.status(400).json({
        success: false,
        message: "Upload between 1 and 4 product images.",
      });
      return;
    }

    if (
      rawBestSeller !== "true" &&
      rawBestSeller !== "false"
    ) {
      res.status(400).json({
        success: false,
        message: "bestSeller must be true or false.",
      });
      return;
    }

    // Upload images to SeaweedFS first.
    const objectKeys = await Promise.all(
      files.map(async (file) => {
        const objectKey = await uploadProductImage({
          buffer: file.buffer,
          mimeType: file.mimetype,
          originalName: file.originalname,
        });

        uploadedKeys.push(objectKey);

        return objectKey;
      })
    );

    // Save product and image/size records atomically.
    const product = await sequelize.transaction(async (transaction) => {
      const createdProduct = await Product.create(
        {
          name: name.trim(),
          description: description.trim(),
          price: numericPrice,
          category: category.trim(),
          subCategory: subCategory.trim(),
          bestSeller: rawBestSeller === "true",
        },
        { transaction }
      );

      await ProductImage.bulkCreate(
        objectKeys.map((objectKey, index) => ({
          productId: createdProduct.id,
          objectKey,
          position: index,
        })),
        { transaction }
      );

      await ProductSize.bulkCreate(
        sizes.map((size) => ({
          productId: createdProduct.id,
          size: size.trim(),
        })),
        { transaction }
      );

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

    const responseProduct = await serializeProduct(product);

    res.status(201).json({
      success: true,
      message: "Product created successfully.",
      data: responseProduct,
    });
  } catch (error) {
    console.error("Create product error:", error);

    // If the database transaction fails, clean up uploaded objects.
    await Promise.allSettled(
      uploadedKeys.map((key) => deleteProductImage(key))
    );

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

    const data = await Promise.all(
      products.map(serializeProduct)
    );

    res.status(200).json({
      success: true,
      count: data.length,
      data,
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
      data: await serializeProduct(product),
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

    const product = await Product.findByPk(productId, {
      include: [{ model: ProductImage, as: "images" }],
    });

    if (!product) {
      res.status(404).json({
        success: false,
        message: "Product not found.",
      });
      return;
    }

    const plain = product.get({ plain: true }) as any;

    const objectKeys: string[] = (plain.images ?? []).map(
      (image: any) => image.objectKey
    );

    await product.destroy();

    // Database deletion has succeeded. Attempt object cleanup.
    const cleanupResults = await Promise.allSettled(
      objectKeys.map((key) => deleteProductImage(key))
    );

    const failedCleanup = cleanupResults.filter(
      (result) => result.status === "rejected"
    );

    if (failedCleanup.length > 0) {
      console.error(
        `${failedCleanup.length} SeaweedFS object(s) could not be deleted.`
      );
    }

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
