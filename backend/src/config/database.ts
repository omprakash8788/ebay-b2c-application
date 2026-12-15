
import { Sequelize } from "sequelize";

const requiredEnvironmentVariables = [
  "DB_NAME",
  "DB_USER",
  "DB_PASSWORD",
  "DB_HOST",
  "DB_PORT"
];

for (const variable of requiredEnvironmentVariables) {
  if (!process.env[variable]) {
    throw new Error(
      `Missing required environment variable: ${variable}`
    );
  }
}

const sequelize = new Sequelize(
  process.env.DB_NAME!,
  process.env.DB_USER!,
  process.env.DB_PASSWORD!,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: "postgres",

    logging: false,

    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

const connectDB = async (): Promise<void> => {
  try {
    await sequelize.authenticate();

    console.log("PostgreSQL connected successfully");
  } catch (error) {
    console.error("Unable to connect to PostgreSQL:", error);
    throw error;
  }
};

export { sequelize, connectDB };
