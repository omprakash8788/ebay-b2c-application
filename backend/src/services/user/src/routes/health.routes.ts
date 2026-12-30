import { Router } from "express";

const healthRouter = Router();

healthRouter.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "User Service is running",
    service: "user-service",
    timestamp: new Date().toISOString()
  });
});

export default healthRouter;