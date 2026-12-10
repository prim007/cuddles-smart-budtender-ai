import { describe, expect, it, vi } from "vitest";
import { stampPixels, protectedImageData, completedImage } from "../../supabase/functions/create-cannabis-image/watermark";

describe("free image server protection", () => {
  it("burns visible opaque lettering into pixels without changing the rest of the image", () => {
    const image = { width: 320, height: 320, data: new Uint8Array(320 * 320 * 4).fill(120) };
    stampPixels(image);
    expect([...image.data.slice(0, 4)]).toEqual([120, 120, 120, 120]);
    const pixels = Array.from({ length: image.width * image.height }, (_, i) => [...image.data.slice(i * 4, i * 4 + 4)]);
    expect(pixels.some(p => p.join() === "255,255,255,255")).toBe(true);
    expect(pixels.some(p => p.join() === "24,24,24,255")).toBe(true);
  });
  it("rejects unsupported dimensions rather than returning an original image", () => {
    expect(() => stampPixels({ width: 1, height: 1, data: new Uint8Array(4) })).toThrow();
  });
  it("replaces every original image and removes provider download links", async () => {
    const stamp = vi.fn(async (b64: string) => `marked-${b64}`);
    expect(await protectedImageData({ data: [{ b64_json: "original", url: "https://provider/raw" }, { b64_json: "second" }], raw: "original" }, stamp))
      .toEqual({ data: [{ b64_json: "marked-original" }, { b64_json: "marked-second" }] });
    expect(stamp).toHaveBeenCalledTimes(2);
  });
  it("fails closed if watermarking fails", async () => {
    await expect(protectedImageData({ data: [{ b64_json: "original" }] }, async () => { throw new Error("decoder failed"); })).rejects.toThrow();
  });
  it("never forwards URL-only images", async () => {
    await expect(protectedImageData({ data: [{ url: "https://provider/raw" }] }, vi.fn())).rejects.toThrow();
  });
  it("only selects completed frames, not raw partial images", () => {
    expect(completedImage("image_generation.partial_image", { b64_json: "raw-preview" })).toBeUndefined();
    expect(completedImage("", { type: "image_generation.completed", b64_json: "final" })).toBe("final");
  });
});