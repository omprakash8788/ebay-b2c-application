import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/connectDB.js";

import {
  startUserRegisteredConsumer,
  stopUserRegisteredConsumer,
} from "./consumers/user-registered.consumer.js";



const PORT = Number(process.env.USER_PORT) || 4002;


let httpServer: ReturnType<typeof app.listen>;


const startServer = async (): Promise<void> => {
  try {
    await connectDB();

        // Connect to Kafka and subscribe before accepting requests.
    await startUserRegisteredConsumer();

     httpServer = app.listen(PORT, () => {
      console.log(`User Service running on port ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error("Failed to start User Service:", error);
    process.exit(1);
  }
};

const shutdown = async (signal: string): Promise<void> => {
  console.log(`${signal} received. Shutting down User Service...`);

  try {
    if (httpServer) {
      await new Promise<void>((resolve, reject) => {
        httpServer.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });
    }

    await stopUserRegisteredConsumer();
    process.exit(0);
  } catch (error) {
    console.error("Error during shutdown:", error);
    process.exit(1);
  }
};

process.on("SIGINT", () => {
  void shutdown("SIGINT");
});

process.on("SIGTERM", () => {
  void shutdown("SIGTERM");
});

void startServer();