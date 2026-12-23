import {
  DataTypes,
  Model,
  type InferAttributes,
  type InferCreationAttributes,
  type CreationOptional,
} from "sequelize";

import sequelize from "../config/database.js";

class ProductImage extends Model<
  InferAttributes<ProductImage>,
  InferCreationAttributes<ProductImage>
> {
  declare id: CreationOptional<string>;
  declare productId: string;
  declare objectKey: string;
  declare position: CreationOptional<number>;

  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

ProductImage.init(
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

    // imageUrl: {
    //   type: DataTypes.TEXT,
    //   allowNull: false,
    //   field: "image_url",
    // },
    objectKey: {
  type: DataTypes.STRING,
  allowNull: false,
  field: "object_key",
},

    position: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },

    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: "product_images",
    modelName: "ProductImage",
    timestamps: true,
    underscored: true,
  }
);

export default ProductImage;