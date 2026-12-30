import UserProfile from "./UserProfile.js";
import Address from "./Address.js";

UserProfile.hasMany(Address, {
  foreignKey: "userProfileId",
  as: "addresses",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Address.belongsTo(UserProfile, {
  foreignKey: "userProfileId",
  as: "userProfile",
});

export {
  UserProfile,
  Address,
};