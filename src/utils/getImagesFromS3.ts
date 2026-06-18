// src/utils/getImagesFromS3.ts
import { S3Client, ListObjectsV2Command } from "@aws-sdk/client-s3";

const hasS3Credentials =
  Boolean(import.meta.env.AWS_ACCESS_KEY_ID) &&
  Boolean(import.meta.env.AWS_SECRET_ACCESS_KEY);

const s3 = new S3Client({
  region: "us-east-2",
  credentials: {
    accessKeyId: import.meta.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: import.meta.env.AWS_SECRET_ACCESS_KEY,
  },
});

export async function getImagesFromS3(folder: string): Promise<string[]> {
  const prefix = `flying_caceres/galleries/${folder}/`;

  if (!hasS3Credentials) {
    console.warn(`[S3] Gallery skipped: missing credentials for ${prefix}`);
    return [];
  }

  try {
    const command = new ListObjectsV2Command({
      Bucket: "cirxoft-bucket",
      Prefix: prefix,
    });

    const response = await s3.send(command);

    const baseUrl = "https://cirxoft-bucket.s3.us-east-2.amazonaws.com";

    return (
      response.Contents?.map((item) => `${baseUrl}/${item.Key}`) ?? []
    ).filter((url) =>
      url.match(/\.(jpg|jpeg|png|webp|heic)$/i)
    );
  } catch {
    console.warn(`[S3] Gallery skipped: unable to list ${prefix}`);
    return [];
  }
}
