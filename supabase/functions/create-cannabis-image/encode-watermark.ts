import { decode, encode } from "npm:fast-png@6.4.0";
import { Buffer } from "node:buffer";
import { stampPixels } from "./watermark.ts";

export async function watermarkPng(base64: string): Promise<string> {
  if (base64.length > 24_000_000) throw new Error("Image too large");
  const bytes = Buffer.from(base64, "base64");
  // Validate dimensions before allowing the decoder to allocate pixels.
  if (bytes.length < 24 || bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") throw new Error("Unsupported image format");
  const width = bytes.readUInt32BE(16), height = bytes.readUInt32BE(20);
  if (!width || !height || width * height > 4_000_000) throw new Error("Image too large");
  const image = decode(bytes, { checkCrc: true });
  if (image.depth !== 8 || image.palette || ![3, 4].includes(image.channels)) throw new Error("Unsupported PNG pixels");
  const data = new Uint8Array(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    for (let c = 0; c < 3; c++) data[i * 4 + c] = image.data[i * image.channels + c];
    data[i * 4 + 3] = image.channels === 4 ? image.data[i * 4 + 3] : 255;
  }
  stampPixels({ width, height, data });
  return Buffer.from(encode({ width, height, data, channels: 4, depth: 8 })).toString("base64");
}