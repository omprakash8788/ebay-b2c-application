import {
  DataTypes,
  Model,
  type InferAttributes,
  type InferCreationAttributes,
  type CreationOptional,
} from "sequelize";

import sequelize from "../config/database.js";

class ProductSize extends Model<
  InferAttributes<ProductSize>,
  InferCreationAttributes<ProductSize>
> {
  declare id: CreationOptional<string>;
  declare productId: string;
  declare size: string;

  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

ProductSize.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    productId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: "product_id",
    },

    size: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },

    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: "product_sizes",
    modelName: "ProductSize",
    timestamps: true,
    underscored: true,
  }
);

export default ProductSize;