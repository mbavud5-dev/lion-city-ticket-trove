import { describe, expect, it } from "vitest";

import { parseAmount } from "@/lib/admin-orders";

describe("ticket amounts typed by an administrator", () => {
  it("accepts whole numbers, decimals and thousands separators", () => {
    expect(parseAmount("328")).toBe(328);
    expect(parseAmount("328.50")).toBe(328.5);
    expect(parseAmount("1,200")).toBe(1200);
  });

  it("treats an empty amount as zero", () => {
    expect(parseAmount("")).toBe(0);
  });

  it("rejects text and negative amounts instead of saving them", () => {
    expect(parseAmount("SGD360")).toBeNull();
    expect(parseAmount("-5")).toBeNull();
  });
});
