import { Router } from "express";

import authMiddleware from "../middleware/auth.middleware.js";

import {
  getMyProfile,
  updateMyProfile,
} from "../controllers/user.controller.js";

import {
  getMyAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
} from "../controllers/address.controller.js";

const userRouter = Router();

// All routes below require a valid access token.
userRouter.use(authMiddleware);

// Profile routes
userRouter.get("/me", getMyProfile);
userRouter.patch("/me", updateMyProfile);

// Address routes
userRouter.get("/me/addresses", getMyAddresses);
userRouter.post("/me/addresses", createAddress);
userRouter.patch("/me/addresses/:id", updateAddress);
userRouter.delete("/me/addresses/:id", deleteAddress);

export default userRouter;