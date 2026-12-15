
import {
  S3Client,
  HeadBucketCommand
} from "@aws-sdk/client-s3";

const requiredVariables = [
  "S3_ENDPOINT",
  "S3_REGION",
  "S3_BUCKET",
  "S3_ACCESS_KEY",
  "S3_SECRET_KEY"
];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(
      `Missing required environment variable: ${variable}`
    );
  }
}

const s3Client = new S3Client({
  endpoint: process.env.S3_ENDPOINT!,
  region: process.env.S3_REGION!,

  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY!,
    secretAccessKey: process.env.S3_SECRET_KEY!
  },

  forcePathStyle:
    process.env.S3_FORCE_PATH_STYLE === "true"
});

const connectObjectStorage = async (): Promise<void> => {
  try {
    await s3Client.send(
      new HeadBucketCommand({
        Bucket: process.env.S3_BUCKET!
      })
    );

    console.log("SeaweedFS object storage connected");
  } catch (error) {
    console.error(
      "SeaweedFS object storage connection failed:",
      error
    );

    throw error;
  }
};

export {
  s3Client,
  connectObjectStorage
};
