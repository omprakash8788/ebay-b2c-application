import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface AccessTokenPayload {
  sub: string;
}

const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith("Bearer ")) {
      res.status(401).json({
        success: false,
        message: "Authentication token is required",
      });
      return;
    }

    const token = authorization.split(" ")[1];

    if (!token) {
      res.status(401).json({
        success: false,
        message: "Invalid authorization header",
      });
      return;
    }

    const publicKey = process.env.JWT_PUBLIC_KEY?.replace(/\\n/g, "\n");

    if (!publicKey) {
      throw new Error("JWT_PUBLIC_KEY is not configured");
    }

    const decoded = jwt.verify(token, publicKey, {
      algorithms: ["RS256"],
    });

    if (
      typeof decoded === "string" ||
      typeof decoded.sub !== "string" ||
      decoded.sub.trim() === ""
    ) {
      res.status(401).json({
        success: false,
        message: "Invalid token payload",
      });
      return;
    }

    req.authUserId = decoded.sub;

    next();
  } catch (error) {
    if (error instanceof Error && error.message === "JWT_PUBLIC_KEY is not configured") {
      res.status(500).json({
        success: false,
        message: "Authentication is not configured",
      });
      return;
    }

    res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token",
    });
  }
};

export default authMiddleware;