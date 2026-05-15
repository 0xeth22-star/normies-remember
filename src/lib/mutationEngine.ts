export type Emotion =
  | "neutral"
  | "anger"
  | "fear"
  | "corruption"
  | "joy"
  | "sadness";

export function mutatePixels(
  pixels: string,
  emotion: Emotion,
  intensity: number
) {
  const arr = pixels.split("");

  const mutationCount = intensity * 8;

  for (let i = 0; i < mutationCount; i++) {
    const index = Math.floor(Math.random() * arr.length);

    switch (emotion) {
      case "corruption":
        arr[index] = arr[index] === "1" ? "0" : "1";
        break;

      case "anger":
        if (Math.random() > 0.5) {
          arr[index] = "1";
        }
        break;

      case "sadness":
        if (Math.random() > 0.5) {
          arr[index] = "0";
        }
        break;

      case "fear":
        arr[index] = Math.random() > 0.7 ? "1" : "0";
        break;

      case "joy":
        if (index % 2 === 0) {
          arr[index] = "1";
        }
        break;
    }
  }

  return arr.join("");
}