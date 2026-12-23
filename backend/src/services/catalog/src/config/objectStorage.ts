
// // import {
// //   S3Client,
// //   HeadBucketCommand,
// // } from "@aws-sdk/client-s3";

// // const endpoint = process.env.S3_ENDPOINT;
// // const accessKeyId = process.env.S3_ACCESS_KEY;
// // const secretAccessKey = process.env.S3_SECRET_KEY;

// // export const bucketName =
// //   process.env.S3_BUCKET_NAME ?? "ecommerce-products";

// // if (!endpoint || !accessKeyId || !secretAccessKey) {
// //   throw new Error("SeaweedFS S3 environment variables are missing.");
// // }

// // export const s3Client = new S3Client({
// //   endpoint,
// //   region: process.env.S3_REGION ?? "us-east-1",
// //   forcePathStyle: true,
// //   credentials: {
// //     accessKeyId,
// //     secretAccessKey,
// //   },
// // });

// // export const connectObjectStorage = async (): Promise<void> => {
// //   try {
// //     await s3Client.send(
// //       new HeadBucketCommand({
// //         Bucket: bucketName,
// //       })
// //     );

// //     console.log("SeaweedFS bucket connection successful.");
// //   } catch (error) {
// //     console.error("SeaweedFS bucket connection failed:", error);
// //     throw error;
// //   }
// // };


// import { S3Client } from "@aws-sdk/client-s3";

// const requiredEnvVariables = [
//   "S3_ENDPOINT",
//   "S3_BUCKET_NAME",
//   "S3_REGION",
//   "S3_ACCESS_KEY",
//   "S3_SECRET_KEY",
// ];

// for (const variable of requiredEnvVariables) {
//   if (!process.env[variable]) {
//     throw new Error(`Missing environment variable: ${variable}`);
//   }
// }

// const s3Client = new S3Client({
//   endpoint: process.env.S3_ENDPOINT!,
//   region: process.env.S3_REGION!,
//   credentials: {
//     accessKeyId: process.env.S3_ACCESS_KEY!,
//     secretAccessKey: process.env.S3_SECRET_KEY!,
//   },
//   forcePathStyle: true,
// });

// export const S3_BUCKET_NAME = process.env.S3_BUCKET_NAME!;

// export default s3Client;

import {
  S3Client,
  HeadBucketCommand,
} from "@aws-sdk/client-s3";

const requiredEnvVariables = [
  "S3_ENDPOINT",
  "S3_BUCKET_NAME",
  "S3_REGION",
  "S3_ACCESS_KEY",
  "S3_SECRET_KEY",
];

for (const variable of requiredEnvVariables) {
  if (!process.env[variable]) {
    throw new Error(`Missing environment variable: ${variable}`);
  }
}

const s3Client = new S3Client({
  endpoint: process.env.S3_ENDPOINT!,
  region: process.env.S3_REGION!,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY!,
    secretAccessKey: process.env.S3_SECRET_KEY!,
  },
  forcePathStyle: true,
});

export const S3_BUCKET_NAME = process.env.S3_BUCKET_NAME!;

export const connectObjectStorage = async (): Promise<void> => {
  try {
    await s3Client.send(
      new HeadBucketCommand({
        Bucket: S3_BUCKET_NAME,
      })
    );

    console.log("SeaweedFS bucket connection successful.");
  } catch (error) {
    console.error("SeaweedFS bucket connection failed:", error);
    throw error;
  }
};

export default s3Client;