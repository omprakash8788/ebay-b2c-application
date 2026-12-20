import express from "express";
import cors from "cors";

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

export default app;

