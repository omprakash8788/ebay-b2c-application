
import express from "express";
import cors from "cors";

const app = express();

// Middleware
app.use(express.json());

app.use(cors());

// API endpoint
app.get("/", (_req, res) => {
  res.status(200).json({
    message: "E-commerce API is working",
    status: "success"
  });
});

export default app;
