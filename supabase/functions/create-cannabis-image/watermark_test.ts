import { decode, encode } from "npm:fast-png@6.4.0";
import { Buffer } from "node:buffer";
import { watermarkPng } from "./encode-watermark.ts";
import { protectedImageData } from "./watermark.ts";

Deno.test("free responses contain a real watermarked PNG and no original download URL", async () => {
  const original = { width: 320, height: 320, data: new Uint8Array(320 * 320 * 4).fill(120), channels: 4 };
  const raw = Buffer.from(encode(original)).toString("base64");
  const result = await protectedImageData({ data: [{ b64_json: raw, url: "https://provider/original.png" }] }, watermarkPng);
  if (result.data[0].b64_json === raw || JSON.stringify(result).includes("https://provider")) throw new Error("Original image leaked");
  const decoded = decode(Buffer.from(result.data[0].b64_json, "base64"));
  if (decoded.width !== 320 || decoded.height !== 320) throw new Error("Image dimensions changed");
  if (decoded.data[0] !== 120) throw new Error("Unmarked area changed");
  let lettering = false;
  for (let i = 0; i < decoded.data.length; i += 4) {
    if (decoded.data[i] === 255 && decoded.data[i + 3] === 255) lettering = true;
  }
  if (!lettering) throw new Error("Missing visible watermark");
});

Deno.test("invalid image data is rejected without returning raw bytes", async () => {
  let rejected = false;
  try { await watermarkPng(Buffer.from("not a PNG").toString("base64")); } catch { rejected = true; }
  if (!rejected) throw new Error("Invalid image returned");
});