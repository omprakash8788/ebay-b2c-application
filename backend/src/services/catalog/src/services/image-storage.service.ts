
import { randomUUID } from "node:crypto";
import path from "node:path";

import {
  DeleteObjectCommand,
  PutObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";

import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import s3Client, { S3_BUCKET_NAME } from "../config/objectStorage.js";

// import {
//   s3Client,
//   bucketName,
// } from "../config/objectStorage.js";

interface UploadImageInput {
  buffer: Buffer;
  mimeType: string;
  originalName: string;
}

const allowedExtensions: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

export const uploadProductImage = async (
  file: UploadImageInput
): Promise<string> => {
  const extension = allowedExtensions[file.mimeType];

  if (!extension) {
    throw new Error("Unsupported image type.");
  }

  // Never use the original filename as the object key.
  const objectKey = `products/${randomUUID()}${extension}`;

  await s3Client.send(
    new PutObjectCommand({
      Bucket: S3_BUCKET_NAME,
      Key: objectKey,
      Body: file.buffer,
      ContentType: file.mimeType,
    })
  );

  return objectKey;
};

export const getProductImageUrl = async (
  objectKey: string
): Promise<string> => {
  const command = new GetObjectCommand({
    Bucket: S3_BUCKET_NAME,
    Key: objectKey,
  });

  return getSignedUrl(s3Client, command, {
    expiresIn: 3600,
  });
};

export const deleteProductImage = async (
  objectKey: string
): Promise<void> => {
  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: S3_BUCKET_NAME,
      Key: objectKey,
    })
  );
};
