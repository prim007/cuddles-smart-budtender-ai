import { describe, expect, it } from "vitest";
import { canShareConversation } from "../lib/companion";

describe("Companion conversation privacy", () => {
  it("lets the owner read a private conversation without a friend", () => {
    expect(canShareConversation("owner", null, "owner", false)).toBe(true);
  });
  it("keeps private conversations hidden from other people", () => {
    expect(canShareConversation("owner", null, "stranger", true)).toBe(false);
  });
  it("lets both participants read a conversation with an accepted friend", () => {
    expect(canShareConversation("owner", "friend", "owner", true)).toBe(true);
    expect(canShareConversation("owner", "friend", "friend", true)).toBe(true);
  });
  it("hides shared conversations after the connection ends", () => {
    expect(canShareConversation("owner", "friend", "owner", false)).toBe(false);
    expect(canShareConversation("owner", "friend", "friend", false)).toBe(false);
  });
  it("never shares a conversation with someone outside its participants", () => {
    expect(canShareConversation("owner", "friend", "stranger", true)).toBe(false);
  });
});