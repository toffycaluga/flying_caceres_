// src/pages/api/drive-image.ts
export async function GET({ url }: any) {
  const id = new URL(url).searchParams.get("id");
  const imageUrl = `https://drive.google.com/uc?export=download&id=${id}`;

  const res = await fetch(imageUrl);
  const buffer = await res.arrayBuffer();

  return new Response(buffer, {
    headers: {
      "Content-Type": "image/jpeg", // o dinámico según el tipo
      "Cache-Control": "public, max-age=3600",
    },
  });
}
