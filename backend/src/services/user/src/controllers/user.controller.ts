import type { Request, Response } from "express";
import UserProfile from "../model/UserProfile.js";

// import { UserProfile } from "../models/index.js";

export const getMyProfile = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const authUserId = req.authUserId;

    if (!authUserId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const profile = await UserProfile.findOne({
      where: { authUserId },
    });

    if (!profile) {
      res.status(404).json({
        success: false,
        message: "User profile not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("Get profile error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve user profile",
    });
  }
};

export const updateMyProfile = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const authUserId = req.authUserId;

    if (!authUserId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const { firstName, lastName, phone } = req.body;

    if (
      firstName === undefined &&
      lastName === undefined &&
      phone === undefined
    ) {
      res.status(400).json({
        success: false,
        message: "Provide at least one profile field to update",
      });
      return;
    }

    if (
      firstName !== undefined &&
      (typeof firstName !== "string" || !firstName.trim())
    ) {
      res.status(400).json({
        success: false,
        message: "firstName must be a non-empty string",
      });
      return;
    }

    if (
      lastName !== undefined &&
      (typeof lastName !== "string" || !lastName.trim())
    ) {
      res.status(400).json({
        success: false,
        message: "lastName must be a non-empty string",
      });
      return;
    }

    if (
      phone !== undefined &&
      phone !== null &&
      typeof phone !== "string"
    ) {
      res.status(400).json({
        success: false,
        message: "phone must be a string or null",
      });
      return;
    }

    const profile = await UserProfile.findOne({
      where: { authUserId },
    });

    if (!profile) {
      res.status(404).json({
        success: false,
        message: "User profile not found",
      });
      return;
    }

    await profile.update({
      ...(firstName !== undefined && {
        firstName: firstName.trim(),
      }),
      ...(lastName !== undefined && {
        lastName: lastName.trim(),
      }),
      ...(phone !== undefined && {
        phone: phone?.trim() || null,
      }),
    });

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: profile,
    });
  } catch (error) {
    console.error("Update profile error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update user profile",
    });
  }
};