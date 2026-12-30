import sequelize from "./database.js";

const connectDB = async (): Promise<void> => {
  try {
    await sequelize.authenticate();

    console.log("User PostgreSQL database connected");
  } catch (error) {
    console.error("Unable to connect to User database:", error);
    throw error;
  }
};

export default connectDB;