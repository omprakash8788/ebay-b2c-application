import express from "express";
import cors from "cors";

import healthRouter from "./routes/health.routes.js";
import userRouter from "./routes/user.routes.js";

// Register Sequelize model associations.
import "./model/index.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use(healthRouter);
app.use("/api/users", userRouter);

export default app;