import express from "express";
import cors from "cors";

import productRouter from "./routes/product.routes.js";

// Import the model registry so Sequelize associations are initialized.
import "./models/index.js";

const app = express();

// Global middleware 
app.use(cors());
app.use(express.json());

// Temporary service health endpoint

app.get("/health", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Catalog Service is running",
        service: "catalog-service",
        timestamp: new Date().toISOString(),
    })
})

app.use("/api/products", productRouter);

export default app;



