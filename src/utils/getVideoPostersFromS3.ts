// src/utils/getVideoPostersFromS3.ts

export function getPosterForVideo(videoUrl: string): string {
  return videoUrl.replace(/\.(mp4|mov|webm)$/i, ".jpg");
}
