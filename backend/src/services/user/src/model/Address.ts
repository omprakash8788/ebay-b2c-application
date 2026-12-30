import {
  DataTypes,
  Model,
  type InferAttributes,
  type InferCreationAttributes,
  type CreationOptional,
} from "sequelize";

import sequelize from "../config/database.js";

class Address extends Model<
  InferAttributes<Address>,
  InferCreationAttributes<Address>
> {
  declare id: CreationOptional<string>;

  declare userProfileId: string;

  declare label: string;
  declare street: string;
  declare city: string;
  declare state: string;
  declare postalCode: string;
  declare country: string;

  declare isDefault: CreationOptional<boolean>;

  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Address.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    userProfileId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: "user_profile_id",
    },

    label: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },

    street: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    city: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    state: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    postalCode: {
      type: DataTypes.STRING(20),
      allowNull: false,
      field: "postal_code",
    },

    country: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    isDefault: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: "is_default",
    },

    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: "addresses",
    modelName: "Address",
    timestamps: true,
    underscored: true,
  }
);

export default Address;