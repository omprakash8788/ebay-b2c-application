import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/connectDB.js";

const PORT = Number(process.env.CATALOG_PORT) || 4001;

const startServer = async (): Promise<void> => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Catalog Service running on port ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error("Failed to start Catalog Service:", error);
    process.exit(1);
  }
};

startServer();