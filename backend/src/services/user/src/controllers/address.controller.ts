import type { Request, Response } from "express";
import { Op } from "sequelize";

import sequelize from "../config/database.js";
import Address from "../model/Address.js";
import UserProfile from "../model/UserProfile.js";
// import { Address, UserProfile } from "../models/index.js";

const getProfileId = async (authUserId: string): Promise<string | null> => {
  const profile = await UserProfile.findOne({
    where: { authUserId },
    attributes: ["id"],
  });

  return profile?.id ?? null;
};

const requiredAddressFields = [
  "label",
  "street",
  "city",
  "state",
  "postalCode",
  "country",
] as const;

const isValidAddress = (body: Record<string, unknown>): boolean => {
  return requiredAddressFields.every(
    (field) =>
      typeof body[field] === "string" &&
      (body[field] as string).trim().length > 0
  );
};

export const getMyAddresses = async (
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

    const profileId = await getProfileId(authUserId);

    if (!profileId) {
      res.status(404).json({
        success: false,
        message: "User profile not found",
      });
      return;
    }

    const addresses = await Address.findAll({
      where: { userProfileId: profileId },
      order: [
        ["isDefault", "DESC"],
        ["createdAt", "DESC"],
      ],
    });

    res.status(200).json({
      success: true,
      count: addresses.length,
      data: addresses,
    });
  } catch (error) {
    console.error("Get addresses error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve addresses",
    });
  }
};

export const createAddress = async (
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

    if (!isValidAddress(req.body)) {
      res.status(400).json({
        success: false,
        message: "All address fields are required",
      });
      return;
    }

    const profileId = await getProfileId(authUserId);

    if (!profileId) {
      res.status(404).json({
        success: false,
        message: "User profile not found",
      });
      return;
    }

    const {
      label,
      street,
      city,
      state,
      postalCode,
      country,
      isDefault = false,
    } = req.body;

    if (typeof isDefault !== "boolean") {
      res.status(400).json({
        success: false,
        message: "isDefault must be a boolean",
      });
      return;
    }

    const address = await sequelize.transaction(async (transaction) => {
      if (isDefault) {
        await Address.update(
          { isDefault: false },
          {
            where: { userProfileId: profileId },
            transaction,
          }
        );
      }

      return Address.create(
        {
          userProfileId: profileId,
          label: label.trim(),
          street: street.trim(),
          city: city.trim(),
          state: state.trim(),
          postalCode: postalCode.trim(),
          country: country.trim(),
          isDefault,
        },
        { transaction }
      );
    });

    res.status(201).json({
      success: true,
      message: "Address created successfully",
      data: address,
    });
  } catch (error) {
    console.error("Create address error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to create address",
    });
  }
};

export const updateAddress = async (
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

    const profileId = await getProfileId(authUserId);

    if (!profileId) {
      res.status(404).json({
        success: false,
        message: "User profile not found",
      });
      return;
    }

    const allowedFields = [
      "label",
      "street",
      "city",
      "state",
      "postalCode",
      "country",
      "isDefault",
    ] as const;

    const updates: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      res.status(400).json({
        success: false,
        message: "Provide at least one address field to update",
      });
      return;
    }

    for (const field of requiredAddressFields) {
      if (
        updates[field] !== undefined &&
        (typeof updates[field] !== "string" ||
          !(updates[field] as string).trim())
      ) {
        res.status(400).json({
          success: false,
          message: `${field} must be a non-empty string`,
        });
        return;
      }

      if (typeof updates[field] === "string") {
        updates[field] = (updates[field] as string).trim();
      }
    }

    if (
      updates.isDefault !== undefined &&
      typeof updates.isDefault !== "boolean"
    ) {
      res.status(400).json({
        success: false,
        message: "isDefault must be a boolean",
      });
      return;
    }

    const address = await Address.findOne({
      where: {
        id: req.params.id,
        userProfileId: profileId,
      },
    });

    if (!address) {
      res.status(404).json({
        success: false,
        message: "Address not found",
      });
      return;
    }

    await sequelize.transaction(async (transaction) => {
      if (updates.isDefault === true) {
        await Address.update(
          { isDefault: false },
          {
            where: {
              userProfileId: profileId,
              id: { [Op.ne]: address.id },
            },
            transaction,
          }
        );
      }

      await address.update(updates, { transaction });
    });

    res.status(200).json({
      success: true,
      message: "Address updated successfully",
      data: address,
    });
  } catch (error) {
    console.error("Update address error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update address",
    });
  }
};

export const deleteAddress = async (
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

    const profileId = await getProfileId(authUserId);

    if (!profileId) {
      res.status(404).json({
        success: false,
        message: "User profile not found",
      });
      return;
    }

    const address = await Address.findOne({
      where: {
        id: req.params.id,
        userProfileId: profileId,
      },
    });

    if (!address) {
      res.status(404).json({
        success: false,
        message: "Address not found",
      });
      return;
    }

    await address.destroy();

    res.status(200).json({
      success: true,
      message: "Address deleted successfully",
    });
  } catch (error) {
    console.error("Delete address error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete address",
    });
  }
};