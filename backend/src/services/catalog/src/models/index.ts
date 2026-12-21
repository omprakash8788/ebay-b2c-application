import Product from "./Product.js";
import ProductImage from "./ProductImage.js";
import ProductSize from "./ProductSize.js";

Product.hasMany(ProductImage, {
  foreignKey: "productId",
  as: "images",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

ProductImage.belongsTo(Product, {
  foreignKey: "productId",
  as: "product",
});

Product.hasMany(ProductSize, {
  foreignKey: "productId",
  as: "sizes",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

ProductSize.belongsTo(Product, {
  foreignKey: "productId",
  as: "product",
});

export {
  Product,
  ProductImage,
  ProductSize,
};