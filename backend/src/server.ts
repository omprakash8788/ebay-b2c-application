
import "dotenv/config";

import app from "./app.js";
import { connectDB } from "./config/database.js";
import { connectObjectStorage } from "./config/objectStorage.js";

const PORT = Number(process.env.PORT) || 4000;

const startServer = async (): Promise<void> => {
    try {
        // connect to postgreSQL first
        await connectDB();

        // connect to seaweedFS
        await connectObjectStorage();

        app.listen(PORT, () => {
            console.log(`Server started on port: ${PORT}`);
        });

    } catch (error) {
        console.error("Application startup failed:", error);
        process.exit(1);
    }
}

startServer();
