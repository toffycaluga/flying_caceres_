// src/utils/getVideosFromS3.ts
import { S3Client, ListObjectsV2Command } from "@aws-sdk/client-s3";

const s3 = new S3Client({
  region: "us-east-2",
  credentials: {
    accessKeyId: import.meta.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: import.meta.env.AWS_SECRET_ACCESS_KEY,
  },
});

export async function getVideosFromS3(folder: string): Promise<string[]> {
  const command = new ListObjectsV2Command({
    Bucket: "cirxoft-bucket",
    Prefix: `flying_caceres/${folder}/`, // asegúrate de que coincida con la ruta real
  });

  const response = await s3.send(command);

  const baseUrl = "https://cirxoft-bucket.s3.us-east-2.amazonaws.com";

  return (
    response.Contents?.map((item) => `${baseUrl}/${item.Key}`) ?? []
  ).filter((url) => url.match(/\.(mp4|mov|webm)$/i));
}
