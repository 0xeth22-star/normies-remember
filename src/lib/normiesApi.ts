const BASE_URL = "https://api.normies.art";

export async function getNormiePixels(id: number) {
  const res = await fetch(`${BASE_URL}/normie/${id}/pixels`);

  if (!res.ok) {
    throw new Error("Failed to fetch pixels");
  }

  return await res.text();
}