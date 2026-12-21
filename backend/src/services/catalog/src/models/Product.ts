import {
  DataTypes,
  Model,
  type InferAttributes,
  type InferCreationAttributes,
  type CreationOptional,
} from "sequelize";

import sequelize from "../config/database.js";

class Product extends Model<
  InferAttributes<Product>,
  InferCreationAttributes<Product>
> {
  declare id: CreationOptional<string>;

  declare name: string;
  declare description: string;
  declare price: number;
  declare category: string;
  declare subCategory: string;
  declare bestSeller: CreationOptional<boolean>;

  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Product.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    price: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      validate: {
        min: 0,
      },
    },

    category: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    subCategory: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: "sub_category",
    },

    bestSeller: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: "best_seller",
    },

    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: "products",
    modelName: "Product",
    timestamps: true,
    underscored: true,
  }
);

export default Product;