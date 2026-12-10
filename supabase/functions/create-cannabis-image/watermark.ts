/** Pixel lettering avoids remote fonts and keeps watermarking server-only. */
const glyphs: Record<string, string[]> = {
  C: ["01110","10001","10000","10000","10000","10001","01110"],
  U: ["10001","10001","10001","10001","10001","10001","01110"],
  D: ["11110","10001","10001","10001","10001","10001","11110"],
  L: ["10000","10000","10000","10000","10000","10000","11111"],
  E: ["11111","10000","10000","11110","10000","10000","11111"],
  S: ["01111","10000","10000","01110","00001","00001","11110"],
  A: ["01110","10001","10001","11111","10001","10001","10001"],
  I: ["11111","00100","00100","00100","00100","00100","11111"],
  O: ["01110","10001","10001","10001","10001","10001","01110"],
  M: ["10001","11011","10101","10101","10001","10001","10001"],
  "-": ["00000","00000","00000","11111","00000","00000","00000"],
  ".": ["00000","00000","00000","00000","00000","00100","00100"],
};

export function stampPixels(image: { width: number; height: number; data: Uint8Array }): void {
  const { width, height, data } = image;
  if (width < 100 || height < 30 || width * height > 4_000_000 || data.length !== width * height * 4) {
    throw new Error("Unsupported image dimensions");
  }
  const text = "CUDDLES-AI.COM";
  const scale = Math.max(1, Math.floor(width / 320));
  const margin = 4 * scale;
  const left = width - (text.length * 6 + 4) * scale - margin;
  const top = height - 11 * scale - margin;
  const paint = (x: number, y: number, color: number) => {
    const offset = (y * width + x) * 4;
    data[offset] = data[offset + 1] = data[offset + 2] = color;
    data[offset + 3] = 255;
  };
  for (let y = top; y < height - margin; y++) {
    for (let x = left; x < width - margin; x++) paint(x, y, 24);
  }
  [...text].forEach((letter, index) => glyphs[letter].forEach((row, y) => {
    [...row].forEach((pixel, x) => {
      if (pixel !== "1") return;
      for (let dy = 0; dy < scale; dy++) for (let dx = 0; dx < scale; dx++) {
        paint(left + (2 + index * 6 + x) * scale + dx, top + (2 + y) * scale + dy, 255);
      }
    });
  }));
}

/** Rebuild the response: never leak provider URLs, metadata or original bytes. */
export async function protectedImageData(payload: unknown, stamp: (base64: string) => Promise<string>) {
  const data = (payload as { data?: { b64_json?: unknown }[] } | null)?.data;
  if (!Array.isArray(data) || data.length === 0) throw new Error("No completed image");
  return { data: await Promise.all(data.map(async (item) => {
    if (typeof item?.b64_json !== "string" || !item.b64_json) throw new Error("No image bytes");
    return { b64_json: await stamp(item.b64_json) };
  })) };
}

export function completedImage(eventName: string, payload: { type?: string; b64_json?: string }) {
  return (payload.type || eventName) === "image_generation.completed" ? payload.b64_json : undefined;
}