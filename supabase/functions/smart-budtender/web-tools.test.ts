import { assertEquals } from "jsr:@std/assert@1";
import { compactPageText, type DnsLookup, isPublicIpAddress, validatePublicUrl, validatePublicWebDestination } from "./web-tools.ts";

Deno.test("public shop pages are accepted", () => {
  assertEquals(validatePublicUrl("https://www.oneplant.ca/strathroy/products/?categories=772")?.hostname, "www.oneplant.ca");
  assertEquals(validatePublicUrl("oneplant.ca/strathroy")?.hostname, "oneplant.ca");
});

Deno.test("local and private addresses are refused", () => {
  for (const bad of ["http://localhost:8080", "http://127.0.0.1/x", "http://192.168.1.4", "http://10.0.0.1", "http://169.254.169.254/latest", "ftp://example.com", "https://user:pw@example.com", "http://[::1]/", "https://example.com:8443", "https://shop.internal", "http://192.0.2.1"]) {
    assertEquals(validatePublicUrl(bad), null, bad);
  }
});

Deno.test("special-use IP addresses are refused", () => {
  for (const bad of ["0.0.0.0", "100.64.0.1", "127.0.0.1", "169.254.169.254", "172.16.0.1", "192.168.1.1", "198.18.0.1", "203.0.113.1", "224.0.0.1", "::1", "fc00::1", "fe80::1", "2001:db8::1", "::ffff:127.0.0.1"]) {
    assertEquals(isPublicIpAddress(bad), false, bad);
  }
  assertEquals(isPublicIpAddress("93.184.216.34"), true);
  assertEquals(isPublicIpAddress("2606:2800:220:1:248:1893:25c8:1946"), true);
});

Deno.test("DNS results must resolve only to public addresses", async () => {
  const publicLookup: DnsLookup = (_host, type) => Promise.resolve(type === "A" ? ["93.184.216.34"] : []);
  assertEquals((await validatePublicWebDestination("https://example.com/page", publicLookup))?.hostname, "example.com");

  const privateLookup: DnsLookup = () => Promise.resolve(["127.0.0.1"]);
  assertEquals(await validatePublicWebDestination("https://example.com/page", privateLookup), null);

  const mixedLookup: DnsLookup = () => Promise.resolve(["93.184.216.34", "10.0.0.1"]);
  assertEquals(await validatePublicWebDestination("https://example.com/page", mixedLookup), null);

  const failedLookup: DnsLookup = () => Promise.reject(new Error("DNS unavailable"));
  assertEquals(await validatePublicWebDestination("https://example.com/page", failedLookup), null);
});

Deno.test("page text is capped at the limit", () => {
  const out = compactPageText("a".repeat(20000), 9000);
  assertEquals(out.startsWith("a".repeat(9000)), true);
  assertEquals(out.length < 9100, true);
});

Deno.test("images are dropped and links keep their text and path", () => {
  const out = compactPageText("![x](https://cdn.x/a.jpg)[Terple Cart](https://www.oneplant.ca/strathroy/product/terple-8484/)");
  assertEquals(out, "Terple Cart (/strathroy/product/terple-8484/)");
});
