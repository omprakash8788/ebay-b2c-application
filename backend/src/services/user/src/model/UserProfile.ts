import {
  DataTypes,
  Model,
  type InferAttributes,
  type InferCreationAttributes,
  type CreationOptional,
} from "sequelize";

import sequelize from "../config/database.js";

class UserProfile extends Model<
  InferAttributes<UserProfile>,
  InferCreationAttributes<UserProfile>
> {
  declare id: CreationOptional<string>;

  // Identifier owned by Auth Service.
  declare authUserId: string;

  declare firstName: string;
  declare lastName: string;
  declare phone: string | null;

  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

UserProfile.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    authUserId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      field: "auth_user_id",
    },

    firstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: "first_name",
    },

    lastName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: "last_name",
    },

    phone: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },

    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: "user_profiles",
    modelName: "UserProfile",
    timestamps: true,
    underscored: true,
  }
);

export default UserProfile;