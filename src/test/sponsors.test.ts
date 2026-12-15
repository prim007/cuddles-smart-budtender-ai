import { describe, expect, it } from "vitest";
import { activeSponsor, type Sponsor } from "@/data/sponsors";

const booking: Sponsor = {
  name: "Green Nursery",
  tagline: "Indigenous plants delivered",
  url: "https://example.com",
  startsOn: "2027-01-01",
  endsOn: "2027-01-30",
};
const on = (day: string) => new Date(`${day}T12:00:00Z`);

describe("blog sponsor space", () => {
  it("is free when nothing is booked", () => {
    expect(activeSponsor(on("2027-01-10"), [])).toBeNull();
  });

  it("shows a sponsor on the first and last booked day", () => {
    expect(activeSponsor(on("2027-01-01"), [booking])?.name).toBe("Green Nursery");
    expect(activeSponsor(on("2027-01-30"), [booking])?.name).toBe("Green Nursery");
  });

  it("stops showing a sponsor once the paid period ends, and not before it starts", () => {
    expect(activeSponsor(on("2027-01-31"), [booking])).toBeNull();
    expect(activeSponsor(on("2026-12-31"), [booking])).toBeNull();
  });

  it("never shows a sponsor whose link is not a secure web address", () => {
    for (const url of ["http://example.com", "javascript:alert(1)", "not a link"]) {
      expect(activeSponsor(on("2027-01-10"), [{ ...booking, url }])).toBeNull();
    }
  });
});
